// Which note belongs to which set. Everything is in cents above C.
//
// The sounds are Shepard tones: each note is played in all octaves at once, so
// it has a pitch class but no clear octave. A chord therefore depends only on
// the sets, not on the order in which a scale runs up.

export const NOTE_NAMES = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];

// In seven-note scales the notes are handed out in this order of degrees, so
// that few sets already sound like a chord: root, fifth, third, seventh, ninth,
// fourth, sixth. An eighth set gets the passing note given with the scale, and
// further sets get the semitones that are left, from the bottom up.
const DEGREE_ORDER = [0, 4, 2, 6, 1, 3, 5];

function fromSeven(degrees, passing) {
    return (n) => {
        const picked = DEGREE_ORDER.slice(0, Math.min(n, 7)).map((d) => degrees[d]);
        if (n > 7) picked.push(passing);
        for (let s = 0; picked.length < n; s++) if (!picked.includes(s)) picked.push(s);
        return picked.sort((a, b) => a - b).map((s) => s * 100);
    };
}

// n equal steps of the octave.
const equal = (n) => Array.from({ length: n }, (_, k) => (1200 * k) / n);

// The fitted scale keeps the notes of the original venn7 for five and seven sets.
const FITTED = {
    2: [0, 7],
    3: [0, 3, 7],
    4: [0, 3, 7, 10],
    5: [0, 3, 5, 7, 10],
    6: [0, 2, 3, 5, 7, 10],
    7: [0, 2, 3, 5, 7, 8, 10],
    8: [0, 2, 3, 5, 6, 8, 9, 11]
};

const HARMONIC_ORDER = [8, 12, 10, 14, 9, 11, 13, 15, 17, 19, 21];

export const SCALES = {
    fitted: (n) => FITTED[n]?.map((s) => s * 100) ?? equal(n),
    minor: fromSeven([0, 2, 3, 5, 7, 8, 10], 11),
    major: fromSeven([0, 2, 4, 5, 7, 9, 11], 8),
    hungarian: fromSeven([0, 2, 3, 6, 7, 8, 11], 5),
    // n equal steps. Turning a symmetric diagram by one step then moves every
    // chord by exactly one step.
    equal,
    // Overtones 8 to 15, then 17, 19 and 21, moved into one octave.
    harmonic: (n) =>
        HARMONIC_ORDER.slice(0, n)
            .map((h) => 1200 * (Math.log2(h / 8) % 1))
            .sort((a, b) => a - b),
    chromatic: (n) => Array.from({ length: n }, (_, k) => k * 100)
};

export function setNotes(scale, n, root = 0) {
    return SCALES[scale](n).map((cents) => (cents + root * 100) % 1200);
}

export function noteName(cents) {
    const nearest = Math.round(cents / 100);
    const off = Math.round(cents - nearest * 100);
    const name = NOTE_NAMES[((nearest % 12) + 12) % 12];
    if (off === 0) return name;
    return `${name}${off > 0 ? "+" : "−"}${Math.abs(off)}`;
}

// The sample sets hold seven recorded pitch classes. Any other pitch is played
// by the nearest one at a slightly different speed. Because Shepard tones have
// no octave, the distance is measured around the circle of pitch classes.
export const SAMPLED = [0, 2, 3, 5, 7, 8, 10];

export function nearestSample(cents) {
    let best = null;
    for (const semitone of SAMPLED) {
        let shift = (((cents - semitone * 100) % 1200) + 1200) % 1200;
        if (shift > 600) shift -= 1200;
        if (!best || Math.abs(shift) < Math.abs(best.shift)) best = { semitone, shift };
    }
    return { semitone: best.semitone, rate: 2 ** (best.shift / 1200) };
}

// Orders in which a diagram can be played through.
export function playOrder(kind, data) {
    const all = [];
    for (let m = 1; m < 1 << data.n; m++) if (data.regions[m]) all.push(m);
    if (kind === "walk" && data.walk) return data.walk;
    if (kind === "count") return all;
    const weigh = (m) => {
        let w = 0;
        for (let k = m; k; k &= k - 1) w++;
        return w;
    };
    const angle = (m) => {
        const [x, y] = data.spots[m];
        return (Math.atan2(x, -y) + 2 * Math.PI) % (2 * Math.PI);
    };
    return all.sort((a, b) => weigh(a) - weigh(b) || angle(a) - angle(b));
}
