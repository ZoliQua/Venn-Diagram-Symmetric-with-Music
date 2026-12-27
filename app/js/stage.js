import { average, contrast, mix } from "./palette.js";
import { binary, includes, letters, members, weight } from "./sets.js";

const NS = "http://www.w3.org/2000/svg";
const VIEW = 53;

function el(name, attributes, parent) {
    const node = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    parent?.append(node);
    return node;
}

export function regionLabel(kind, mask, n, notes) {
    if (kind === "sets") return letters(mask, n);
    if (kind === "binary") return binary(mask, n);
    if (kind === "count") return String(weight(mask));
    if (kind === "notes") return members(mask, n).map((i) => notes[i]).join(" ");
    return "";
}

// The drawing itself: regions, curves, labels, and what is lit up.
export class Stage {
    constructor(svg, { onPress, onHover }) {
        this.svg = svg;
        this.svg.setAttribute("viewBox", `${-VIEW} ${-VIEW} ${2 * VIEW} ${2 * VIEW}`);
        this.held = false;
        this.last = 0;
        const maskAt = (event) => {
            const target = document.elementFromPoint(event.clientX, event.clientY);
            return Number(target?.closest?.("[data-region]")?.dataset.region ?? 0);
        };
        svg.addEventListener("pointerdown", (event) => {
            if (event.button !== 0 || !event.isPrimary) return;
            const mask = maskAt(event);
            if (!mask) return;
            this.held = true;
            this.last = mask;
            onPress(mask);
        });
        svg.addEventListener("pointermove", (event) => {
            if (!event.isPrimary) return;
            const mask = maskAt(event);
            if (mask === this.last) return;
            this.last = mask;
            // Sliding over the diagram with the button down plays each region.
            if (event.pointerType === "mouse") onHover(mask);
            if (this.held && mask) onPress(mask);
        });
        svg.addEventListener("pointerleave", () => {
            this.last = 0;
            onHover(0);
        });
        const drop = () => (this.held = false);
        window.addEventListener("pointerup", drop);
        window.addEventListener("pointercancel", drop);
        window.addEventListener("blur", drop);
    }

    load(data) {
        this.data = data;
        this.svg.replaceChildren();
        this.regionLayer = el("g", { "stroke-linejoin": "round" }, this.svg);
        this.washLayer = el("g", { "pointer-events": "none" }, this.svg);
        this.curveLayer = el("g", { fill: "none", "stroke-linejoin": "round", "pointer-events": "none" }, this.svg);
        this.labelLayer = el("g", { "text-anchor": "middle", "pointer-events": "none", "font-family": "'Instrument Sans Variable', sans-serif", "font-weight": "600" }, this.svg);
        this.outline = el("path", { fill: "none", "stroke-linejoin": "round", "pointer-events": "none" }, this.svg);
        this.regions = data.regions.map((d, mask) =>
            d ? el("path", { d, "data-region": mask }, this.regionLayer) : null
        );
        this.washes = data.curves.map((d) => el("path", { d }, this.washLayer));
        this.curves = data.curves.map((d) => el("path", { d }, this.curveLayer));
        this.labels = [];
    }

    fillOf(mask) {
        const { regions, sets, page, text, light } = this.scheme;
        const n = this.data.n;
        const w = weight(mask);
        switch (this.design) {
            case "glass": {
                const tint = average(members(mask, n).map((i) => sets[i]));
                return mix(tint, light ? regions[w] : "#ffffff", light ? 0.3 : 0.12 + 0.3 * (w / n));
            }
            case "checker":
                return w % 2 ? regions[Math.max(1, Math.round(n * 0.78))] : mix(page, regions[n], 0.12);
            case "wire":
            case "overprint":
                return page;
            default:
                return regions[w] ?? text;
        }
    }

    paint(scheme, design) {
        this.scheme = scheme;
        this.design = design;
        const { sets, page, text, light } = scheme;
        this.fills = this.regions.map((node, mask) => (node ? this.fillOf(mask) : page));
        const lead = light ? mix(text, "#000000", 0.2) : "#050507";
        this.regions.forEach((node, mask) => {
            if (!node) return;
            node.setAttribute("fill", this.fills[mask]);
            const seam = design === "glass" ? lead : this.fills[mask];
            node.setAttribute("stroke", seam);
            node.setAttribute("stroke-width", design === "glass" ? 0.42 : 0.1);
        });
        this.washes.forEach((node, i) => {
            const on = design === "overprint";
            node.setAttribute("fill", on ? sets[i] : "none");
            node.setAttribute("fill-opacity", light ? 0.42 : 0.36);
            node.style.mixBlendMode = light ? "multiply" : "screen";
        });
        this.outline.setAttribute("stroke", text);
        this.outline.setAttribute("stroke-width", 0.5);
        this.light(this.lit ?? { region: 0, sets: 0, filter: 0 });
        this.write(this.labelKind ?? "none", this.notes ?? []);
    }

    // region: outlined; sets: their whole curves are drawn; filter: regions that
    // are not inside all of these sets are faded.
    light({ region, sets, filter }) {
        this.lit = { region, sets, filter };
        const always = this.design === "wire" || this.design === "overprint";
        const colours = this.scheme.lines;
        this.curves.forEach((node, i) => {
            const on = Boolean(sets & (1 << i));
            const visible = on || always;
            node.setAttribute("stroke", always ? colours[i] : this.scheme.text);
            node.setAttribute("stroke-opacity", visible ? (always && sets && !on ? 0.35 : 1) : 0);
            node.setAttribute("stroke-width", always ? (on ? 0.75 : 0.35) : 0.28);
        });
        this.regions.forEach((node, mask) => {
            if (!node) return;
            node.setAttribute("opacity", filter && !includes(mask, filter) ? 0.28 : 1);
        });
        this.outline.setAttribute("d", (region && this.data.regions[region]) || "");
        this.outline.setAttribute("fill", region && always ? this.scheme.text : "none");
        this.outline.setAttribute("fill-opacity", 0.16);
    }

    write(kind, notes) {
        this.labelKind = kind;
        this.notes = notes;
        this.labelLayer.replaceChildren();
        if (kind === "none") return;
        const { text, page } = this.scheme;
        const { n, spots } = this.data;
        this.regions.forEach((node, mask) => {
            if (!node || !spots[mask]) return;
            const content = regionLabel(kind, mask, n, notes);
            const [x, y, r] = spots[mask];
            const size = Math.min(4.2, (1.75 * r) / Math.max(1.15, 0.62 * content.length));
            if (size < 0.75) return;
            const fill = this.fills[mask];
            const ink = this.design === "overprint" || this.design === "wire" ? text : bestInk(fill, page, text);
            const label = el("text", { x, y: (y + size * 0.36).toFixed(2), "font-size": size.toFixed(2), fill: ink }, this.labelLayer);
            label.textContent = content;
        });
    }
}

function bestInk(fill, page, text) {
    return contrast(page, fill) > contrast(text, fill) ? page : text;
}
