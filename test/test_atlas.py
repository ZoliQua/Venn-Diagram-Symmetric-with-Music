"""Every claim in the catalogue is compared with the geometry."""

import json
import pathlib

import pytest
from shapely.geometry import Point

from venn7.bezier import BezierPath
from venn7.build_atlas import POLYGONS, _parse_polygons, build, main

ROOT = pathlib.Path(__file__).parent.parent
NOT_VENN = {"venn-4e-set-euler": "euler", "venn-7a-set-edwards": "independent", "venn-8-set": "independent"}
SYMMETRIC = {
    "victoria", "adelaide", "massey", "manawatu", "palmerston_north", "hamilton", "5",
    "venn-2-set", "venn-3-set", "venn-11-set-newroz",
} | {f"venn-7s{i:02d}-set-symmetric" for i in range(1, 18)}
POLAR_SYMMETRIC = {"victoria", "adelaide", "massey", "manawatu", "palmerston_north", "hamilton"}


@pytest.fixture(scope="module")
def checks():
    return build()[1]


@pytest.fixture(scope="module")
def content():
    return json.loads((ROOT / "content/diagrams.json").read_text("utf-8"))


def test_generated_files_are_up_to_date():
    assert main(["--check"]) == 0


def test_labels_are_inside_their_regions():
    tested = 0
    for path in (ROOT / "app/data/diagrams").glob("*.json"):
        data = json.loads(path.read_text("utf-8"))
        for region, spot in zip(data["regions"], data["spots"], strict=True):
            if spot and POLYGONS.fullmatch(region):
                x, y, radius = spot
                circle = Point(x, y).buffer(radius * 0.95)
                assert _parse_polygons(region).buffer(0.05).contains(circle), (path.stem, spot)
                tested += 1
    assert tested > 2000


def test_redrawn_originals_are_the_diagrams_they_are_named_after():
    catalogue = json.loads((ROOT / "app/data/catalogue.json").read_text("utf-8"))
    twins = {e["id"]: {t["id"]: t["mirrored"] for t in e["twins"]} for e in catalogue["diagrams"]}
    mirrored = {"adelaide", "massey"}
    for name in POLAR_SYMMETRIC:
        assert twins[f"venn-7e-set-{name.replace('_', '-')}"][name] is (name in mirrored), name
    assert twins["venn-7c-set-adelaide"]["adelaide"] is True


def test_every_model_has_a_check_and_a_description(checks, content):
    assert set(checks) == set(content)
    assert {p.stem for p in (ROOT / "models").glob("*.svg")} <= set(checks)
    assert len(checks) == 64


def test_new_diagrams_are_not_redrawings_of_others():
    catalogue = json.loads((ROOT / "app/data/catalogue.json").read_text("utf-8"))
    new = [e for e in catalogue["diagrams"] if "7s" in e["id"]]
    assert len(new) == 17
    assert not any(e["twins"] for e in new)


def test_exactly_three_diagrams_are_not_venn_diagrams(checks):
    failed = {k: c["status"] for k, c in checks.items() if c["status"] not in ("venn", "shared")}
    assert failed == NOT_VENN


def test_simple_diagrams_satisfy_euler(checks):
    for name, check in checks.items():
        if check["simple"]:
            assert check["crossings"] == 2 ** check["n"] - 2, name


def test_symmetry(checks):
    assert {k for k, c in checks.items() if c["symmetric"] and c["status"] == "venn"} == SYMMETRIC
    # Henderson 1963: a symmetric Venn diagram needs a prime number of sets.
    for name, check in checks.items():
        if check["symmetric"] and check["status"] in ("venn", "shared"):
            assert check["n"] in (2, 3, 5, 7, 11), name


def test_the_six_originals_are_monotone_and_polar_symmetric(checks):
    for name in POLAR_SYMMETRIC:
        assert checks[name]["monotone"] and checks[name]["polar"], name


def test_references(content):
    references = json.loads((ROOT / "content/references.json").read_text("utf-8"))
    used = {key for entry in content.values() for key in entry["refs"]}
    assert used <= set(references)
    for key, reference in references.items():
        assert reference["short"] and reference["full"] and reference["url"].startswith("https://"), key


def test_numbers_with_an_exponent_are_parsed():
    path = BezierPath.from_svg_path("M 0,0 C 1e-3,2 3,-4.5E-2 5,6 Z")
    assert abs(path.beziers[0].control_points[1][0] - 0.001) < 1e-9
