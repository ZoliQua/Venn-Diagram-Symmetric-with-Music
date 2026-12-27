# Venn Diagram Music

[In English](README.md)

[![Ellenőrzések](https://github.com/ZoliQua/Venn-Diagram-Symmetric-with-Music/actions/workflows/checks.yml/badge.svg?branch=develop)](https://github.com/ZoliQua/Venn-Diagram-Symmetric-with-Music/actions/workflows/checks.yml)

Webalkalmazás, amely hangszert csinál a Venn-diagramokból. Minden halmaz egy hang, minden tartomány egy akkord. 64 diagram van benne két–tizenegy halmazzal. Az app mindegyikről leírja, honnan származik, és megmutatja a geometria automatikus ellenőrzésének eredményét.

**[Az app megnyitása: venn-diagram-music.vercel.app](https://venn-diagram-music.vercel.app/)**

![Grünbaum öt ellipszise üvegablak stílusban](docs/images/app-hu.jpg)

## Mit tud?

- **Játék** a tartományokon egérrel, érintéssel, billentyűzettel vagy MIDI-billentyűzettel. A halmazbillentyűkkel tartományt is összerakhatsz.
- **Egy teljes diagram meghallgatása** négyféle sorrendben, bármilyen tempóban. Az „egyszerre egy hang” sorrendben minden lépés pontosan egy görbét keresztez, így egy hang szólal meg vagy hallgat el.
- **Dallam felvétele** legfeljebb 32 tartományból, linkként megosztható.
- **Választható hangzás:** hét felvett és két szintetizált hangszer, hét skála (köztük egyenlő lépések, felhangok és a magyar moll), bármilyen alaphang.
- **Választható megjelenés:** öt stílus, nyolc színskála (egy közülük a színtévesztés három formájára ellenőrizve, legfeljebb nyolc halmazig), világos vagy sötét háttér, betűs, bináris, darabszámos vagy hangneves feliratok, saját halmaznevek.
- **Nagyítás** görgővel, két ujjal, gombokkal vagy billentyűkkel. Egyes tartományokat másképp nem lehet eltalálni.
- **Olvasás és ellenőrzés:** minden diagram eredete, irodalma, szimmetriája és egyszerűsége, valamint egy második, független ellenőrzés a böngésződben.
- **Elvihető:** SVG- és PNG-mentés, és olyan linkek, amelyek minden beállítást visszaállítanak.
- Magyarul és angolul, billentyűzettel és képernyőolvasóval is használható, telefonon is működik.

![Öt stílus: mélység, üvegablak, drótváz, átnyomás, sakktábla](docs/images/designs.jpg)

![Newroz, tizenegy halmaz](docs/images/newroz.jpg)

*Newroz, az első egyszerű, szimmetrikus Venn-diagram tizenegy halmazra (Mamakani és Ruskey 2012). Mind a 2047 tartománya megszólaltatható.*

## A diagramok

| Család | Diagramok |
| --- | --- |
| Az eredeti venn7 szimmetrikus diagramjai | Victoria, Adelaide, Massey, Manawatu, Palmerston North, Hamilton és egy öthalmazos |
| A többi szimmetrikus hetes diagram | mind a 17 egyszerű, monoton, poláris szimmetria nélküli (Mamakani, Myrvold és Ruskey) |
| Newroz | az első egyszerű, szimmetrikus diagram 11 halmazra (Mamakani és Ruskey) |
| Venn, Grünbaum és más klasszikusok | 2, 3, 4, 5 és 7 halmaz |
| Edwards | fogaskerekes szerkesztés, 2–8 halmaz |
| Anderson és Cleaver | téglalapok, 3–6 halmaz |
| Bannier és Bodin | 5–8 halmaz |
| Háromszögek és poliominók | hat háromszög (Carroll); egybevágó poliominók 2–5 halmazzal (Thompson, Chow és Ruskey) |
| Egyéb | további rajzok 4–8 halmazzal, egy Euler-diagram |

[Az atlasz](docs/ATLAS.hu.md) mind a 64-et leírja a forrásokkal együtt. Ahol az eredetet nem sikerült igazolni, ott ez szerepel.

A háromszögek, a poliominók, a 17 diagram és a Newroz közölt számokból, betűkből és metszéssorozatokból újrarajzolva készült, nem ábrák átrajzolásával. Az 1–17. szám a cikk 11. ábráján elfoglalt hely, nem név. A tesztek újra megkeresik az összes egyszerű, monoton, szimmetrikus hetes diagramot, pontosan 23-at találnak, és párosítják őket a hat elnevezett diagrammal és a 17 kinyomtatott kóddal. Az egyik kódból hiányzik az utolsó számjegy; az atlasz megírja, melyikből.

### Az ellenőrzés

Egy *n* halmazos Venn-diagramnak mind a 2<sup>n</sup> − 1 kombinációt tartalmaznia kell, mindegyiket egyetlen összefüggő tartományként. A `src/venn7/verify.py` a görbékből kiszámítja és megszámolja a tartományokat. Megszámolja a metszéspontokat is, összeveti őket az Euler-képlettel, és megvizsgálja a forgásszimmetriát, a tükörtengelyeket, a konvexitást, a monotonitást és a poláris szimmetriát.

A 64 diagramból 53 szigorú értelemben is Venn-diagram. További nyolcban (Anderson és Cleaver téglalapjai és a poliominók) minden tartomány egy darabban megvan, de a görbék egy része közös határon fut. Három nem Venn-diagram, és az app ezt nem rejti el, hanem kiírja:

| Diagram | Eredmény |
| --- | --- |
| Négy körös Euler-diagram | 15 tartományból 13 létezik |
| Edwards, hét halmaz, kézzel rajzolva | 127 tartományból legalább 23 szétesik |
| Nyolcszirmú virág | 255 tartományból legalább 25 szétesik |

A „legalább” oka: a 100 × 100 egységes rajzon a 0,05 négyzetegységnél kisebb darabokat az ellenőrzés zajnak tekinti.

A harmadik nem is javítható: szimmetrikus Venn-diagram csak prím számú halmazra létezik ([Henderson 1963](https://doi.org/10.2307/2311865), [Wagon és Webb 2008](https://doi.org/10.1080/00029890.2008.11920574)).

## Futtatás a saját gépeden

A hangok és az esszé képei [Git LFS](https://git-lfs.com/)-ben vannak. Az apphoz nem kell sem fordítás, sem csomag.

```bash
git lfs pull
node tools/serve.mjs      # http://localhost:8000/
```

Tesztek és adatfájlok (legalább Python 3.11 és Node.js 20):

```bash
python3 -m venv venv && source venv/bin/activate
pip install -e ".[dev]"
npm ci && npm ci --prefix src/venn7

pytest                              # geometria, állítások, betöltők
npm run lint && npm test            # az app kódja, színek, skálák, szövegek
npx playwright install chromium
npm run e2e                         # az app böngészőben
python -m venn7.build_atlas         # az app/data és a docs/ATLAS*.md újraépítése
```

## Felépítés

| Hely | Tartalom |
| --- | --- |
| `app/` | a webalkalmazás: egyszerű HTML, CSS és JavaScript modulok, futásidejű függőség nélkül |
| `app/data/` | generált tartományok, ellenőrzések és szövegek |
| `app/essay/` | Nathan Ho esszéje az eredeti projektből (angolul) |
| `content/` | leírások és irodalom angolul és magyarul |
| `models/` | a rajzok: mátrixkódok és SVG-fájlok |
| `src/venn7/` | Python: görbék, SVG-betöltő, ellenőrző, atlaszkészítő |
| `test/` | tesztek |

### Hangnevek és MIDI

Az app a nemzetközi hangneveket írja ki: B a magyar H, B♭ a magyar B.

A MIDI-hang száma a tartomány száma: a 0. bit az A halmaz, az 1. bit a B halmaz, és így tovább. Egy MIDI-hangnak csak 128 értéke lehet, ezért minden csatorna ott folytatja, ahol az előző véget ért:

| Halmazok | Csatornák | Tartomány |
| --- | --- | --- |
| legfeljebb 7 | bármelyik, a 2. kivételével | hang |
| 8 | 2. | hang + 128 |
| 8 | bármelyik másik | hang |
| 11 | 1–16. | hang + 128 × (csatorna − 1), legfeljebb 2047 |

## Köszönet

Ez a [nhthn/venn7](https://github.com/nhthn/venn7) forkja, amelyet **Nathan Ho** készített. A játszható Venn-diagram, a mátrixkódolás, a hét eredeti diagramot rajzoló METAFONT-görbék, a színeik, a Shepard-hangok és az esszé az ő munkája. Érdemes megnézni [az eredetit](https://nathan.ho.name/venn7/).

A forkot Dul Zoltán fejleszti. Lásd még: [CONTRIBUTORS.md](CONTRIBUTORS.md) és a [változások listája](CHANGELOG.md) (angolul).

## Közreműködés, biztonság, hivatkozás

- [Hogyan lehet közreműködni](CONTRIBUTING.md) és a [magatartási kódex](CODE_OF_CONDUCT.md) (angolul)
- [Biztonsági hiba jelentése](SECURITY.md) (angolul)
- [Hivatkozási adatok](CITATION.cff)

## Licenc

[MIT](LICENSE). Az Instrument Sans és a STIX Two Text betűtípus licence SIL Open Font License, lásd `app/fonts/`.

A `venn-6-set`, a `venn-8-set` és a `venn-7c-set-adelaide` körvonala megegyezik a SUMO program weboldalának ábráival, amelyekhez az oldal nem ad meg licencet. A jogaik nincsenek tisztázva, ezért erre a három körvonalra ne vedd biztosra az MIT licencet.
