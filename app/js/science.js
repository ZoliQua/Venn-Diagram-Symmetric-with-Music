// The Science panel: description, origin, sources, and the result of the check.
import { getLanguage, t } from "./i18n.js";
import { rasterCheck } from "./raster-check.js";

function make(tag, attributes = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    node.append(...children);
    return node;
}

export function checkRows(check) {
    const answer = (value) => (value === null ? t("notApplicable") : t(value ? "yes" : "no"));
    const n = check.n;
    const rows = [
        [t("checkRegions"), t("ofTotal", { k: check.presentRegions, total: check.expectedRegions })],
        [t("checkWhole"), t("ofTotal", { k: check.connectedRegions, total: check.expectedRegions })],
        [t("checkCrossings"), check.crossings === null ? t("manyCrossings") : String(check.crossings)],
        [t("checkSimple"), answer(check.simple)],
        [t("checkSymmetric", { n }), answer(check.rotation === n)],
        [t("checkTurn", { n }), answer(check.turnRelabeling)],
        [t("checkMonotone"), answer(check.monotone)],
        [t("checkPolar"), answer(check.polar)],
        [t("checkConvex"), answer(check.convex)],
        [t("checkMirror"), String(check.mirrorAxes)]
    ];
    return rows;
}

function rasterBox(entry, data) {
    const button = make("button", { type: "button", id: "raster" }, t("rasterButton"));
    const status = make("p", { class: "quiet", role: "status", id: "raster-status" }, t("rasterInfo"));
    button.addEventListener("click", () => {
        // Not "disabled": that would drop the keyboard focus.
        if (button.getAttribute("aria-disabled") === "true") return;
        status.textContent = t("rasterRunning");
        button.setAttribute("aria-disabled", "true");
        // Let the message appear before the count blocks the page.
        setTimeout(() => {
            const found = rasterCheck(data.curves);
            const check = entry.check;
            const same = found.present === check.presentRegions && found.whole === check.connectedRegions;
            status.textContent = t(same ? "rasterSame" : "rasterOther", { ...found, total: found.regions });
            button.removeAttribute("aria-disabled");
        }, 50);
    });
    return [button, status];
}

export function buildScience(panel, entry, data, catalogue, show) {
    const language = getLanguage();
    const check = entry.check;
    const passed = check.status === "venn" || check.status === "shared";
    const mark = { verified: "full", partial: "half", unverified: "" }[entry.origin];

    const parts = [
        make("h2", { tabindex: "-1" }, entry.title[language]),
        make("p", { class: "origin" }, make("span", { class: `mark ${mark}`, "aria-hidden": "true" }), t(`origin_${entry.origin}`)),
        make("p", {}, entry.text[language])
    ];
    if (entry.note) parts.push(make("p", {}, entry.note[language]));

    parts.push(
        make("h3", {}, t("checkTitle")),
        make("p", { class: passed ? "verdict" : "verdict failed" }, t(`status_${check.status}`)),
        ...(check.noisePieces ? [make("p", { class: "quiet" }, t("noise", { k: check.noisePieces }))] : []),
        make("dl", { class: "checks" }, ...checkRows(check).map(([label, value]) =>
            make("div", {}, make("dt", {}, label), make("dd", {}, value))))
    );
    parts.push(...rasterBox(entry, data));

    if (entry.twins.length) {
        const buttons = entry.twins.map(({ id, mirrored }) => {
            const twin = catalogue.diagrams.find((e) => e.id === id);
            const button = make("button", { type: "button" }, twin.title[language] + (mirrored ? ` (${t("mirrored")})` : ""));
            button.addEventListener("click", () => show(id));
            return button;
        });
        parts.push(make("h3", {}, t("twins")), make("div", { class: "twins" }, ...buttons));
    }

    parts.push(
        make("h3", {}, t("sources")),
        make("ul", { class: "references" }, ...entry.refs.map((key) => {
            const ref = catalogue.references[key];
            return make("li", {}, ref.full + " ", make("a", { href: ref.url, target: "_blank", rel: "noopener" }, ref.url.replace("https://", "")));
        })),
        make("p", { class: "quiet" }, make("a", {
            href: `https://github.com/ZoliQua/Venn-Diagram-Symmetric-with-Music/blob/develop/docs/ATLAS${language === "hu" ? ".hu" : ""}.md`
        }, t("allSources")))
    );
    panel.replaceChildren(...parts);
    panel.scrollTop = 0;
}
