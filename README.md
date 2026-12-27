# Venn Diagram Music

[Magyarul](README.hu.md)

[![Checks](https://github.com/ZoliQua/Venn-Diagram-Symmetric-with-Music/actions/workflows/checks.yml/badge.svg?branch=develop)](https://github.com/ZoliQua/Venn-Diagram-Symmetric-with-Music/actions/workflows/checks.yml)

A web app that turns Venn diagrams into instruments. Every set is a note, every region is a chord. It contains 64 diagrams with two to eleven sets. For each of them the app says where it comes from and shows the result of an automatic check of its geometry.

**[Open the app: venn-diagram-music.vercel.app](https://venn-diagram-music.vercel.app/)**

![The Victoria diagram with the notes of one region](docs/images/app-en.jpg)

## What you can do

- **Play** a region with mouse, touch, keyboard or a MIDI keyboard. Build a region from its sets with the set keys.
- **Listen to a whole diagram.** Four orders, any tempo. In the order "one note at a time" every step crosses exactly one curve, so one note starts or stops.
- **Record a phrase** of up to 32 regions and share it as a link.
- **Choose the sound:** seven recorded and two synthesised instruments, seven scales (among them equal steps, overtones and the Hungarian minor), any root note.
- **Choose the look:** five designs, eight palettes (one checked for the three forms of colour blindness, with up to eight sets), light or dark, labels with letters, binary codes, set counts or notes, and your own set names.
- **Zoom** with the wheel, two fingers, buttons or keys. Some regions are too small to hit otherwise.
- **Read and check:** origin, literature, symmetry and simplicity of each diagram, and a second, independent check that runs in your browser.
- **Take it with you:** SVG and PNG export, and links that restore every setting.
- English and Hungarian, usable by keyboard and screen reader, works on phones.

![Five designs: depth, stained glass, wire, overprint, checkerboard](docs/images/designs.jpg)

![Newroz, eleven sets](docs/images/newroz.jpg)

*Newroz, the first simple symmetric Venn diagram with eleven sets (Mamakani and Ruskey 2012). All 2047 regions can be played.*

## The diagrams

| Family | Diagrams |
| --- | --- |
| Symmetric diagrams of the original venn7 | Victoria, Adelaide, Massey, Manawatu, Palmerston North, Hamilton, and one with five sets |
| The other symmetric diagrams with seven sets | all 17 simple monotone ones without polar symmetry (Mamakani, Myrvold and Ruskey) |
| Newroz | the first simple symmetric diagram with 11 sets (Mamakani and Ruskey) |
| Venn, Grünbaum and other classics | 2, 3, 4, 5 and 7 sets |
| Edwards | cogwheel construction, 2 to 8 sets |
| Anderson and Cleaver | rectangles, 3 to 6 sets |
| Bannier and Bodin | 5 to 8 sets |
| Triangles and polyominoes | six triangles (Carroll); congruent polyominoes with 2 to 5 sets (Thompson, Chow and Ruskey) |
| Others | further drawings with 4 to 8 sets, one Euler diagram |

[The atlas](docs/ATLAS.md) describes all 64 with their sources. Where an origin could not be verified, it says so.

The triangles, polyominoes, the 17 and Newroz are drawn anew from published numbers, letters and crossing sequences, not traced from a figure. The numbers 1 to 17 are places in Figure 11 of the paper, not names. The tests search for all simple monotone symmetric diagrams with seven sets again, find exactly 23, and match them with the six named diagrams and the 17 printed codes. One printed code lacks its last digit; the atlas says which.

### How they are checked

A Venn diagram with *n* sets must show all 2<sup>n</sup> − 1 combinations, each as one connected region. `src/venn7/verify.py` computes the regions from the curves and counts them. It also counts the crossings, compares them with Euler's formula, and tests rotational symmetry, mirror axes, convexity, monotonicity and polar symmetry.

53 of the 64 diagrams are Venn diagrams in the strict sense. In eight more (Anderson and Cleaver's rectangles and the polyominoes) every region is there in one piece, but curves partly share a border. Three are not Venn diagrams, and the app says so instead of hiding them:

| Diagram | Result |
| --- | --- |
| Euler diagram with four circles | 13 of 15 regions exist |
| Edwards, seven sets, drawn by hand | at least 23 of 127 regions fall into pieces |
| Eight-petal flower | at least 25 of 255 regions fall into pieces |

"At least", because pieces smaller than 0.05 square units of the 100 × 100 drawing are ignored as noise.

The third one cannot be repaired: a symmetric Venn diagram exists only for a prime number of sets ([Henderson 1963](https://doi.org/10.2307/2311865), [Wagon and Webb 2008](https://doi.org/10.1080/00029890.2008.11920574)).

## Run it locally

The sounds and the images of the essay are stored with [Git LFS](https://git-lfs.com/). The app needs no build step and no packages.

```bash
git lfs pull
node tools/serve.mjs      # http://localhost:8000/
```

Tests and data files (Python 3.11 or newer, Node.js 20 or newer):

```bash
python3 -m venv venv && source venv/bin/activate
pip install -e ".[dev]"
npm ci && npm ci --prefix src/venn7

pytest                              # geometry, claims, loaders
npm run lint && npm test            # app code, colours, scales, texts
npx playwright install chromium
npm run e2e                         # the app in a browser
python -m venn7.build_atlas         # rebuild app/data and docs/ATLAS*.md
```

## Structure

| Path | Content |
| --- | --- |
| `app/` | the web app: plain HTML, CSS and JavaScript modules, no runtime dependencies |
| `app/data/` | generated regions, checks and texts |
| `app/essay/` | Nathan Ho's essay from the original project |
| `content/` | descriptions and references, English and Hungarian |
| `models/` | the drawings: matrix encodings and SVG files |
| `src/venn7/` | Python: curves, SVG loader, checker, atlas builder |
| `test/` | tests |

### MIDI

The note number is the region number: bit 0 stands for set A, bit 1 for set B, and so on. A MIDI note has only 128 values, so each channel continues where the last one ended:

| Sets | Channels | Region |
| --- | --- | --- |
| up to 7 | any except 2 | note |
| 8 | 2 | note + 128 |
| 8 | any other | note |
| 11 | 1 to 16 | note + 128 × (channel − 1), up to 2047 |

## Credits

This is a fork of [nhthn/venn7](https://github.com/nhthn/venn7) by **Nathan Ho**. The playable Venn diagram, the matrix encoding, the METAFONT splines that draw the seven original diagrams, their colours, the Shepard tones and the essay are his work. Please visit [his original](https://nathan.ho.name/venn7/).

The fork is developed by Zoltán Dul. See [CONTRIBUTORS.md](CONTRIBUTORS.md) and the [changelog](CHANGELOG.md).

## Contributing, security, citing

- [How to contribute](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md)
- [Report a security problem](SECURITY.md)
- [Citation data](CITATION.cff)

## License

[MIT](LICENSE). The fonts Instrument Sans and STIX Two Text are under the SIL Open Font License, see `app/fonts/`.

The outlines of `venn-6-set`, `venn-8-set` and `venn-7c-set-adelaide` match figures on the web page of the SUMO software, which states no licence for them. Their rights are not clarified, so do not assume that the MIT licence covers these three outlines.
