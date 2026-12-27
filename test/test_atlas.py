"""Every claim in the catalogue is compared with the geometry."""

import json
import pathlib

import pytest

from venn7.bezier import BezierPath
from venn7.build_atlas import build, main

ROOT = pathlib.Path(__file__).parent.parent
NOT_VENN = {"venn-4e-set-euler": "euler", "venn-7a-set-edwards": "independent", "venn-8-set": "independent"}
SYMMETRIC = {
    "victoria", "adelaide", "massey", "manawatu", "palmerston_north", "hamilton", "5",
    "venn-2-set", "venn-3-set",
}
POLAR_SYMMETRIC = {"victoria", "adelaide", "massey", "manawatu", "palmerston_north", "hamilton"}


@pytest.fixture(scope="module")
def checks():
    return build()[1]


@pytest.fixture(scope="module")
def content():
    return json.loads((ROOT / "content/diagrams.json").read_text("utf-8"))


def test_generated_files_are_up_to_date():
    assert main(["--check"]) == 0


def test_every_model_has_a_check_and_a_description(checks, content):
    assert set(checks) == set(content)
    assert {p.stem for p in (ROOT / "models").glob("*.svg")} <= set(checks)
    assert len(checks) == 41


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
            assert check["n"] in (2, 3, 5, 7), name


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
