// A second, independent check that runs in the browser. It does not use the
// stored regions. Every curve is filled on a canvas, each pixel gets the set of
// curves it lies in, and connected areas of equal pixels are counted.
//
// With `wide`, an area also needs a square of 2 x 2 pixels. Where two curves share
// a border, rounding can leave a line of single pixels that is not a region.
export function countAreas(masks, width, height, least, wide = false) {
    const seen = new Uint8Array(masks.length);
    const stack = new Int32Array(masks.length);
    const areas = new Map();
    for (let start = 0; start < masks.length; start++) {
        if (seen[start]) continue;
        const mask = masks[start];
        let top = 0;
        let size = 0;
        let square = !wide;
        stack[top++] = start;
        seen[start] = 1;
        while (top) {
            const at = stack[--top];
            size++;
            const x = at % width;
            square ||= x < width - 1 && masks[at + 1] === mask && masks[at + width] === mask && masks[at + width + 1] === mask;
            const visit = (next) => {
                if (!seen[next] && masks[next] === mask) {
                    seen[next] = 1;
                    stack[top++] = next;
                }
            };
            if (x > 0) visit(at - 1);
            if (x < width - 1) visit(at + 1);
            if (at >= width) visit(at - width);
            if (at < width * (height - 1)) visit(at + width);
        }
        if (square && size >= least) areas.set(mask, (areas.get(mask) ?? 0) + 1);
    }
    return areas;
}

// More than eight curves have narrower regions and need more pixels.
export function rasterCheck(curves, size = curves.length > 8 ? 2700 : 1800) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    const masks = new Uint16Array(size * size);
    const scale = size / 104;
    curves.forEach((curve, i) => {
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.clearRect(0, 0, size, size);
        context.setTransform(scale, 0, 0, scale, size / 2, size / 2);
        context.fill(new Path2D(curve));
        const pixels = context.getImageData(0, 0, size, size).data;
        for (let p = 0; p < masks.length; p++) if (pixels[p * 4 + 3] > 127) masks[p] |= 1 << i;
    });
    // 0.05 square units, the same noise limit as the check in Python.
    const areas = countAreas(masks, size, size, Math.ceil(0.05 * scale * scale), true);
    const regions = (1 << curves.length) - 1;
    let present = 0;
    let split = 0;
    for (let m = 1; m <= regions; m++) {
        const pieces = areas.get(m) ?? 0;
        if (pieces) present++;
        if (pieces > 1) split++;
    }
    return { regions, present, split, whole: present - split };
}
