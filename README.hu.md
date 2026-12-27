# Venn Diagram Music

[In English](README.md)

[![Ellenőrzések](https://github.com/ZoliQua/Venn-Diagram-Symmetric-with-Music/actions/workflows/checks.yml/badge.svg?branch=develop)](https://github.com/ZoliQua/Venn-Diagram-Symmetric-with-Music/actions/workflows/checks.yml)

Webalkalmazás, amely hangszert csinál a Venn-diagramokból. Minden halmaz egy hang, minden tartomány egy akkord. 68 diagram van benne két–tizenegy halmazzal. Az app mindegyikről leírja, honnan származik, és megmutatja a geometria automatikus ellenőrzésének eredményét.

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
| Edwards | fogaskerekes szerkesztés, 2–10 halmaz |
| Anderson és Cleaver | téglalapok, 3–6 halmaz |
| Bannier és Bodin | 5–8 halmaz |
| Ruskey és Weston | álszimmetrikus diagramok 8 és 9 halmazra |
| Háromszögek és poliominók | hat háromszög (Carroll); egybevágó poliominók 2–5 halmazzal (Thompson, Chow és Ruskey) |
| Egyéb | további rajzok 4–8 halmazzal, egy Euler-diagram |

[Az atlasz](docs/ATLAS.hu.md) mind a 68-at leírja a forrásokkal együtt. Ahol az eredetet nem sikerült igazolni, ott ez szerepel.

A háromszögek, a poliominók, a 17 diagram és a Newroz közölt számokból, betűkből és metszéssorozatokból újrarajzolva készült, nem ábrák átrajzolásával. Az 1–17. szám a cikk 11. ábráján elfoglalt hely, nem név. A tesztek újra megkeresik az összes egyszerű, monoton, szimmetrikus hetes diagramot, pontosan 23-at találnak, és párosítják őket a hat elnevezett diagrammal és a 17 kinyomtatott kóddal. Az egyik kódból hiányzik az utolsó számjegy; az atlasz megírja, melyikből.

### Nyolc, kilenc és tíz halmaz

![Négy diagram: Ruskey és Weston nyolc és kilenc halmazzal, Edwards kilenc és tíz halmazzal](docs/images/eight-to-ten.jpg)

Szimmetrikus Venn-diagramhoz, amelyben minden görbe az első elforgatott másolata, prímszámú halmaz kell: 2, 3, 5, 7, 11 és így tovább. Ezért a Victoriának és a Newroznak nincs nyolc-, kilenc- vagy tízhalmazos párja. A hiányt két másik ötlet tölti ki.

| Diagram | Halmazok | Tartományok | Metszéspontok | Egyszerű | A minta ismétlődése |
| --- | --- | --- | --- | --- | --- |
| [Ruskey és Weston, nyolc halmaz](https://venn-diagram-music.vercel.app/?d=venn-8r-set-ruskey-weston) | 8 | 255 | 70 | nem | 2-szer, ha a színeket nem nézzük |
| [Ruskey és Weston, kilenc halmaz](https://venn-diagram-music.vercel.app/?d=venn-9r-set-ruskey-weston) | 9 | 511 | 126 | nem | 3-szor, ha a színeket nem nézzük |
| [Edwards, kilenc halmaz](https://venn-diagram-music.vercel.app/?d=venn-9g-set-edwards-computed) | 9 | 511 | 510 | igen | nincs |
| [Edwards, tíz halmaz](https://venn-diagram-music.vercel.app/?d=venn-10g-set-edwards-computed) | 10 | 1023 | 1022 | igen | nincs |

**Ruskey és Weston: majdnem szimmetrikus.** Frank Ruskey és Mark Weston a [More fun with symmetric Venn diagrams](https://webhome.cs.uvic.ca/~ruskey/Publications/PseudoSymmetric/PseudoSymmetric.html) című cikkben (2004) enyhít a szabályon. Ha a színeket nem nézzük, a kilenchalmazos rajz vonalai harmadfordulat után ugyanúgy állnak, a nyolchalmazoséi félfordulat után. A színek viszont helyet cserélnek, szeletről szeletre ugyanazon szabály szerint: amelyik görbe az egyik szeletben széles szirmot rajzol, a következőben már másik ívet. Ezt nevezik *álszimmetriának* (pseudo-symmetry). Nincs két egyforma alakú görbe.

- Egy pontban sok görbe találkozik, néhol az összes. Ezért elég ilyen kevés metszéspont: a 70 és a 126 a C(8, 4) és a C(9, 4) binomiális együttható, ennél kevesebb monoton Venn-diagramban nem lehet ([Bultena és Ruskey 1998](https://doi.org/10.37236/1382)). Egy egyszerű diagramhoz 254, illetve 510 kell.
- A cikk csak képen, a 6. és a 7. ábrán közli őket. Ezekről minden metszéspontnál a görbék sorrendjét olvastuk le, mást nem. A táblázat a `src/venn7/pseudo.py` fájlban van, és a program ebből rajzolja újra a diagramokat: minden metszéspont egy körön van, és egymásba ágyazott ívek kötik össze őket, így két görbe csak metszéspontban találkozhat.
- A tesztek pusztán a táblázatból igazolják, hogy mind a 255, illetve 511 kombináció megvan, a rajzból pedig azt, hogy mindegyik egy darabban van, a minta ismétlődik, és nincs két egybevágó görbe.
- Ha egy pontban sok görbe találkozik, kevesebb út vezet tartományból tartományba. Ahhoz, hogy egy útvonal minden tartományt érintsen, és közben egyszerre csak egy hang változzon, 254, illetve 510 lépés kellene, de a tartományok közti határokból legfeljebb 242, illetve 492 lehet egy ilyen út része. Ilyen útvonal tehát nincs, ezért a lejátszás kívülről befelé halad.

**Edwards: bármennyi halmaz.** A. W. F. Edwards szerkesztésében minden új halmaz egy fogaskerék, kétszer annyi foggal, mint az előző. Az appban eddig nyolc halmazig volt meg; a kilencedik halmaznak 64, a tizediknek 128 foga van. A `src/venn7/edwards.py` képletből rajzolja őket. A képlet a miénk, az ötlet az övé, és ezt az app is kiírja.

- Egyszerű Venn-diagramok: egy pontban csak két görbe találkozik.
- A fogak nagyon finomak. Az arányokat úgy kerestük meg, hogy a legkisebb tartomány minél nagyobb legyen, de tíz halmaznál így is csak kb. 0,06 négyzetegység a rajz 10 000 négyzetegységéből. Nagyíts rá, vagy válaszd ki a tartományt a halmazbillentyűkkel.

### Az ellenőrzés

Egy *n* halmazos Venn-diagramnak mind a 2<sup>n</sup> − 1 kombinációt tartalmaznia kell, mindegyiket egyetlen összefüggő tartományként. A `src/venn7/verify.py` a görbékből kiszámítja és megszámolja a tartományokat. Megszámolja a metszéspontokat is, összeveti őket az Euler-képlettel, és megvizsgálja a forgásszimmetriát, a tükörtengelyeket, a konvexitást, a monotonitást és a poláris szimmetriát.

A 68 diagramból 57 szigorú értelemben is Venn-diagram. További nyolcban (Anderson és Cleaver téglalapjai és a poliominók) minden tartomány egy darabban megvan, de a görbék egy része közös határon fut. Három nem Venn-diagram, és az app ezt nem rejti el, hanem kiírja:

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
| 9 | 1–4. | hang + 128 × (csatorna − 1), legfeljebb 511 |
| 10 | 1–8. | hang + 128 × (csatorna − 1), legfeljebb 1023 |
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
