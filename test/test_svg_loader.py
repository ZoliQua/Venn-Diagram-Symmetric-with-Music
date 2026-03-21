import json
import pathlib

import pytest

import venn7.svg_loader

MODELS_DIR = pathlib.Path(__file__).parent.parent / "models"


class TestSVGVennDiagramCircle:
    """Test loading circle-based diagrams (2-set, 3-set)."""

    def test_load_2set(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-2-set.svg")
        assert diagram.n == 2
        assert len(diagram.shapes) == 2
        assert "ShapeA" in diagram.shapes
        assert "ShapeB" in diagram.shapes

    def test_load_3set(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-3-set.svg")
        assert diagram.n == 3
        assert len(diagram.shapes) == 3

    def test_2set_metadata(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-2-set.svg")
        assert "2-set" in diagram.name.lower() or "2" in diagram.name
        assert "A" in diagram.region_labels
        assert "B" in diagram.region_labels
        assert "AB" in diagram.region_labels

    def test_3set_metadata(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-3-set.svg")
        assert "ABC" in diagram.region_labels

    def test_2set_colors(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-2-set.svg")
        assert len(diagram.shape_colors) == 2

    def test_2set_check_regions(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-2-set.svg")
        assert diagram.check_regions()

    def test_3set_check_regions(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-3-set.svg")
        assert diagram.check_regions()


class TestSVGVennDiagramEllipse:
    """Test loading ellipse-based diagrams (4-set, 5-set)."""

    def test_load_4set(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-4-set.svg")
        assert diagram.n == 4
        assert len(diagram.shapes) == 4

    def test_load_5set(self):
        diagram = venn7.svg_loader.SVGVennDiagram(
            MODELS_DIR / "venn-5-set-grunbaum.svg"
        )
        assert diagram.n == 5
        assert len(diagram.shapes) == 5

    def test_4set_check_regions(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-4-set.svg")
        assert diagram.check_regions()

    def test_5set_check_regions(self):
        diagram = venn7.svg_loader.SVGVennDiagram(
            MODELS_DIR / "venn-5-set-grunbaum.svg"
        )
        assert diagram.check_regions()


class TestSVGVennDiagramPath:
    """Test loading path-based diagrams (7-set)."""

    def test_load_7set_adelaide(self):
        diagram = venn7.svg_loader.SVGVennDiagram(
            MODELS_DIR / "venn-7e-set-adelaide.svg"
        )
        assert diagram.n == 7
        assert len(diagram.shapes) == 7

    def test_7set_metadata(self):
        diagram = venn7.svg_loader.SVGVennDiagram(
            MODELS_DIR / "venn-7e-set-adelaide.svg"
        )
        assert "Adelaide" in diagram.name or "adelaide" in diagram.name.lower()
        assert len(diagram.region_labels) > 0

    def test_7set_colors(self):
        diagram = venn7.svg_loader.SVGVennDiagram(
            MODELS_DIR / "venn-7e-set-adelaide.svg"
        )
        assert len(diagram.shape_colors) == 7


class TestExportJSON:
    """Test JSON export."""

    def test_export_2set(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-2-set.svg")
        result = diagram.export_json()
        assert result["n"] == 2
        assert "A" in result["sets"]
        assert "B" in result["sets"]
        assert "name" in result
        # Ensure it's JSON-serializable
        json.dumps(result)

    def test_export_3set(self):
        diagram = venn7.svg_loader.SVGVennDiagram(MODELS_DIR / "venn-3-set.svg")
        result = diagram.export_json()
        assert result["n"] == 3
        json.dumps(result)


class TestDiscoverModels:
    """Test the discover_models function."""

    def test_discover(self):
        diagrams = venn7.svg_loader.discover_models(MODELS_DIR)
        assert len(diagrams) > 0
        # Should find at least the basic diagrams
        assert "venn-2-set" in diagrams
        assert "venn-3-set" in diagrams

    def test_discover_no_archive(self):
        diagrams = venn7.svg_loader.discover_models(MODELS_DIR, include_archive=False)
        for key in diagrams:
            assert not key.startswith("archive/")

    def test_discover_with_archive(self):
        diagrams = venn7.svg_loader.discover_models(MODELS_DIR, include_archive=True)
        archive_count = sum(1 for k in diagrams if k.startswith("archive/"))
        assert archive_count > 0

    def test_all_diagrams_have_n(self):
        diagrams = venn7.svg_loader.discover_models(MODELS_DIR)
        for name, diagram in diagrams.items():
            assert diagram.n >= 2, f"{name} has n={diagram.n}"
