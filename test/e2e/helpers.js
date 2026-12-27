import { expect, test as base } from "@playwright/test";

// Every test fails on a console error, a script error or a request to another host.
export const test = base.extend({
    page: async ({ page, baseURL }, use) => {
        const problems = [];
        page.on("console", (message) => {
            if (message.type() === "error") problems.push(message.text());
        });
        page.on("pageerror", (error) => problems.push(String(error)));
        page.on("request", (request) => {
            const url = request.url();
            if (!url.startsWith(baseURL) && !/^(blob|data):/.test(url)) problems.push(`outside request: ${url}`);
        });
        // Count the sounds that are really started.
        await page.addInitScript(() => {
            window.started = 0;
            window.stopped = 0;
            const start = AudioScheduledSourceNode.prototype.start;
            for (const type of [AudioBufferSourceNode, OscillatorNode]) {
                const own = Object.hasOwn(type.prototype, "start") ? type.prototype.start : start;
                type.prototype.start = function (...args) {
                    window.started++;
                    return own.apply(this, args);
                };
            }
            const stop = AudioScheduledSourceNode.prototype.stop;
            AudioScheduledSourceNode.prototype.stop = function (...args) {
                window.stopped++;
                return stop.apply(this, args);
            };
        });
        page.problems = problems;
        await use(page);
        expect(problems).toEqual([]);
    }
});

export async function open(page, query = "") {
    await page.goto(query || "./");
    await page.waitForSelector("#stage [data-region]", { state: "attached" });
}

export const started = (page) => page.evaluate(() => window.started);
export const stopped = (page) => page.evaluate(() => window.stopped);
export { expect };
