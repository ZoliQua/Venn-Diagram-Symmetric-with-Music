"""The diagrams that are drawn from published numbers, letters and sequences."""

import json
import pathlib

import pytest
import shapely.ops

import venn7.build_atlas
import venn7.published as published
import venn7.symmetric as symmetric
import venn7.venn
import venn7.verify

ROOT = pathlib.Path(__file__).parent.parent


@pytest.fixture(scope="module")
def all_seven():
    return symmetric.find_all(7)


def key(sequence, n=7):
    """The smallest of the four strings names a diagram, whichever way it is turned."""
    return min(symmetric.gruenbaum_strings(sequence, n).values())


def is_polar(sequence):
    w, x, y, z = (symmetric.gruenbaum_strings(sequence, 7)[c] for c in "wxyz")
    return w == x or w == z


def test_there_are_exactly_23_and_six_are_polar_symmetric(all_seven):
    assert len(all_seven) == 23
    assert sum(map(is_polar, all_seven.values())) == 6


def test_the_six_named_diagrams_are_the_polar_ones(all_seven):
    named = set()
    for name in venn7.venn.DIAGRAMS_LIST[:6]:
        # The matrix counts from the inside out, a sequence from the outside in.
        named.add(key([7 - c for c in venn7.venn.DIAGRAMS[name].flattened_row_swaps]))
    assert named == {k for k, s in all_seven.items() if is_polar(s)}


def test_figure_11_has_the_other_17(all_seven):
    printed = [string for _, string, _ in symmetric.FIGURE_11]
    assert set(printed) == {k for k, s in all_seven.items() if not is_polar(s)}
    for position, (letter, string, _) in enumerate(symmetric.FIGURE_11, 1):
        strings = symmetric.gruenbaum_strings(symmetric.figure_11_sequence(position), 7)
        assert strings[letter] == string == min(strings.values()), position


def test_the_missing_digit_of_number_11(all_seven):
    others = {string for i, (_, string, _) in enumerate(symmetric.FIGURE_11, 1) if i != 11}
    left = [k for k, s in all_seven.items() if not is_polar(s) and k not in others]
    assert left == ["13532546453612542616251342431614253" + "6"]


def test_number_14_is_the_example_of_the_newroz_paper():
    example = [1, 3, 2, 5, 4, 3, 2, 3, 4, 6, 5, 4, 3, 2, 5, 4, 3, 4]
    assert key(example) == symmetric.FIGURE_11[13][1]


def test_smaller_cases():
    assert [len(symmetric.find_all(n)) for n in (3, 5)] == [1, 1]


@pytest.mark.parametrize("position", range(1, 18))
def test_the_drawing_has_the_crossings_of_the_sequence(position):
    """Regions next to each other in the drawing are those of the sequence."""
    data = json.loads((ROOT / f"app/data/diagrams/venn-7s{position:02d}-set-symmetric.json").read_text())
    curves = [venn7.build_atlas._parse_polygons(c) for c in data["curves"]]
    drawn = venn7.verify.verify(curves)[2]
    assert venn7.verify.isomorphic(drawn, edges_of(symmetric.figure_11_sequence(position), 7), 7)


def edges_of(sequence, n):
    """Pairs of neighbouring regions, from the crossings alone."""
    order, edges = list(range(n)), set()
    for c in sequence * n:
        a, b = order[c - 1], order[c]
        outside = sum(1 << i for i in order[: c - 1])
        middle = [outside | 1 << a, outside | 1 << b]
        for m in middle:
            edges |= {(outside, m), (m, outside | 1 << a | 1 << b)}
        order[c - 1], order[c] = b, a
    return {tuple(sorted(e)) for e in edges}


def test_sequences_with_an_error_are_refused():
    good = symmetric.figure_11_sequence(1)
    symmetric.crossings_of(good, 7)
    for i in range(len(good)):
        with pytest.raises(ValueError):
            symmetric.crossings_of(good[:i] + good[i + 1:], 7)


def test_newroz_sequence():
    sequence = symmetric.newroz_sequence()
    assert len(symmetric.NEWROZ_ALPHA) == (2**10 - 10**2) // 11 == 84
    assert len(sequence) == 186
    assert len(symmetric.crossings_of(sequence, 11)) == 2046


def test_newroz_drawing():
    curves = [c.simplify(0.01) for c in symmetric.ring_curves(symmetric.newroz_sequence(), 11)]
    report, faces, edges, _ = venn7.verify.verify(curves)
    assert report["status"] == "venn" and report["simple"] and report["symmetric"]
    assert report["connectedRegions"] == 2047 and report["crossings"] == 2046
    assert venn7.verify.isomorphic(edges, edges_of(symmetric.newroz_sequence(), 11), 11)
    # Far above the limit for noise, so nothing is there by accident.
    assert min(p[0].area for p in faces.values()) > 5 * venn7.verify.NOISE_AREA


@pytest.mark.parametrize("name", [
    p.stem for p in sorted((ROOT / "app/data/diagrams").glob("*.json"))
])
def test_walks_change_one_set_at_a_time(name):
    data = json.loads((ROOT / f"app/data/diagrams/{name}.json").read_text("utf-8"))
    walk = data["walk"]
    if walk:
        assert sorted(walk) == list(range(1, 1 << data["n"]))
        assert all((a ^ b).bit_count() == 1 for a, b in zip(walk, walk[1:], strict=False))


def test_triangles():
    curves = published.triangles()
    report, faces, _, _ = venn7.verify.verify(curves)
    assert all(len(c.exterior.coords) == 4 for c in curves)
    assert report["status"] == "venn" and report["simple"] and report["convex"]
    assert (report["connectedRegions"], report["crossings"]) == (63, 62)
    areas = [p[0].area for m, p in faces.items() if m]
    # The description says 0.003 percent.
    assert round(100 * min(areas) / shapely.ops.unary_union(curves).area, 3) == 0.003


@pytest.mark.parametrize("n", [2, 3, 4, 5])
def test_polyominoes(n):
    cells = published.polyomino_cells(n)
    # Every combination of letters is printed in exactly one square.
    assert len(cells) == 2**n - 1 == len({frozenset(c) for c in cells.values()})
    shapes = [{at for at, c in cells.items() if letter in c} for letter in "ABCDE"[:n]]
    assert all(len(s) == 2 ** (n - 1) for s in shapes)
    assert all(published.congruent_copies(s) == published.congruent_copies(shapes[0]) for s in shapes)
    report, faces, _, _ = venn7.verify.verify(published.polyominoes(n))
    assert report["status"] == "shared" and report["connectedRegions"] == 2**n - 1
    areas = [p[0].area for m, p in faces.items() if m]
    assert max(areas) - min(areas) < 1e-6
