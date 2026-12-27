"""The pseudo-symmetric Venn diagrams with eight and nine curves.

F. Ruskey and M. Weston, "More fun with symmetric Venn diagrams" (FUN with
Algorithms, 2004), Figures 6 and 7. A symmetric Venn diagram needs a prime number
of curves. In these two the pattern of lines repeats two or three times around the
centre, but the curves change places from one slice to the next.

Here only the order of the crossings is taken from the figures, not the lines. All
crossing points lie on one circle, and there are as few as a monotone diagram can
have: 70 = C(8, 4) and 126 = C(9, 4).

A crossing point is written as the new order of the curves that meet there. Curves
are counted from the outside, "1302" means that the curve that was second comes
first. The curves that meet are always the middle ones, so the length of the word
says which they are.
"""

import math

import shapely
import shapely.affinity

# {curves: (times the pattern repeats, first crossing, one slice of the pattern)}
# The first crossing of the whole diagram differs from the first one of the later
# slices, because the colours do not close up after the last slice.
CROSSINGS = {
    8: (2, "56123470", """
        12347056 301452 10 350241 1230 10 2310 10 354120 1230
        61234705 301452 10 350241 1230 1320 10 354120 1230
        61234705 2031 241350 1230 1320 10 354120 1230
        61234705 2031 241350 1230 1320 10 354120 1230
    """),
    9: (3, "271453680", """
        453680271 1234560 12340 120 34120 120 13420 201 4605123 20341 120 6012345 40123 30142
        146258037 1234560 12340 120 34120 120 13420 201 4605123 20341 120 6012345 40123 201
        145368027 1234560 12340 120 34120 120 13420 201 4605123 20341 120 6012345 40123 201
    """),
}


def slices(n):
    """(number of slices, all crossings as lists of numbers)."""
    turns, first, pattern = CROSSINGS[n]
    words = pattern.split() * turns
    words[0] = first
    return turns, [[int(c) for c in word] for word in words]


def orders(n):
    """Orders of the curves from the outside, before and after each crossing."""
    order = list(range(n))
    result = [order]
    for word in slices(n)[1]:
        start = (n - len(word)) // 2
        block = order[start:start + len(word)]
        order = [*order[:start], *(block[i] for i in word), *order[start + len(word):]]
        result.append(order)
    return result


def pseudo_curves(n, circle=30.0, gap=5.2, bend=1.0, samples=24, tolerance=0.005):
    """Draw the diagram with n = 8 or 9 curves; one polygon for each curve.

    All crossing points are spread evenly on one circle. Between two of its
    crossing points a curve makes an arc outside or inside the circle. Its height
    is H * s(a) * s(b), where a and b are the distances to the two ends along the
    circle, in steps from one crossing to the next, and s(t) = 1 - exp(-t / bend)
    grows with t. H grows with the distance of the rank from the middle, and an arc
    further out never ends earlier than the ones below it. So arcs
    meet in the crossing points and nowhere else.
    """
    words = slices(n)[1]
    ranks = orders(n)
    size = len(words)
    curves = []
    for curve in range(n):
        # Rank after each crossing, and whether the curve takes part in it.
        rank = [ranks[k + 1].index(curve) for k in range(size)]
        ends = [k for k in range(size) if abs(rank[k] - (n - 1) / 2) < len(words[k]) / 2]
        outline = []
        for start, end in zip(ends, [*ends[1:], ends[0] + size], strict=True):
            height = gap * ((n - 1) / 2 - rank[start])
            points = []
            for i in range((end - start) * samples + 1):
                # The same angles for every curve, closer together near the crossings.
                whole, part = divmod(i, samples)
                at = whole + (1 - math.cos(math.pi * part / samples)) / 2
                rise = (1 - math.exp(-at / bend)) * (
                    1 - math.exp(-(end - start - at) / bend))
                angle = 2 * math.pi * (start + at) / size - math.pi / 2
                radius = circle + height * rise
                points.append((radius * math.cos(angle), radius * math.sin(angle)))
            # Every curve through a crossing uses the same two numbers for it.
            for i, k in ((0, start), (-1, end)):
                angle = 2 * math.pi * (k % size) / size - math.pi / 2
                points[i] = (circle * math.cos(angle), circle * math.sin(angle))
            outline.extend(list(shapely.LineString(points).simplify(tolerance).coords)[:-1])
        curves.append(shapely.Polygon(outline))
    far = max(math.hypot(x, y) for c in curves for x, y in c.exterior.coords)
    return [shapely.affinity.scale(c, 50 / far, 50 / far, origin=(0, 0)) for c in curves]
