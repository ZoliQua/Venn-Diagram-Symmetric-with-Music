import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { expect, open, started, stopped, test } from "./helpers.js";

const catalogue = JSON.parse(readFileSync(new URL("../../app/data/catalogue.json", import.meta.url)));

test("every diagram loads, plays and passes the second check in the browser", async ({ page }) => {
    test.setTimeout(240_000);
    await open(page);
    for (const entry of catalogue.diagrams) {
        await page.goto(`?d=${entry.id}`);
        await expect(page.locator("#name")).toHaveText(entry.title.en);
        await expect(page.locator("#stage [data-region]")).toHaveCount(entry.check.presentRegions);
        const before = await started(page);
        await page.keyboard.press("ArrowDown");
        await expect.poll(() => started(page)).toBeGreaterThan(before);
        await page.click("#raster");
        await expect(page.locator("#raster-status"), entry.id).toContainText("Same result", { timeout: 20_000 });
    }
});

test("a click on a region plays one tone for each set", async ({ page }) => {
    await open(page, "?d=victoria&inst=bell");
    const box = await page.locator("#stage").boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect.poll(() => started(page)).toBe(7);
    await expect(page.locator("#readout")).toContainText("In A, B, C, D, E, F, G");
    await expect(page.locator("#readout")).toContainText("In every set");
});

test("set keys build a region", async ({ page }) => {
    await open(page, "?d=venn-3-set");
    const keys = page.locator("#keys button");
    await expect(keys).toHaveCount(3);
    await keys.nth(0).click();
    await keys.nth(2).click();
    await expect(keys.nth(0)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#readout")).toContainText("Not in B");
    const before = await started(page);
    await page.click("#play-region");
    await expect.poll(() => started(page)).toBe(before + 2);
    await page.click("#clear");
    await expect(page.locator("#play-region")).toBeDisabled();
});

test("a missing region says so", async ({ page }) => {
    await open(page, "?d=venn-4e-set-euler");
    const entry = catalogue.diagrams.find((e) => e.id === "venn-4e-set-euler");
    for (let i = 0; i < 4; i++) {
        if (entry.check.missing[0] & (1 << i)) await page.locator("#keys button").nth(i).click();
    }
    await expect(page.locator("#play-region")).toBeDisabled();
    await expect(page.locator("#readout span")).toContainText("no region for this combination");
    await expect(page.locator(".verdict")).toHaveClass(/failed/);
});

test("play through visits every region and stops", async ({ page }) => {
    test.setTimeout(60_000);
    // Slow sounds must not swallow the first regions.
    await page.route("**/sounds/bell/*", async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        await route.continue();
    });
    await open(page, "?d=venn-3-set&bpm=300&inst=bell");
    await page.click("#play-all");
    await expect(page.locator("#play-all")).toHaveText("Stop");
    await expect(page.locator("#play-all")).toHaveText("Play through", { timeout: 15_000 });
    // Three regions with one set, three with two, one with three.
    expect(await started(page)).toBe(12);
});

test("a phrase can be recorded, shared and played", async ({ page }) => {
    await open(page, "?d=venn-3-set");
    await page.click("#tab-sound");
    await page.click("#record");
    await page.keyboard.press("Tab");
    await page.locator("#stage").focus().catch(() => {});
    await page.evaluate(() => document.activeElement.blur());
    for (let i = 0; i < 3; i++) await page.keyboard.press("ArrowDown");
    await page.click("#record");
    await expect(page).toHaveURL(/phrase=\d-\d-\d/);
    await expect(page).toHaveURL(/order=phrase/);
    await page.reload();
    await page.waitForSelector("#stage [data-region]", { state: "attached" });
    await page.click("#play-all");
    await expect.poll(() => started(page)).toBeGreaterThan(3);
    await page.click("#play-all");
});

test("keyboard", async ({ page }) => {
    await open(page);
    await page.keyboard.press("ArrowRight");
    await expect(page).toHaveURL(/d=adelaide/);
    await page.keyboard.press("ArrowLeft");
    await expect(page.locator("#name")).toHaveText("Victoria");
    await page.keyboard.press("3");
    await expect(page.locator("#keys button").nth(2)).toHaveAttribute("aria-pressed", "true");
    await page.keyboard.press("Escape");
    await expect(page.locator("#keys button").nth(2)).toHaveAttribute("aria-pressed", "false");
    // Typing in a field must not play anything.
    await page.click("#tab-diagrams");
    await page.fill("#search", "");
    await page.locator("#search").press("5");
    await expect(page.locator("#keys button").nth(4)).toHaveAttribute("aria-pressed", "false");
    // Shortcuts can be switched off.
    await page.click("#help");
    await page.uncheck("#shortcuts");
    await page.keyboard.press("Escape");
    await page.evaluate(() => document.activeElement.blur());
    await page.keyboard.press("3");
    await expect(page.locator("#keys button").nth(2)).toHaveAttribute("aria-pressed", "false");
});

test("search and filters", async ({ page }) => {
    await open(page);
    await page.click("#tab-diagrams");
    const items = page.locator("#gallery li");
    await expect(items).toHaveCount(catalogue.diagrams.length);
    await page.fill("#search", "grunbaum");
    await expect(items.filter({ hasText: "Grünbaum" }).first()).toBeVisible();
    expect(await items.count()).toBeLessThan(catalogue.diagrams.length);
    await page.fill("#search", "zzz");
    await expect(page.locator("#found")).toContainText("No diagram");
    await page.fill("#search", "");
    await page.locator("#filter-sets input[value='4']").check({ force: true });
    await expect(items).toHaveCount(catalogue.diagrams.filter((e) => e.n === 4).length);
    await page.locator("#filter-sets input[value='all']").check({ force: true });
    await page.selectOption("#filter-kind", "failed");
    await expect(items).toHaveCount(3);
    await items.first().locator("button").click();
    await expect(items.first().locator("button")).toHaveAttribute("aria-current", "true");
});

test("the new families are found", async ({ page }) => {
    await open(page);
    await page.click("#tab-diagrams");
    const items = page.locator("#gallery li");
    await page.selectOption("#filter-kind", "family_polygons");
    await expect(items).toHaveCount(5);
    await expect(page.locator("#featured button")).toHaveCount(0);
    await page.selectOption("#filter-kind", "all");
    for (const [text, count] of [["poliomino", 5], ["ruskey 7s", 17], ["carroll", 1], ["háromszög", 5]]) {
        await page.fill("#search", text);
        await expect(items, text).toHaveCount(count);
    }
    await page.fill("#search", "");
    await page.locator("#filter-sets input[value='11']").check({ force: true });
    await expect(items).toHaveCount(1);
    await page.locator("#filter-sets input[value='all']").check({ force: true });
    await page.click("#featured button");
    await expect(page.locator("#name")).toHaveText("Newroz");
    await expect(page.locator("#featured button")).toHaveAttribute("aria-current", "true");
});

test("language switch is complete and remembered", async ({ page }) => {
    await open(page);
    await page.click("[data-lang=hu]");
    await expect(page.locator("html")).toHaveAttribute("lang", "hu");
    await expect(page.locator("#tab-science")).toHaveText("Tudomány");
    await expect(page.locator(".verdict")).toHaveText("Ez Venn-diagram");
    await page.reload();
    await expect(page.locator("#tab-science")).toHaveText("Tudomány");
});

test("designs, palettes and labels change the picture and the link", async ({ page }) => {
    await open(page);
    await page.click("#tab-look");
    for (const design of ["glass", "wire", "overprint", "checker"]) {
        await page.locator(`#design input[value=${design}]`).check({ force: true });
        await expect(page).toHaveURL(new RegExp(`design=${design}`));
    }
    await page.locator("#mode input[value=dark]").check({ force: true });
    await page.locator("#pal input[value=clear]").check({ force: true });
    await page.locator("#label input[value=binary]").check({ force: true });
    await expect(page.locator("#stage text").first()).toHaveText(/^[01]{7}$/);
    await page.locator("#names input").first().fill("Cats");
    await expect(page.locator("#keys button").first()).toContainText("Cats");
    await expect(page).toHaveURL(/names=Cats/);
    const url = page.url();
    await page.goto("./");
    await page.goto(url);
    await expect(page.locator("#keys button").first()).toContainText("Cats");
});

test("names are shown as text, never as markup", async ({ page }) => {
    await open(page, `?d=venn-2-set&names=${encodeURIComponent("<img src=x>")}`);
    await expect(page.locator("#keys b").first()).toHaveText("<img src=x>");
    await expect(page.locator("#keys img")).toHaveCount(0);
});

test("SVG and PNG export", async ({ page }) => {
    await open(page, "?d=venn-5-set-grunbaum&design=glass&label=sets");
    await page.click("#tab-look");
    const [svg] = await Promise.all([page.waitForEvent("download"), page.click("#save-svg")]);
    const text = readFileSync(await svg.path(), "utf8");
    expect(text).toContain("<svg");
    expect(text).toContain("venn-5-set-grunbaum");
    const parsed = await page.evaluate(
        (t) => new DOMParser().parseFromString(t, "image/svg+xml").querySelector("parsererror") === null, text);
    expect(parsed).toBe(true);
    const [png] = await Promise.all([page.waitForEvent("download"), page.click("#save-png")]);
    const bytes = readFileSync(await png.path());
    expect(bytes.subarray(1, 4).toString()).toBe("PNG");
    expect(bytes.length).toBeGreaterThan(20_000);
});

test("a failed download can be repeated", async ({ page }) => {
    await open(page);
    await page.route("**/venn-2-set.json", (route) => route.abort());
    await page.click("#tab-diagrams");
    await page.click("#gallery [data-id=venn-2-set]");
    await expect(page.locator("#notice")).toContainText("Try again");
    await page.unroute("**/venn-2-set.json");
    await page.click("#retry");
    await expect(page.locator("#name")).toHaveText("Two circles");
    page.problems.length = 0; // the blocked request is expected
});

test("MIDI notes play regions", async ({ page }) => {
    await page.addInitScript(() => {
        const input = { name: "Test keys", state: "connected", type: "input", onmidimessage: null };
        window.midiInput = input;
        navigator.requestMIDIAccess = async () => ({ inputs: new Map([["1", input]]), onstatechange: null });
    });
    await open(page, "?inst=bell");
    await page.click("#tab-sound");
    if (await page.locator("#midi").isVisible()) await page.click("#midi");
    await expect(page.locator("#midi-status")).toContainText("Test keys");
    await page.evaluate(() => window.midiInput.onmidimessage({ data: [0x90, 5, 100] }));
    await expect.poll(() => started(page)).toBe(2);
    await expect(page.locator("#readout")).toContainText("In A, C");
    await page.evaluate(() => window.midiInput.onmidimessage({ data: [0x80, 5, 0] }));
    await expect.poll(() => stopped(page)).toBe(2);
});

test("stop ends the sound, also when it is still loading", async ({ page }) => {
    await open(page, "?d=venn-3-set&inst=bell");
    await page.click("#play-all");
    await expect.poll(() => started(page)).toBeGreaterThan(0);
    await page.click("#play-all");
    expect(await stopped(page)).toBeGreaterThan(0);

    await page.route("**/sounds/reed/*", async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 600));
        await route.continue();
    });
    await page.goto("?d=venn-3-set&inst=reed");
    await page.waitForSelector("#stage [data-region]", { state: "attached" });
    await page.click("#play-all");
    await page.click("#play-all");
    await page.waitForTimeout(1200);
    expect(await started(page)).toBe(0);
});

test("fast switching ends at the last diagram asked for, without a leftover notice", async ({ page }) => {
    await page.route("**/data/diagrams/*", async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 500));
        await route.continue();
    });
    await open(page);
    for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
    await expect(page.locator("#name")).toHaveText(catalogue.diagrams[4].title.en);
    await page.waitForTimeout(600);
    await expect(page.locator("#notice")).toBeHidden();
    await expect(page.locator("#name")).toHaveText(catalogue.diagrams[4].title.en);
});

test("the keyboard focus is never lost", async ({ page }) => {
    await open(page, "?d=adelaide");
    await page.evaluate(() => (window.sameDocument = true));
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(page.locator("#keys")).toBeFocused();
    expect(await page.evaluate(() => window.sameDocument)).toBe(true);

    await page.locator("#keys button").nth(2).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("#name")).toHaveText("Massey");
    await expect(page.locator("#keys button").nth(2)).toBeFocused();

    await page.locator("#raster").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#raster-status")).toContainText("Same result");
    await expect(page.locator("#raster")).toBeFocused();

    await page.locator(".twins button").first().focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#panel-science h2")).toBeFocused();
    await expect(page.locator("#panel-science h2")).toContainText("Massey, round");
});

test("a phrase survives a look at another diagram", async ({ page }) => {
    await open(page, "?phrase=100-101-5&order=phrase");
    await page.click("#tab-diagrams");
    await page.click("#gallery [data-id=venn-2-set]");
    await expect(page.locator("#name")).toHaveText("Two circles");
    await page.click("#gallery [data-id=victoria]");
    await expect(page.locator("#name")).toHaveText("Victoria");
    await page.click("#tab-sound");
    await expect(page.locator("#phrase-info")).toContainText("3 of 32");
});

test("the page stays usable when the browser refuses to change the address", async ({ page }) => {
    await page.addInitScript(() => {
        history.replaceState = () => { throw new DOMException("limit", "SecurityError"); };
    });
    await open(page);
    await page.click("#next");
    await expect(page.locator("#name")).toHaveText("Adelaide");
});

test("without data the page explains itself and help still opens", async ({ page }) => {
    await page.route("**/catalogue.json", (route) => route.abort());
    await page.goto("./");
    await expect(page.locator("#notice")).toContainText("Try again");
    await page.click("[data-lang=hu]");
    await expect(page.locator("#notice")).not.toContainText("Try again");
    await page.click("#help");
    await expect(page.locator("#help-dialog")).toBeVisible();
    page.problems.length = 0; // the blocked request is expected
});

test("sliding with the mouse plays and names each region", async ({ page }) => {
    await open(page, "?d=venn-2-set&inst=pure");
    const box = await page.locator("#stage").boundingBox();
    const y = box.y + box.height / 2;
    const middle = box.x + box.width / 2;
    const reach = Math.min(box.width, box.height) * 0.3;
    await page.mouse.move(middle - reach, y);
    await page.mouse.down();
    await page.mouse.move(middle + reach, y, { steps: 12 });
    await page.mouse.up();
    await page.waitForTimeout(1200);
    await expect(page.locator("#readout")).toContainText(/In B\./);
    expect(await started(page)).toBe(4);
});

for (const [name, query] of [["light", ""], ["dark", "?d=hamilton&label=sets&design=glass"], ["colour-blind safe", "?d=venn-8-set&pal=clear&mode=dark"], ["eleven sets", "?d=venn-11-set-newroz&label=sets"]]) {
    test(`no accessibility violations: ${name}`, async ({ page }) => {
        // Colours must not be measured in the middle of a transition.
        await page.emulateMedia({ reducedMotion: "reduce" });
        await open(page, query);
        for (const tab of ["science", "diagrams", "look", "sound"]) {
            await page.click(`#tab-${tab}`);
            const { violations } = await new AxeBuilder({ page }).analyze();
            expect(violations.map((v) => `${tab} ${v.id}: ${v.nodes[0].html}`)).toEqual([]);
        }
        await page.click("#help");
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map((v) => `help ${v.id}: ${v.nodes[0].html}`)).toEqual([]);
    });
}

test("the essay of the original author is kept", async ({ page }) => {
    await page.goto("essay/");
    await expect(page.locator("h1")).toContainText("Venn 7");
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
    await page.locator("img").last().scrollIntoViewIfNeeded();
    const broken = await page.evaluate(async () => {
        const images = [...document.images];
        images.forEach((i) => (i.loading = "eager"));
        await Promise.all(images.map((i) => i.decode().catch(() => {})));
        return images.filter((i) => !i.naturalWidth).map((i) => i.src);
    });
    expect(broken).toEqual([]);
});
