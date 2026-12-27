import { Player } from "./audio.js";
import { download, pngBlob, svgText } from "./export.js";
import { getLanguage, setLanguage, t, TEXT } from "./i18n.js";
import { MidiInput } from "./midi.js";
import { NOTE_NAMES, noteName, playOrder, setNotes } from "./music.js";
import { makeScheme, ownScheme, PALETTES, sampleRamp } from "./palette.js";
import { buildScience } from "./science.js";
import { LETTERS, members } from "./sets.js";
import { MAX_ZOOM, Stage } from "./stage.js";
import { CHOICES, MAX_NAME, MAX_PHRASE, parseNames, parsePhrase, readState, writeState } from "./state.js";

const $ = (id) => document.getElementById(id);
const SVG = "http://www.w3.org/2000/svg";

let catalogue;
let state;
let entry;
let data = null;
let scheme;
let notes = [];
let names = [];
let chosen = 0;
let built = false; // chosen with the set keys, not by clicking the region
let hovered = 0;
let sounding = 0;
let soundingTimer = 0;
let tour = null;
let recording = null;
let before = null; // what was chosen before the last press
let loadTurn = 0;
let wanted = null; // the diagram asked for last, shown or still loading
let message = [null]; // the current notice, kept for a change of language
let urlTimer = 0;
let zoomTimer = 0;
const cache = new Map();
const player = new Player();

/* Storage can be blocked; the page works without it. */
function remember(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch { /* private window */ }
}
function recall(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

const setName = (i) => names[i] || LETTERS[i];
const instrument = () => (state.inst === "own" ? ownScheme(entry).sound : state.inst);

/* ---------- settings ---------- */

function change(patch) {
    Object.assign(state, patch);
    // A slider changes many times a second, and Safari limits these calls.
    clearTimeout(urlTimer);
    urlTimer = setTimeout(writeUrl, 200);
}

function writeUrl() {
    clearTimeout(urlTimer);
    if (!data) return;
    try {
        history.replaceState(null, "", location.pathname + writeState(state));
    } catch { /* The page works without it; the next change tries again. */ }
}

// Rebuild a group of controls without losing the keyboard focus in it.
function keepFocus(box, build) {
    const at = [...box.children].indexOf(document.activeElement);
    build();
    if (at >= 0) box.children[Math.min(at, box.children.length - 1)]?.focus();
}

function notice(key, values, retry) {
    message = [key, values, retry];
    $("notice").hidden = !key;
    $("notice-text").textContent = key ? t(key, values) : "";
    $("retry").hidden = !retry;
    $("retry").onclick = retry ?? null;
}

/* ---------- diagram ---------- */

function fetchDiagram(id) {
    if (!cache.has(id)) {
        const job = fetch(`data/diagrams/${encodeURIComponent(id)}.json`).then((r) => {
            if (!r.ok) throw new Error(`${id}: ${r.status}`);
            return r.json();
        });
        job.catch(() => cache.delete(id));
        cache.set(id, job);
    }
    return cache.get(id);
}

async function show(id) {
    const turn = ++loadTurn;
    wanted = id;
    stopTour();
    stopRecording();
    player.stop();
    const slow = setTimeout(() => turn === loadTurn && notice("loading"), 250);
    let loaded;
    try {
        loaded = await fetchDiagram(id);
    } catch {
        clearTimeout(slow);
        if (turn !== loadTurn) return;
        wanted = entry?.id ?? id;
        notice("loadFailed", {}, () => show(id));
        return;
    }
    clearTimeout(slow);
    if (turn !== loadTurn) return;
    notice(null);
    entry = catalogue.diagrams.find((e) => e.id === id);
    data = loaded;
    chosen = hovered = sounding = 0;
    change({ d: id });
    for (const node of document.querySelectorAll("[data-needs]")) node.disabled = false;
    stage.load(data);
    refresh();
    whenIdle(warmUp);
    // Have the neighbours ready for the arrow keys.
    for (const step of [1, -1]) fetchDiagram(neighbour(step)).catch(() => {});
}

function neighbour(step) {
    const list = catalogue.diagrams;
    const at = list.findIndex((e) => e.id === (wanted ?? state.d));
    return list[(at + step + list.length) % list.length].id;
}

// Download the sounds after the picture is there, and not on metered lines.
function whenIdle(job) {
    if (navigator.connection?.saveData) return;
    if ("requestIdleCallback" in window) requestIdleCallback(job, { timeout: 2000 });
    else setTimeout(job, 300);
}

function warmUp() {
    const name = instrument();
    player.load(name).catch(() => {
        if (name === instrument()) notice("soundFailed", {}, () => { notice(null); warmUp(); });
    });
}

/* ---------- drawing the page ---------- */

function refresh() {
    const n = data.n;
    names = parseNames(state.names, n);
    notes = setNotes(state.scale, n, Number(state.root));
    const own = ownScheme(entry);
    scheme = makeScheme(state.pal === "own" ? own : PALETTES[state.pal], n, state.mode);

    const root = document.documentElement;
    for (const key of ["page", "panel", "text", "soft", "line", "control", "accent"]) {
        root.style.setProperty(`--${key}`, scheme[key]);
    }
    root.style.colorScheme = scheme.light ? "light" : "dark";

    const title = entry.title[getLanguage()];
    document.title = t("docTitle", { name: title });
    $("name").textContent = title;
    const total = catalogue.diagrams.length;
    const at = catalogue.diagrams.indexOf(entry) + 1;
    $("subtitle").textContent =
        `${t("subtitle", { n, r: entry.check.presentRegions })} (${t("position", { i: at, total })})`;
    $("stage-title").textContent = t("stageTitle", { name: title, r: entry.check.presentRegions });

    stage.paint(scheme, state.design);
    stage.write(state.label, notes.map(noteName));
    keepFocus($("keys"), buildKeys);
    buildLook(own);
    buildSound();
    buildScience($("panel-science"), entry, data, catalogue, showTwin);
    markCurrent();
    update();
}

// The buttons that lead to a twin are replaced, so the focus moves to the title.
async function showTwin(id) {
    await show(id);
    $("panel-science").querySelector("h2")?.focus();
}

function buildKeys() {
    const keys = $("keys");
    keys.classList.toggle("many", data.n > 8);
    keys.replaceChildren(
        ...notes.map((cents, i) => {
            const button = document.createElement("button");
            button.type = "button";
            button.style.setProperty("--key", scheme.lines[i]);
            const name = document.createElement("b");
            name.textContent = setName(i);
            const note = document.createElement("small");
            note.textContent = noteName(cents);
            const pause = document.createElement("span");
            pause.className = "hidden-text";
            pause.textContent = ", ";
            button.append(name, pause, note);
            button.addEventListener("click", () => toggleSet(i));
            return button;
        })
    );
}

// Light up what is chosen, hovered or sounding, in rising order of importance.
function update() {
    const region = sounding || hovered || chosen;
    stage.light({ region, sets: region, filter: built && !sounding && !hovered ? chosen : 0 });
    [...$("keys").children].forEach((key, i) => {
        key.setAttribute("aria-pressed", String(Boolean(chosen & (1 << i))));
        key.classList.toggle("sounding", Boolean(sounding & (1 << i)));
    });
    $("play-region").disabled = !chosen || !data.regions[chosen];
    $("clear").disabled = !chosen;
    describe(region);
}

function describe(region) {
    const readout = $("readout");
    if (!region) {
        readout.textContent = t("pickHint");
        return;
    }
    const inside = members(region, data.n);
    const outside = members(((1 << data.n) - 1) ^ region, data.n);
    const main = document.createElement("strong");
    main.textContent = t("inSets", {
        in: inside.map(setName).join(", "),
        notes: inside.map((i) => noteName(notes[i])).join(", ")
    });
    const rest = document.createElement("span");
    const pieces = entry.check.split[region];
    rest.textContent = !data.regions[region]
        ? t("regionMissing")
        : [
            outside.length ? t("notInSets", { out: outside.map(setName).join(", ") }) : t("inAll"),
            pieces ? t("regionSplit", { k: pieces }) : ""
        ].filter(Boolean).join(". ");
    readout.replaceChildren(main, rest);
}

/* ---------- playing ---------- */

async function sound(region, { velocity = 1, hold = 900 } = {}) {
    if (!data?.regions[region]) return;
    const inside = members(region, data.n);
    sounding = region;
    clearTimeout(soundingTimer);
    if (hold) soundingTimer = setTimeout(silent, hold);
    update();
    if (recording) {
        recording.push(region);
        if (recording.length >= MAX_PHRASE) stopRecording();
        else phraseInfo();
    }
    const spread = { chord: 0, strum: 0.05, arpeggio: 0.14 }[state.touch];
    try {
        await player.play(inside.map((i) => notes[i]), { instrument: instrument(), spread, velocity });
    } catch {
        notice("soundFailed", {}, () => { notice(null); warmUp(); });
    }
}

function silent() {
    sounding = 0;
    if (data) update();
}

function press(region) {
    before = { chosen, built, tour };
    stopTour();
    chosen = region;
    built = false;
    sound(region);
}

// The press was the first finger of a pinch: take it back.
function unpress() {
    if (recording?.at(-1) === chosen) {
        recording.pop();
        phraseInfo();
    }
    player.stop();
    if (before) ({ chosen, built } = before);
    clearTimeout(soundingTimer);
    silent();
    if (before?.tour) runTour(before.tour.order, before.tour.at);
    before = null;
}

function toggleSet(i) {
    if (!data || i >= data.n) return;
    stopTour();
    chosen ^= 1 << i;
    built = true;
    sounding = 0;
    if (chosen & (1 << i)) {
        player.play([notes[i]], { instrument: instrument() })
            .catch(() => notice("soundFailed", {}, () => { notice(null); warmUp(); }));
    }
    stage.reveal(chosen);
    update();
}

function stepRegion(step) {
    const order = playOrder(state.order === "phrase" ? "walk" : state.order, data);
    const at = order.indexOf(chosen);
    press(order[at < 0 ? (step > 0 ? 0 : order.length - 1) : (at + step + order.length) % order.length]);
    stage.reveal(chosen);
}

// A phrase may contain regions that only another diagram has.
function phraseHere() {
    return parsePhrase(state.phrase, data.n).filter((m) => data.regions[m]);
}

function startTour() {
    stopRecording();
    const phrase = phraseHere();
    if (state.order === "phrase" && !phrase.length) {
        openTab("sound");
        $("phrase-info").textContent = t("phraseEmpty", { max: MAX_PHRASE });
        return;
    }
    chosen = 0;
    runTour(state.order === "phrase" ? phrase : playOrder(state.order, data), 0);
}

function runTour(order, at) {
    tour = { order, at };
    const beat = () => {
        const pause = 60000 / Number(state.bpm);
        sound(tour.order[tour.at], { hold: pause * 0.95 });
        tour.at++;
        if (tour.at < tour.order.length || state.order === "phrase") {
            tour.at %= tour.order.length;
            tour.timer = setTimeout(beat, pause);
        } else {
            tour.timer = setTimeout(() => stopTour(true), pause);
        }
    };
    tourButton();
    // Without this wait the first regions would be silent on a slow line. If
    // the sounds cannot be loaded, the tour starts anyway and says why.
    const mine = tour;
    const begin = () => tour === mine && beat();
    player.wake().catch(() => {});
    player.load(instrument()).then(begin, begin);
}

function stopTour(ringOn = false) {
    if (!tour) return;
    if (ringOn !== true) player.stop();
    clearTimeout(tour.timer);
    tour = null;
    silent();
    tourButton();
}

// How long one round takes, because 2047 regions are a long piece.
function tourInfo() {
    const order = state.order === "phrase" ? phraseHere() : playOrder(state.order, data);
    if (!order.length) return "";
    const seconds = Math.round((order.length * 60) / Number(state.bpm));
    const time = seconds < 100 ? t("seconds", { k: seconds }) : t("minutes", { k: Math.round(seconds / 60) });
    return t("tourLength", { r: order.length, time });
}

function orderInfo() {
    const about = state.order === "walk" ? t(data.walk ? "walkInfo" : "walkMissing") : "";
    $("order-info").textContent = [about, tourInfo()].filter(Boolean).join(" ");
}

function tourButton() {
    $("play-all").textContent = t(tour ? "stop" : "playAll");
    // Announcing every step of a tour would flood a screen reader.
    $("readout").setAttribute("aria-live", tour ? "off" : "polite");
}

function toggleRecording() {
    if (recording) {
        stopRecording();
        return;
    }
    stopTour();
    recording = [];
    recordButton();
}

function stopRecording() {
    if (!recording) return;
    if (recording.length) change({ phrase: recording.join("-"), order: "phrase" });
    recording = null;
    buildSound();
}

function recordButton() {
    $("record").setAttribute("aria-pressed", String(Boolean(recording)));
    $("record").textContent = t(recording ? "recording" : "record");
    phraseInfo();
}

function phraseInfo() {
    const count = recording ? recording.length : phraseHere().length;
    $("phrase-info").textContent = count || recording
        ? t("phraseCount", { k: count, max: MAX_PHRASE })
        : t("phraseEmpty", { max: MAX_PHRASE });
    $("phrase-clear").disabled = !count || Boolean(recording);
}

/* ---------- panels ---------- */

const TABS = ["diagrams", "science", "look", "sound"];

function openTab(name, focus = false) {
    for (const tab of TABS) {
        const on = tab === name;
        const button = $(`tab-${tab}`);
        button.setAttribute("aria-selected", String(on));
        button.tabIndex = on ? 0 : -1;
        $(`panel-${tab}`).hidden = !on;
        if (on && focus) button.focus();
    }
}

function radios(id, values, current, text, onPick, decorate) {
    const box = $(id).querySelector("div");
    box.replaceChildren(
        ...values.map((value) => {
            const label = document.createElement("label");
            const input = document.createElement("input");
            input.type = "radio";
            input.name = id;
            input.value = value;
            input.checked = value === current;
            input.addEventListener("change", () => {
                onPick(value);
                // The group may have been rebuilt; keep the keyboard focus in it.
                $(id).querySelector(`input[value="${value}"]`)?.focus();
            });
            const span = document.createElement("span");
            const extra = decorate?.(value);
            if (extra) span.append(extra);
            span.append(text(value));
            label.append(input, span);
            return label;
        })
    );
}

function options(id, values, current, text) {
    $(id).replaceChildren(
        ...values.map((value) => new Option(text(value), value, false, value === current))
    );
}

function buildLook(own) {
    const pick = (key) => (value) => {
        change({ [key]: value });
        refresh();
    };
    radios("design", CHOICES.design, state.design, (v) => t(`design_${v}`), pick("design"));
    $("design").querySelector("p").textContent = t(`designInfo_${state.design}`);
    radios("pal", CHOICES.pal, state.pal, (v) => t(`pal_${v}`), pick("pal"), (v) => {
        const canvas = document.createElement("canvas");
        canvas.width = 5;
        canvas.height = 1;
        const context = canvas.getContext("2d");
        sampleRamp((v === "own" ? own : PALETTES[v]).ramp, 5).forEach((colour, i) => {
            context.fillStyle = colour;
            context.fillRect(i, 0, 1, 1);
        });
        canvas.style.imageRendering = "pixelated";
        return canvas;
    });
    radios("mode", CHOICES.mode, state.mode, (v) => t(`mode_${v}`), pick("mode"));
    radios("label", CHOICES.label, state.label, (v) => t(`label_${v}`), pick("label"));
    $("names").querySelector("div").replaceChildren(
        ...Array.from({ length: data.n }, (_, i) => {
            const label = document.createElement("label");
            const input = document.createElement("input");
            input.type = "text";
            input.maxLength = MAX_NAME;
            input.value = names[i] ?? "";
            input.setAttribute("aria-label", t("nameOf", { letter: LETTERS[i] }));
            input.addEventListener("input", () => {
                const all = parseNames(state.names, LETTERS.length);
                while (all.length < LETTERS.length) all.push("");
                all[i] = input.value.replaceAll(",", " ").trim();
                change({ names: all.join(",").replace(/,+$/, "") });
                names = parseNames(state.names, data.n);
                buildKeys();
                update();
            });
            label.append(LETTERS[i], input);
            return label;
        })
    );
}

function buildSound() {
    const own = t("inst_own", { name: t(`inst_${ownScheme(entry).sound}`) });
    options("inst", CHOICES.inst, state.inst, (v) => (v === "own" ? own : t(`inst_${v}`)));
    options("scale", CHOICES.scale, state.scale, (v) => t(`scale_${v}`));
    options("root", CHOICES.root, state.root, (v) => NOTE_NAMES[v]);
    $("scale-info").textContent = t(`scaleInfo_${state.scale}`, { n: data.n });
    radios("touch", CHOICES.touch, state.touch, (v) => t(`touch_${v}`), (v) => change({ touch: v }));
    options("order", CHOICES.order, state.order, (v) => t(`order_${v}`));
    orderInfo();
    $("bpm").value = state.bpm;
    $("bpm-value").textContent = t("bpm", { bpm: state.bpm });
    recordButton();
}

function midiStatus() {
    $("midi").hidden = !midi.supported || Boolean(midi.access);
    $("midi-status").textContent = !midi.supported
        ? t("midiUnsupported")
        : midi.failed
            ? t("midiFailed")
            : !midi.access
                ? ""
                : midi.devices.length
                    ? t("midiOn", { names: midi.devices.join(", ") })
                    : t("midiNone");
}

/* ---------- gallery ---------- */

const plain = (text) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const filter = { sets: "all", kind: "all" };

function matches(e) {
    if (filter.sets !== "all" && e.n !== Number(filter.sets)) return false;
    const c = e.check;
    if (filter.kind === "symmetric" && !(c.rotation === e.n || c.turnRelabeling)) return false;
    if (filter.kind === "simple" && !c.simple) return false;
    if (filter.kind.startsWith("family_") && filter.kind !== `family_${e.family}`) return false;
    if (filter.kind === "failed" && (c.status === "venn" || c.status === "shared")) return false;
    const refs = e.refs.map((r) => catalogue.references[r].short).join(" ");
    const family = [TEXT.en, TEXT.hu].map((words) => words[`family_${e.family}`]).join(" ");
    const text = plain([e.id, e.title.en, e.title.hu, family, refs, e.year ?? ""].join(" "));
    return plain($("search").value).split(/\s+/).every((word) => text.includes(word));
}

function buildGallery() {
    radios("filter-sets", ["all", ...new Set(catalogue.diagrams.map((e) => String(e.n)).sort((a, b) => a - b))], filter.sets,
        (v) => (v === "all" ? t("all") : v), (v) => { filter.sets = v; listGallery(); });
    const families = [...new Set(catalogue.diagrams.map((e) => `family_${e.family}`))];
    options("filter-kind", ["all", "symmetric", "simple", "failed", ...families], filter.kind,
        (v) => t(v.startsWith("family_") ? v : `kind_${v}`));
    listGallery();
}

function listGallery() {
    const list = catalogue.diagrams.filter(matches);
    const star = catalogue.diagrams.find((e) => e.featured);
    const plainList = filter.sets === "all" && filter.kind === "all" && !$("search").value.trim();
    $("featured").replaceChildren(...(star && plainList ? [galleryButton(star, true)] : []));
    $("found").textContent = list.length ? t("found", { k: list.length }) : t("foundNone");
    $("gallery").replaceChildren(
        ...list.map((e) => {
            const item = document.createElement("li");
            item.append(galleryButton(e));
            return item;
        })
    );
    markCurrent();
}

function galleryButton(e, featured = false) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.id = e.id;
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "-52 -52 104 104");
    svg.setAttribute("aria-hidden", "true");
    if (e.n > 8) svg.classList.add("fine");
    for (const d of e.thumb) {
        const path = document.createElementNS(SVG, "path");
        path.setAttribute("d", d);
        svg.append(path);
    }
    const text = document.createElement("span");
    const title = document.createElement(featured ? "strong" : "span");
    title.textContent = e.title[getLanguage()];
    const small = document.createElement("small");
    small.textContent = t(featured ? "featured" : "subtitle", { n: e.n, r: e.check.presentRegions });
    text.append(title, small);
    button.append(svg, text);
    button.addEventListener("click", () => show(e.id));
    return button;
}

function markCurrent() {
    for (const button of document.querySelectorAll("#featured button, #gallery button")) {
        if (button.dataset.id === entry?.id) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
    }
}

/* ---------- saving ---------- */

async function save(kind) {
    if (!data) return;
    const status = $("save-status");
    const file = `${entry.id}-${state.design}.${kind}`;
    try {
        // Save the picture without a passing highlight, but keep a chosen region.
        stage.light({ region: chosen, sets: chosen, filter: built ? chosen : 0 });
        const text = stage.whole(() => svgText($("stage"), {
            title: entry.title[getLanguage()],
            credit: `${location.origin}${location.pathname}?d=${entry.id} – Venn Diagram Music, MIT licence`,
            page: scheme.page
        }));
        update();
        const blob = kind === "svg" ? new Blob([text], { type: "image/svg+xml" }) : await pngBlob(text);
        download(blob, file);
        status.textContent = t("saved", { file });
    } catch {
        status.textContent = t("saveFailed");
    }
}

async function copyLink() {
    writeUrl();
    try {
        await navigator.clipboard.writeText(location.href);
        $("save-status").textContent = t("copied");
    } catch {
        $("save-status").textContent = t("copyFailed");
    }
}

/* ---------- language ---------- */

function translate() {
    document.documentElement.lang = getLanguage();
    for (const node of document.querySelectorAll("[data-t]")) node.textContent = t(node.dataset.t);
    for (const node of document.querySelectorAll("[data-label]")) node.setAttribute("aria-label", t(node.dataset.label));
    for (const node of document.querySelectorAll("[data-placeholder]")) node.placeholder = t(node.dataset.placeholder);
    for (const node of document.querySelectorAll("[data-lang]")) {
        node.setAttribute("aria-pressed", String(node.dataset.lang === getLanguage()));
    }
    $("save-status").textContent = "";
    tourButton();
    midiStatus();
    zoomButtons(stage.view.k);
    notice(...message);
}

function pickLanguage(code) {
    setLanguage(code);
    remember("language", code);
    translate();
    if (catalogue) buildGallery();
    if (data) refresh();
}

/* ---------- events ---------- */

function onKey(event) {
    // Holding a key down repeats steps, zoom and moves, but does not flicker sets.
    if (event.repeat && /^[a-kp1-9]$/i.test(event.key)) return;
    if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
    if (!$("shortcuts").checked || $("help-dialog").open || !data) return;
    const target = event.target;
    // Fields, choices and tabs use these keys themselves.
    if (target.closest("input, select, textarea, [role=tab]")) return;
    const onButton = target.closest("button, a");
    // On a page that scrolls, these keys play only when the focus is on the
    // diagram or its keys; elsewhere they scroll as usual.
    const scrolls = document.documentElement.scrollHeight > window.innerHeight + 1;
    const ours = target.closest(".play") || (!scrolls && !target.closest(".panel"));
    const digit = /^[1-9]$/.test(event.key) ? Number(event.key) : 0;
    const letter = event.key.length === 1 ? LETTERS.indexOf(event.key.toUpperCase()) : -1;
    const pan = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (event.shiftKey && pan && !ours) return;
    if (event.shiftKey && pan) stage.nudge(pan[0] * 0.4, pan[1] * 0.4);
    else if (event.key === "+" || event.key === "=") zoom(ZOOM_STEP);
    else if (event.key === "-") zoom(1 / ZOOM_STEP);
    else if (event.key === "0") zoom(0);
    else if (event.key === "ArrowLeft") show(neighbour(-1));
    else if (event.key === "ArrowRight") show(neighbour(1));
    else if (/^Arrow(Up|Down)$/.test(event.key) && ours) stepRegion(event.key === "ArrowUp" ? -1 : 1);
    else if (digit) toggleSet(digit - 1);
    else if (letter >= 0) toggleSet(letter);
    else if ((event.key === " " || event.key === "Enter") && !onButton && ours && data.regions[chosen]) sound(chosen);
    else if (event.key.toLowerCase() === "p") tour ? stopTour() : startTour();
    else if (event.key === "Escape") clearChoice();
    else return;
    event.preventDefault();
}

function clearChoice() {
    stopTour();
    player.stop();
    chosen = hovered = 0;
    silent();
}

/* ---------- zoom ---------- */

const ZOOM_STEP = 1.6;

// Factor 0 shows the whole drawing again.
function zoom(factor) {
    if (!data) return;
    if (factor) stage.zoomBy(factor, chosen);
    else stage.setView(0, 0, 1);
}

function zoomButtons(k) {
    // Not "disabled": that would drop the keyboard focus.
    for (const id of ["zoom-out", "zoom-reset"]) $(id).setAttribute("aria-disabled", String(k === 1));
    $("zoom-in").setAttribute("aria-disabled", String(k >= MAX_ZOOM));
    // Written with a delay, so that a screen reader hears one value per movement.
    clearTimeout(zoomTimer);
    zoomTimer = setTimeout(() => {
        const text = t("zoomValue", { k: k < 10 ? Math.round(k * 10) / 10 : Math.round(k) });
        if ($("zoom-value").textContent !== text) $("zoom-value").textContent = text;
    }, 200);
}

function onMidi({ region, on, velocity }) {
    if (!data) return;
    if (on) {
        stopTour();
        sound(region, { velocity, hold: 0 });
    } else if (sounding === region) {
        player.stop();
        silent();
    }
}

const stage = new Stage($("stage"), {
    onPress: press,
    onHover: (region) => {
        if (tour || !data) return;
        hovered = region;
        if (region) sounding = 0;
        update();
    },
    onPinch: unpress,
    onZoom: zoomButtons
});
const midi = new MidiInput(onMidi, midiStatus, () => data?.n ?? 0);

function wire() {
    const click = (id, action) => $(id).addEventListener("click", action);
    click("previous", () => catalogue && show(neighbour(-1)));
    click("next", () => catalogue && show(neighbour(1)));
    click("zoom-in", () => zoom(ZOOM_STEP));
    click("zoom-out", () => zoom(1 / ZOOM_STEP));
    click("zoom-reset", () => zoom(0));
    click("play-region", () => sound(chosen));
    click("clear", clearChoice);
    click("play-all", () => (tour ? stopTour() : data && startTour()));
    click("record", () => data && toggleRecording());
    click("phrase-clear", () => {
        change({ phrase: "", order: state.order === "phrase" ? "walk" : state.order });
        buildSound();
    });
    click("save-svg", () => save("svg"));
    click("save-png", () => save("png"));
    click("copy-link", copyLink);
    click("midi", async () => {
        await midi.connect();
        if ($("midi").hidden) $("midi-status").focus(); // the button is gone
    });
    click("help", () => $("help-dialog").showModal());
    $("help-dialog").addEventListener("click", (event) => {
        if (event.target === $("help-dialog")) $("help-dialog").close();
    });
    $("volume").addEventListener("input", (event) => {
        player.setVolume(event.target.value / 100);
        remember("volume", event.target.value);
    });
    $("shortcuts").addEventListener("change", (event) => remember("shortcuts", event.target.checked ? "on" : "off"));
    $("bpm").addEventListener("input", (event) => {
        if (!data) return;
        change({ bpm: event.target.value });
        $("bpm-value").textContent = t("bpm", { bpm: state.bpm });
        orderInfo();
    });
    for (const key of ["inst", "scale", "root", "order"]) {
        $(key).addEventListener("change", (event) => {
            if (key === "order") stopTour();
            change({ [key]: event.target.value });
            refresh();
            if (key === "inst") warmUp();
        });
    }
    $("search").addEventListener("input", () => catalogue && listGallery());
    $("filter-kind").addEventListener("change", (event) => {
        filter.kind = event.target.value;
        listGallery();
    });
    for (const button of document.querySelectorAll("[data-lang]")) {
        button.addEventListener("click", () => pickLanguage(button.dataset.lang));
    }
    for (const tab of TABS) {
        $(`tab-${tab}`).addEventListener("click", () => openTab(tab));
        $(`tab-${tab}`).addEventListener("keydown", (event) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
            if (!step) return;
            event.preventDefault();
            openTab(TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length], true);
        });
    }
    document.addEventListener("keydown", onKey);
    window.addEventListener("pagehide", writeUrl);
}

async function start() {
    const saved = recall("language");
    setLanguage(saved ?? (navigator.language.startsWith("hu") ? "hu" : "en"));
    const volume = recall("volume") ?? "80";
    $("volume").value = volume;
    player.setVolume($("volume").value / 100);
    $("shortcuts").checked = recall("shortcuts") !== "off";
    openTab(window.matchMedia("(max-width: 62rem)").matches ? "diagrams" : "science");
    translate();
    wire();
    try {
        const response = await fetch("data/catalogue.json");
        if (!response.ok) throw new Error(String(response.status));
        catalogue = await response.json();
    } catch {
        notice("loadFailed", {}, () => location.reload());
        return;
    }
    state = readState(location.search, catalogue.diagrams.map((e) => e.id));
    buildGallery();
    await show(state.d);
    midi.resume();
}

start();
