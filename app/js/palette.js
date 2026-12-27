// Colours are worked out in OKLab, where equal steps look equally large.

const clamp = (v) => Math.min(1, Math.max(0, v));
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

export function hexToRgb(hex) {
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
}

export function rgbToHex(rgb) {
    return "#" + rgb.map((c) => Math.round(clamp(c) * 255).toString(16).padStart(2, "0")).join("");
}

export function toOklab(hex) {
    const [r, g, b] = hexToRgb(hex).map(toLinear);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
    ];
}

export function fromOklab([L, a, b]) {
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return rgbToHex(
        [
            4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
        ].map((c) => toGamma(clamp(c)))
    );
}

export function mix(hexA, hexB, t) {
    const a = toOklab(hexA);
    const b = toOklab(hexB);
    return fromOklab(a.map((v, i) => v + (b[i] - v) * t));
}

export function average(hexes) {
    const sum = [0, 0, 0];
    for (const hex of hexes) toOklab(hex).forEach((v, i) => (sum[i] += v / hexes.length));
    return fromOklab(sum);
}

export function luminance(hex) {
    const [r, g, b] = hexToRgb(hex).map(toLinear);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

export function sampleRamp(stops, steps) {
    return Array.from({ length: steps }, (_, i) => {
        const at = steps === 1 ? 0 : (i / (steps - 1)) * (stops.length - 1);
        const k = Math.min(Math.floor(at), stops.length - 2);
        return at === k ? stops[k] : mix(stops[k], stops[k + 1], at - k);
    });
}

// Eleven set colours around the colour circle. Neighbouring sets are placed far
// apart and alternate between two lightness levels.
function wheel(start, chroma) {
    return Array.from({ length: 11 }, (_, i) => {
        // The last three stand between the first eight, and are lighter or darker.
        const hue = ((start + i * 135 + (i > 7 ? 22.5 : 0)) * Math.PI) / 180;
        const light = i > 7 ? [0.84, 0.44, 0.64][i - 8] : i % 2 ? 0.56 : 0.72;
        return fromOklab([light, chroma * Math.cos(hue), chroma * Math.sin(hue)]);
    });
}

// Ramps run from the page background (outside all sets) to the centre region.
export const PALETTES = {
    rose: { ramp: ["#fbeff3", "#e58fb0", "#7a2e6b", "#2b1038"], sets: wheel(0, 0.15) },
    lagoon: { ramp: ["#eaf6f4", "#6fc0bd", "#23698c", "#0f2a4a"], sets: wheel(200, 0.12) },
    ember: { ramp: ["#fff1dc", "#f5a54a", "#b83a2e", "#3a0d1e"], sets: wheel(45, 0.16) },
    moss: { ramp: ["#f1f5e4", "#a9c36a", "#3f7a4e", "#12302a"], sets: wheel(120, 0.13) },
    iris: { ramp: ["#f0eefb", "#a79be8", "#5a43b0", "#1e1550"], sets: wheel(290, 0.15) },
    graphite: { ramp: ["#f5f6f7", "#a4a9b0", "#565c66", "#14171c"], sets: wheel(250, 0.03) },
    // Blue to yellow with steadily changing lightness, and the seven set
    // colours of Okabe and Ito with a brown for the eighth set. Both stay readable
    // without red-green vision. Nobody can tell eleven colours apart that way, so
    // the last three only differ in lightness; the letters are the safe way.
    clear: {
        ramp: ["#fff9dc", "#e0cd62", "#7c7b78", "#2c4372", "#00204d"],
        sets: ["#e69f00", "#56b4e9", "#009e73", "#f0e442", "#0072b2", "#d55e00", "#cc79a7", "#6b3f1d", "#999999", "#c9e4ff", "#3b3b3b"]
    }
};

// The colours and instruments of the original venn7, computed once with HSLuv.
export const ORIGINAL = {
    victoria: { sound: "bell", ramp: ["#ebdfe4", "#dbc4d1", "#cca9c3", "#bb8db9", "#a177aa", "#826495", "#655280", "#47416c"] },
    adelaide: { sound: "pad", ramp: ["#1f1a1e", "#332b32", "#4b3c46", "#654d5b", "#825f70", "#a27083", "#b98795", "#c9a1a8"] },
    massey: { sound: "weird", ramp: ["#ece2c7", "#dbc8ac", "#c5af9b", "#af9789", "#9a8078", "#846a66", "#6e5455", "#524346"] },
    manawatu: { sound: "reed", ramp: ["#181d15", "#2c3227", "#43493c", "#5b6052", "#74796a", "#8f9284", "#aaac9f", "#c6c7bc"] },
    palmerston_north: { sound: "droplet", ramp: ["#d8e5e8", "#bbcdd5", "#a4b5c2", "#8f9dad", "#7b869b", "#696e8c", "#5b5779", "#4c425b"] },
    hamilton: { sound: "piano", ramp: ["#2a161a", "#472228", "#6a2d32", "#8f3836", "#ac4b3d", "#c95f40", "#e7743f", "#f99057"] },
    5: { sound: "bell2", ramp: ["#e3f5ea", "#afd3d4", "#96aac4", "#9a7bab", "#88576e", "#58423a"] }
};

// Diagrams that share a family but not its look.
const OWN = {
    "venn-11-set-newroz": { palette: "rose", sound: "bell" }
};

const TURNS = [
    { palette: "rose", sound: "bell" },
    { palette: "lagoon", sound: "pad" },
    { palette: "ember", sound: "piano" },
    { palette: "moss", sound: "droplet" },
    { palette: "iris", sound: "bell2" }
];

const FAMILY = {
    classic: { palette: "rose", sound: "bell2" },
    edwards: { palette: "lagoon", sound: "droplet" },
    rectangles: { palette: "ember", sound: "piano" },
    euler: { palette: "graphite", sound: "reed" },
    polygons: { palette: "moss", sound: "pluck" },
    other: { palette: "iris", sound: "pad" }
};

// What "the diagram's own" colours and sound mean for one catalogue entry.
export function ownScheme(entry) {
    const base = entry.id in ORIGINAL
        ? entry.id
        : entry.id.replace(/^venn-7[ce]-set-/, "").replace("-", "_");
    if (base in ORIGINAL) return { ...ORIGINAL[base], sets: wheel(20, 0.14) };
    // The seventeen numbered diagrams take turns with the palettes and sounds.
    const number = Number(entry.id.match(/^venn-7s(\d+)-/)?.[1] ?? 0);
    const family = number ? TURNS[number % TURNS.length] : OWN[entry.id] ?? FAMILY[entry.family] ?? { palette: "rose", sound: "pad" };
    return { ...PALETTES[family.palette], sound: family.sound };
}

function readable(colour, background, towards, ratio) {
    let result = colour;
    for (let t = 0; contrast(result, background) < ratio && t <= 1; t += 0.05) {
        result = mix(colour, towards, t);
    }
    return result;
}

// Everything the page needs, from a ramp, set colours and the wanted mode.
export function makeScheme({ ramp, sets }, n, mode = "own") {
    const startsLight = luminance(ramp[0]) > luminance(ramp[ramp.length - 1]);
    const light = mode === "own" ? startsLight : mode === "light";
    const stops = light === startsLight ? ramp : [...ramp].reverse();
    const regions = sampleRamp(stops, n + 1);
    const page = regions[0];
    const ink = light ? "#000000" : "#ffffff";
    const text = readable(mix(stops[stops.length - 1], ink, 0.45), page, ink, 9);
    // The panel is a little closer to the text than the page, so contrast is
    // measured against the panel.
    const panel = mix(page, text, light ? 0.05 : 0.07);
    return {
        light,
        regions,
        sets: sets.slice(0, n).map((c) => readable(c, page, ink, 1.6)),
        // The same colours for thin lines, which need more contrast.
        lines: sets.slice(0, n).map((c) => readable(c, page, ink, 3)),
        page,
        text,
        soft: readable(mix(text, page, 0.3), panel, ink, 5),
        panel,
        line: mix(page, text, 0.24),
        control: readable(mix(page, text, 0.4), panel, ink, 3.1),
        accent: readable(mix(stops[stops.length - 1], sets[0], 0.45), panel, ink, 4.6)
    };
}
