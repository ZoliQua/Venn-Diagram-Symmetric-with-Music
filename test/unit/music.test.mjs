import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { nearestSample, noteName, playOrder, SAMPLED, SCALES, setNotes } from "../../app/js/music.js";
import { weight } from "../../app/js/sets.js";

const app = new URL("../../app/", import.meta.url);
const read = (path) => JSON.parse(readFileSync(new URL(path, app)));
const catalogue = read("data/catalogue.json");

test("every scale gives every set its own pitch class", () => {
    for (const [name, make] of Object.entries(SCALES)) {
        for (let n = 2; n <= 11; n++) {
            const notes = make(n);
            assert.equal(notes.length, n, `${name} ${n}`);
            assert.equal(new Set(notes.map((c) => Math.round(c) % 1200)).size, n, `${name} ${n}`);
            assert.ok(notes.every((c, i) => c >= 0 && c < 1200 && (i === 0 || c > notes[i - 1])), `${name} ${n}`);
        }
    }
});

test("five and seven sets keep the notes of the original venn7", () => {
    assert.deepEqual(setNotes("fitted", 7).map((c) => c / 100), [0, 2, 3, 5, 7, 8, 10]);
    assert.deepEqual(setNotes("fitted", 5).map((c) => c / 100), [0, 3, 5, 7, 10]);
});

test("eleven sets", () => {
    // Equal steps: turning the diagram by one curve moves every chord by one step.
    assert.deepEqual(setNotes("fitted", 11), setNotes("equal", 11));
    // Up to eight sets nothing has changed.
    assert.deepEqual(setNotes("major", 8), [0, 200, 400, 500, 700, 800, 900, 1100]);
    assert.deepEqual(setNotes("harmonic", 8).map(Math.round), [0, 204, 386, 551, 702, 841, 969, 1088]);
});

test("a root note moves all notes and wraps around the octave", () => {
    assert.deepEqual(setNotes("fitted", 3, 7), [700, 1000, 200]);
});

test("note names show the distance from equal temperament", () => {
    assert.equal(noteName(300), "E♭");
    assert.equal(noteName(386.3), "E−14");
    assert.equal(noteName(171.4), "D−29");
    assert.equal(noteName(1190), "C−10");
});

test("the nearest recording is at most a semitone away and gives the right pitch", () => {
    for (let cents = 0; cents < 1200; cents += 7) {
        const { semitone, rate } = nearestSample(cents);
        const shift = 1200 * Math.log2(rate);
        assert.ok(Math.abs(shift) <= 100.001, `${cents}`);
        const error = (((semitone * 100 + shift - cents) % 1200) + 1800) % 1200 - 600;
        assert.ok(Math.abs(error) < 1e-6, `${cents}`);
    }
    for (const s of SAMPLED) assert.equal(nearestSample(s * 100).rate, 1);
});

test("all recordings are in the repository", () => {
    for (const name of ["bell", "bell2", "droplet", "pad", "piano", "reed", "weird"]) {
        for (const s of SAMPLED) {
            const file = new URL(`sounds/${name}/note_${s}.mp3`, app);
            assert.ok(existsSync(file));
            assert.ok(readFileSync(file).length > 1000, `${name} ${s} is only a git-lfs pointer`);
        }
    }
});

test("every diagram can be played from start to end", () => {
    for (const entry of catalogue.diagrams) {
        const data = read(`data/diagrams/${entry.id}.json`);
        for (const kind of ["walk", "inward", "count"]) {
            const order = playOrder(kind, data);
            assert.equal(order.length, entry.check.presentRegions, `${entry.id} ${kind}`);
            assert.equal(new Set(order).size, order.length);
            assert.ok(order.every((m) => data.regions[m]));
        }
        if (data.walk) {
            for (let i = 1; i < data.walk.length; i++) {
                assert.equal(weight(data.walk[i] ^ data.walk[i - 1]), 1, `${entry.id} step ${i}`);
            }
        }
    }
});
