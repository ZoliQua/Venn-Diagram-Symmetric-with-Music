import AxeBuilder from "@axe-core/playwright";
import { expect, open, started, test } from "./helpers.js";

test("phone: touch plays and nothing overflows", async ({ page }) => {
    await open(page, "?d=venn-8g-set-edwards-computed");
    const wide = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(await wide()).toBeLessThanOrEqual(0);
    const box = await page.locator("#stage").boundingBox();
    if (test.info().project.name === "phone") {
        await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2 + 4);
        await expect.poll(() => started(page)).toBeGreaterThan(0);
    }
    for (const language of ["hu", "en"]) {
        await page.click(`[data-lang=${language}]`);
        for (const tab of ["diagrams", "science", "look", "sound"]) {
            await page.click(`#tab-${tab}`);
            expect(await wide(), `${language} ${tab}`).toBeLessThanOrEqual(0);
        }
    }
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);
});

test("phone: two fingers zoom, one finger plays, and the page still scrolls", async ({ page }) => {
    test.skip(test.info().project.name !== "phone", "needs a touch screen");
    await open(page, "?d=venn-11-set-newroz&inst=pure");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    for (const key of await page.locator("#keys button").all()) {
        expect((await key.boundingBox()).width).toBeGreaterThanOrEqual(44);
    }
    const box = await page.locator("#stage").boundingBox();
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    const width = () => page.locator("#stage").evaluate((svg) => svg.viewBox.baseVal.width);
    const client = await page.context().newCDPSession(page);
    const touch = (type, ...points) => client.send("Input.dispatchTouchEvent", {
        type, touchPoints: points.map(([px, py], id) => ({ x: px, y: py, id }))
    });
    await touch("touchStart", [x - 30, y]);
    await touch("touchStart", [x - 30, y], [x + 30, y]);
    for (let d = 40; d <= 120; d += 10) await touch("touchMove", [x - d, y], [x + d, y]);
    await touch("touchEnd");
    expect(await width()).toBeLessThan(40);
    // The first finger must not leave a region chosen.
    await expect(page.locator("#clear")).toBeDisabled();
    expect(await page.evaluate(() => window.visualViewport.scale)).toBe(1);

    const before = await started(page);
    await page.touchscreen.tap(x, y);
    await expect.poll(() => started(page)).toBeGreaterThan(before);

    // A pinch does not stop a play-through.
    await page.tap("#play-all");
    await touch("touchStart", [x - 30, y]);
    await touch("touchStart", [x - 30, y], [x + 30, y]);
    await touch("touchMove", [x - 40, y], [x + 40, y]);
    await touch("touchEnd");
    await expect(page.locator("#play-all")).toHaveText("Stop");
    const playing = await started(page);
    await expect.poll(() => started(page)).toBeGreaterThan(playing);
    await page.tap("#play-all");

    await page.tap("#zoom-reset");
    expect(await width()).toBe(106);
    // A finger that starts in the corner of the drawing scrolls the page.
    await client.send("Input.synthesizeScrollGesture", { x: box.x + 6, y: box.y + box.height - 6, yDistance: -200 });
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(50);
    // So does the plain wheel; a pinch on a touchpad does not.
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.mouse.move(x, y);
    await page.mouse.wheel(0, 120);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(50);
    expect(await width()).toBe(106);
});

test("no window size cuts anything off or hides regions under the buttons", async ({ page }) => {
    for (const [width, height] of [[320, 640], [720, 1000], [844, 390], [900, 500], [820, 1180], [1000, 1300], [1024, 700], [1100, 800], [1440, 900]]) {
        await page.setViewportSize({ width, height });
        for (const id of ["venn-11-set-newroz", "victoria"]) {
            await open(page, `?d=${id}`);
            await page.click("[data-lang=hu]");
            const size = `${id} ${width}x${height}`;
            expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), size).toBeLessThanOrEqual(0);
            await page.click("#help", { timeout: 3000 });
            await page.keyboard.press("Escape");
            const stage = await page.locator("#stage").boundingBox();
            const zoom = await page.locator(".zoom").boundingBox();
            const apart = zoom.x + zoom.width <= stage.x + 1 || zoom.y >= stage.y + stage.height - 1;
            expect(apart, size).toBe(true);
            expect(Math.min(stage.width, stage.height), size).toBeGreaterThan(150);
        }
    }
});
