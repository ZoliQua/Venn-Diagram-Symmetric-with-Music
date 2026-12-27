# A diagramok atlasza

[In English](ATLAS.md)

Az alkalmazás minden diagramja: honnan származik, és mit talált az automatikus ellenőrzés. A fájlt a `python -m venn7.build_atlas` készíti a `content/` mappából és a geometriából; kézzel ne szerkeszd.

## 2 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Két kör | Venn-diagram | igen | igen | igen | igazolt |
| Edwards, két halmaz | Venn-diagram | igen | nem | igen | igazolt |

### Két kör

`venn-2-set`

A két egymásba metsző kör szokásos ábrája. John Venn 1880-ban ebből indult ki: előbb minden lehetséges kombinációt meg kell rajzolni, és csak utána jelölni, melyik üres.

Ellenőrzés: Venn-diagram; 3 tartományból 3 van meg és összefüggő, 2 metszéspont.

Ugyanez a diagram, másképp rajzolva: Edwards, két halmaz.

Források: [Venn 1880](#venn1880).

### Edwards, két halmaz

`venn-2a-set-edwards`

A. W. F. Edwards 1989-ben a New Scientistben írta le ezt a családot. Az első két halmaz két egymásra merőleges félsík, itt téglalappá zárva.

Itt javítva: a korábbi rajzon az első két halmaz kerete egymás mellett futott, és levágott egy keskeny csíkot. Az A halmaz kerete úgy került arrébb, hogy a kettő messe egymást.

Ellenőrzés: Venn-diagram; 3 tartományból 3 van meg és összefüggő, 2 metszéspont.

Ugyanez a diagram, másképp rajzolva: Két kör.

Források: [Edwards 1989](#edwards1989), [Bannier & Bodin 2017](#bannierbodin2017).

## 3 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Három kör | Venn-diagram | igen | igen | igen | igazolt |
| Edwards, három halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Téglalapok, három halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | igen | a szerkesztés igazolt, a rajz nem |

### Három kör

`venn-3-set`

Venn 1880-as cikkének háromkörös ábrája. Három halmaz fölött a körök már nem elegendők: Venn megjegyzi, hogy nincs olyan negyedik kör, amely a másik hármat a kívánt módon metszené.

Ellenőrzés: Venn-diagram; 7 tartományból 7 van meg és összefüggő, 6 metszéspont.

Ugyanez a diagram, másképp rajzolva: Edwards, három halmaz.

Források: [Venn 1880](#venn1880), [Edwards 1998](#edwards1998).

### Edwards, három halmaz

`venn-3a-set-edwards`

A. W. F. Edwards 1989-ben a New Scientistben írta le ezt a családot. A harmadik halmaz kétkaréjos görbe, amely mindkét tengelyt metszi.

Itt javítva: a korábbi rajzon az első két halmaz kerete egymás mellett futott, és levágott egy keskeny csíkot. Az A halmaz kerete úgy került arrébb, hogy a kettő messe egymást.

Ellenőrzés: Venn-diagram; 7 tartományból 7 van meg és összefüggő, 6 metszéspont.

Ugyanez a diagram, másképp rajzolva: Három kör.

Források: [Edwards 1989](#edwards1989), [Bannier & Bodin 2017](#bannierbodin2017).

### Téglalapok, három halmaz

`venn-3b-set-anderson`

Daniel E. Anderson és Frank L. Cleaver (1965) stílusában: a téglalapos diagramjuk háromhalmazos fázisa. A négytéglalapos ábrát Bannier és Bodin Lewis Carrollig vezeti vissza.

Egyes határok egymáson futnak. A szigorú definíció szerint egy Venn-diagramnak csak véges sok metszéspontja lehet; erre ennél a szerkesztésnél Bannier és Bodin is felhívja a figyelmet. A görbék kis eltolása megoldaná.

Ellenőrzés: minden tartomány megvan, közös határokkal; 7 tartományból 7 van meg és összefüggő.

Források: [Anderson & Cleaver 1965](#andersoncleaver1965), [Bannier & Bodin 2017](#bannierbodin2017).

## 4 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Négy ellipszis | Venn-diagram | igen | nem | igen | igazolt |
| Edwards, négy halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Téglalapok, négy halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | igen | igazolt |
| Négy kör (Euler-diagram) | nem Venn-diagram: hiányzó tartományok | nem | igen | nem értelmezett | nem igazolt |
| Venn hozzáadott görbéje, négy halmaz | Venn-diagram | igen | nem | igen | igazolt |

### Négy ellipszis

`venn-4-set`

Négy fogalomhoz Venn „négy egyenlő ellipszist” javasolt, mint a legegyszerűbb alakzatot. Ma is ez a megszokott négyhalmazos diagram.

Ellenőrzés: Venn-diagram; 15 tartományból 15 van meg és összefüggő, 14 metszéspont.

Ugyanez a diagram, másképp rajzolva: Edwards, négy halmaz, Venn hozzáadott görbéje, négy halmaz.

Források: [Venn 1880](#venn1880).

### Edwards, négy halmaz

`venn-4a-set-edwards`

A. W. F. Edwards 1989-ben a New Scientistben írta le ezt a családot. A negyedik görbe négyfogú fogaskerék.

Itt javítva: a korábbi rajzon az első két halmaz kerete egymás mellett futott, és levágott egy keskeny csíkot. Az A halmaz kerete úgy került arrébb, hogy a kettő messe egymást.

Ellenőrzés: Venn-diagram; 15 tartományból 15 van meg és összefüggő, 14 metszéspont.

Ugyanez a diagram, másképp rajzolva: Négy ellipszis, Venn hozzáadott görbéje, négy halmaz.

Források: [Edwards 1989](#edwards1989), [Bannier & Bodin 2017](#bannierbodin2017).

### Téglalapok, négy halmaz

`venn-4b-set-anderson`

Daniel E. Anderson és Frank L. Cleaver (1965) stílusában, akik azt írják róla, hogy lényegében a megszokott négyes diagram, ellipszisek helyett téglalapokkal. A négytéglalapos ábrát Bannier és Bodin Lewis Carrollig vezeti vissza.

Egyes határok egymáson futnak. A szigorú definíció szerint egy Venn-diagramnak csak véges sok metszéspontja lehet; erre ennél a szerkesztésnél Bannier és Bodin is felhívja a figyelmet. A görbék kis eltolása megoldaná.

Ellenőrzés: minden tartomány megvan, közös határokkal; 15 tartományból 15 van meg és összefüggő.

Források: [Anderson & Cleaver 1965](#andersoncleaver1965), [Bannier & Bodin 2017](#bannierbodin2017).

### Négy kör (Euler-diagram)

`venn-4e-set-euler`

A szokásos első próbálkozás négy halmazzal, és hibás. A szemközti körök két kombinációja sosem fordul elő harmadik halmaz nélkül, ezért két tartomány hiányzik. Ellenpéldaként szerepel: már Venn leírta, hogy három fogalom fölött a körök nem működnek.

Az eredet nem igazolt: az ábra közismert, de ennek a rajznak nem ismerjük az első forrását.

Ellenőrzés: nem Venn-diagram: hiányzó tartományok; 15 tartományból 13 van meg és összefüggő, 12 metszéspont.

Források: [Venn 1880](#venn1880), [Dul 2026](#dul2026).

### Venn hozzáadott görbéje, négy halmaz

`venn-4f-set`

Három kör és egy negyedik görbe, amely minden tartományon egyszer halad át. A szabályt Venn 1880-ban írta le: minden új alakzatnak minden meglévő részt pontosan egyszer kell metszenie.

Ellenőrzés: Venn-diagram; 15 tartományból 15 van meg és összefüggő, 14 metszéspont.

Ugyanez a diagram, másképp rajzolva: Négy ellipszis, Edwards, négy halmaz.

Források: [Venn 1880](#venn1880), [Grünbaum 1984](#grunbaum1984).

## 5 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Szimmetrikus ötös diagram | Venn-diagram | igen | igen | igen | igazolt |
| Grünbaum öt ellipszise | Venn-diagram | igen | nem | igen | igazolt |
| Edwards, öt halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Anderson és Cleaver, öt halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | nem | igazolt |
| Bannier és Bodin, öt halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Öt hullámos görbe | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Venn hozzáadott görbéje, öt halmaz | Venn-diagram | igen | nem | nem | igazolt |

### Szimmetrikus ötös diagram

`5`

Branko Grünbaum 1975-ben mutatta meg, hogy öt egybevágó ellipszis ötszörös forgásszimmetriájú Venn-diagramot alkothat. Ez ugyanaz a diagram földimogyoró alakú görbékkel, amelyek kiegyenlítettebb méretű tartományokat adnak. A görbe Nathan Ho mátrixkódolásából készült, sima spline-okkal.

Ellenőrzés: Venn-diagram; 31 tartományból 31 van meg és összefüggő, 30 metszéspont.

Ugyanez a diagram, másképp rajzolva: Grünbaum öt ellipszise, Öt hullámos görbe.

Források: [Grünbaum 1975](#grunbaum1975), [Edwards 1998](#edwards1998), [Ho 2021](#ho2021).

### Grünbaum öt ellipszise

`venn-5-set-grunbaum`

Öt egybevágó ellipszis, Branko Grünbaum közölte 1975-ben. Venn még azt írta, hogy öt fogalomnál az ellipszisek nem működnek, legalábbis egyszerű formában. Edwards megjegyzi, hogy bármelyik ellipszist elvéve a maradék már nem Venn-diagram.

Ezen a rajzon az ellipszisek szemre vannak elhelyezve, ezért a kép csak közelítőleg szimmetrikus.

Ellenőrzés: Venn-diagram; 31 tartományból 31 van meg és összefüggő, 30 metszéspont.

Ugyanez a diagram, másképp rajzolva: Szimmetrikus ötös diagram, Öt hullámos görbe.

Források: [Grünbaum 1975](#grunbaum1975), [Edwards 1998](#edwards1998).

### Edwards, öt halmaz

`venn-5a-set-edwards`

A. W. F. Edwards 1989-ben a New Scientistben írta le ezt a családot. Az ötödik görbének nyolc foga van, kétszer annyi, mint a negyediknek.

Itt javítva: a korábbi rajzon az első két halmaz kerete egymás mellett futott, és levágott egy keskeny csíkot. Az A halmaz kerete úgy került arrébb, hogy a kettő messe egymást.

Ellenőrzés: Venn-diagram; 31 tartományból 31 van meg és összefüggő, 30 metszéspont.

Források: [Edwards 1989](#edwards1989), [Bannier & Bodin 2017](#bannierbodin2017).

### Anderson és Cleaver, öt halmaz

`venn-5b-set-anderson`

Daniel E. Anderson és Frank L. Cleaver 1965-ben közölte ezt a módszert. Minden új halmaz egy fésű, amely az előző diagram összes tartományát kettéosztja, ezért tetszőleges számú halmazra működik.

Egyes határok egymáson futnak. A szigorú definíció szerint egy Venn-diagramnak csak véges sok metszéspontja lehet; erre ennél a szerkesztésnél Bannier és Bodin is felhívja a figyelmet. A görbék kis eltolása megoldaná.

Ellenőrzés: minden tartomány megvan, közös határokkal; 31 tartományból 31 van meg és összefüggő.

Források: [Anderson & Cleaver 1965](#andersoncleaver1965), [Bannier & Bodin 2017](#bannierbodin2017).

### Bannier és Bodin, öt halmaz

`venn-5d-set-bannier`

Arnaud Bannier és Nicolas Bodin 2017-ben, oktatási célra tervezte ezt a rácsot. Függőleges és vízszintes fésűk váltakoznak, a tartományok rácsba illeszkednek, és a területük egyre egyenletesebb, ahogy nő a halmazok száma. Lineáris algebrával bizonyítják, hogy az eredmény bármennyi halmazra egyszerű Venn-diagram.

Ellenőrzés: Venn-diagram; 31 tartományból 31 van meg és összefüggő, 30 metszéspont.

Források: [Bannier & Bodin 2017](#bannierbodin2017).

### Öt hullámos görbe

`venn-5e-set`

Öt egyforma görbe szabad rajza. Az ellenőrzés szerint ez Grünbaum ötös diagramja más alakban: az egyik a másikká deformálható.

Ennek a rajznak az eredete nem igazolt.

Ellenőrzés: Venn-diagram; 31 tartományból 31 van meg és összefüggő, 30 metszéspont.

Ugyanez a diagram, másképp rajzolva: Szimmetrikus ötös diagram, Grünbaum öt ellipszise.

Források: [Grünbaum 1975](#grunbaum1975), [Dul 2026](#dul2026).

### Venn hozzáadott görbéje, öt halmaz

`venn-5f-set`

Venn szabályának következő lépése: az ötödik, fésű alakú görbe a négyhalmazos diagram minden tartományát kettévágja. A szabály tetszőleges számú halmazig ismételhető, tehát minden méretben létezik Venn-diagram.

Ellenőrzés: Venn-diagram; 31 tartományból 31 van meg és összefüggő, 30 metszéspont.

Források: [Venn 1880](#venn1880), [Grünbaum 1984](#grunbaum1984).

## 6 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Hat görbe | Venn-diagram | igen | nem | igen | nem igazolt |
| Edwards, hat halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Anderson és Cleaver, hat halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | nem | igazolt |
| Bannier és Bodin, hat halmaz | Venn-diagram | igen | nem | nem | igazolt |

### Hat görbe

`venn-6-set`

Hat sima görbe közös középpont körül. A görbék nem lehetnek mind egymás elforgatottjai, mert szimmetrikus Venn-diagram csak prím számú halmazra létezik.

Az eredet nem igazolt: a körvonal megegyezik a SUMO program weboldalának egyik ábrájával, amelyhez az oldal sem szerzőt, sem forrást, sem licencet nem ad meg.

Ellenőrzés: Venn-diagram; 63 tartományból 63 van meg és összefüggő, 62 metszéspont.

Források: [SUMO](#sumo), [Henderson 1963](#henderson1963), [Wagon & Webb 2008](#wagonwebb2008).

### Edwards, hat halmaz

`venn-6a-set-edwards`

A. W. F. Edwards 1989-ben a New Scientistben írta le ezt a családot. A fogaskerekekhez hatodik halmazként egy kör csatlakozik.

Itt javítva: a korábbi rajzon az első két halmaz kerete egymás mellett futott, és levágott egy keskeny csíkot. Az A halmaz kerete úgy került arrébb, hogy a kettő messe egymást.

Ellenőrzés: Venn-diagram; 63 tartományból 63 van meg és összefüggő, 62 metszéspont.

Források: [Edwards 1989](#edwards1989), [Bannier & Bodin 2017](#bannierbodin2017).

### Anderson és Cleaver, hat halmaz

`venn-6b-set-anderson`

Daniel E. Anderson és Frank L. Cleaver 1965-ben közölte ezt a módszert. Minden új halmaz egy fésű, amely az előző diagram összes tartományát kettéosztja, ezért tetszőleges számú halmazra működik.

Egyes határok egymáson futnak. A szigorú definíció szerint egy Venn-diagramnak csak véges sok metszéspontja lehet; erre ennél a szerkesztésnél Bannier és Bodin is felhívja a figyelmet. A görbék kis eltolása megoldaná.

Ellenőrzés: minden tartomány megvan, közös határokkal; 63 tartományból 63 van meg és összefüggő.

Források: [Anderson & Cleaver 1965](#andersoncleaver1965), [Bannier & Bodin 2017](#bannierbodin2017).

### Bannier és Bodin, hat halmaz

`venn-6d-set-bannier`

Arnaud Bannier és Nicolas Bodin 2017-ben, oktatási célra tervezte ezt a rácsot. Függőleges és vízszintes fésűk váltakoznak, a tartományok rácsba illeszkednek, és a területük egyre egyenletesebb, ahogy nő a halmazok száma. Lineáris algebrával bizonyítják, hogy az eredmény bármennyi halmazra egyszerű Venn-diagram.

Ellenőrzés: Venn-diagram; 63 tartományból 63 van meg és összefüggő, 62 metszéspont.

Források: [Bannier & Bodin 2017](#bannierbodin2017).

## 7 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Victoria | Venn-diagram | igen | igen | igen | igazolt |
| Adelaide | Venn-diagram | igen | igen | igen | igazolt |
| Massey | Venn-diagram | igen | igen | igen | igazolt |
| Manawatu | Venn-diagram | igen | igen | igen | igazolt |
| Palmerston North | Venn-diagram | igen | igen | igen | igazolt |
| Hamilton | Venn-diagram | igen | igen | igen | igazolt |
| Grünbaum hetes diagramja | Venn-diagram | igen | nem | nem | igazolt |
| Edwards, hét halmaz (kézi rajz) | nem Venn-diagram: szétesett tartományok | nem értelmezett | nem | nem értelmezett | a szerkesztés igazolt, a rajz nem |
| Adelaide, mély karéjú rajz | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Bannier és Bodin, hét halmaz | Venn-diagram | igen | nem | nem | igazolt |
| Adelaide, kerek rajz | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Hamilton, kerek rajz | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Manawatu, kerek rajz | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Massey, kerek rajz | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Palmerston North, kerek rajz | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Victoria, kerek rajz | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Edwards, hét halmaz (számított) | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |

### Victoria

`victoria`

Brit Columbia fővárosáról kapta a nevét. Edwards számítógépes programja megtalálta, de a kézzel összeállított listából kimaradt. Frank Ruskey egy független programmal újra felfedezte, és ő nevezte el. A görbe Nathan Ho mátrixkódolásából készült, sima spline-okkal.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Victoria, kerek rajz.

Források: [Edwards 1998](#edwards1998), [Ruskey & Weston 2005](#ruskeyweston), [Ho 2021](#ho2021).

### Adelaide

`adelaide`

A. W. F. Edwards találta meg kézi kereséssel az Adelaide-i Egyetemen 1992 novemberében; az egyetem újságja 1992. december 14-én közölte „Adelaide Rose Window” néven. Branko Grünbaum 1992 elején már megtalálta ugyanezt a diagramot, de nem közölte. A görbe Nathan Ho mátrixkódolásából készült, sima spline-okkal.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Adelaide, mély karéjú rajz (tükrözve), Adelaide, kerek rajz (tükrözve).

Források: [Edwards 1998](#edwards1998), [Ruskey & Weston 2005](#ruskeyweston), [Ho 2021](#ho2021).

### Massey

`massey`

A. W. F. Edwards találta meg egy számítógépes programmal, amely a metszéspontok minden sorrendjét végigpróbálta. Az új-zélandi Massey Egyetemről kapta a nevét, ahol akkor dolgozott. A görbe Nathan Ho mátrixkódolásából készült, sima spline-okkal.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Massey, kerek rajz (tükrözve).

Források: [Edwards 1998](#edwards1998), [Ho 2021](#ho2021).

### Manawatu

`manawatu`

A. W. F. Edwards találta meg ugyanazzal a programmal, mint a Masseyt és a Palmerston Northot. Az egyetem új-zélandi tartományáról nevezte el. A görbe Nathan Ho mátrixkódolásából készült, sima spline-okkal.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Manawatu, kerek rajz.

Források: [Edwards 1998](#edwards1998), [Ho 2021](#ho2021).

### Palmerston North

`palmerston_north`

A. W. F. Edwards találta meg számítógépes programmal; arról az új-zélandi városról nevezte el, ahol a Massey Egyetem áll. A görbe Nathan Ho mátrixkódolásából készült, sima spline-okkal.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Palmerston North, kerek rajz.

Források: [Edwards 1998](#edwards1998), [Ho 2021](#ho2021).

### Hamilton

`hamilton`

A második szimmetrikus diagram, amelyet A. W. F. Edwards kézzel talált, 1992 decemberében. Arról az új-zélandi városról nevezte el, ahol akkor dolgozott. A görbe Nathan Ho mátrixkódolásából készült, sima spline-okkal.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Hamilton, kerek rajz.

Források: [Edwards 1998](#edwards1998), [Ho 2021](#ho2021).

### Grünbaum hetes diagramja

`venn-7-set-grunbaum`

Branko Grünbaum 1975-ben még kételkedett abban, hogy létezik szimmetrikus hetes diagram. 1992-ben ő maga közölt kettőt, próbálgatással találva. Ez nem monoton: egyes tartományoknak nincs eggyel beljebb vagy kijjebb eső szomszédjuk.

A fájl görbéi átrajzoltak, ezért a kép csak közelítőleg szimmetrikus; a szerkezete pontosan hétszeres.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Grünbaum 1992](#grunbaum1992), [Edwards 1998](#edwards1998), [Ruskey & Weston 2005](#ruskeyweston).

### Edwards, hét halmaz (kézi rajz)

`venn-7a-set-edwards`

Edwards szerkesztésének kézzel rajzolt változata, tizenhat fogú hetedik görbével.

Ez a rajz nem megy át az ellenőrzésen. A hetedik görbe sok helyen elkerüli a hatodikat, ezért legalább 23 tartomány két vagy több darabra esik. Az első két halmaz kerete egy szakaszon egymás mellett fut, ezért a metszéspontok nem számolhatók meg. A számított változat helyes.

Ellenőrzés: nem Venn-diagram: szétesett tartományok; 127 tartományból 104 van meg és összefüggő.

Források: [Edwards 1989](#edwards1989).

### Adelaide, mély karéjú rajz

`venn-7c-set-adelaide`

Az Adelaide diagram mélyebb karéjokkal. Az ellenőrzés igazolja, hogy deformációtól eltekintve Edwards Adelaide diagramjának tükörképe.

A körvonal megegyezik a SUMO program weboldalának egyik ábrájával; az oldal Edwardsra (Adelaidean, 1992) és Grünbaumra (1992) hivatkozik, de licencet nem ad meg.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Adelaide (tükrözve), Adelaide, kerek rajz.

Források: [Edwards 1998](#edwards1998), [SUMO](#sumo).

### Bannier és Bodin, hét halmaz

`venn-7d-set-bannier`

Arnaud Bannier és Nicolas Bodin 2017-ben, oktatási célra tervezte ezt a rácsot. Függőleges és vízszintes fésűk váltakoznak, a tartományok rácsba illeszkednek, és a területük egyre egyenletesebb, ahogy nő a halmazok száma. Lineáris algebrával bizonyítják, hogy az eredmény bármennyi halmazra egyszerű Venn-diagram.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Bannier & Bodin 2017](#bannierbodin2017).

### Adelaide, kerek rajz

`venn-7e-set-adelaide`

Az Adelaide diagram kerekebb rajza az SVG-gyűjteményből. Az ellenőrzés igazolja, hogy szerkezete pontosan az Adelaide diagramé, tükrözve. Összesen 23 egyszerű, monoton, szimmetrikus hetes diagram létezik; az Adelaide egyike annak a hatnak, amely poláris szimmetriájú is.

A görbék átrajzoltak, ezért a kép csak közelítőleg szimmetrikus. Az átrajzolt ábra készítője nincs feljegyezve.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Adelaide (tükrözve), Adelaide, mély karéjú rajz.

Források: [Edwards 1998](#edwards1998), [Cao, Mamakani & Ruskey 2010](#cao2010), [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Dul 2026](#dul2026).

### Hamilton, kerek rajz

`venn-7e-set-hamilton`

A Hamilton diagram kerekebb rajza az SVG-gyűjteményből. Az ellenőrzés igazolja, hogy szerkezete pontosan a Hamilton diagramé. Összesen 23 egyszerű, monoton, szimmetrikus hetes diagram létezik; a Hamilton egyike annak a hatnak, amely poláris szimmetriájú is.

A görbék átrajzoltak, ezért a kép csak közelítőleg szimmetrikus. Az átrajzolt ábra készítője nincs feljegyezve.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Hamilton.

Források: [Edwards 1998](#edwards1998), [Cao, Mamakani & Ruskey 2010](#cao2010), [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Dul 2026](#dul2026).

### Manawatu, kerek rajz

`venn-7e-set-manawatu`

A Manawatu diagram kerekebb rajza az SVG-gyűjteményből. Az ellenőrzés igazolja, hogy szerkezete pontosan a Manawatu diagramé. Összesen 23 egyszerű, monoton, szimmetrikus hetes diagram létezik; a Manawatu egyike annak a hatnak, amely poláris szimmetriájú is.

A görbék átrajzoltak, ezért a kép csak közelítőleg szimmetrikus. Az átrajzolt ábra készítője nincs feljegyezve.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Manawatu.

Források: [Edwards 1998](#edwards1998), [Cao, Mamakani & Ruskey 2010](#cao2010), [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Dul 2026](#dul2026).

### Massey, kerek rajz

`venn-7e-set-massey`

A Massey diagram kerekebb rajza az SVG-gyűjteményből. Az ellenőrzés igazolja, hogy szerkezete pontosan a Massey diagramé, tükrözve. Összesen 23 egyszerű, monoton, szimmetrikus hetes diagram létezik; a Massey egyike annak a hatnak, amely poláris szimmetriájú is.

A görbék átrajzoltak, ezért a kép csak közelítőleg szimmetrikus. Az átrajzolt ábra készítője nincs feljegyezve.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Massey (tükrözve).

Források: [Edwards 1998](#edwards1998), [Cao, Mamakani & Ruskey 2010](#cao2010), [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Dul 2026](#dul2026).

### Palmerston North, kerek rajz

`venn-7e-set-palmerston-north`

A Palmerston North diagram kerekebb rajza az SVG-gyűjteményből. Az ellenőrzés igazolja, hogy szerkezete pontosan a Palmerston North diagramé. Összesen 23 egyszerű, monoton, szimmetrikus hetes diagram létezik; a Palmerston North egyike annak a hatnak, amely poláris szimmetriájú is.

A görbék átrajzoltak, ezért a kép csak közelítőleg szimmetrikus. Az átrajzolt ábra készítője nincs feljegyezve.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Palmerston North.

Források: [Edwards 1998](#edwards1998), [Cao, Mamakani & Ruskey 2010](#cao2010), [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Dul 2026](#dul2026).

### Victoria, kerek rajz

`venn-7e-set-victoria`

A Victoria diagram kerekebb rajza az SVG-gyűjteményből. Az ellenőrzés igazolja, hogy szerkezete pontosan a Victoria diagramé. Összesen 23 egyszerű, monoton, szimmetrikus hetes diagram létezik; a Victoria egyike annak a hatnak, amely poláris szimmetriájú is.

A görbék átrajzoltak, ezért a kép csak közelítőleg szimmetrikus. Az átrajzolt ábra készítője nincs feljegyezve.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Ugyanez a diagram, másképp rajzolva: Victoria.

Források: [Edwards 1998](#edwards1998), [Cao, Mamakani & Ruskey 2010](#cao2010), [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Dul 2026](#dul2026).

### Edwards, hét halmaz (számított)

`venn-7g-set-edwards-computed`

A. W. F. Edwards 1989-ben a New Scientistben írta le ezt a családot. Ez a változat képletből készült: két félsík, egy kör, és a kör körül futó koszinuszhullámok, amelyek fogszáma lépésenként megduplázódik. A szinusz- és koszinuszhullámokból rajzolt síkbeli változatokat Csanády (2026) tárgyalja.

A képlet a szerkesztés saját megvalósítása ebben a projektben. Az eredményt az ellenőrzés igazolja.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Edwards 1989](#edwards1989), [Csanády 2026](#csanady2026).

## 8 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Nyolcszirmú virág | nem Venn-diagram: szétesett tartományok | nem | igen | nem értelmezett | nem igazolt |
| Bannier és Bodin, nyolc halmaz | Venn-diagram | igen | nem | nem | igazolt |
| Edwards, nyolc halmaz (számított) | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |

### Nyolcszirmú virág

`venn-8-set`

Nyolc egyforma görbe, egyenként 45 fokkal elforgatva. Mind a 255 kombináció előfordul, de Venn-diagram nem lehet: szimmetrikus csak prím számú halmazra létezik, és a nyolc nem prím. Az okot Henderson adta meg 1963-ban; Griggs, Killian és Savage 2004-ben bizonyította, hogy minden prímre létezik.

Az ellenőrzés legalább 25 olyan tartományt talál, amely két vagy több darabból áll. Az eredet nem igazolt: a körvonal megegyezik a SUMO program weboldalának egyik ábrájával, amelyhez az oldal sem szerzőt, sem forrást, sem licencet nem ad meg.

Ellenőrzés: nem Venn-diagram: szétesett tartományok; 255 tartományból 230 van meg és összefüggő, 285 metszéspont.

Források: [SUMO](#sumo), [Henderson 1963](#henderson1963), [Wagon & Webb 2008](#wagonwebb2008), [Griggs, Killian & Savage 2004](#griggs2004).

### Bannier és Bodin, nyolc halmaz

`venn-8d-set-bannier`

Arnaud Bannier és Nicolas Bodin 2017-ben, oktatási célra tervezte ezt a rácsot. Függőleges és vízszintes fésűk váltakoznak, a tartományok rácsba illeszkednek, és a területük egyre egyenletesebb, ahogy nő a halmazok száma. Lineáris algebrával bizonyítják, hogy az eredmény bármennyi halmazra egyszerű Venn-diagram.

Ellenőrzés: Venn-diagram; 255 tartományból 255 van meg és összefüggő, 254 metszéspont.

Források: [Bannier & Bodin 2017](#bannierbodin2017).

### Edwards, nyolc halmaz (számított)

`venn-8g-set-edwards-computed`

A. W. F. Edwards 1989-ben a New Scientistben írta le ezt a családot. Ez a változat képletből készült: két félsík, egy kör, és a kör körül futó koszinuszhullámok, amelyek fogszáma lépésenként megduplázódik. A szinusz- és koszinuszhullámokból rajzolt síkbeli változatokat Csanády (2026) tárgyalja.

A képlet a szerkesztés saját megvalósítása ebben a projektben. Az eredményt az ellenőrzés igazolja.

Ellenőrzés: Venn-diagram; 255 tartományból 255 van meg és összefüggő, 254 metszéspont.

Források: [Edwards 1989](#edwards1989), [Csanády 2026](#csanady2026).

## Irodalom

- <a id="venn1880"></a>Venn, J. (1880). On the diagrammatic and mechanical representation of propositions and reasonings. The London, Edinburgh, and Dublin Philosophical Magazine, 5th series, 10, 1–18. <https://doi.org/10.1080/14786448008626877>
- <a id="henderson1963"></a>Henderson, D. W. (1963). Venn diagrams for more than four classes. The American Mathematical Monthly, 70, 424–426. <https://doi.org/10.2307/2311865>
- <a id="andersoncleaver1965"></a>Anderson, D. E., & Cleaver, F. L. (1965). Venn-type diagrams for arguments of n terms. The Journal of Symbolic Logic, 30, 113–118. <https://doi.org/10.2307/2270128>
- <a id="grunbaum1975"></a>Grünbaum, B. (1975). Venn diagrams and independent families of sets. Mathematics Magazine, 48, 12–23. <https://doi.org/10.1080/0025570X.1975.11976431>
- <a id="grunbaum1984"></a>Grünbaum, B. (1984). The construction of Venn diagrams. The College Mathematics Journal, 15, 238–247. <https://doi.org/10.2307/2686332>
- <a id="edwards1989"></a>Edwards, A. W. F. (1989). Venn diagrams for many sets. New Scientist, 121, 51–56. (The link leads to the index of the volume.) <https://archive.org/details/sim_new-scientist_january-07-march-25-1989_121_index>
- <a id="grunbaum1992"></a>Grünbaum, B. (1992). Venn diagrams II. Geombinatorics, 2, 25–32. (The link leads to the contents of the volume.) <https://geombina.uccs.edu/past-issues/volume-ii>
- <a id="edwards1998"></a>Edwards, A. W. F. (1998). Seven-set Venn diagrams with rotational and polar symmetry. Combinatorics, Probability and Computing, 7, 149–152. <https://doi.org/10.1017/S0963548397003143>
- <a id="griggs2004"></a>Griggs, J., Killian, C. E., & Savage, C. D. (2004). Venn diagrams and symmetric chain decompositions in the Boolean lattice. The Electronic Journal of Combinatorics, 11, R2. <https://doi.org/10.37236/1755>
- <a id="ruskeyweston"></a>Ruskey, F., & Weston, M. (2005). Venn diagrams. The Electronic Journal of Combinatorics, Dynamic Survey DS5. <https://doi.org/10.37236/26>
- <a id="cao2010"></a>Cao, T., Mamakani, K., & Ruskey, F. (2010). Symmetric monotone Venn diagrams with seven curves. In Fun with Algorithms (Lecture Notes in Computer Science 6099), 331–342. <https://doi.org/10.1007/978-3-642-13122-6_32>
- <a id="mamakani2012"></a>Mamakani, K., Myrvold, W., & Ruskey, F. (2012). Generating simple convex Venn diagrams. Journal of Discrete Algorithms, 16, 270–286. <https://doi.org/10.1016/j.jda.2012.04.013>
- <a id="bannierbodin2017"></a>Bannier, A., & Bodin, N. (2017). A new drawing for simple Venn diagrams based on algebraic construction. Journal of Computational Geometry, 8(1), 153–173. <https://doi.org/10.20382/jocg.v8i1a8>
- <a id="csanady2026"></a>Csanády, B. (2026). A new perspective on drawing Venn diagrams for data visualization. arXiv:2601.06980. <https://arxiv.org/abs/2601.06980>
- <a id="sumo"></a>SUMO software, German Cancer Research Center (DKFZ). Venn diagrams. Web page, no author or licence stated. <https://angiogenesis.dkfz.de/oncoexpress/software/sumo/venn.htm>
- <a id="ho2021"></a>Ho, N. (2021). Venn 7: Symmetric 7-Venn diagrams as a musical interface. Software, MIT licence. <https://github.com/nhthn/venn7>
- <a id="dul2026"></a>Dul, Z. (2026). Venn Diagram Lab (formerly React Venn Diagram Analyzer). Software and SVG models, MIT licence. <https://github.com/ZoliQua/Venn-Diagram-Lab>
- <a id="wagonwebb2008"></a>Wagon, S., & Webb, P. (2008). Venn symmetry and prime numbers: a seductive proof revisited. The American Mathematical Monthly, 115, 645–648. <https://doi.org/10.1080/00029890.2008.11920574>
