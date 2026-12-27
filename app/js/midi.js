// Web MIDI input. On channel 1 the note number is the region number, as in the
// original venn7. Every channel holds 128 more: channel 2 starts at 128, channel
// 3 at 256, and channel 16 ends at 2047, the last region of eleven sets. With up
// to eight sets the channels from 3 on are not needed and work like channel 1,
// so a keyboard that sends on one of them can be used as it is.

export function regionOfMessage([status, note, velocity], n = 8) {
    const kind = status & 0xf0;
    const channel = status & 0x0f;
    if (kind !== 0x90 && kind !== 0x80) return null;
    const region = note + 128 * (n > 8 || channel === 1 ? channel : 0);
    const on = kind === 0x90 && velocity > 0;
    return { region, on, velocity: on ? velocity / 127 : 0 };
}

export class MidiInput {
    constructor(onNote, onChange, sets) {
        this.onNote = onNote;
        this.onChange = onChange;
        this.sets = sets; // tells how many sets the diagram has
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
                    const message = regionOfMessage(event.data, this.sets());
                    if (message) this.onNote(message);
                };
            }
            this.onChange();
        };
        this.access.onstatechange = listen;
        listen();
    }
}
