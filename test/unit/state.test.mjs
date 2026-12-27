import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getLanguage, setLanguage, t, TEXT } from "../../app/js/i18n.js";
import { regionOfMessage } from "../../app/js/midi.js";
import { countAreas } from "../../app/js/raster-check.js";
import { binary, includes, letters, weight } from "../../app/js/sets.js";
import { CHOICES, DEFAULTS, MAX_PHRASE, parseNames, parsePhrase, readState, writeState } from "../../app/js/state.js";

const catalogue = JSON.parse(readFileSync(new URL("../../app/data/catalogue.json", import.meta.url)));
const ids = catalogue.diagrams.map((e) => e.id);

test("regions as letters, digits and weights", () => {
    assert.equal(letters(0b101, 3), "AC");
    assert.equal(binary(0b001, 3), "100");
    assert.equal(weight(255), 8);
    assert.ok(includes(0b111, 0b101));
    assert.ok(!includes(0b011, 0b101));
});

test("a shared link restores every setting", () => {
    const state = { ...DEFAULTS, d: "venn-4-set", design: "glass", pal: "clear", mode: "dark", names: "Cats,Dogs & co", phrase: "1-3-7", bpm: "90" };
    assert.deepEqual(readState(writeState(state), ids), state);
    assert.equal(writeState(DEFAULTS), "");
});

test("bad links fall back to the defaults", () => {
    const query = "?d=../../etc/passwd&design=x&pal=__proto__&bpm=9999&phrase=1-<b>&root=12&label=constructor";
    assert.deepEqual(readState(query, ids), DEFAULTS);
});

test("phrases and names are limited", () => {
    assert.deepEqual(parsePhrase("0-3-9-7", 3), [3, 7]);
    assert.equal(parsePhrase(Array(99).fill(1).join("-"), 3).length, MAX_PHRASE);
    assert.equal(parseNames("x".repeat(99), 2)[0].length, 24);
    assert.equal(parseNames("a,b,c", 2).length, 2);
});

test("MIDI messages", () => {
    assert.deepEqual(regionOfMessage([0x90, 5, 127]), { region: 5, on: true, velocity: 1 });
    assert.equal(regionOfMessage([0x91, 2, 64]).region, 130);
    // Eleven sets use all sixteen channels; the last one ends at the last region.
    assert.equal(regionOfMessage([0x90, 5, 64], 11).region, 5);
    assert.equal(regionOfMessage([0x92, 0, 64], 11).region, 256);
    assert.equal(regionOfMessage([0x9f, 127, 64], 11).region, 2047);
    // With fewer sets the other channels still work like channel 1.
    assert.equal(regionOfMessage([0x99, 5, 64], 7).region, 5);
    assert.equal(regionOfMessage([0x90, 5, 0]).on, false);
    assert.equal(regionOfMessage([0x80, 5, 64]).on, false);
    assert.equal(regionOfMessage([0xb0, 1, 64]), null);
});

test("counting connected areas", () => {
    const pixels = Uint8Array.from([1, 0, 1, 1, 0, 2, 1, 0, 2]);
    const areas = countAreas(pixels, 3, 3, 1);
    assert.equal(areas.get(1), 2);
    assert.equal(areas.get(2), 1);
    assert.equal(countAreas(pixels, 3, 3, 3).has(2), false);
    // A line of single pixels is not a region, a square is.
    const line = Uint8Array.from([1, 1, 1, 0, 2, 2, 0, 2, 2]);
    assert.deepEqual([...countAreas(line, 3, 3, 1, true)], [[2, 1]]);
});

test("both languages have the same texts and placeholders", () => {
    assert.deepEqual(Object.keys(TEXT.hu), Object.keys(TEXT.en));
    const holes = (s) => [...s.matchAll(/\{\w+\}/g)].map(String).sort();
    for (const key of Object.keys(TEXT.en)) assert.deepEqual(holes(TEXT.hu[key]), holes(TEXT.en[key]), key);
    setLanguage("hu");
    assert.equal(t("ofTotal", { k: 1, total: 2 }), "1 / 2");
    setLanguage("xx");
    assert.equal(getLanguage(), "en");
});

test("every choice and every key in the page has a text", () => {
    const prefix = { design: "design_", pal: "pal_", mode: "mode_", label: "label_", scale: "scale_", inst: "inst_", touch: "touch_", order: "order_" };
    for (const [key, start] of Object.entries(prefix)) {
        for (const value of CHOICES[key]) assert.ok(TEXT.en[start + value], start + value);
    }
    const page = readFileSync(new URL("../../app/index.html", import.meta.url), "utf8");
    for (const [, key] of page.matchAll(/data-(?:t|label|placeholder)="(\w+)"/g)) assert.ok(TEXT.en[key], key);
});

test("no text is left over", () => {
    const code = ["main", "science", "midi", "stage"]
        .map((name) => readFileSync(new URL(`../../app/js/${name}.js`, import.meta.url), "utf8")).join("")
        + readFileSync(new URL("../../app/index.html", import.meta.url), "utf8");
    const built = /^(design|designInfo|pal|mode|label|scale|scaleInfo|inst|touch|order|kind|origin|status|family)_/;
    for (const key of Object.keys(TEXT.en)) assert.ok(built.test(key) || code.includes(`"${key}"`), key);
});

test("every diagram has a complete entry", () => {
    for (const e of catalogue.diagrams) {
        for (const language of ["en", "hu"]) {
            assert.ok(e.title[language] && e.text[language], e.id);
            if (e.note) assert.ok(e.note[language]);
        }
        assert.ok(e.refs.length > 0, e.id);
        for (const ref of e.refs) assert.match(catalogue.references[ref].url, /^https:\/\//);
        assert.ok(["verified", "partial", "unverified"].includes(e.origin));
        if (e.origin !== "verified") assert.ok(e.note, `${e.id} must say what is not verified`);
    }
});
