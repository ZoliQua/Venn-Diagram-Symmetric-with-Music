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
