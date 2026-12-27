import { defineConfig, devices } from "@playwright/test";

// CHROME=1 uses the installed Chrome instead of Playwright's own browser.
const channel = process.env.CHROME ? "chrome" : undefined;
const port = 8217;

export default defineConfig({
    testDir: "test/e2e",
    fullyParallel: true,
    workers: 2,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? [["list"], ["github"]] : "list",
    use: { baseURL: process.env.BASE_URL ?? `http://localhost:${port}/`, locale: "en-US" },
    projects: [
        { name: "desktop", use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } } },
        { name: "phone", testMatch: /phone/, use: { ...devices["Pixel 7"], channel } }
    ],
    webServer: process.env.BASE_URL
        ? undefined
        : { command: "node tools/serve.mjs", port, env: { PORT: String(port) }, reuseExistingServer: !process.env.CI }
});
