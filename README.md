# Venn 7 + SVG Diagram Toolkit

> Forked from [nhthn/venn7](https://github.com/nhthn/venn7) by Nathan Ho.
> Extended by Zoltan Dul with SVG diagram loading, region computation, and support for 2-to-8-set diagrams.

**Original demo: https://nathan.ho.name/venn7/**

---

## Overview

This project consists of:

- A tool for generating attractively rendered **symmetric 7-Venn diagrams** (original)
- A web app where Venn diagrams are mapped to **7-note scales** as a musical interface (original)
- An **SVG loader** that imports Venn diagrams from SVG files (2-set through 8-set) and computes all regions via Shapely Boolean operations (new)
- A **region generator** that produces web-app-compatible JS data from any SVG Venn diagram (new)

## Project Structure

```
.
+-- app/                         # Web application (vanilla JS)
|   +-- index.html               # Main page
|   +-- app.js                   # App logic (rendering, audio, interaction)
|   +-- venn_diagrams.js         # Original 7-set diagram data (generated)
|   +-- all_venn_diagrams.js     # SVG-based diagram data (generated)
|   +-- sounds/                  # Shepard tone audio samples
|   +-- images/                  # Explanation images
+-- src/venn7/                   # Python source
|   +-- venn.py                  # Original: matrix encoding -> Bezier curves
|   +-- bezier.py                # Bezier curves, METAFONT splines, SVG path parser
|   +-- svg_loader.py            # SVG Venn diagram loader (circle/ellipse/rect/path)
|   +-- generate_region_js.py    # Region computation & JS export script
|   +-- venn_boolean.js          # Paper.js Boolean operations (Node.js)
+-- models/                      # SVG Venn diagram collection
|   +-- venn-2-set.svg           # 2-set diagram (circles)
|   +-- venn-3-set.svg           # 3-set diagram (circles)
|   +-- venn-4-set.svg           # 4-set diagram (ellipses)
|   +-- venn-5-set-grunbaum.svg  # 5-set Grunbaum diagram (ellipses)
|   +-- venn-7e-set-adelaide.svg # 7-set Adelaide diagram (paths)
|   +-- venn-8-set.svg           # 8-set diagram (paths)
|   +-- ...                      # 32 diagrams total (2-set to 8-set)
|   +-- generated/               # Generated JS files per diagram
|   +-- archive/                 # Older SVG versions
+-- test/                        # Tests
|   +-- test_bezier.py           # Bezier curve tests
|   +-- test_venn.py             # Matrix-encoded Venn diagram tests
|   +-- test_svg_loader.py       # SVG loader tests
+-- tools/                       # SuperCollider sound design
+-- setup.py                     # Python package setup
```

## Running the Web App

This repository contains sound files checked in using **git-lfs**. To obtain them:

```bash
# Install git-lfs: https://git-lfs.github.com/
git lfs pull
```

Start the local server:

```bash
cd app
python3 -m http.server
```

Open http://localhost:8000/ in your browser. Use **< >** arrows to navigate between diagrams.

## Development Setup

```bash
# Create virtualenv and install dependencies
python3 -m venv venv
source venv/bin/activate
pip install setuptools numpy sympy shapely pytest

# Install Node dependencies (for Paper.js Boolean ops)
cd src/venn7 && npm install && cd ../..

# Run tests
PYTHONPATH=src pytest test/ -v
```

## SVG Diagram Loader

The SVG loader (`src/venn7/svg_loader.py`) parses Venn diagram SVG files created with the [React Venn Diagram Analyzer](https://github.com/ZoliQua/React-Venn-Diagram-Analyser) (SVG Version 3.0.0).

### Supported SVG Shape Types

| n-set | Shape Type | SVG Element |
|-------|-----------|-------------|
| 2-3   | Circles   | `<circle>`  |
| 3-4   | Rectangles | `<rect>`   |
| 4-6   | Ellipses  | `<ellipse>` + transform |
| 7-8   | Paths     | `<path>` (M, L, C, S, H, V, Z) |

### Usage

**Discover all diagrams:**

```bash
PYTHONPATH=src python src/venn7/svg_loader.py --discover
```

**Export a single diagram:**

```bash
PYTHONPATH=src python src/venn7/svg_loader.py models/venn-3-set.svg output.json
```

**Generate JS files for all diagrams (individual + combined):**

```bash
PYTHONPATH=src python src/venn7/generate_region_js.py
```

This generates:
- `models/generated/<name>.js` for each SVG (32 files)
- `models/generated/all_venn_diagrams.js` (combined)
- `app/all_venn_diagrams.js` (copy for the web app)

### Python API

```python
from venn7.svg_loader import SVGVennDiagram, discover_models

# Load a single diagram
diagram = SVGVennDiagram("models/venn-3-set.svg")
print(diagram.n)          # 3
print(diagram.name)       # "Venn 3-set diagram"

# Validate regions
diagram.check_regions()   # True if all 2^n - 1 regions exist

# Compute region polygons as SVG paths
regions = diagram.compute_regions(normalize=True)

# Export for web app
data = diagram.export_webapp_json()

# Discover all diagrams
diagrams = discover_models("models/")
for name, d in diagrams.items():
    print(f"{name}: n={d.n}")
```

## Diagram Collection

32 SVG diagrams across 7 types:

| Type | Diagrams | Description |
|------|----------|-------------|
| Standard | venn-2-set .. venn-8-set | Classic Venn diagrams |
| Edwards | venn-2a .. venn-7a | Cogwheel-style Edwards diagrams |
| Anderson | venn-3b .. venn-6b | Rectangle-based Anderson diagrams |
| Bannier | venn-5d .. venn-8d | Bannier-style diagrams |
| Grunbaum | venn-5, venn-7 | Grunbaum's symmetric diagrams |
| Euler | venn-4e | Euler diagram (13 regions) |
| Symmetric 7-set | venn-7e-set-* | Adelaide, Hamilton, Manawatu, Massey, Palmerston North, Victoria |

## Original Implementation Details

The original Bezier curve data is generated offline using Python + NumPy, SymPy, and Shapely. Paper.js computes Boolean operations on Bezier curves. The sound design uses Shepard tones rendered from SuperCollider patches.

For full technical details on matrix encoding, METAFONT splines, Boolean operations, and sound design, see the **?** button in the web app.

## References

- Cao, Tao et al. "Symmetric Monotone Venn Diagrams with Seven Curves."
- Ruskey, Frank and Weston, Mark. ["A Survey of Venn Diagrams."](https://www.combinatorics.org/files/Surveys/ds5/VennSymmExamples.html)
- Hobby, John D. "Smooth, Easy to Compute Interpolating Splines."
- Grunbaum, Branko. 1975. "Venn Diagrams and Independent Families of Sets."

## License

See [LICENSE](LICENSE) file.
