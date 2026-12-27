"""Simple monotone Venn diagrams with n-fold rotational symmetry.

Such a diagram is given by the crossings that a ray meets while it sweeps one
sector of 360/n degrees. An entry c means that the c-th and the (c + 1)-th curve
from the outside change places. The other sectors repeat the same sequence.
"""

import functools
import itertools
import math

import numpy as np
import shapely.affinity
import shapely.geometry

# The strings printed around the 17 diagrams of Figure 11 in Mamakani, Myrvold
# and Ruskey, "Generating simple convex Venn diagrams" (2012), row by row, with
# the letter that says how the curve is followed: w and x clockwise, y and z
# counterclockwise; w and y from the outermost region, x and z from the innermost.
# The third entry is the crossing sequence of the diagram, the same way round. It
# was found by the exhaustive search below; the tests repeat that search.
FIGURE_11 = (
    ("z", "132523243616245465163142461425351536", "132432543435432456"),
    ("x", "132524261624654515316541262535251326", "654234323454234531"),
    ("z", "132546146424654153516541263235321326", "123432325654345434"),
    ("y", "132565414654245415261362426321353136", "434565434523234321"),
    ("x", "132642632313513613526541464542541526", "132432432543435654"),
    ("x", "134526164626545615131516426213252136", "645232343452345431"),
    ("w", "134542461426545653135316426212325136", "132435432454323546"),
    ("z", "135246146246454153156541263253231326", "132432432565434354"),
    ("x", "135324361642545616361642461412131536", "645234543452323431"),
    ("w", "135325453616425426251613424614231536", "125432343235434546"),
    # Printed with 35 digits. A string has 36 (Lemma 5) and ends with 6, and
    # with that digit it is the one diagram that is missing among the others.
    ("w", "135325464536125426162513424316142536", "645432345341232345"),
    ("z", "136426232135161535256541462524251526", "542343234565423431"),
    ("w", "143454261642453635153564162123252316", "132432345435454326"),
    ("z", "143526164626461516361516141613252316", "135432435454323246"),
    ("z", "143626351535161526362526141614252416", "354324354543213246"),
    ("w", "146326354143161526365613431614254216", "135465432434325432"),
    ("y", "152623251343642541261643263545154316", "643453234123452345"),
)

# The sequence alpha of Newroz, from Mamakani and Ruskey, "A new rose: the first
# simple symmetric 11-Venn diagram", arXiv:1207.6452.
NEWROZ_ALPHA = (
    "323434543234345434545654565676543254346545676787656543457654658765457656"
    "876546576567"
)


def newroz_sequence():
    """rho, alpha, delta, alpha reversed plus one: Theorem 1 of the paper."""
    alpha = [int(c) for c in NEWROZ_ALPHA]
    rho = [1] + [c for k in range(3, 10, 2) for c in (k, k - 1)]
    delta = list(range(10, 1, -1))
    return rho + alpha + delta + [c + 1 for c in reversed(alpha)]


def crossings_of(sequence, n):
    """All crossings of the diagram as (rank, falling curve, rising curve).

    The curve that was further out is the falling one. Raises ValueError if the
    curves do not close or if a region is missing or appears twice.
    """
    order = list(range(n))
    seen, result = set(), []
    for _ in range(n):
        for c in sequence:
            a, b = order[c - 1], order[c]
            order[c - 1], order[c] = b, a
            inside = frozenset(order[:c])
            if inside in seen:
                raise ValueError(f"region {sorted(inside)} appears twice")
            seen.add(inside)
            result.append((c, a, b))
    if order != list(range(n)):
        raise ValueError("the curves do not close")
    if len(seen) != 2**n - 2:
        raise ValueError("regions are missing")
    return result


def gruenbaum_strings(sequence, n):
    """The four strings w, x, y, z of a symmetric diagram.

    The sweep of the sequence is taken as clockwise. A string lists the curves
    that one curve meets, starting on the outermost (w, y) or innermost (x, z)
    region, clockwise (w, x) or counterclockwise (y, z). Curves are numbered in
    the order in which they touch that region.
    """
    events = crossings_of(sequence, n)
    met = {i: [] for i in range(n)}
    for at, (_, a, b) in enumerate(events):
        met[a].append((at, b))
        met[b].append((at, a))
    strings = {}
    for names, face in (("wy", [(at, b) for at, (c, _, b) in enumerate(events) if c == 1]),
                        ("xz", [(at, a) for at, (c, a, _) in enumerate(events) if c == n - 1])):
        for name, step in zip(names, (1, -1), strict=True):
            order = [curve for _, curve in face][::step]
            label = {curve: i for i, curve in enumerate(order)}
            curve = order[0]
            k = [c for _, c in face].index(curve)
            # The curve touches the face from its own event to the next one.
            leaves = face[(k + 1) % n][0] if step == 1 else face[k][0]
            times = [at for at, _ in met[curve]]
            first = times.index(leaves)
            strings[name] = "".join(
                str(label[met[curve][(first + step * j) % len(times)][1]]) for j in range(len(times))
            )
    return strings


def orientations(sequence, n):
    """The sequence, its mirror image, and both turned inside out."""
    back = list(reversed(sequence))
    return [list(sequence), back, [n - c for c in sequence], [n - c for c in back]]


@functools.cache
def find_all(n):
    """One sequence for every simple monotone symmetric diagram with n curves.

    Exhaustive search. Diagrams that are mirror images or inside out versions of
    each other count once, as in the paper. Sorted by their smallest string,
    which is the key of the result.
    """
    turn = [min(((m << k) | (m >> (n - k))) & (2**n - 1) for k in range(n)) for m in range(2**n)]
    limit = [0] + [math.comb(n, k) // n for k in range(1, n)]
    length = sum(limit)
    found = {}

    def extend(order, goal, sequence, used, count):
        if len(sequence) == length:
            if order == goal:
                strings = gruenbaum_strings(sequence, n)
                found.setdefault(min(strings.values()), tuple(sequence))
            return
        last = sequence[-1] if sequence else 0
        # Crossings that do not touch each other may change places, so only the
        # version with the smaller number first is followed.
        for c in range(max(1, last - 1), n) if sequence else (1,):
            if c == last or count[c] == limit[c]:
                continue
            swapped = list(order)
            swapped[c - 1], swapped[c] = swapped[c], swapped[c - 1]
            region = turn[sum(1 << i for i in swapped[:c])]
            if region in used:
                continue
            count[c] += 1
            extend(swapped, goal, sequence + [c], used | {region}, count)
            count[c] -= 1

    # Curve 0 is the outermost one, and one sector later curve 1 is.
    for rest in itertools.permutations(range(1, n)):
        order = [0, *rest]
        extend(order, [(i + 1) % n for i in order], [], frozenset(), [0] * n)
    return dict(sorted(found.items()))


def columns(sequence):
    """Place the crossings of one sector in as few columns as possible.

    Crossings of neighbouring ranks share a curve and need their own column,
    also across the border to the next sector. Returns (columns, width).
    """
    size = len(sequence)
    pairs = [
        (i, j) for i in range(size) for j in range(size)
        if i != j and abs(sequence[i] - sequence[j]) <= 1
    ]
    width = max(sequence.count(c) + sequence.count(c + 1) for c in range(1, max(sequence)))
    while True:
        place = [0] * size
        for _ in range(size + 1):
            changed = False
            for i, j in pairs:
                least = place[i] + 1 - (width if i > j else 0)
                if place[j] < least:
                    place[j], changed = least, True
            if not changed:
                return place, width
        width += 1


def matrix_string(sequence, n):
    """The matrix encoding of Nathan Ho's renderer. Its first row is innermost."""
    place, width = columns(sequence)
    rows = [["0"] * width for _ in range(n - 1)]
    for c, x in zip(sequence, place, strict=True):
        rows[n - 1 - c][x % width] = "1"
    return "\n".join("".join(row) for row in rows)


def figure_11_sequence(position):
    return [int(c) for c in FIGURE_11[position - 1][2]]


def spread(sequence, barrier=0.04):
    """Angles for the crossings of one sector, as even as their order allows.

    Returns positions between 0 and about 1, where 1 is the width of a sector.
    The sum of the squared gaps between crossings of the same rank is minimised.
    A logarithmic barrier keeps crossings of neighbouring ranks in order.
    """
    size = len(sequence)
    x = np.arange(size) / size

    def successors(ranks):
        chain = [i for i in range(size) if sequence[i] in ranks]
        return [(a, b, 0.0) for a, b in itertools.pairwise(chain)] + [(chain[-1], chain[0], 1.0)]

    ranks = range(1, max(sequence) + 1)
    even = [(*gap, sequence.count(c)) for c in ranks for gap in successors({c}) if sequence.count(c) > 1]
    ordered = [gap for c in ranks[:-1] for gap in successors({c, c + 1})]

    a1, b1, wrap1, weight = (np.array(v) for v in zip(*even, strict=True))
    a2, b2, wrap2 = (np.array(v) for v in zip(*ordered, strict=True))

    def cost(x):
        gaps = x[b2] - x[a2] + wrap2
        if gaps.min() <= 0:
            return math.inf
        return (weight * (x[b1] - x[a1] + wrap1) ** 2).sum() - barrier * np.log(gaps).sum()

    # Newton's method. The cost is convex, so there is one best layout.
    for _ in range(200):
        slope, curvature = np.zeros(size), np.eye(size) * 1e-9
        for a, b, first, second in (
            (a1, b1, 2 * weight * (x[b1] - x[a1] + wrap1), 2 * weight),
            (a2, b2, -barrier / (x[b2] - x[a2] + wrap2), barrier / (x[b2] - x[a2] + wrap2) ** 2),
        ):
            np.add.at(slope, b, first)
            np.add.at(slope, a, -first)
            for i, j, sign in ((a, a, 1), (b, b, 1), (a, b, -1), (b, a, -1)):
                np.add.at(curvature, (i, j), sign * second)
        step = -np.linalg.solve(curvature, slope)
        step -= step.mean()
        rate, now = 1.0, cost(x)
        while rate > 1e-9 and not cost(x + rate * step) < now:
            rate /= 2
        if rate <= 1e-9:
            break
        x = x + rate * step
    return x - x[0]


def ring_curves(sequence, n, inner=11.0, gap=3.0, petal=2.5, heart=1.5, steps=10):
    """Draw a diagram with many curves, sure not to add or lose a crossing.

    Crossings of rank c lie on ring c. Between two crossings a curve runs from
    ring to ring, or it makes an arc inside the band between two rings. In each
    band there is only one curve at any angle, so curves meet on the rings only.
    ``petal`` and ``heart`` are the heights of the outermost and innermost band,
    as multiples of ``gap``.
    """
    angle = spread(sequence)
    radius = [0.0] + [inner + gap * (n - 1 - c) for c in range(1, n)]
    height = [petal * gap] + [gap] * (n - 2) + [heart * gap]  # band c is inside ring c
    order, size = list(range(n)), len(sequence)
    visits = []  # crossings of curve 0: (angle in sectors, rank, 1 if it rises)
    for sector in range(n):
        for i, c in enumerate(sequence):
            if 0 in (order[c - 1], order[c]):
                visits.append((sector + angle[i], c, 1 if order[c] == 0 else -1))
            order[c - 1], order[c] = order[c], order[c - 1]
    assert size * n == 2**n - 2
    visits.sort()

    def segment(k):
        (a, c, up), (b, d, _) = visits[k % len(visits)], visits[(k + 1) % len(visits)]
        width = (b - a) % n
        # The band that the curve crosses or stays in.
        return width, height[min(c, d) if c != d else (c - 1 if up > 0 else c)]

    steep = []
    for k in range(len(visits)):
        # Harmonic mean of the mean slopes on both sides. It is at most twice the
        # smaller one, which keeps every cubic piece inside its band.
        (w0, h0), (w1, h1) = segment(k - 1), segment(k)
        steep.append(visits[k][2] * 2 / (w0 / h0 + w1 / h1))
    points = []
    for k, (a, c, _) in enumerate(visits):
        width, _ = segment(k)
        r0, r1 = radius[c], radius[visits[(k + 1) % len(visits)][1]]
        m0, m1 = steep[k] * width, steep[(k + 1) % len(visits)] * width
        for t in (j / steps for j in range(steps)):
            r = (
                (2 * t**3 - 3 * t**2 + 1) * r0 + (t**3 - 2 * t**2 + t) * m0
                + (3 * t**2 - 2 * t**3) * r1 + (t**3 - t**2) * m1
            )
            theta = 2 * math.pi * (a + t * width) / n
            points.append((r * math.cos(theta), r * math.sin(theta)))
    points = np.array(points)
    # Largest radius 50, with a petal at the top.
    far = points[np.argmax(np.hypot(*points.T))]
    turn = -math.pi / 2 - math.atan2(far[1], far[0])
    turned = points @ np.array([[math.cos(turn), math.sin(turn)], [-math.sin(turn), math.cos(turn)]])
    base = shapely.geometry.Polygon(turned * 50 / np.hypot(*far))
    return [shapely.affinity.rotate(base, 360 * i / n, origin=(0, 0)) for i in range(n)]
