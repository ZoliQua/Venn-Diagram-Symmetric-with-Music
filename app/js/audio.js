import { nearestSample } from "./music.js";

const SYNTHS = {
    // Attack, time constant of the decay and length in seconds.
    pure: { attack: 0.08, decay: 1.6, length: 6, partials: "even" },
    pluck: { attack: 0.004, decay: 0.32, length: 2, partials: "bright" }
};
const VOICE_GAIN = { bell: 0.5, bell2: 0.32, droplet: 0.8, pad: 0.3, piano: 0.55, reed: 0.32, weird: 0.22, pure: 0.3, pluck: 0.5 };
const RELEASE = 0.35;
const LOWEST = 32.703; // C1 in hertz

export class Player {
    constructor() {
        this.context = null;
        this.buffers = new Map();
        this.waves = new Map();
        this.voices = new Set();
        this.volume = 0.8;
        this.started = 0;
    }

    // Browsers only allow sound after a click or key press, so the context is
    // created by the first call that comes from one.
    wake() {
        if (!this.context) {
            // Otherwise the silent switch of an iPhone also mutes the page.
            if (navigator.audioSession) navigator.audioSession.type = "playback";
            this.context = new AudioContext({ latencyHint: "interactive" });
            const limiter = new DynamicsCompressorNode(this.context, {
                threshold: -8, knee: 6, ratio: 12, attack: 0.003, release: 0.2
            });
            this.master = new GainNode(this.context, { gain: this.volume ** 2 });
            this.master.connect(limiter).connect(this.context.destination);
        }
        if (this.context.state !== "running") return this.context.resume();
        return Promise.resolve();
    }

    setVolume(value) {
        this.volume = value;
        if (this.context) {
            this.master.gain.setTargetAtTime(value ** 2, this.context.currentTime, 0.02);
        }
    }

    // Download the recordings; decoding needs no user action.
    async load(instrument) {
        if (instrument in SYNTHS) return;
        let decoder;
        await Promise.all(
            [0, 2, 3, 5, 7, 8, 10].map((semitone) => {
                const url = `sounds/${instrument}/note_${semitone}.mp3`;
                if (!this.buffers.has(url)) {
                    decoder ??= new OfflineAudioContext(1, 1, 48000);
                    const job = fetch(url)
                        .then((r) => {
                            if (!r.ok) throw new Error(`${url}: ${r.status}`);
                            return r.arrayBuffer();
                        })
                        .then((bytes) => decoder.decodeAudioData(bytes));
                    // A failed download may be tried again.
                    job.catch(() => this.buffers.delete(url));
                    this.buffers.set(url, job);
                }
                return this.buffers.get(url);
            })
        );
    }

    // Octaves of one note with a fixed loudness curve over the whole range:
    // the definition of a Shepard tone.
    wave(cents, partials) {
        const key = `${Math.round(cents)} ${partials}`;
        if (!this.waves.has(key)) {
            const real = new Float32Array(513);
            const imag = new Float32Array(513);
            const base = LOWEST * 2 ** (cents / 1200);
            const tones = partials === "bright" ? [[1, 1], [3, 0.35]] : [[1, 1]];
            for (let octave = 1; octave <= 512; octave *= 2) {
                const height = Math.log2((base * octave) / 185);
                const level = Math.exp(-((height / 2) ** 2));
                for (const [k, share] of tones) {
                    if (octave * k < imag.length) imag[octave * k] += level * share;
                }
            }
            this.waves.set(key, this.context.createPeriodicWave(real, imag));
        }
        return this.waves.get(key);
    }

    async play(notes, { instrument, spread = 0, velocity = 1, keep = false }) {
        const turn = ++this.started;
        await Promise.all([this.wake(), this.load(instrument)]);
        // A newer chord was asked for while this one was loading.
        if (turn !== this.started) return false;
        const now = this.context.currentTime + 0.01;
        if (!keep) this.release(now);
        const level = VOICE_GAIN[instrument] * velocity * (0.6 + 0.4 / Math.max(1, notes.length));
        await Promise.all(notes.map((cents, i) => this.voice(cents, instrument, now + i * spread, level)));
        return true;
    }

    async voice(cents, instrument, at, level) {
        const envelope = new GainNode(this.context, { gain: 0 });
        let source;
        if (instrument in SYNTHS) {
            const shape = SYNTHS[instrument];
            source = new OscillatorNode(this.context, {
                frequency: LOWEST * 2 ** (cents / 1200),
                periodicWave: this.wave(cents, shape.partials)
            });
            envelope.gain.setValueAtTime(0, at);
            envelope.gain.linearRampToValueAtTime(level, at + shape.attack);
            envelope.gain.setTargetAtTime(0, at + shape.attack, shape.decay);
            source.start(at);
            source.stop(at + shape.length);
        } else {
            const { semitone, rate } = nearestSample(cents);
            const buffer = await this.buffers.get(`sounds/${instrument}/note_${semitone}.mp3`);
            source = new AudioBufferSourceNode(this.context, { buffer, playbackRate: rate });
            envelope.gain.setValueAtTime(level, at);
            source.start(at);
        }
        source.connect(envelope).connect(this.master);
        const voice = { source, envelope };
        this.voices.add(voice);
        source.onended = () => {
            this.voices.delete(voice);
            envelope.disconnect();
        };
    }

    release(at) {
        for (const { source, envelope } of this.voices) {
            envelope.gain.cancelScheduledValues(at);
            envelope.gain.setTargetAtTime(0, at, RELEASE / 4);
            source.stop(at + RELEASE * 1.5);
        }
    }

    stop() {
        this.started++;
        if (this.context) this.release(this.context.currentTime);
    }
}
