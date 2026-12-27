"""Load Venn diagram definitions from SVG files.

Parses SVG files with the structure used by the React Venn Diagram Analyzer
(SVG Version 3.0.0) and converts them into Shapely geometries for region
computation and validation.

Supported SVG shape types:
  - <circle>  (2-set, 3-set diagrams)
  - <ellipse> (4-set, 5-set, 6-set diagrams, with transform matrices)
  - <path>    (7-set, 8-set diagrams, M/L/C/Z commands)
"""

import math
import os
import pathlib
import re
import xml.etree.ElementTree as ET

import numpy as np
import shapely.affinity
import shapely.geometry
import shapely.ops

import venn7.bezier

NAMESPACE = {"svg": "http://www.w3.org/2000/svg"}


def _rect_to_polygon(x, y, width, height, rx=0, ry=0):
    """Convert a rect (optionally with rounded corners) to a Shapely Polygon."""
    if rx == 0 and ry == 0:
        return shapely.geometry.box(x, y, x + width, y + height)
    # Approximate rounded rect with a buffered/intersected shape
    rx = min(rx, width / 2)
    ry = min(ry, height / 2)
    # Build as a polygon with rounded corners using point sampling
    points = []
    n_arc = 8
    # Top-right corner
    for i in range(n_arc + 1):
        angle = -math.pi / 2 + (math.pi / 2) * i / n_arc
        points.append((x + width - rx + rx * math.cos(angle),
                        y + ry + ry * math.sin(angle)))
    # Bottom-right corner
    for i in range(n_arc + 1):
        angle = 0 + (math.pi / 2) * i / n_arc
        points.append((x + width - rx + rx * math.cos(angle),
                        y + height - ry + ry * math.sin(angle)))
    # Bottom-left corner
    for i in range(n_arc + 1):
        angle = math.pi / 2 + (math.pi / 2) * i / n_arc
        points.append((x + rx + rx * math.cos(angle),
                        y + height - ry + ry * math.sin(angle)))
    # Top-left corner
    for i in range(n_arc + 1):
        angle = math.pi + (math.pi / 2) * i / n_arc
        points.append((x + rx + rx * math.cos(angle),
                        y + ry + ry * math.sin(angle)))
    return shapely.geometry.Polygon(points)


def _parse_transform_matrix(transform_str):
    """Parse an SVG transform='matrix(a b c d e f)' into a 6-tuple."""
    match = re.search(
        r"matrix\(\s*([^\)]+)\)", transform_str
    )
    if not match:
        return None
    values = re.findall(r"-?\d+(?:\.\d+)?(?:e[+-]?\d+)?", match.group(1))
    return tuple(float(v) for v in values)


def _circle_to_polygon(cx, cy, r, resolution=64):
    """Convert a circle to a Shapely Polygon."""
    return shapely.geometry.Point(cx, cy).buffer(r, quad_segs=resolution)


def _ellipse_to_polygon(cx, cy, rx, ry, transform_str=None, resolution=64):
    """Convert an ellipse (optionally with SVG transform matrix) to a Shapely Polygon."""
    # Create axis-aligned ellipse as a scaled circle
    circle = shapely.geometry.Point(0, 0).buffer(1.0, quad_segs=resolution)
    ellipse = shapely.affinity.scale(circle, xfact=rx, yfact=ry)
    ellipse = shapely.affinity.translate(ellipse, xoff=cx, yoff=cy)

    if transform_str:
        matrix = _parse_transform_matrix(transform_str)
        if matrix:
            a, b, c, d, e, f = matrix
            ellipse = shapely.affinity.affine_transform(
                ellipse, [a, c, b, d, e, f]
            )

    return ellipse


def _path_to_polygon(d_string, resolution=16):
    """Convert an SVG path d-string to a Shapely Polygon by sampling Bezier curves.

    Straight segments only contribute their start point.
    """
    parser = venn7.bezier.SVGPathParser(d_string)
    beziers = parser.parse()

    points = []
    for bez in beziers:
        c = bez.control_points
        straight = np.array_equal(c[0], c[1]) and np.array_equal(c[2], c[3])
        for i in range(1 if straight else resolution):
            t = i / resolution
            pt = bez(t)
            points.append((float(pt[0]), float(pt[1])))

    if len(points) < 3:
        raise ValueError(f"Path produced too few points ({len(points)})")

    return shapely.geometry.Polygon(points)


def _shapely_to_svg_path(geom, precision=2):
    """Convert a Shapely geometry to an SVG path string.

    Handles Polygon, MultiPolygon, and GeometryCollection.
    """
    if geom.is_empty:
        return ""

    parts = []

    def _ring_to_path(ring):
        coords = list(ring.coords)
        if not coords:
            return
        parts.append(f"M {coords[0][0]:.{precision}f} {coords[0][1]:.{precision}f}")
        for x, y in coords[1:]:
            parts.append(f"L {x:.{precision}f} {y:.{precision}f}")
        parts.append("Z")

    def _polygon_to_path(poly):
        _ring_to_path(poly.exterior)
        for interior in poly.interiors:
            _ring_to_path(interior)

    if geom.geom_type == "Polygon":
        _polygon_to_path(geom)
    elif geom.geom_type in ("MultiPolygon", "GeometryCollection"):
        for part in geom.geoms:
            if hasattr(part, "exterior"):
                _polygon_to_path(part)
    else:
        return ""

    return " ".join(parts)


class SVGVennDiagram:
    """A Venn diagram loaded from an SVG file.

    Parameters
    ----------
    svg_path : str or pathlib.Path
        Path to the SVG file.
    """

    def __init__(self, svg_path):
        self.svg_path = pathlib.Path(svg_path)
        self.tree = ET.parse(self.svg_path)
        self.root = self.tree.getroot()

        self.shapes = {}       # {id: Shapely geometry}
        self.shape_colors = {} # {id: fill color}
        self.n = 0             # number of sets
        self.name = ""         # diagram name from Title or filename
        self.region_labels = {}  # {"A": (x, y), "AB": (x, y), ...}
        self.set_names = {}    # {"A": "NameA", "B": "NameB", ...}

        self._parse()

    def _find_group(self, group_id):
        """Find a <g> element by id, handling SVG namespace."""
        # Try without namespace first
        el = self.root.find(f".//*[@id='{group_id}']")
        if el is not None:
            return el
        # Try with namespace
        el = self.root.find(f".//svg:g[@id='{group_id}']", NAMESPACE)
        return el

    def _parse(self):
        self._parse_shapes()
        self._parse_metadata()

    def _parse_shapes(self):
        shapes_group = self._find_group("Shapes")
        if shapes_group is None:
            raise ValueError(f"No <g id='Shapes'> found in {self.svg_path}")

        for elem in shapes_group:
            tag = elem.tag.split("}")[-1]  # strip namespace
            shape_id = elem.get("id", "")
            if not shape_id.startswith("Shape"):
                continue

            style = elem.get("style", "")
            fill_match = re.search(r"fill:(#[0-9A-Fa-f]{6})", style)
            if fill_match:
                self.shape_colors[shape_id] = fill_match.group(1)

            if tag == "circle":
                cx = float(elem.get("cx"))
                cy = float(elem.get("cy"))
                r = float(elem.get("r"))
                self.shapes[shape_id] = _circle_to_polygon(cx, cy, r)

            elif tag == "ellipse":
                cx = float(elem.get("cx"))
                cy = float(elem.get("cy"))
                rx = float(elem.get("rx"))
                ry = float(elem.get("ry"))
                transform = elem.get("transform", "")
                self.shapes[shape_id] = _ellipse_to_polygon(
                    cx, cy, rx, ry, transform
                )

            elif tag == "rect":
                x = float(elem.get("x", 0))
                y = float(elem.get("y", 0))
                w = float(elem.get("width"))
                h = float(elem.get("height"))
                rx = float(elem.get("rx", 0))
                ry = float(elem.get("ry", 0))
                self.shapes[shape_id] = _rect_to_polygon(x, y, w, h, rx, ry)

            elif tag == "path":
                d = elem.get("d", "")
                self.shapes[shape_id] = _path_to_polygon(d)

            else:
                continue

        self.n = len(self.shapes)

    def _parse_metadata(self):
        # Extract title
        title_elem = self.root.find(".//*[@id='Title']")
        if title_elem is not None and title_elem.text:
            self.name = title_elem.text.strip()
        else:
            self.name = self.svg_path.stem

        # Extract set names
        names_group = self._find_group("Group_Names")
        if names_group is not None:
            for elem in names_group:
                elem_id = elem.get("id", "")
                if elem_id.startswith("Name") and elem.text:
                    letter = elem_id[4:]  # "NameA" -> "A"
                    self.set_names[letter] = elem.text.strip()

        # Extract region labels and positions
        values_group = self._find_group("Group_Values")
        if values_group is not None:
            for elem in values_group:
                elem_id = elem.get("id", "")
                if not elem_id.startswith("Count_"):
                    continue
                region_key = elem_id[6:]  # "Count_AB" -> "AB"
                # Extract position from transform matrix
                transform = elem.get("transform", "")
                pos_match = re.search(
                    r"matrix\([\d.\s]+\s+([\d.]+)\s+([\d.]+)\)", transform
                )
                if pos_match:
                    x = float(pos_match.group(1))
                    y = float(pos_match.group(2))
                    self.region_labels[region_key] = (x, y)
                else:
                    self.region_labels[region_key] = None

    def get_curves(self):
        """Return the Shapely geometries as an ordered list."""
        # Sort by shape ID to ensure consistent ordering (ShapeA, ShapeB, ...)
        return [
            self.shapes[k]
            for k in sorted(self.shapes.keys())
        ]

    def check_regions(self):
        """Verify that all 2^n - 1 non-empty regions exist using Shapely
        Boolean operations."""
        curves = self.get_curves()
        n = self.n
        expected_regions = 2 ** n - 1  # excluding empty set

        found = 0
        for rank in range(1, 2 ** n):
            included = []
            excluded = []
            for i in range(n):
                if rank & (1 << i):
                    included.append(curves[i])
                else:
                    excluded.append(curves[i])

            region = included[0]
            for c in included[1:]:
                region = region.intersection(c)
            for c in excluded:
                region = region.difference(c)

            if not region.is_empty and region.area > 0:
                found += 1

        if found != expected_regions:
            raise ValueError(
                f"Expected {expected_regions} non-empty regions, found {found}"
            )
        return True

    def get_shape_letters(self):
        """Return sorted list of set letters (A, B, C, ...)."""
        return sorted(k[5:] for k in self.shapes.keys())  # "ShapeA" -> "A"

    def _get_normalization_transform(self, target_radius=50.0):
        """Compute translation and scale to normalize all curves to a
        coordinate system centered at (0,0) with extent ±target_radius.

        Returns (offset_x, offset_y, scale_factor).
        """
        curves = self.get_curves()
        # Get combined bounding box of all curves
        combined = shapely.ops.unary_union(curves)
        minx, miny, maxx, maxy = combined.bounds
        cx = (minx + maxx) / 2
        cy = (miny + maxy) / 2
        extent = max(maxx - minx, maxy - miny)
        scale_factor = (2 * target_radius) / extent if extent > 0 else 1.0
        return cx, cy, scale_factor

    def _normalize_geom(self, geom, cx, cy, scale_factor):
        """Translate and scale a Shapely geometry to normalized coordinates."""
        geom = shapely.affinity.translate(geom, xoff=-cx, yoff=-cy)
        geom = shapely.affinity.scale(geom, xfact=scale_factor,
                                       yfact=scale_factor, origin=(0, 0))
        return geom

    def compute_regions(self, normalize=False):
        """Compute all 2^n regions using Shapely Boolean operations.

        Returns a list of 2^n SVG path strings, where index 0 is the empty set
        (always "") and index i is the region corresponding to the binary
        representation of i (bit k set = curve k included).
        """
        curves = self.get_curves()
        n = self.n

        if normalize:
            cx, cy, sf = self._get_normalization_transform()
            curves = [self._normalize_geom(c, cx, cy, sf) for c in curves]

        regions = [""]  # index 0 = empty set

        for rank in range(1, 2 ** n):
            included = []
            excluded = []
            for i in range(n):
                if rank & (1 << i):
                    included.append(curves[i])
                else:
                    excluded.append(curves[i])

            region = included[0]
            for c in included[1:]:
                region = region.intersection(c)
            for c in excluded:
                region = region.difference(c)

            regions.append(_shapely_to_svg_path(region))

        return regions

    def compute_curve_paths(self, normalize=False):
        """Get the outline of each curve as an SVG path string."""
        curves = self.get_curves()
        if normalize:
            cx, cy, sf = self._get_normalization_transform()
            curves = [self._normalize_geom(c, cx, cy, sf) for c in curves]
        return [_shapely_to_svg_path(c) for c in curves]

    def export_webapp_json(self, normalize=True):
        """Export in the format expected by the Venn7 web app.

        When normalize=True (default), coordinates are transformed to
        center (0,0) with ±50 extent, matching the original app's
        coordinate system.
        """
        regions = self.compute_regions(normalize=normalize)
        curve_paths = self.compute_curve_paths(normalize=normalize)
        letters = self.get_shape_letters()

        return {
            "name": self.name,
            "n": self.n,
            "sets": letters,
            "curves": curve_paths,
            "regions": regions,
            "colors": {
                k[5:]: v for k, v in self.shape_colors.items()
            },
            "region_labels": {
                k: list(v) if v else None
                for k, v in self.region_labels.items()
            },
            "set_names": self.set_names,
        }

    def export_json(self):
        """Export diagram metadata as JSON-compatible dict."""
        letters = self.get_shape_letters()
        return {
            "name": self.name,
            "n": self.n,
            "sets": letters,
            "colors": {
                k[5:]: v for k, v in self.shape_colors.items()
            },
            "region_labels": {
                k: list(v) if v else None
                for k, v in self.region_labels.items()
            },
            "set_names": self.set_names,
        }


def discover_models(models_dir=None, include_archive=False):
    """Discover all SVG Venn diagram files in the models directory.

    Parameters
    ----------
    models_dir : str or Path, optional
        Path to models directory. Defaults to <repo>/models/.
    include_archive : bool
        If True, also include SVGs from the archive/ subdirectory.

    Returns
    -------
    dict
        Mapping of filename stem to SVGVennDiagram instances.
    """
    if models_dir is None:
        models_dir = (
            pathlib.Path(os.path.realpath(__file__)).parent.parent.parent / "models"
        )
    models_dir = pathlib.Path(models_dir)

    diagrams = {}
    for svg_file in sorted(models_dir.glob("*.svg")):
        try:
            diagrams[svg_file.stem] = SVGVennDiagram(svg_file)
        except Exception as e:
            print(f"Warning: could not load {svg_file.name}: {e}")

    if include_archive:
        archive_dir = models_dir / "archive"
        if archive_dir.exists():
            for svg_file in sorted(archive_dir.glob("*.svg")):
                try:
                    diagrams[f"archive/{svg_file.stem}"] = SVGVennDiagram(svg_file)
                except Exception as e:
                    print(f"Warning: could not load archive/{svg_file.name}: {e}")

    return diagrams


if __name__ == "__main__":
    import json
    import sys

    if len(sys.argv) < 2:
        print("Usage: python svg_loader.py <svg_file> [output.json]")
        print("       python svg_loader.py --discover [models_dir]")
        sys.exit(1)

    if sys.argv[1] == "--discover":
        models_dir = sys.argv[2] if len(sys.argv) > 2 else None
        diagrams = discover_models(models_dir)
        for name, diagram in diagrams.items():
            print(f"  {name}: n={diagram.n}, title='{diagram.name}'")
        print(f"\nTotal: {len(diagrams)} diagrams")
    else:
        svg_path = sys.argv[1]
        diagram = SVGVennDiagram(svg_path)
        result = diagram.export_json()

        if len(sys.argv) > 2:
            with open(sys.argv[2], "w") as f:
                json.dump(result, f, indent=2)
            print(f"Exported to {sys.argv[2]}")
        else:
            print(json.dumps(result, indent=2))
