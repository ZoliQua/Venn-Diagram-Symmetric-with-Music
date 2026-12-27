"""Build everything the web app and the documentation need.

    PYTHONPATH=src python -m venn7.build_atlas          write the files
    PYTHONPATH=src python -m venn7.build_atlas --check  fail if they are stale

Input:
  models/matrix-diagrams.json   the seven diagrams of the original venn7
  models/*.svg                  the SVG collection
  src/venn7/edwards.py          four diagrams drawn from a formula
  src/venn7/published.py        triangles and polyominoes, from published tables
  src/venn7/symmetric.py        symmetric diagrams, from published sequences
  src/venn7/pseudo.py           pseudo-symmetric diagrams, from published figures
  content/*.json                texts, origins and references

Output:
  app/data/catalogue.json       index, checks and thumbnails of all diagrams
  app/data/diagrams/<id>.json   curves, regions, label positions of one diagram
  docs/ATLAS.md, docs/ATLAS.hu.md
"""

import json
import pathlib
import random
import re
import sys

import shapely
import shapely.affinity
import shapely.geometry
import shapely.ops

import venn7.bezier
import venn7.edwards
import venn7.pseudo
import venn7.published
import venn7.svg_loader
import venn7.symmetric
import venn7.venn
import venn7.verify

ROOT = pathlib.Path(__file__).resolve().parents[2]

# Largest shift of an outline point when the drawing is thinned out, in units of
# the 100 x 100 drawing (0.01 is a twelfth of a pixel on an 800 pixel canvas).
SIMPLIFY = 0.01
THUMB_SIMPLIFY = 0.35

COMPUTED = {f"venn-{n}g-set-edwards-computed": n for n in (7, 8, 9, 10)}

# Decimals of the coordinates. Diagrams with very small regions need more than two.
DIGITS = {
    "venn-6c-set-carroll": 4, "venn-11-set-newroz": 3, "venn-8r-set-ruskey-weston": 3,
    "venn-9r-set-ruskey-weston": 3, "venn-9g-set-edwards-computed": 3, "venn-10g-set-edwards-computed": 3,
}
THUMB_FINER = {
    "venn-11-set-newroz": 0.12, "venn-9g-set-edwards-computed": 0.12, "venn-10g-set-edwards-computed": 0.12,
}
# Many curves meet in one point here. Thinning out each curve by itself would tear it apart.
EXACT = {"venn-8r-set-ruskey-weston", "venn-9r-set-ruskey-weston"}


def number(value, digits=2):
    text = f"{value:.{digits}f}".rstrip("0").rstrip(".")
    return "0" if text in ("-0", "") else text


def polygon_path(polygon, digits=2):
    parts = []
    for ring in [polygon.exterior, *polygon.interiors]:
        points = list(ring.coords)[:-1]
        parts.append(
            "M" + "L".join(f"{number(x, digits)} {number(y, digits)}" for x, y in points) + "Z"
        )
    return "".join(parts)


def bezier_path(svg_path, digits=2):
    """Round a Bezier path from the original data."""
    path = venn7.bezier.BezierPath.from_svg_path(svg_path)
    start = path.beziers[0].control_points[0]
    out = [f"M{number(start[0], digits)} {number(start[1], digits)}"]
    for bezier in path.beziers:
        out.append(
            "C" + " ".join(number(v, digits) for v in bezier.control_points[1:].flatten())
        )
    return "".join(out) + "Z"


def sample_bezier(svg_path, steps=24):
    path = venn7.bezier.BezierPath.from_svg_path(svg_path)
    return shapely.geometry.Polygon(
        [tuple(float(v) for v in b(i / steps)) for b in path.beziers for i in range(steps)]
    )


def load_matrix_diagrams():
    data = json.loads((ROOT / "models" / "matrix-diagrams.json").read_text("utf-8"))
    for name in data["diagrams_list"]:
        item = data[name]
        n = item["n"]
        base = sample_bezier(item["curve"])
        curves = turned_copies(base, n)
        regions = [bezier_path(r) if r else "" for r in item["regions"]]
        yield name, curves, regions


def load_svg_diagrams():
    for name, model in venn7.svg_loader.discover_models(ROOT / "models").items():
        cx, cy, scale = model._get_normalization_transform()
        yield name, [model._normalize_geom(c, cx, cy, scale) for c in model.get_curves()], None


def load_computed_diagrams():
    for name, n in COMPUTED.items():
        yield name, venn7.edwards.edwards_curves(n, **venn7.edwards.FINE.get(n, {})), None


def turned_copies(base, n):
    return [shapely.affinity.rotate(base, 360 * i / n, origin=(0, 0)) for i in range(n)]


def load_published_diagrams():
    yield "venn-6c-set-carroll", venn7.published.triangles(), None
    for n in venn7.published.POLYOMINOES:
        yield f"venn-{n}p-set-polyomino", venn7.published.polyominoes(n), None
    for position in range(1, len(venn7.symmetric.FIGURE_11) + 1):
        matrix = venn7.symmetric.matrix_string(venn7.symmetric.figure_11_sequence(position), 7)
        diagram = venn7.venn.VennDiagram(7, matrix, renderer_args={"extra_outer_spacing": 1})
        base = sample_bezier(diagram.get_spline().as_svg_path())
        yield f"venn-7s{position:02d}-set-symmetric", turned_copies(base, 7), None
    for n in venn7.pseudo.CROSSINGS:
        yield f"venn-{n}r-set-ruskey-weston", venn7.pseudo.pseudo_curves(n), None
    sequence = venn7.symmetric.newroz_sequence()
    yield "venn-11-set-newroz", venn7.symmetric.ring_curves(sequence, 11), None


def load_all():
    yield from load_matrix_diagrams()
    yield from load_svg_diagrams()
    yield from load_computed_diagrams()
    yield from load_published_diagrams()


def label_spot(polygon, digits=2):
    """Centre and radius of the largest circle that fits in the polygon."""
    line = shapely.maximum_inscribed_circle(polygon, tolerance=0.05 if digits == 2 else 0.005)
    (x, y) = line.coords[0]
    return [float(number(v, digits)) for v in (x, y, line.length)]


def long_walk(edges, n, seed=7, steps=1_000_000):
    """Like one_note_walk, for region graphs that are too large for restarts.

    A path that cannot go on is turned at a random earlier neighbour of its end
    (Posa's rotation), so that it gets a new end and can grow again.
    """
    neighbours = {m: set() for m in range(1, 1 << n)}
    for a, b in edges:
        if a and b:
            neighbours[a].add(b)
            neighbours[b].add(a)
    neighbours = {m: sorted(others) for m, others in neighbours.items()}
    rng = random.Random(seed)
    path = [1]
    place = {1: 0}
    for _ in range(steps):
        if len(path) == len(neighbours):
            return path
        free = [m for m in neighbours[path[-1]] if m not in place]
        if free:
            rank = [sum(k not in place for k in neighbours[m]) for m in free]
            here = rng.choice([m for m, r in zip(free, rank, strict=True) if r == min(rank)])
            place[here] = len(path)
            path.append(here)
            continue
        turns = [m for m in neighbours[path[-1]] if place[m] < len(path) - 2]
        keep = place[rng.choice(turns)] + 1 if turns and rng.random() > 0.02 else 0
        path[keep:] = path[keep:][::-1]
        for i in range(keep, len(path)):
            place[path[i]] = i
    return None


def one_note_walk(edges, n, seed=7):
    """A walk that visits every region once and changes one set per step.

    This is a Hamilton path in the region graph (without the outside). It is
    searched with Warnsdorff's rule and random restarts, and the result is only
    returned when it is complete.
    """
    neighbours = {m: set() for m in range(1, 1 << n)}
    for a, b in edges:
        if a and b:
            neighbours[a].add(b)
            neighbours[b].add(a)
    rng = random.Random(seed)
    # Neighbours differ in parity, so the path must start at an odd weight.
    starts = [m for m in neighbours if m.bit_count() == 1]
    for _ in range(4000):
        here = rng.choice(starts)
        path, left = [here], set(neighbours) - {here}
        while left:
            options = [m for m in neighbours[here] if m in left]
            if not options:
                break
            rank = {m: len(neighbours[m] & left) for m in options}
            least = min(rank.values())
            here = rng.choice(sorted(m for m in options if rank[m] == least))
            path.append(here)
            left.discard(here)
        if not left:
            return path
    return None


def has_turn_relabeling(edges, n):
    """Does a cyclic relabeling of all n curves map the region graph to itself?"""
    for perm in venn7.verify._isomorphisms(edges, edges, n, first_only=False):
        seen, at = 0, 0
        while True:
            at = perm[at]
            seen += 1
            if at == 0:
                break
        if seen == n:
            return True
    return False


def build():
    """Return {relative path: text} for the data files, and the checks."""
    content = json.loads((ROOT / "content" / "diagrams.json").read_text("utf-8"))
    files, checks, graphs, thumbs, checked_faces = {}, {}, {}, {}, {}

    for name, curves, given_regions in load_all():
        if given_regions is None and name not in EXACT:
            curves = [c.simplify(SIMPLIFY) for c in curves]
        report, faces, edges, cleaned = venn7.verify.verify(curves)
        n = report["n"]
        connected = report["status"] in ("venn", "shared")
        report["turnRelabeling"] = has_turn_relabeling(edges, n) if connected else None
        checks[name] = report
        # Region graphs only identify a diagram when no borders are shared.
        graphs[name] = (n, edges if report["status"] == "venn" else None)
        checked_faces[name] = faces

        digits = DIGITS.get(name, 2)
        regions, spots = [""], [None]
        for mask in range(1, 1 << n):
            parts = [p for p in faces.get(mask, []) if p.area >= venn7.verify.NOISE_AREA]
            regions.append("".join(polygon_path(p, digits) for p in parts))
            spots.append(label_spot(parts[0], digits) if parts else None)
        data = {
            "id": name,
            "n": n,
            "curves": [polygon_path(c, digits) for c in cleaned],
            "regions": given_regions or regions,
            "spots": spots,
            "walk": (one_note_walk if n < 9 else long_walk)(edges, n) if connected else None,
        }
        files[f"app/data/diagrams/{name}.json"] = json.dumps(data, separators=(",", ":")) + "\n"
        thumbs[name] = [polygon_path(c.simplify(THUMB_FINER.get(name, THUMB_SIMPLIFY)), 1) for c in cleaned]

    entries = []
    for name, report in checks.items():
        n, edges = graphs[name]
        twins = [
            {"id": other, "mirrored": venn7.verify.mirrored(
                checked_faces[name], edges, checked_faces[other], other_edges, n)}
            for other, (m, other_edges) in graphs.items()
            if other != name and m == n and edges and other_edges
            and venn7.verify.isomorphic(edges, other_edges, n)
        ]
        entries.append(
            {"id": name, "n": n, **content[name], "check": report, "twins": twins,
             "thumb": thumbs[name]}
        )
    references = json.loads((ROOT / "content" / "references.json").read_text("utf-8"))
    files["app/data/catalogue.json"] = (
        json.dumps({"diagrams": entries, "references": references}, ensure_ascii=False,
                   separators=(",", ":")) + "\n"
    )
    for language, path in (("en", "docs/ATLAS.md"), ("hu", "docs/ATLAS.hu.md")):
        files[path] = atlas_page(entries, references, language)
    return files, checks


WORDS = {
    "en": {
        "title": "Atlas of the diagrams",
        "intro": "Every diagram in the app, where it comes from, and what the automatic check found. "
                 "This file is generated by `python -m venn7.build_atlas` from `content/` and the "
                 "geometry; do not edit it by hand.",
        "other": "[Magyarul](ATLAS.hu.md)",
        "sets": "{n} sets",
        "table": "| Diagram | Check | Simple | Symmetric drawing | Monotone | Origin |",
        "status": {"venn": "Venn diagram", "shared": "all regions, shared borders",
                   "independent": "not a Venn diagram: split regions",
                   "euler": "not a Venn diagram: missing regions"},
        "origin": {"verified": "verified", "partial": "construction verified, drawing not",
                   "unverified": "not verified"},
        "yes": "yes", "no": "no", "na": "n/a",
        "source": "Sources", "same": "The same diagram, drawn differently", "mirrored": " (mirrored)",
        "refs": "References",
        "checked": "Check",
        "line": "{c} of {e} regions present and connected",
        "crossings": "{x} crossings",
    },
    "hu": {
        "title": "A diagramok atlasza",
        "intro": "Az alkalmazás minden diagramja: honnan származik, és mit talált az automatikus "
                 "ellenőrzés. A fájlt a `python -m venn7.build_atlas` készíti a `content/` mappából "
                 "és a geometriából; kézzel ne szerkeszd.",
        "other": "[In English](ATLAS.md)",
        "sets": "{n} halmaz",
        "table": "| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |",
        "status": {"venn": "Venn-diagram", "shared": "minden tartomány megvan, közös határokkal",
                   "independent": "nem Venn-diagram: szétesett tartományok",
                   "euler": "nem Venn-diagram: hiányzó tartományok"},
        "origin": {"verified": "igazolt", "partial": "a szerkesztés igazolt, a rajz nem",
                   "unverified": "nem igazolt"},
        "yes": "igen", "no": "nem", "na": "nem értelmezett",
        "source": "Források", "same": "Ugyanez a diagram, másképp rajzolva", "mirrored": " (tükrözve)",
        "refs": "Irodalom", "checked": "Ellenőrzés",
        "line": "{e} tartományból {c} van meg és összefüggő",
        "crossings": "{x} metszéspont",
    },
}


def atlas_page(entries, references, language):
    w = WORDS[language]

    def flag(value):
        return w["na"] if value is None else w["yes"] if value else w["no"]

    lines = [f"# {w['title']}", "", w["other"], "", w["intro"], ""]
    titles = {e["id"]: e["title"][language] for e in entries}
    for n in sorted({e["n"] for e in entries}):
        group = [e for e in entries if e["n"] == n]
        lines += [f"## {w['sets'].format(n=n)}", "", w["table"], "|" + " --- |" * 6]
        for e in group:
            c = e["check"]
            lines.append(
                f"| {e['title'][language]} | {w['status'][c['status']]} | {flag(c['simple'])} | "
                f"{flag(c['rotation'] == c['n'])} | {flag(c['monotone'])} | {w['origin'][e['origin']]} |"
            )
        lines.append("")
        for e in group:
            c = e["check"]
            lines += [f"### {e['title'][language]}", "", f"`{e['id']}`", "", e["text"][language], ""]
            if e.get("note"):
                lines += [e["note"][language], ""]
            facts = w["line"].format(c=c["connectedRegions"], e=c["expectedRegions"])
            if c["crossings"] is not None:
                facts += ", " + w["crossings"].format(x=c["crossings"])
            lines += [f"{w['checked']}: {w['status'][c['status']]}; {facts}.", ""]
            if e["twins"]:
                same = [titles[t["id"]] + (w["mirrored"] if t["mirrored"] else "") for t in e["twins"]]
                lines += [f"{w['same']}: {', '.join(same)}.", ""]
            if e["refs"]:
                cited = ", ".join(f"[{references[r]['short']}](#{r})" for r in e["refs"])
                lines += [f"{w['source']}: {cited}.", ""]
    lines += [f"## {w['refs']}", ""]
    for key, ref in references.items():
        lines.append(f"- <a id=\"{key}\"></a>{ref['full']} <{ref['url']}>")
    return "\n".join(lines) + "\n"


NUMBER = re.compile(r"-?\d+(?:\.\d+)?")
POLYGONS = re.compile(r"(?:M[-\d. L]+Z)+")
# Libraries round differently on each platform. A border may move by this much.
TOLERANCE = 0.05


def _parse_polygons(path):
    rings = [
        shapely.geometry.Polygon([tuple(map(float, p.split())) for p in part.strip("MZ").split("L")])
        for part in path.replace("Z", "Z|").split("|")
        if part
    ]
    shape = shapely.geometry.Polygon()
    for ring in rings:
        shape = shape.symmetric_difference(ring.buffer(0))
    return shape


def same_path(a, b, tolerance):
    """True if two drawn paths look the same, whatever their points are."""
    if NUMBER.sub("0", a) == NUMBER.sub("0", b):
        numbers = zip(NUMBER.findall(a), NUMBER.findall(b), strict=True)
        if all(abs(float(x) - float(y)) <= tolerance for x, y in numbers):
            return True
    if not (POLYGONS.fullmatch(a) and POLYGONS.fullmatch(b)):
        return False
    a, b = _parse_polygons(a), _parse_polygons(b)
    # What is left of the difference after shrinking it is wider than allowed.
    return a.symmetric_difference(b).buffer(-tolerance / 2).is_empty


def difference(a, b, key="", place=""):
    """Compare generated data. Returns None, or where the first difference is.

    Counts, region numbers and texts must match exactly.
    """
    numbers = isinstance(a, int | float) and isinstance(b, int | float)
    if type(a) is not type(b) and not numbers:
        return f"{place}: {a!r:.80} / {b!r:.80}"
    if isinstance(a, dict):
        if a.keys() != b.keys():
            return f"{place}: keys"
        parts = [(a[k], b[k], k, f"{place}.{k}") for k in a]
    elif isinstance(a, list):
        if len(a) != len(b):
            return f"{place}: length {len(a)} / {len(b)}"
        parts = [(x, y, key, f"{place}[{i}]") for i, (x, y) in enumerate(zip(a, b, strict=True))]
    else:
        if isinstance(a, float) or isinstance(b, float):
            # The largest circle in a region can have several equally good
            # places, so only its radius is compared.
            centre = key == "spots" and place.endswith(("[0]", "[1]"))
            same = centre or abs(a - b) <= TOLERANCE
        elif key in ("curves", "regions", "thumb") and isinstance(a, str):
            same = a == b or same_path(a, b, 2 * THUMB_SIMPLIFY if key == "thumb" else TOLERANCE)
        else:
            same = a == b
        return None if same else f"{place}: {a!r:.80} / {b!r:.80}"
    return next((d for part in parts if (d := difference(*part))), None)


def outdated(path, text):
    """None if the file is up to date, otherwise the reason."""
    if not path.exists():
        return "missing"
    old = path.read_text("utf-8")
    if old == text:
        return None
    return difference(json.loads(old), json.loads(text)) if path.suffix == ".json" else "text differs"


def main(argv):
    files, checks = build()
    if "--check" in argv:
        stale = {p: reason for p, text in files.items() if (reason := outdated(ROOT / p, text))}
        for path in (ROOT / "app/data").rglob("*.json"):
            if (name := path.relative_to(ROOT).as_posix()) not in files:
                stale[name] = "not generated any more"
        if stale:
            print("Stale generated files, run python -m venn7.build_atlas:")
            print("\n".join(f"  {p}  {reason}" for p, reason in stale.items()))
            return 1
        print(f"{len(files)} generated files are up to date")
        return 0
    for path, text in files.items():
        target = ROOT / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(text, "utf-8")
    for name, report in checks.items():
        print(f"{name:32} {report['status']:12} {report['connectedRegions']}/{report['expectedRegions']}")
    size = sum(len(t.encode()) for t in files.values())
    print(f"{len(files)} files, {size / 1024:.0f} kB")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
