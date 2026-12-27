import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { contrast, hexToRgb, makeScheme, mix, ownScheme, PALETTES, rgbToHex, sampleRamp, toOklab, fromOklab } from "../../app/js/palette.js";

const catalogue = JSON.parse(readFileSync(new URL("../../app/data/catalogue.json", import.meta.url)));
const distance = (a, b) => Math.hypot(...toOklab(a).map((v, i) => v - toOklab(b)[i]));

test("OKLab conversion is reversible", () => {
    for (const hex of ["#000000", "#ffffff", "#e69f00", "#47416c", "#12302a"]) {
        assert.ok(distance(hex, fromOklab(toOklab(hex))) < 0.004);
    }
    assert.equal(mix("#123456", "#abcdef", 0), "#123456");
});

test("text and controls are readable in every palette and mode", () => {
    const sources = [...Object.values(PALETTES), ...catalogue.diagrams.map(ownScheme)];
    for (const source of sources) {
        for (const mode of ["own", "light", "dark"]) {
            for (const n of [2, 5, 8, 11]) {
                const s = makeScheme(source, n, mode);
                for (const ground of [s.page, s.panel]) {
                    assert.ok(contrast(s.text, ground) >= 7, `text ${s.text} on ${ground}`);
                    assert.ok(contrast(s.soft, ground) >= 4.5, `soft ${s.soft} on ${ground}`);
                    assert.ok(contrast(s.accent, ground) >= 4.5, `accent ${s.accent} on ${ground}`);
                    assert.ok(contrast(s.control, ground) >= 3, `control ${s.control} on ${ground}`);
                }
                for (const line of s.lines) assert.ok(contrast(line, s.page) >= 3, `line ${line} on ${s.page}`);
                assert.equal(s.regions.length, n + 1);
                assert.equal(s.sets.length, n);
            }
        }
    }
});

test("the original colours are unchanged for seven sets", () => {
    const victoria = catalogue.diagrams.find((e) => e.id === "victoria");
    assert.deepEqual(makeScheme(ownScheme(victoria), 7).regions,
        ["#ebdfe4", "#dbc4d1", "#cca9c3", "#bb8db9", "#a177aa", "#826495", "#655280", "#47416c"]);
});

test("eleven sets have eleven colours", () => {
    for (const [name, palette] of Object.entries(PALETTES)) {
        for (const mode of ["light", "dark"]) {
            const { lines } = makeScheme(palette, 11, mode);
            for (let i = 0; i < 11; i++) {
                for (let j = 0; j < i; j++) {
                    assert.ok(distance(lines[i], lines[j]) > 0.02, `${name} ${mode}: ${i} and ${j}`);
                }
            }
        }
    }
});

// Machado, Oliveira and Fernandes 2009, severity 1.0, applied to linear RGB.
const DEFICIENCY = {
    protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
    deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
    tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]]
};
const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function seenAs(hex, matrix) {
    const rgb = hexToRgb(hex).map(linear);
    return rgbToHex(matrix.map((row) => gamma(Math.min(1, Math.max(0, row.reduce((s, k, i) => s + k * rgb[i], 0))))));
}

test("the colour-blind safe palette keeps its steps apart", () => {
    const { ramp } = PALETTES.clear;
    for (const [name, matrix] of Object.entries(DEFICIENCY)) {
        for (const n of [3, 5, 8, 11]) {
            const steps = sampleRamp(ramp, n + 1).map((c) => seenAs(c, matrix));
            for (let i = 1; i < steps.length; i++) {
                assert.ok(distance(steps[i], steps[i - 1]) > (n > 8 ? 0.03 : 0.05), `${name}: depth ${i} of ${n}`);
            }
        }
        for (const mode of ["light", "dark"]) {
            const { sets } = makeScheme(PALETTES.clear, 8, mode);
            for (let i = 0; i < 8; i++) {
                for (let j = 0; j < i; j++) {
                    assert.ok(distance(seenAs(sets[i], matrix), seenAs(sets[j], matrix)) > 0.05, `${name} ${mode}: sets ${i} and ${j}`);
                }
            }
        }
    }
});
