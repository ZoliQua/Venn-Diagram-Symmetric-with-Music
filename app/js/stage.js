import { average, contrast, mix } from "./palette.js";
import { binary, includes, letters, members, weight } from "./sets.js";

const NS = "http://www.w3.org/2000/svg";
const VIEW = 53;
export const MAX_ZOOM = 60;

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
    constructor(svg, { onPress, onHover, onPinch, onZoom }) {
        this.svg = svg;
        this.onZoom = onZoom;
        this.view = { x: 0, y: 0, k: 1 };
        this.held = false;
        this.last = 0;
        this.wireZoom(onPinch);
        const maskAt = (event) => {
            const target = document.elementFromPoint(event.clientX, event.clientY);
            return Number(target?.closest?.("[data-region]")?.dataset.region ?? 0);
        };
        svg.addEventListener("pointerdown", (event) => {
            // With Shift the mouse moves the drawing instead (see wireZoom).
            if (event.button !== 0 || !event.isPrimary || event.shiftKey) return;
            const mask = maskAt(event);
            if (!mask) return;
            this.held = true;
            this.last = mask;
            onPress(mask);
        });
        svg.addEventListener("pointermove", (event) => {
            if (!event.isPrimary || this.touches.size > 1 || this.dragging) return;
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

    /* ---------- zoom ---------- */

    // Wheel, two fingers, and Shift with the mouse. One finger and the plain
    // mouse button keep playing regions at any size.
    wireZoom(onPinch) {
        const svg = this.svg;
        this.touches = new Map();
        this.dragging = null;
        svg.addEventListener("wheel", (event) => {
            // On a page that scrolls, the plain wheel scrolls it. A pinch on a
            // touchpad arrives as a wheel with ctrlKey.
            const scrolls = document.documentElement.scrollHeight > window.innerHeight + 1;
            if (!this.data || (scrolls && !event.ctrlKey && !event.metaKey)) return;
            event.preventDefault();
            const lines = event.deltaMode === 1 ? 16 : 1;
            const step = Math.max(-60, Math.min(60, event.deltaY * lines));
            this.zoomAt(Math.exp(-step * (event.ctrlKey ? 0.012 : 0.004)), event.clientX, event.clientY);
        }, { passive: false });

        const middle = () => {
            const [a, b] = [...this.touches.values()];
            return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, size: Math.hypot(a.x - b.x, a.y - b.y) };
        };
        svg.addEventListener("pointerdown", (event) => {
            const drag = event.pointerType === "mouse" && event.button === 0 && event.shiftKey;
            if (drag) {
                event.preventDefault();
                this.dragging = { x: event.clientX, y: event.clientY };
                svg.setPointerCapture(event.pointerId);
            }
            if (event.pointerType !== "touch") return;
            this.touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
            if (this.touches.size === 2) {
                // The first finger has already played a region.
                if (this.held) onPinch();
                this.held = false;
            }
        });
        svg.addEventListener("pointermove", (event) => {
            if (this.dragging) {
                this.moveBy(event.clientX - this.dragging.x, event.clientY - this.dragging.y);
                this.dragging = { x: event.clientX, y: event.clientY };
            }
            if (!this.touches.has(event.pointerId)) return;
            const two = this.touches.size === 2;
            const before = two && middle();
            this.touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
            if (!two) return;
            const after = middle();
            this.moveBy(after.x - before.x, after.y - before.y);
            if (before.size > 0) this.zoomAt(after.size / before.size, after.x, after.y);
        });
        for (const kind of ["pointerup", "pointercancel"]) {
            window.addEventListener(kind, (event) => {
                this.touches.delete(event.pointerId);
                this.dragging = null;
            });
        }
        window.addEventListener("blur", () => {
            this.touches.clear();
            this.dragging = null;
        });
    }

    // Place on the page to place in the drawing.
    toDrawing(clientX, clientY) {
        const m = this.svg.getScreenCTM().inverse();
        return [m.a * clientX + m.c * clientY + m.e, m.b * clientX + m.d * clientY + m.f];
    }

    // Zoom so that the given place stays where it is.
    zoomAt(factor, clientX, clientY) {
        const [px, py] = this.toDrawing(clientX, clientY);
        const { x, y, k } = this.view;
        const next = Math.max(1, Math.min(MAX_ZOOM, k * factor));
        this.setView(px + ((x - px) * k) / next, py + ((y - py) * k) / next, next);
    }

    // Zoom towards the given region, or the middle of the view.
    zoomBy(factor, mask) {
        const spot = this.data?.spots[mask];
        const { x, y, k } = this.view;
        const [cx, cy] = spot && factor > 1 ? spot : [x, y];
        this.setView(cx, cy, k * factor);
    }

    // Move the drawing by a number of screen pixels.
    moveBy(dx, dy) {
        const scale = this.svg.getScreenCTM().a;
        this.setView(this.view.x - dx / scale, this.view.y - dy / scale, this.view.k);
    }

    // Move by a part of what is visible.
    nudge(dx, dy) {
        const { x, y, k } = this.view;
        this.setView(x + (dx * VIEW) / k, y + (dy * VIEW) / k, k);
    }

    // Bring a region into view when the drawing is enlarged.
    reveal(mask) {
        const spot = this.data.spots[mask];
        const { x, y, k } = this.view;
        const reach = (0.85 * VIEW) / k;
        if (k > 1 && spot && (Math.abs(spot[0] - x) > reach || Math.abs(spot[1] - y) > reach)) {
            this.setView(spot[0], spot[1], k);
        }
    }

    setView(x, y, k) {
        k = Math.max(1, Math.min(MAX_ZOOM, k));
        if (k < 1.001) k = 1;
        const room = VIEW - VIEW / k; // the edge of the drawing stays outside the view
        this.view = { k, x: Math.max(-room, Math.min(room, x)), y: Math.max(-room, Math.min(room, y)) };
        this.applyView();
        // The labels are written again when the movement has stopped.
        clearTimeout(this.labelTimer);
        this.labelTimer = setTimeout(() => this.data && this.write(this.labelKind, this.notes), 120);
        this.onZoom(k);
    }

    // Lines get thinner in the drawing, but still a little thicker on screen.
    applyView({ x, y, k } = this.view) {
        const half = VIEW / k;
        this.svg.setAttribute("viewBox", [x - half, y - half, 2 * half, 2 * half].map((v) => +v.toFixed(4)).join(" "));
        this.thin = k ** -0.85;
        if (this.scheme) this.widths();
    }

    // Run a job on the whole drawing, whatever part of it is visible.
    whole(job) {
        const { view } = this;
        this.view = { x: 0, y: 0, k: 1 };
        this.applyView();
        this.write(this.labelKind, this.notes);
        try {
            return job();
        } finally {
            this.view = view;
            this.applyView();
            this.write(this.labelKind, this.notes);
        }
    }

    /* ---------- drawing ---------- */

    load(data) {
        this.data = data;
        this.scheme = null;
        this.faded = 0;
        this.view = { x: 0, y: 0, k: 1 };
        this.applyView();
        this.onZoom(1);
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
        });
        this.washes.forEach((node, i) => {
            const on = design === "overprint";
            node.setAttribute("fill", on ? sets[i] : "none");
            node.setAttribute("fill-opacity", light ? 0.42 : 0.36);
            node.style.mixBlendMode = light ? "multiply" : "screen";
        });
        this.outline.setAttribute("stroke", text);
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
        });
        this.widths();
        // Thousands of regions: only touch them when something changes.
        if (filter !== this.faded) {
            this.regions.forEach((node, mask) =>
                node?.setAttribute("opacity", filter && !includes(mask, filter) ? 0.28 : 1));
            this.faded = filter;
        }
        this.outline.setAttribute("d", (region && this.data.regions[region]) || "");
        this.outline.setAttribute("fill", region && always ? this.scheme.text : "none");
        this.outline.setAttribute("fill-opacity", 0.16);
    }

    widths() {
        const always = this.design === "wire" || this.design === "overprint";
        const fine = this.data.n > 8 ? 0.35 : 1; // eleven curves need finer lines
        const width = (node, value) => node.setAttribute("stroke-width", +(value * this.thin).toPrecision(3));
        width(this.regionLayer, this.design === "glass" ? 0.42 * fine : 0.1 * fine);
        width(this.outline, 0.5 * fine);
        this.curves.forEach((node, i) => {
            const on = Boolean((this.lit?.sets ?? 0) & (1 << i));
            width(node, fine * (always ? (on ? 0.75 : 0.35) : 0.28));
        });
    }

    write(kind, notes) {
        this.labelKind = kind;
        this.notes = notes;
        this.labelLayer.replaceChildren();
        if (kind === "none") return;
        const { text, page } = this.scheme;
        const { n, spots } = this.data;
        const { x: vx, y: vy, k } = this.view;
        const inks = new Map();
        this.regions.forEach((node, mask) => {
            if (!node || !spots[mask]) return;
            const content = regionLabel(kind, mask, n, notes);
            const [x, y, r] = spots[mask];
            // The picture can be wider than the square that is always visible.
            if (k > 1 && (Math.abs(x - vx) > (3 * VIEW) / k || Math.abs(y - vy) > (3 * VIEW) / k)) return;
            const size = Math.min(4.2, 6 / k, (1.75 * r) / Math.max(1.15, 0.62 * content.length));
            if (size * k < 0.75) return;
            const fill = this.fills[mask];
            if (!inks.has(fill)) {
                inks.set(fill, this.design === "overprint" || this.design === "wire" ? text : bestInk(fill, page, text));
            }
            const digits = k > 1 ? 4 : 2;
            const label = el("text", { x, y: (y + size * 0.36).toFixed(digits), "font-size": size.toFixed(digits), fill: inks.get(fill) }, this.labelLayer);
            label.textContent = content;
        });
    }
}

function bestInk(fill, page, text) {
    return contrast(page, fill) > contrast(text, fill) ? page : text;
}
