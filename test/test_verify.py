"""The checker itself: it must accept real Venn diagrams and reject others."""

import math

import pytest
import shapely.affinity
from shapely.geometry import Point, box

from venn7.build_atlas import difference, load_matrix_diagrams
from venn7.edwards import edwards_curves
from venn7.verify import isomorphic, mirrored, verify


def circles(n, distance):
    return [
        Point(distance * math.cos(2 * math.pi * i / n), distance * math.sin(2 * math.pi * i / n)).buffer(
            20, quad_segs=64
        )
        for i in range(n)
    ]


def test_three_circles_are_a_simple_symmetric_venn_diagram():
    report, *_ = verify(circles(3, 12))
    assert report["status"] == "venn"
    assert (report["simple"], report["symmetric"], report["convex"]) == (True, True, True)
    assert (report["monotone"], report["polar"]) == (True, True)
    assert (report["crossings"], report["mirrorAxes"], report["rotation"]) == (6, 3, 3)


def test_four_circles_miss_two_regions():
    report, *_ = verify(circles(4, 14))
    assert report["status"] == "euler"
    assert sorted(report["missing"]) == [0b0101, 0b1010]


def test_a_region_in_two_pieces_is_not_a_venn_diagram():
    # Two crossing bars: every combination exists, but each bar sticks out twice.
    report, *_ = verify([box(-40, -10, 40, 10), box(-10, -40, 10, 40)])
    assert report["status"] == "independent"
    assert report["split"] == {"1": 2, "2": 2}


def test_three_curves_through_one_point_are_not_simple():
    # Half planes cut from boxes: all three borders pass through (0, 0).
    base = box(0, -50, 100, 50)
    report, *_ = verify([shapely.affinity.rotate(base, a, origin=(0, 0)) for a in (0, 60, 120)])
    assert report["simple"] is False


def test_shared_borders_are_reported():
    report, *_ = verify([box(0, 0, 40, 40), box(20, 0, 60, 40)])
    assert report["status"] == "shared"
    # Whether crossings are simple cannot be told when borders coincide.
    assert report["simple"] is None


@pytest.mark.parametrize("n", range(3, 9))
def test_edwards_construction(n):
    report, *_ = verify(edwards_curves(n))
    assert report["status"] == "venn"
    assert report["simple"] and report["monotone"]
    assert report["crossings"] == 2**n - 2


def test_isomorphism():
    three = verify(circles(3, 12))[2]
    turned = verify([shapely.affinity.rotate(c, 25, origin=(0, 0)) for c in reversed(circles(3, 12))])[2]
    bars = verify(circles(3, 25))[2]
    assert isomorphic(three, turned, 3)
    assert not isomorphic(three, bars, 3)


def test_a_mirror_image_is_recognised():
    curves = next(c for name, c, _ in load_matrix_diagrams() if name == "adelaide")
    flipped = [shapely.affinity.scale(c, -1, 1, origin=(0, 0)) for c in curves]
    (report, faces_a, a, _), (_, faces_b, b, _) = verify(curves), verify(flipped)
    assert report["status"] == "venn"
    assert not mirrored(faces_a, a, faces_a, a, 7)
    assert isomorphic(a, b, 7) and mirrored(faces_a, a, faces_b, b, 7)


def test_generated_files_may_differ_in_the_last_decimals_only():
    square = "M0 0L10 0L10 10L0 10Z"
    assert None is difference({"regions": [square]}, {"regions": ["M10 0L10 10L0 10.01L0 0L5 0.01Z"]})
    assert difference({"regions": [square]}, {"regions": ["M0 0L10 0L10 10L0 9Z"]})
    assert difference({"regions": [square]}, {"regions": [""]})
    assert difference({"walk": [1, 3]}, {"walk": [1, 2]})
    assert difference({"text": "one"}, {"text": "two"})
    assert difference({"simple": True}, {"simple": False})
