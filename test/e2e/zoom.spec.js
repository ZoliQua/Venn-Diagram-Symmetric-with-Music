import { readFileSync } from "node:fs";
import { expect, open, started, test } from "./helpers.js";

const read = (path) => JSON.parse(readFileSync(new URL(`../../app/data/${path}`, import.meta.url)));
const catalogue = read("catalogue.json");
const viewBox = (page) => page.locator("#stage").evaluate((svg) => svg.getAttribute("viewBox").split(" ").map(Number));
const regionAt = (page, x, y) =>
    page.evaluate(([a, b]) => Number(document.elementFromPoint(a, b)?.dataset.region ?? 0), [x, y]);

test("set keys reach every region of the new diagrams", async ({ page }) => {
    for (const entry of catalogue.diagrams.slice(41)) {
        await page.goto(`?d=${entry.id}`);
        await expect(page.locator("#name")).toHaveText(entry.title.en);
        const keys = page.locator("#keys button");
        await expect(keys).toHaveCount(entry.n);
        for (let i = 0; i < entry.n; i++) {
            await keys.nth(i).click();
            await expect(page.locator("#play-region"), `${entry.id} ${i}`).toBeEnabled();
        }
        await expect(page.locator("#readout")).toContainText("In every set");
    }
});

test("the smallest triangle region can be zoomed in and clicked", async ({ page }) => {
    await open(page, "?d=venn-6c-set-carroll");
    const { spots } = read("diagrams/venn-6c-set-carroll.json");
    const mask = spots.reduce((best, s, m) => (s && s[2] < spots[best][2] ? m : best), 63);
    for (let i = 0; i < 6; i++) if (mask & (1 << i)) await page.keyboard.press("ABCDEF"[i]);
    for (let i = 0; i < 9; i++) await page.click("#zoom-in");
    await expect(page.locator("#zoom-in")).toHaveAttribute("aria-disabled", "true");
    const box = await page.locator("#stage").boundingBox();
    const middle = [box.x + box.width / 2, box.y + box.height / 2];
    expect(await regionAt(page, ...middle)).toBe(mask);
    const before = await started(page);
    await page.mouse.click(...middle);
    const size = mask.toString(2).replaceAll("0", "").length;
    await expect.poll(() => started(page)).toBe(before + size);
});

test("the wheel zooms around the pointer, and the drawing can be moved", async ({ page }) => {
    await open(page, "?d=venn-11-set-newroz&inst=pure");
    const box = await page.locator("#stage").boundingBox();
    const [x, y] = [box.x + box.width * 0.6, box.y + box.height * 0.4];
    await page.mouse.move(x, y);
    const under = await regionAt(page, x, y);
    expect(under).toBeGreaterThan(0);
    for (let i = 0; i < 6; i++) await page.mouse.wheel(0, -60);
    await expect.poll(async () => (await viewBox(page))[2]).toBeLessThan(30);
    expect(await regionAt(page, x, y)).toBe(under);

    // Shift and the mouse move the drawing without playing.
    const from = await viewBox(page);
    await page.keyboard.down("Shift");
    await page.mouse.down();
    await page.mouse.move(x - 80, y, { steps: 5 });
    await page.mouse.up();
    await page.keyboard.up("Shift");
    const to = await viewBox(page);
    expect(to[0]).toBeGreaterThan(from[0]);
    expect(to[2]).toBe(from[2]);
    expect(await started(page)).toBe(0);

    // The plain button still plays.
    await page.mouse.click(x, y);
    await expect.poll(() => started(page)).toBeGreaterThan(0);

    await page.click("#zoom-reset");
    expect(await viewBox(page)).toEqual([-53, -53, 106, 106]);
});

test("zoom with the keyboard", async ({ page }) => {
    await open(page);
    await page.keyboard.press("+");
    await page.keyboard.press("+");
    const [x, , width] = await viewBox(page);
    expect(width).toBeCloseTo(106 / 2.56, 2);
    await page.keyboard.press("Shift+ArrowRight");
    expect((await viewBox(page))[0]).toBeGreaterThan(x);
    await expect(page.locator("#name")).toHaveText("Victoria");
    await page.keyboard.press("-");
    await page.keyboard.press("0");
    expect((await viewBox(page))[2]).toBe(106);
    // The edge of the drawing cannot be passed.
    await page.keyboard.press("Shift+ArrowLeft");
    expect((await viewBox(page))[0]).toBe(-53);
    // Another diagram starts whole.
    await page.keyboard.press("+");
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#name")).toHaveText("Adelaide");
    expect((await viewBox(page))[2]).toBe(106);
});

test("saved pictures always show the whole drawing", async ({ page }) => {
    await open(page, "?label=sets");
    const save = async () => {
        const [file] = await Promise.all([page.waitForEvent("download"), page.click("#save-svg")]);
        return readFileSync(await file.path(), "utf8");
    };
    await page.click("#tab-look");
    const whole = await save();
    await page.click("#zoom-in");
    await page.click("#zoom-in");
    await page.waitForTimeout(200);
    expect(await save()).toBe(whole);
    expect((await viewBox(page))[2]).toBeLessThan(50);
});

test("eleven sets: names, letters, digits, links and notes", async ({ page }) => {
    await open(page, "?d=venn-11-set-newroz&names=,,,,,,,,,,Kiwi&phrase=2047-1024&label=sets");
    const keys = page.locator("#keys button");
    await expect(keys).toHaveCount(11);
    await expect(keys.last()).toContainText("Kiwi");
    expect(new Set(await keys.locator("small").allTextContents()).size).toBe(11);
    await page.keyboard.press("k");
    await page.keyboard.press("9");
    await expect(keys.nth(10)).toHaveAttribute("aria-pressed", "true");
    await expect(keys.nth(8)).toHaveAttribute("aria-pressed", "true");
    await page.click("#tab-sound");
    await expect(page.locator("#phrase-info")).toContainText("2 of 32");
    await expect(page.locator("#order-info")).toContainText("2047 regions, about 19 minutes");
    await page.click("#tab-look");
    await expect(page.locator("#names input")).toHaveCount(11);
    await page.locator("#names input").nth(9).fill("Jam");
    await expect(page).toHaveURL(/names=[^&]*Jam%2CKiwi/);
});

test("eleven sets: play through starts and stops", async ({ page }) => {
    await open(page, "?d=venn-11-set-newroz&bpm=300&inst=pure");
    await page.click("#play-all");
    await expect.poll(() => started(page)).toBeGreaterThan(20);
    await page.click("#play-all");
    await expect(page.locator("#play-all")).toHaveText("Play through");
});

test("eleven sets: MIDI channels 1 to 16 reach all regions", async ({ page }) => {
    await page.addInitScript(() => {
        const input = { name: "Test keys", state: "connected", type: "input", onmidimessage: null };
        window.midiInput = input;
        navigator.requestMIDIAccess = async () => ({ inputs: new Map([["1", input]]), onstatechange: null });
    });
    await open(page, "?d=venn-11-set-newroz&inst=pure");
    await page.click("#tab-sound");
    if (await page.locator("#midi").isVisible()) await page.click("#midi");
    await expect(page.locator("#midi-status")).toContainText("Test keys");
    await page.evaluate(() => window.midiInput.onmidimessage({ data: [0x9f, 127, 100] }));
    await expect.poll(() => started(page)).toBe(11);
    await expect(page.locator("#readout")).toContainText("In every set");
});

test("a region chosen with the set keys comes into view", async ({ page }) => {
    await open(page, "?d=venn-11-set-newroz");
    const { spots } = read("diagrams/venn-11-set-newroz.json");
    for (let i = 0; i < 5; i++) await page.click("#zoom-in");
    await page.keyboard.press("a");
    const [x, y, width] = await viewBox(page);
    expect(Math.abs(spots[1][0] - x - width / 2)).toBeLessThan(width / 2);
    expect(Math.abs(spots[1][1] - y - width / 2)).toBeLessThan(width / 2);
});
