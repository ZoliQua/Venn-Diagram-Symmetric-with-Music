// Local server for development and tests. It sends the headers of vercel.json,
// so the content security policy is tested too.
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../app/", import.meta.url));
const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
const rules = config.headers.map((rule) => ({ test: new RegExp(`^${rule.source}$`), headers: rule.headers }));
const TYPES = {
    ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".mp3": "audio/mpeg",
    ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8"
};
const port = Number(process.env.PORT ?? 8000);

createServer(async (request, response) => {
    try {
        const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
        let file = normalize(join(root, path));
        if (!file.startsWith(root) && file + sep !== root) throw new Error("outside");
        if ((await stat(file)).isDirectory()) file = join(file, "index.html");
        await stat(file);
        for (const rule of rules) {
            if (rule.test.test(path)) for (const { key, value } of rule.headers) response.setHeader(key, value);
        }
        response.setHeader("Content-Type", TYPES[extname(file)] ?? "application/octet-stream");
        createReadStream(file).pipe(response);
    } catch {
        response.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
    }
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}/`));
