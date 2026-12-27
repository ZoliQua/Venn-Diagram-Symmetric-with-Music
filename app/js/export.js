// Save the current picture as SVG or PNG.

const escape = (text) => text.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

export function svgText(svg, { title, credit, page }) {
    const copy = svg.cloneNode(true);
    for (const name of ["class", "id", "role", "aria-labelledby", "aria-hidden"]) copy.removeAttribute(name);
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copy.setAttribute("width", "1600");
    copy.setAttribute("height", "1600");
    // The web font is not part of the file, so name fonts that most systems have.
    copy.querySelectorAll("[font-family]").forEach((node) => node.setAttribute("font-family", "Helvetica, Arial, sans-serif"));
    copy.querySelectorAll("[data-region]").forEach((node) => node.removeAttribute("data-region"));
    copy.querySelectorAll('path[d=""], path[stroke-opacity="0"]').forEach((node) => node.remove());
    const body = new XMLSerializer().serializeToString(copy);
    const box = svg.viewBox.baseVal;
    const head =
        `<title>${escape(title)}</title><desc>${escape(credit)}</desc>` +
        `<rect x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}" fill="${page}"/>`;
    return body.replace(/^(<svg[^>]*>)/, `$1${head}`);
}

export async function pngBlob(text, size = 2048) {
    const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = size;
        canvas.getContext("2d").drawImage(image, 0, 0, size, size);
        return await new Promise((resolve, reject) =>
            canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG export failed"))), "image/png")
        );
    } finally {
        URL.revokeObjectURL(url);
    }
}

export function download(blob, name) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
