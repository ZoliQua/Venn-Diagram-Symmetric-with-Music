// Regions are bit masks: bit i is set when the region is inside set i.
export const LETTERS = "ABCDEFGHIJK";

export function members(mask, n) {
    const list = [];
    for (let i = 0; i < n; i++) if (mask & (1 << i)) list.push(i);
    return list;
}

export function weight(mask) {
    let count = 0;
    for (let m = mask; m; m &= m - 1) count++;
    return count;
}

export function letters(mask, n) {
    return members(mask, n).map((i) => LETTERS[i]).join("");
}

// Set A is the leftmost digit, so "101" means in A, not in B, in C.
export function binary(mask, n) {
    let text = "";
    for (let i = 0; i < n; i++) text += mask & (1 << i) ? "1" : "0";
    return text;
}

// Is every set of `part` also in `mask`?
export function includes(mask, part) {
    return (mask & part) === part;
}
