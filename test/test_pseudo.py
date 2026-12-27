"""The pseudo-symmetric diagrams of Ruskey and Weston, and Edwards for nine and ten sets."""

import math

import pytest
import shapely
import shapely.affinity

import venn7.edwards
import venn7.pseudo
import venn7.verify

SIZES = {8: (2, 70), 9: (3, 126)}


@pytest.mark.parametrize("n", SIZES)
def test_the_crossing_table_describes_a_venn_diagram(n):
    turns, words = venn7.pseudo.slices(n)
    orders = venn7.pseudo.orders(n)
    assert (turns, len(words)) == SIZES[n]
    assert len(words) == math.comb(n, n // 2)  # the fewest that a monotone diagram can have
    assert all(sorted(word) == list(range(len(word))) for word in words)
    assert orders[0] == orders[-1]  # the curves are closed
    # A region is known by the set of curves around it, that is by the first k curves
    # of an order. All 2^n - 1 sets have to appear.
    assert len({frozenset(order[:k]) for order in orders for k in range(1, n + 1)}) == 2**n - 1


@pytest.mark.parametrize("n", SIZES)
def test_the_pattern_repeats_but_the_curves_differ(n):
    turns, words = venn7.pseudo.slices(n)
    size = len(words) // turns
    # Ignoring the colours, every slice has the same crossings.
    assert [len(w) for w in words] == [len(w) for w in words[:size]] * turns
    curves = venn7.pseudo.pseudo_curves(n)
    lines = shapely.unary_union([c.exterior for c in curves])
    turned = shapely.affinity.rotate(lines, 360 / turns, origin=(0, 0))
    assert lines.hausdorff_distance(turned) < 0.05
    # Lemma 2 of the paper: no two curves are congruent.
    for i, a in enumerate(curves):
        for b in curves[:i]:
            copies = [
                shapely.affinity.rotate(m, 360 * k / len(words), origin=(0, 0))
                for m in (b, shapely.affinity.scale(b, -1, 1, origin=(0, 0))) for k in range(len(words))
            ]
            assert min(a.symmetric_difference(c).area for c in copies) > 1


@pytest.mark.parametrize("n", SIZES)
def test_the_drawing_is_exact(n):
    curves = venn7.pseudo.pseudo_curves(n)
    faces = venn7.verify.compute_faces(curves)
    # Not even a sliver too many, although up to n curves meet in one point.
    assert sorted(faces) == list(range(1, 2**n))
    assert all(len(pieces) == 1 and pieces[0].area > 0.5 for pieces in faces.values())
    points = venn7.verify.crossings(curves)
    assert len(points) == SIZES[n][1]
    assert max(len(p[2]) for p in points) == n


@pytest.mark.parametrize("n", [9, 10])
def test_edwards_with_nine_and_ten_sets(n):
    curves = venn7.edwards.edwards_curves(n, **venn7.edwards.FINE[n])
    faces = venn7.verify.compute_faces(curves)
    assert sorted(m for m in faces if m) == list(range(1, 2**n))
    assert all(len(pieces) == 1 for pieces in faces.values())
    assert min(pieces[0].area for pieces in faces.values()) > venn7.verify.NOISE_AREA
    pairs = [(a, b) for i, a in enumerate(curves) for b in curves[:i]]
    assert sum(len(shapely.get_parts(a.exterior.intersection(b.exterior))) for a, b in pairs) == 2**n - 2
