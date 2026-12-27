// Web MIDI input. On channel 1 the note number is the region number, as in the
// original venn7. Channel 2 continues at 128, which the eight-set diagrams need.

export function regionOfMessage([status, note, velocity]) {
    const kind = status & 0xf0;
    const channel = status & 0x0f;
    if (kind !== 0x90 && kind !== 0x80) return null;
    const region = note + (channel === 1 ? 128 : 0);
    const on = kind === 0x90 && velocity > 0;
    return { region, on, velocity: on ? velocity / 127 : 0 };
}

export class MidiInput {
    constructor(onNote, onChange) {
        this.onNote = onNote;
        this.onChange = onChange;
        this.access = null;
        this.failed = false;
    }

    get supported() {
        return "requestMIDIAccess" in navigator;
    }

    get devices() {
        return this.access ? [...this.access.inputs.values()].map((i) => i.name || "MIDI") : [];
    }

    // Connect without asking when the visitor has already allowed MIDI.
    async resume() {
        if (!this.supported || !navigator.permissions) return;
        try {
            const permission = await navigator.permissions.query({ name: "midi" });
            if (permission.state === "granted") await this.connect();
        } catch {
            // This browser cannot tell; the button still works.
        }
    }

    async connect() {
        try {
            this.access = await navigator.requestMIDIAccess();
            this.failed = false;
        } catch {
            this.failed = true;
            this.onChange();
            return;
        }
        const listen = () => {
            for (const input of this.access.inputs.values()) {
                input.onmidimessage = (event) => {
                    const message = regionOfMessage(event.data);
                    if (message) this.onNote(message);
                };
            }
            this.onChange();
        };
        this.access.onstatechange = listen;
        listen();
    }
}
