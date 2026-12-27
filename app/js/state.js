import { LETTERS } from "./sets.js";

// The settings live in the address bar, so every view can be shared as a link.

export const DEFAULTS = {
    d: "victoria",
    design: "depth",
    pal: "own",
    mode: "own",
    label: "none",
    names: "",
    scale: "fitted",
    root: "0",
    inst: "own",
    touch: "chord",
    order: "walk",
    bpm: "110",
    phrase: ""
};

export const CHOICES = {
    design: ["depth", "glass", "wire", "overprint", "checker"],
    pal: ["own", "clear", "rose", "lagoon", "ember", "moss", "iris", "graphite"],
    mode: ["own", "light", "dark"],
    label: ["none", "sets", "binary", "count", "notes"],
    scale: ["fitted", "minor", "major", "hungarian", "equal", "harmonic", "chromatic"],
    root: Array.from({ length: 12 }, (_, i) => String(i)),
    inst: ["own", "bell", "bell2", "droplet", "pad", "piano", "reed", "weird", "pure", "pluck"],
    touch: ["chord", "strum", "arpeggio"],
    order: ["walk", "inward", "count", "phrase"]
};

export const MAX_PHRASE = 32;
export const MAX_NAME = 24;

export function parsePhrase(text, n) {
    return text
        .split("-")
        .map(Number)
        .filter((m) => Number.isInteger(m) && m > 0 && m < 1 << n)
        .slice(0, MAX_PHRASE);
}

export function parseNames(text, n) {
    return text.split(",").slice(0, n).map((s) => s.trim().slice(0, MAX_NAME));
}

export function readState(search, ids) {
    const query = new URLSearchParams(search);
    const state = { ...DEFAULTS };
    for (const key of Object.keys(DEFAULTS)) {
        const value = query.get(key);
        if (value === null) continue;
        if (key === "d") {
            if (ids.includes(value)) state.d = value;
        } else if (key === "bpm") {
            const bpm = Number(value);
            if (bpm >= 40 && bpm <= 300) state.bpm = String(Math.round(bpm / 5) * 5);
        } else if (key === "phrase") {
            if (/^\d+(-\d+)*$/.test(value)) state.phrase = parsePhrase(value, LETTERS.length).join("-");
        } else if (key === "names") {
            state.names = value.split(",").slice(0, LETTERS.length).map((s) => s.slice(0, MAX_NAME)).join(",");
        } else if (CHOICES[key].includes(value)) {
            state[key] = value;
        }
    }
    return state;
}

export function writeState(state) {
    const query = new URLSearchParams();
    for (const key of Object.keys(DEFAULTS)) {
        if (state[key] !== DEFAULTS[key]) query.set(key, state[key]);
    }
    const text = query.toString();
    return text ? `?${text}` : "";
}
