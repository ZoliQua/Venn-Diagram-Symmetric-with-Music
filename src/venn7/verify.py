"""Check, from the geometry alone, whether a set of closed curves is a Venn diagram.

The input is a list of Shapely polygons, one per set, in the normalised
coordinate system of the app (the drawing fits in a 100 x 100 box). Nothing in
here trusts the title or the file name of a diagram.

Definitions (Ruskey and Weston, "A Survey of Venn Diagrams"; Gruenbaum 1975):

- *independent family*: each of the 2^n intersections of insides and outsides
  is non-empty
- *Venn diagram*: an independent family in which every one of those
  intersections is one connected region, and the curves meet in finitely many
  points
- *simple*: no point lies on three or more curves
- *symmetric*: rotation by 360/n degrees maps the drawing onto itself
- *monotone*: every region of weight k (inside k curves, 0 < k < n) touches a
  region of weight k - 1 and a region of weight k + 1
- *polar symmetric*: turning the diagram inside out gives the same diagram

A region is stored as a bit mask: bit i is set when the region is inside curve i.
"""

import itertools
import math
from collections import defaultdict

import shapely
import shapely.affinity
import shapely.geometry
import shapely.ops

# Pieces smaller than this (in square units of the 100 x 100 drawing, about
# 3 square pixels on an 800 pixel canvas) are treated as drawing noise. They are
# counted and reported, never dropped silently.
NOISE_AREA = 0.05

# Crossings of different pairs of curves closer than this are one point.
SAME_POINT = 0.12

# Two borders that stay within TOUCH_WIDTH of each other for longer than
# TOUCH_LENGTH count as a shared border, not as a crossing.
TOUCH_WIDTH = 0.02
TOUCH_LENGTH = 1.0

# Largest distance between a curve and its rotated or mirrored partner.
SYMMETRY_TOLERANCE = 1.0


def clean_curve(polygon):
    """Return (simple polygon, area removed).

    Traced outlines can contain loops far smaller than a pixel where two
    segments overlap. Only the largest part is kept; the caller reports the
    removed area.
    """
    if polygon.is_valid and polygon.geom_type == "Polygon" and not polygon.interiors:
        return polygon, 0.0
    fixed = shapely.make_valid(polygon)
    parts, flat = [fixed], []
    while parts:
        part = parts.pop()
        if hasattr(part, "geoms"):
            parts.extend(part.geoms)
        elif part.geom_type == "Polygon":
            flat.append(part)
    largest = max(flat, key=lambda g: g.area)
    largest = shapely.geometry.Polygon(largest.exterior)
    removed = largest.symmetric_difference(fixed).area
    return largest, removed


def compute_faces(curves):
    """Split the plane along all curves.

    Returns {mask: [polygon, ...]}, largest piece first. Mask 0 only contains
    bounded holes, because the unbounded outside is not a polygon.
    """
    lines = shapely.ops.unary_union([c.exterior for c in curves])
    prepared = [shapely.prepared.prep(c) for c in curves]
    faces = defaultdict(list)
    for face in shapely.ops.polygonize(lines):
        point = face.representative_point()
        mask = sum(1 << i for i, c in enumerate(prepared) if c.contains(point))
        faces[mask].append(face)
    for pieces in faces.values():
        pieces.sort(key=lambda g: -g.area)
    return dict(faces)


def shared_borders(curves):
    """Pairs of curves that run along each other, with the shared length."""
    result = []
    for i, j in itertools.combinations(range(len(curves)), 2):
        near = curves[i].exterior.intersection(curves[j].exterior.buffer(TOUCH_WIDTH))
        # A clean crossing at angle a is inside the buffer for 2w / sin(a).
        length = max((g.length for g in shapely.get_parts(shapely.line_merge(near))
                      if g.geom_type == "LineString"), default=0.0) if not near.is_empty else 0.0
        if length > TOUCH_LENGTH:
            result.append((i, j, round(length, 2)))
    return result


def crossings(curves):
    """Points where curves meet, as [(x, y, {curve, ...}), ...]."""
    raw = []
    for i, j in itertools.combinations(range(len(curves)), 2):
        meet = curves[i].exterior.intersection(curves[j].exterior)
        for g in shapely.get_parts(meet):
            if g.is_empty:
                continue
            p = g if g.geom_type == "Point" else g.interpolate(0.5, normalized=True)
            raw.append((p.x, p.y, i, j))
    clusters = []
    for x, y, i, j in raw:
        for c in clusters:
            if math.hypot(c[0] - x, c[1] - y) < SAME_POINT:
                c[2].update((i, j))
                break
        else:
            clusters.append([x, y, {i, j}])
    return [(x, y, s) for x, y, s in clusters]


def region_adjacency(faces, n):
    """Pairs (m, m | bit) of regions that share a piece of one curve."""
    main = {m: pieces[0] for m, pieces in faces.items() if m}
    full = shapely.ops.unary_union(list(main.values()))
    outside = shapely.geometry.box(-200, -200, 200, 200).difference(full)
    main[0] = outside
    edges = set()
    for m, shape in main.items():
        for i in range(n):
            other = m | (1 << i)
            if other == m or other not in main:
                continue
            border = shape.boundary.intersection(main[other].boundary)
            if border.length > 0.05:
                edges.add((m, other))
    return edges


def _permute(mask, perm):
    out = 0
    i = 0
    while mask:
        if mask & 1:
            out |= 1 << perm[i]
        mask >>= 1
        i += 1
    return out


def _isomorphisms(edges_a, edges_b, n, complement=False, first_only=True):
    """Curve relabelings that turn the region graph a into b.

    With ``complement`` the regions of a are turned inside out first. For a
    simple Venn diagram the region graph fixes the diagram up to reflection.
    """
    full = (1 << n) - 1
    if len(edges_a) != len(edges_b):
        return []

    def normal(m, k):
        return (m, k) if m < k else (k, m)

    source = [((full ^ a, full ^ b) if complement else (a, b)) for a, b in edges_a]
    target = {normal(a, b) for a, b in edges_b}

    # Grow the permutation one curve at a time. An edge can be tested as soon as
    # all curves in its larger mask are placed.
    by_level = defaultdict(list)
    for a, b in source:
        by_level[(a | b).bit_length()].append((a, b))
    found = []

    def extend(perm):
        level = len(perm)
        for a, b in by_level[level]:
            if normal(_permute(a, perm), _permute(b, perm)) not in target:
                return False
        if level == n:
            found.append(tuple(perm))
            return first_only
        for candidate in range(n):
            if candidate not in perm and extend(perm + [candidate]):
                return True
        return False

    extend([])
    return found


def isomorphic(edges_a, edges_b, n):
    return bool(_isomorphisms(edges_a, edges_b, n))


def _neighbour_order(faces, edges, region):
    """Regions around one region, in the order of its border."""
    main = {m: pieces[0] for m, pieces in faces.items() if m and pieces}
    ring = main[region].exterior
    order = []
    for a, b in edges:
        if region in (a, b) and 0 not in (a, b):
            other = b if a == region else a
            border = shapely.line_merge(ring.intersection(main[other].exterior))
            longest = max(shapely.get_parts(border), key=lambda g: g.length)
            order.append((ring.project(longest.interpolate(0.5, normalized=True)), other))
    clockwise = not ring.is_ccw
    return [other for _, other in sorted(order, reverse=clockwise)]


def mirrored(faces_a, edges_a, faces_b, edges_b, n):
    """Is b a mirror image of a? False if b can be deformed into a directly.

    Every relabeling is tried, because one diagram can have several. The border
    of the innermost region is enough: if it runs the same way round, the
    relabeled diagrams have the same orientation.
    """
    centre = (1 << n) - 1
    order_a = _neighbour_order(faces_a, edges_a, centre)
    order_b = _neighbour_order(faces_b, edges_b, centre)
    if len(order_a) < 3:
        return False
    for perm in _isomorphisms(edges_a, edges_b, n, first_only=False):
        moved = [_permute(m, perm) for m in order_a]
        at = moved.index(order_b[0])
        if moved[at:] + moved[:at] == order_b:
            return False
    return True


def _curves_match(moved, curves):
    """Is the moved set of curves the same set, within the tolerance?"""
    worst = 0.0
    free = set(range(len(curves)))
    for shape in moved:
        near = [
            j for j in free
            if max(abs(a - b) for a, b in zip(shape.bounds, curves[j].bounds, strict=True))
            <= SYMMETRY_TOLERANCE
        ]
        best = min(
            ((shape.exterior.hausdorff_distance(curves[j].exterior), j) for j in near),
            default=(math.inf, None),
        )
        if best[0] > SYMMETRY_TOLERANCE:
            return None
        worst = max(worst, best[0])
        free.discard(best[1])
    return worst


def drawn_rotation_order(curves):
    """Largest k for which a turn by 360/k degrees maps the drawing onto itself."""
    curves = [c.simplify(0.05) for c in curves]
    centre = shapely.ops.unary_union(curves).centroid
    for k in range(12, 1, -1):
        turned = [shapely.affinity.rotate(c, 360 / k, origin=centre) for c in curves]
        if _curves_match(turned, curves) is not None:
            return k
    return 1


def drawn_mirror_axes(curves):
    """Number of mirror axes of the drawing (searched in steps of 1 degree)."""
    curves = [c.simplify(0.05) for c in curves]
    centre = shapely.ops.unary_union(curves).centroid
    hits = []
    for angle in range(180):
        a = math.radians(2 * angle)
        m = [math.cos(a), math.sin(a), math.sin(a), -math.cos(a)]
        dx = centre.x - m[0] * centre.x - m[1] * centre.y
        dy = centre.y - m[2] * centre.x - m[3] * centre.y
        moved = [shapely.affinity.affine_transform(c, m + [dx, dy]) for c in curves]
        if _curves_match(moved, curves) is not None:
            hits.append(angle)
    axes = 0
    for angle in hits:
        if angle - 1 not in hits and not (angle == 0 and 179 in hits):
            axes += 1
    return axes


def is_monotone(edges, n):
    up, down = set(), set()
    for a, b in edges:
        low, high = (a, b) if a.bit_count() < b.bit_count() else (b, a)
        up.add(low)
        down.add(high)
    return all(m in up and m in down for m in range(1, (1 << n) - 1))


def is_convex(curves):
    return all(c.area / c.convex_hull.area > 0.998 for c in curves)


def verify(curves):
    """Run all checks. Returns (report, faces, edges, cleaned curves)."""
    n = len(curves)
    cleaned, removed = [], 0.0
    for curve in curves:
        simple, area = clean_curve(curve)
        cleaned.append(simple)
        removed += area

    faces = compute_faces(cleaned)
    noise = 0
    pieces = {}
    for mask, parts in faces.items():
        real = [p for p in parts if p.area >= NOISE_AREA]
        noise += len(parts) - len(real)
        pieces[mask] = len(real)

    expected = (1 << n) - 1
    missing = [m for m in range(1, 1 << n) if not pieces.get(m)]
    split = {m: k for m, k in sorted(pieces.items()) if m and k > 1}
    holes = pieces.get(0, 0)
    shared = shared_borders(cleaned)
    points = crossings(cleaned)
    multiple = [p for p in points if len(p[2]) > 2]
    edges = region_adjacency(faces, n)

    independent = not missing
    connected = independent and not split and not holes
    if not independent:
        status = "euler"
    elif not connected:
        status = "independent"
    elif shared:
        status = "shared"
    else:
        status = "venn"

    is_venn = status == "venn"
    # Euler's formula: 2^n faces with every crossing of degree 4 gives exactly
    # 2^n - 2 crossings. Both counts have to agree before we say "simple".
    simple = is_venn and not multiple and len(points) == (1 << n) - 2
    rotation = drawn_rotation_order(cleaned)

    report = {
        "status": status,
        "n": n,
        "expectedRegions": expected,
        "presentRegions": expected - len(missing),
        "connectedRegions": expected - len(missing) - len(split),
        "missing": missing,
        "split": {str(m): k for m, k in split.items()},
        "outsideHoles": holes,
        "noisePieces": noise,
        "removedLoopArea": round(removed, 4),
        "sharedBorders": [[i, j, length] for i, j, length in shared],
        "crossings": len(points) if not shared else None,
        "multipleCrossings": len(multiple) if not shared else None,
        "simple": simple if not shared else None,
        "rotation": rotation,
        "symmetric": rotation == n and is_venn,
        "mirrorAxes": drawn_mirror_axes(cleaned),
        "convex": is_convex(cleaned),
        "monotone": is_monotone(edges, n) if connected else None,
        "polar": bool(_isomorphisms(edges, edges, n, complement=True)) if connected else None,
        "relabelings": len(_isomorphisms(edges, edges, n, first_only=False)) if connected else None,
    }
    return report, faces, edges, cleaned
