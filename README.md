# Venn 7 + SVG Diagram Toolkit

> Forked from [nhthn/venn7](https://github.com/nhthn/venn7) by Nathan Ho.
> Extended by Zoltan Dul with SVG diagram loading, region computation, and support for 2-to-8-set diagrams.

**Original demo: https://nathan.ho.name/venn7/**

---

## Overview

This project consists of:

- A tool for generating attractively rendered **symmetric 7-Venn diagrams** (original)
- A web app where the regions of a Venn diagram play **chords**: each set is one note of a 7-note scale (5-note for the 5-set diagram), with mouse and Web MIDI input (original)
- An **SVG loader** that imports Venn diagrams from SVG files (2-set through 8-set) and computes all regions via Shapely Boolean operations (new)
- A **region generator** that produces web-app-compatible JS data from any SVG Venn diagram (new)

## Project Structure

```
.
+-- app/                         # Web application (vanilla JS)
|   +-- index.html               # Main page
|   +-- app.js                   # App logic (rendering, audio, interaction)
|   +-- midi.js                  # Web MIDI input
|   +-- style.css                # Styles
|   +-- venn_diagrams.js         # Original 7 diagrams: six 7-set, one 5-set (generated)
|   +-- all_venn_diagrams.js     # SVG-based diagram data (generated)
|   +-- sounds/                  # Shepard tone audio samples
|   +-- images/                  # Explanation images
|   +-- *.min.js, Tone.js        # Bundled libraries (svg.js, HSLuv, WebMidi, Tone.js)
+-- src/venn7/                   # Python source
|   +-- venn.py                  # Original: matrix encoding -> Bezier curves
|   +-- bezier.py                # Bezier curves, METAFONT splines, SVG path parser
|   +-- svg_loader.py            # SVG Venn diagram loader (circle/ellipse/rect/path)
|   +-- generate_region_js.py    # Region computation & JS export script
|   +-- venn_boolean.js          # Paper.js Boolean operations (Node.js)
|   +-- package.json             # Node dependency (paper-jsdom)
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
+-- tools/venn.scd               # SuperCollider sound design
+-- setup.py                     # Python package setup
+-- CHANGELOG.md                 # Changes since the fork
```

## Running the Web App

The sound files (`.mp3`) and images (`.png`) are stored with **git-lfs**. To obtain them:

```bash
# Install git-lfs: https://git-lfs.github.com/
git lfs pull
```

Start the local server:

```bash
cd app
python3 -m http.server
```

Open http://localhost:8000/ in your browser.

- **Navigate:** the on-screen arrows or the left/right arrow keys step through 39 diagrams: the 7 original ones first, then the 32 SVG-based ones.
- **Play:** click a region to hear its chord. Only the 7 original diagrams have sound; the SVG-based ones are silent and only highlight regions.
- **MIDI:** in browsers with Web MIDI support, a connected MIDI device triggers regions. The MIDI note number is the region index (bit *k* set = set *k* included).

## Development Setup

Requires Python 3.8+. Node.js is needed to run `test/test_venn.py` and to regenerate the original diagrams (`app/venn_diagrams.js`), not for the web app or the SVG tools.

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

`VennDiagram.plot()` and `BezierPath.plot()` additionally need `matplotlib`.

### Regenerating the original diagrams

`venn.py` turns the matrix encodings into Bezier curves and computes the regions with Paper.js (run `npm install` in `src/venn7` first):

```bash
PYTHONPATH=src python src/venn7/venn.py app/venn_diagrams.js
```

## SVG Diagram Loader

The SVG loader (`src/venn7/svg_loader.py`) parses Venn diagram SVG files created with the [React Venn Diagram Analyzer](https://github.com/ZoliQua/React-Venn-Diagram-Analyser) (SVG Version 3.0.0).

### Supported SVG Shape Types

| SVG Element | Used in | Notes |
|-------------|---------|-------|
| `<circle>`  | 2- to 5-set diagrams | |
| `<ellipse>` | 4- and 5-set diagrams | with optional `matrix(...)` transform |
| `<rect>`    | 3- to 8-set diagrams | with optional rounded corners |
| `<path>`    | 2- to 8-set diagrams | `M`, `L`, `C`, `S`, `H`, `V`, `Z`; absolute and relative, except `M` (absolute only) |

A single diagram can mix shape types, e.g. rectangles and paths in the Anderson and Bannier diagrams.

### Usage

**Discover all diagrams:**

```bash
PYTHONPATH=src python src/venn7/svg_loader.py --discover
```

**Export the metadata of a single diagram** (name, sets, colors, label positions; no region geometry):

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
diagram.check_regions()   # True if all 2^n - 1 regions exist, otherwise raises ValueError

# Compute region polygons as SVG paths (2^n entries, index 0 is the empty set)
regions = diagram.compute_regions(normalize=True)

# Export for web app (including regions)
data = diagram.export_webapp_json()

# Discover all diagrams
diagrams = discover_models("models/")
for name, d in diagrams.items():
    print(f"{name}: n={d.n}")
```

## Diagram Collection

32 SVG diagrams in `models/`:

| Type | Count | Files | Description |
|------|-------|-------|-------------|
| Standard | 5 | `venn-2-set`, `venn-3-set`, `venn-4-set`, `venn-6-set`, `venn-8-set` | Common Venn diagrams |
| Grunbaum | 2 | `venn-5-set-grunbaum`, `venn-7-set-grunbaum` | Grunbaum's diagrams |
| Edwards | 6 | `venn-2a` .. `venn-7a` | Cogwheel-style Edwards diagrams |
| Anderson | 4 | `venn-3b` .. `venn-6b` | Rectangle-based Anderson diagrams |
| Bannier | 4 | `venn-5d` .. `venn-8d` | Bannier-style diagrams |
| Symmetric 7-set | 6 | `venn-7e-set-*` | Adelaide, Hamilton, Manawatu, Massey, Palmerston North, Victoria |
| Other variants | 4 | `venn-4f-set`, `venn-5e-set`, `venn-5f-set`, `venn-7c-set-adelaide` | Alternative drawings |
| Euler | 1 | `venn-4e-set-euler` | Euler diagram: 13 of the 15 possible regions, so `check_regions()` fails by design |

`models/archive/` holds 10 older 7-set SVG versions, which are not included in the generated data.

## Original Implementation Details

The original Bezier curve data is generated offline using Python + NumPy, SymPy, and Shapely. Paper.js (via Node.js) computes Boolean operations on Bezier curves; the SVG-based diagrams use Shapely instead. The sound design uses Shepard tones rendered from SuperCollider patches.

For full technical details on matrix encoding, METAFONT splines, Boolean operations, and sound design, see the **?** button in the web app.

## References

- Cao, Tao et al. "Symmetric Monotone Venn Diagrams with Seven Curves."
- Ruskey, Frank and Weston, Mark. ["A Survey of Venn Diagrams."](https://www.combinatorics.org/files/Surveys/ds5/VennSymmExamples.html)
- Hobby, John D. "Smooth, Easy to Compute Interpolating Splines."
- Grunbaum, Branko. 1975. "Venn Diagrams and Independent Families of Sets."

## License

MIT, see the [LICENSE](LICENSE) file.
