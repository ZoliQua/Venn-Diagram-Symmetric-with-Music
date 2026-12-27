# Changelog

All notable changes since forking from [nhthn/venn7](https://github.com/nhthn/venn7).

## 2.2.0 - 2026-12-28

### Added

- Four diagrams, 68 in total: the pseudo-symmetric ones of Ruskey and Weston with eight and nine sets, and Edwards' construction with nine and ten sets.
- `venn7.pseudo`: the crossings of the two pseudo-symmetric diagrams, read from the figures of the paper, and a layout for diagrams in which many curves meet in one point.
- A section on eight, nine and ten sets in both READMEs.

## 2.1.0 - 2026-12-27

### Added

- 23 diagrams, 64 in total, drawn from published data: Carroll's six triangles, congruent polyominoes with two to five sets, the 17 simple monotone symmetric seven-set diagrams without polar symmetry, and Newroz with eleven sets.
- `venn7.symmetric`: crossing sequences, Grünbaum codes, an exhaustive search for simple monotone symmetric diagrams, and a layout for eleven sets. `venn7.published`: tables of coordinates and letters.
- Eleven sets in the whole app: keys, letters A to K, colours, scales, names, links. MIDI uses all 16 channels for them.
- Zoom and pan with wheel, pinch, buttons and keyboard. Saved pictures always show the whole drawing.
- Families as a filter, Newroz as the featured diagram, and the length of a play-through.

### Changed

- The keys A to K switch sets on and off, in addition to the digits.
- With two fingers on the drawing the drawing is enlarged, no longer the page.
- The pixel check in the browser ignores lines that are one pixel wide, and uses more pixels for eleven sets.

## 2.0.0 - 2026-12-27

### Added

- New web app. All 41 diagrams can be played; before, only the 7 original ones had sound.
- Set keys, play through in four orders, phrases, nine instruments, seven scales, root note, volume, touch.
- Five designs, eight palettes, light and dark, region labels, own set names, SVG and PNG export, links that restore every setting.
- Search and filters. English and Hungarian. Labels for screen readers, full keyboard control, phone layout.
- Description, origin and references of every diagram, in the app and in `docs/ATLAS.md`.
- `venn7.verify`: checks regions, crossings, symmetry, monotonicity, convexity and polar symmetry from the geometry. The app shows the result, and a second check by counting pixels runs in the browser.
- `venn7.edwards`: Edwards' construction as a formula, used for two new diagrams with seven and eight sets.
- Tests of the claims, the app code and the app in a browser, run by GitHub Actions.
- Hungarian README, code of conduct, contributing guide, security policy, citation data, templates.

### Fixed

- The SVG path parser read numbers with an exponent, such as `1e-3`, incorrectly.
- In `venn-2a` to `venn-6a` the frame of set A ran along the frame of set B and cut off a sliver. It is moved, so that the two frames cross.
- Curved paths of the SVG files are sampled more finely, and straight segments no longer add duplicate points.

### Changed

- `models/matrix-diagrams.json` replaces `app/venn_diagrams.js`. Regions are generated into `app/data/` by `python -m venn7.build_atlas`.
- Nathan Ho's essay has its own page, `app/essay/`.
- `pyproject.toml` replaces `setup.py`. Python 3.11 is the minimum.

### Removed

- The libraries Tone.js, svg.js, HSLuv and WebMidi.js. The app uses what browsers offer today.
- `generate_region_js.py`, `models/generated/` and `app/all_venn_diagrams.js` (7.5 MB).

## First version of the fork - 2026-03-21

### Added

- **SVG Diagram Loader** (`src/venn7/svg_loader.py`)
  - New `SVGVennDiagram` class that loads Venn diagrams from SVG files
  - Supports `<circle>`, `<ellipse>`, `<rect>`, and `<path>` SVG elements
  - Parses diagram metadata: title, set names, region labels, colors
  - `check_regions()` validates all 2^n - 1 regions exist via Shapely Boolean ops
  - `compute_regions()` computes region polygons and exports as SVG path strings
  - `export_webapp_json()` produces web-app-compatible JSON with normalized coordinates
  - `discover_models()` auto-discovers all SVG files in a directory

- **Region Generator Script** (`src/venn7/generate_region_js.py`)
  - Batch-processes all SVG diagrams in `models/`
  - Generates individual `.js` files per diagram in `models/generated/`
  - Generates combined `all_venn_diagrams.js` with all 32 diagrams
  - Auto-copies combined file to `app/` for web app use

- **SVG Diagram Collection** (`models/`)
  - 32 SVG Venn diagrams from 2-set to 8-set
  - Standard, Edwards, Anderson, Bannier, Grunbaum, and Euler variants
  - All 6 symmetric 7-set diagrams (Adelaide, Hamilton, Manawatu, Massey, Palmerston North, Victoria)
  - Archive of older SVG versions in `models/archive/`

- **SVG Loader Tests** (`test/test_svg_loader.py`)
  - 20 tests covering circle, ellipse, rect, and path parsing
  - Region validation for 2-set through 5-set diagrams
  - Metadata and color extraction tests
  - `discover_models()` tests with archive inclusion

### Changed

- **SVG Path Parser** (`src/venn7/bezier.py`)
  - Added absolute SVG commands: `C`, `L`, `H`, `h`, `V`, `v`, `S`, `s`
  - Added implicit command repetition (numbers without command letter repeat previous command)
  - Fixed `RE_FLOAT` regex to handle `.6` format (numbers starting with decimal point)
  - Fixed handling of negative numbers directly following previous numbers without separator

- **Web App** (`app/app.js`, `app/index.html`)
  - App now loads and merges SVG-based diagrams alongside original matrix-encoded diagrams
  - `makeVennCurve()` supports both single-curve-with-rotation (original) and multi-curve (SVG) formats
  - Audio is now optional: diagrams without sound files display silently
  - Added `makeDefaultColorScheme(n)` for auto-generating color themes based on set count
  - Total diagrams available: 39 (7 original + 32 SVG-based)

- **README.md**
  - Complete rewrite with project structure, SVG loader documentation, and API examples

### Technical Notes

- SVG diagrams use coordinate normalization: all geometries are transformed to center (0,0) with +/-50 extent to match the original app's coordinate system
- Region computation uses Shapely (Python) instead of Paper.js (Node.js), removing the Node.js subprocess dependency for SVG-based diagrams
- The SVG path parser now supports the full subset of SVG path commands used across all 32 diagram files
