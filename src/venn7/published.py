"""Diagrams that are drawn from numbers or letters printed in a publication."""

import shapely.affinity
import shapely.geometry
import shapely.ops

# Six triangles, x1 y1 x2 y2 x3 y3 each. From the table of Jeremy Carroll's
# example in the Survey of Venn Diagrams, page VennTriangleEJC.html.
CARROLL_TRIANGLES = (
    (-69277, -32868, 135580, 121186, 70900, 199427),
    (333561, 225349, 61764, 76805, 38980, 182461),
    (81988, -44426, 38444, 206222, 121044, 165111),
    (-60184, 274046, 142476, 39903, 103276, 183962),
    (131886, 385785, 38136, 111491, 94208, 24690),
    (203271, 9619, 39604, 82683, 84652, 206669),
)

# Cells of Figure 5 in Chow and Ruskey, "Minimum area Venn diagrams whose curves
# are polyominoes" (2007). Every cell lists the letters printed in it, a dot is an
# empty place.
POLYOMINOES = {
    2: "A AB B",
    3: """
        .   C
        B   BC
        ABC AC
        AB  .
        A   .
    """,
    4: """
        .  A   .    B   .
        .  AC  ABC  BC  C
        CD ACD ABCD BCD .
        .  AD  ABD  BD  D
        .  .   AB   .   .
    """,
    5: """
        . .   .     .    D   CD  .
        E BCE AE    ACDE DE  CE  .
        . BC  ACE   ABCE CDE BCDE .
        . BDE ABCDE ABD  BCD ABC .
        . BD  ABDE  ADE  ABCD ACD AD
        . BE  ABE   .    AC  C   A
        . B   AB    .    .   .   .
    """,
}


def polyomino_cells(n):
    """{(column, row): letters} for the diagram with n curves."""
    rows = [line.split() for line in POLYOMINOES[n].strip().splitlines()]
    return {(x, y): cell for y, row in enumerate(rows) for x, cell in enumerate(row) if cell != "."}


def fit(curves):
    """Centre the drawing and scale its longer side to 100."""
    x0, y0, x1, y1 = shapely.ops.unary_union(curves).bounds
    k = 100 / max(x1 - x0, y1 - y0)
    matrix = [k, 0, 0, k, -k * (x0 + x1) / 2, -k * (y0 + y1) / 2]
    return [shapely.affinity.affine_transform(c, matrix) for c in curves]


def triangles():
    return fit([
        shapely.geometry.Polygon([t[0:2], t[2:4], t[4:6]]) for t in CARROLL_TRIANGLES
    ])


def polyominoes(n):
    cells = polyomino_cells(n)
    return fit([
        shapely.ops.unary_union([
            shapely.geometry.box(x, y, x + 1, y + 1)
            for (x, y), letters in cells.items() if letter in letters
        ])
        for letter in "ABCDE"[:n]
    ])


def congruent_copies(cells):
    """The eight turned and mirrored copies of a set of cells, moved to the origin."""
    copies = set()
    for turn in range(8):
        moved = [(-x if turn & 4 else x, y) for x, y in cells]
        for _ in range(turn % 4):
            moved = [(-y, x) for x, y in moved]
        left, top = min(x for x, _ in moved), min(y for _, y in moved)
        copies.add(frozenset((x - left, y - top) for x, y in moved))
    return copies
