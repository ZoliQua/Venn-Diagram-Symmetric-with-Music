# A diagramok atlasza

[In English](ATLAS.md)

Az alkalmazás minden diagramja: honnan származik, és mit talált az automatikus ellenőrzés. A fájlt a `python -m venn7.build_atlas` készíti a `content/` mappából és a geometriából; kézzel ne szerkeszd.

## 2 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Két kör | Venn-diagram | igen | igen | igen | igazolt |
| Edwards, két halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Egybevágó poliominók, két halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | igen | igen | igazolt |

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

### Egybevágó poliominók, két halmaz

`venn-2p-set-polyomino`

Minden görbe ugyanannak a 2 négyzetből álló alakzatnak a körvonala, eltolva, elforgatva vagy tükrözve. A 3 tartomány mindegyike pontosan egy négyzet, ezért ennél kisebb ilyen rajz nincs. A példát Mark Thompson találta, és ő vetette fel a feladatot is egy szórakoztató matematikáról szóló weboldalon. Chow és Ruskey 2007-ben közölte.

A görbék egymáson futnak. A szigorú definíció szerint, amely csak véges sok közös pontot enged meg, ez nem Venn-diagram. A négyzetek betűit a cikk 5. ábrájáról olvastuk le; a rajz ezekből a betűkből készült.

Ellenőrzés: minden tartomány megvan, közös határokkal; 3 tartományból 3 van meg és összefüggő.

Források: [Chow & Ruskey 2007](#chowruskey2007).

## 3 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Három kör | Venn-diagram | igen | igen | igen | igazolt |
| Edwards, három halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Téglalapok, három halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | igen | a szerkesztés igazolt, a rajz nem |
| Egybevágó poliominók, három halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | nem | igazolt |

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

### Egybevágó poliominók, három halmaz

`venn-3p-set-polyomino`

Minden görbe ugyanannak a 4 négyzetből álló alakzatnak a körvonala, eltolva, elforgatva vagy tükrözve. A 7 tartomány mindegyike pontosan egy négyzet, ezért ennél kisebb ilyen rajz nincs. A példát Mark Thompson találta, és ő vetette fel a feladatot is egy szórakoztató matematikáról szóló weboldalon. Chow és Ruskey 2007-ben közölte.

A görbék egymáson futnak. A szigorú definíció szerint, amely csak véges sok közös pontot enged meg, ez nem Venn-diagram. A négyzetek betűit a cikk 5. ábrájáról olvastuk le; a rajz ezekből a betűkből készült.

Ellenőrzés: minden tartomány megvan, közös határokkal; 7 tartományból 7 van meg és összefüggő.

Források: [Chow & Ruskey 2007](#chowruskey2007).

## 4 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Négy ellipszis | Venn-diagram | igen | nem | igen | igazolt |
| Edwards, négy halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Téglalapok, négy halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | igen | igazolt |
| Négy kör (Euler-diagram) | nem Venn-diagram: hiányzó tartományok | nem | igen | nem értelmezett | nem igazolt |
| Venn hozzáadott görbéje, négy halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Egybevágó poliominók, négy halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | nem | igazolt |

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

### Egybevágó poliominók, négy halmaz

`venn-4p-set-polyomino`

Minden görbe ugyanannak a 8 négyzetből álló alakzatnak a körvonala, eltolva, elforgatva vagy tükrözve. A 15 tartomány mindegyike pontosan egy négyzet, ezért ennél kisebb ilyen rajz nincs. A példát Mark Thompson találta, és ő vetette fel a feladatot is egy szórakoztató matematikáról szóló weboldalon. Chow és Ruskey 2007-ben közölte.

A görbék egymáson futnak. A szigorú definíció szerint, amely csak véges sok közös pontot enged meg, ez nem Venn-diagram. A négyzetek betűit a cikk 5. ábrájáról olvastuk le; a rajz ezekből a betűkből készült.

Ellenőrzés: minden tartomány megvan, közös határokkal; 15 tartományból 15 van meg és összefüggő.

Források: [Chow & Ruskey 2007](#chowruskey2007).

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
| Egybevágó poliominók, öt halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | nem | igazolt |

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

### Egybevágó poliominók, öt halmaz

`venn-5p-set-polyomino`

Minden görbe ugyanannak a 16 négyzetből álló alakzatnak a körvonala, eltolva, elforgatva vagy tükrözve. A 31 tartomány mindegyike pontosan egy négyzet, ezért ennél kisebb ilyen rajz nincs. A példát Stirling Chow és Frank Ruskey találta számítógépes kereséssel. A feladat Mark Thompsontól származik, aki két, három és négy halmazra oldotta meg. Chow és Ruskey 2007-ben közölte.

A görbék egymáson futnak. A szigorú definíció szerint, amely csak véges sok közös pontot enged meg, ez nem Venn-diagram. A négyzetek betűit a cikk 5. ábrájáról olvastuk le; a rajz ezekből a betűkből készült.

Ellenőrzés: minden tartomány megvan, közös határokkal; 31 tartományból 31 van meg és összefüggő.

Források: [Chow & Ruskey 2007](#chowruskey2007).

## 6 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Hat görbe | Venn-diagram | igen | nem | igen | nem igazolt |
| Edwards, hat halmaz | Venn-diagram | igen | nem | igen | igazolt |
| Anderson és Cleaver, hat halmaz | minden tartomány megvan, közös határokkal | nem értelmezett | nem | nem | igazolt |
| Bannier és Bodin, hat halmaz | Venn-diagram | igen | nem | nem | igazolt |
| Hat háromszög | Venn-diagram | igen | nem | igen | igazolt |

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

### Hat háromszög

`venn-6c-set-carroll`

Branko Grünbaum 1984-ben tette fel a kérdést, hogy hat háromszög alkothat-e Venn-diagramot. Ez az első példa, amelyet Jeremy Carroll talált. A rajz a csúcsok koordinátáiból készült, Ruskey és Weston áttekintésének táblázata alapján. Az áttekintés szerint pontosan 126 különböző diagram rakható ki hat háromszögből. Carroll, Ruskey és Weston bebizonyította, hogy hét háromszög nem alkothat Venn-diagramot.

A legkisebb tartomány a rajznak nagyjából 0,003 százaléka. Nagyíts rá, vagy válassz tartományt a halmazbillentyűkkel.

Ellenőrzés: Venn-diagram; 63 tartományból 63 van meg és összefüggő, 62 metszéspont.

Források: [Carroll 2000](#carroll2000), [Carroll, Ruskey & Weston 2007](#carroll2007), [Ruskey & Weston 2005](#ruskeyweston).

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
| Szimmetrikus hetes diagram, 1. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 2. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 3. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 4. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 5. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 6. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 7. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 8. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 9. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 10. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 11. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 12. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 13. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 14. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 15. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 16. sz. | Venn-diagram | igen | igen | igen | igazolt |
| Szimmetrikus hetes diagram, 17. sz. | Venn-diagram | igen | igen | igen | igazolt |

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

### Szimmetrikus hetes diagram, 1. sz.

`venn-7s01-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 1., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 132523243616245465163142461425351536.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 2. sz.

`venn-7s02-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 2., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 132524261624654515316541262535251326.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 3. sz.

`venn-7s03-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 3., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 132546146424654153516541263235321326.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 4. sz.

`venn-7s04-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 4., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 132565414654245415261362426321353136.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 5. sz.

`venn-7s05-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 5., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 132642632313513613526541464542541526.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 6. sz.

`venn-7s06-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 6., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 134526164626545615131516426213252136.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 7. sz.

`venn-7s07-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 7., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 134542461426545653135316426212325136.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 8. sz.

`venn-7s08-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 8., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 135246146246454153156541263253231326.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 9. sz.

`venn-7s09-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 9., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 135324361642545616361642461412131536.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 10. sz.

`venn-7s10-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 10., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 135325453616425426251613424614231536.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 11. sz.

`venn-7s11-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 11., soronként számolva. A cikk ezt a kódot írja mellé, az utolsó számjegy nélkül; a kód sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 135325464536125426162513424316142536.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk. A cikkben ez a kód 36 helyett csak 35 számjegyű. Az utolsó számjegyet, a 6-ost mi tettük hozzá: ezzel éppen azt a diagramot írja le, amelyhez az ábrán nem tartozik más kód.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 12. sz.

`venn-7s12-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 12., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 136426232135161535256541462524251526.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 13. sz.

`venn-7s13-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 13., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 143454261642453635153564162123252316.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 14. sz.

`venn-7s14-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 14., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 143526164626461516361516141613252316. Mamakani és Ruskey M4 néven említi. Átmetszési szimmetriája (crosscut symmetry) van; ez a tulajdonság vezetett el később az első egyszerű, szimmetrikus, tizenegy halmazos diagramhoz.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani & Ruskey 2012](#mamakani2012newroz), [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 15. sz.

`venn-7s15-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 15., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 143626351535161526362526141614252416.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 16. sz.

`venn-7s16-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 16., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 146326354143161526365613431614254216.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

### Szimmetrikus hetes diagram, 17. sz.

`venn-7s17-set-symmetric`

Pontosan 23 egyszerű, monoton, szimmetrikus Venn-diagram van hét halmazra, ha a tükörképeket és a kifordított változatokat nem számoljuk külön. Hatnak poláris szimmetriája is van; ez a többi 17 egyike. Mamakani, Myrvold és Ruskey (2012) 11. ábráján a 17., soronként számolva. A cikk ezt a kódot írja mellé, amely sorra veszi, mely görbéket metszi egy görbe, amíg körbeér: 152623251343642541261643263545154316.

A szám csak az ábrán elfoglalt hely, nem név. Saját kereséssel előállítottuk mind a 23 diagramot, kiválasztottuk azt, amelyiknek ez a kódja, és újrarajzoltuk.

Ellenőrzés: Venn-diagram; 127 tartományból 127 van meg és összefüggő, 126 metszéspont.

Források: [Mamakani, Myrvold & Ruskey 2012](#mamakani2012), [Cao, Mamakani & Ruskey 2010](#cao2010), [Ruskey & Weston 2005](#ruskeyweston).

## 8 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Nyolcszirmú virág | nem Venn-diagram: szétesett tartományok | nem | igen | nem értelmezett | nem igazolt |
| Bannier és Bodin, nyolc halmaz | Venn-diagram | igen | nem | nem | igazolt |
| Edwards, nyolc halmaz (számított) | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Ruskey és Weston, nyolc halmaz | Venn-diagram | nem | nem | igen | igazolt |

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

### Ruskey és Weston, nyolc halmaz

`venn-8r-set-ruskey-weston`

Nyolc halmazra nem létezhet szimmetrikus Venn-diagram, mert a 8 nem prímszám. Frank Ruskey és Mark Weston 2004-ben mégis közel jutott hozzá: ha a színeket nem nézzük, a vonalak mintája kétszer ismétlődik a középpont körül. A görbék szeletről szeletre ugyanazon szabály szerint cserélnek helyet, és nincs köztük két egyforma alakú. Ezt nevezik álszimmetriának (pseudo-symmetry). A diagram nem egyszerű: egy pontban akár nyolc görbe is találkozik, ezért 255 tartományhoz elég 70 metszéspont. Monoton Venn-diagramnak nyolc halmazra ennél kevesebb nem is lehet.

A cikk 6. ábrájáról mind a 70 metszéspontnál leolvastuk a görbék sorrendjét, és a diagramot újrarajzoltuk. Az ívek és az arányaik a mieink. A rajz ellenőrzése azért nem talál forgásszimmetriát, mert a görbéket egyenként nézi.

Ellenőrzés: Venn-diagram; 255 tartományból 255 van meg és összefüggő, 70 metszéspont.

Források: [Ruskey & Weston 2004](#ruskeyweston2004), [Griggs, Killian & Savage 2004](#griggs2004), [Bultena & Ruskey 1998](#bultena1998).

## 9 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Edwards, kilenc halmaz (számított) | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |
| Ruskey és Weston, kilenc halmaz | Venn-diagram | nem | nem | igen | igazolt |

### Edwards, kilenc halmaz (számított)

`venn-9g-set-edwards-computed`

Edwards szerkesztése nem ér véget nyolc halmaznál: minden új halmaz egy fogaskerék, kétszer annyi foggal, mint az előző. A kilenc halmaz közül az utolsónak 64 foga van, a rajznak 511 tartománya és 510 metszéspontja. Kilenc halmazra nem létezik szimmetrikus Venn-diagram, mert a 9 nem prímszám, ez a szerkesztés viszont bármennyi halmazra működik.

A képlet a szerkesztés saját megvalósítása ebben a projektben; az arányokat úgy választottuk, hogy a legkisebb tartomány minél nagyobb legyen. Az eredményt az ellenőrzés igazolja. A legkisebb tartományokhoz nagyítani kell.

Ellenőrzés: Venn-diagram; 511 tartományból 511 van meg és összefüggő, 510 metszéspont.

Források: [Edwards 1989](#edwards1989), [Csanády 2026](#csanady2026).

### Ruskey és Weston, kilenc halmaz

`venn-9r-set-ruskey-weston`

Kilenc halmazra nem létezhet szimmetrikus Venn-diagram, mert a 9 nem prímszám. Frank Ruskey és Mark Weston 2004-ben mégis közel jutott hozzá: ha a színeket nem nézzük, a vonalak mintája háromszor ismétlődik a középpont körül. A görbék szeletről szeletre ugyanazon szabály szerint cserélnek helyet, és nincs köztük két egyforma alakú. Ezt nevezik álszimmetriának (pseudo-symmetry). A diagram nem egyszerű: egy pontban akár kilenc görbe is találkozik, ezért 511 tartományhoz elég 126 metszéspont. Monoton Venn-diagramnak kilenc halmazra ennél kevesebb nem is lehet.

A cikk 7. ábrájáról mind a 126 metszéspontnál leolvastuk a görbék sorrendjét, és a diagramot újrarajzoltuk. Az ívek és az arányaik a mieink. A rajz ellenőrzése azért nem talál forgásszimmetriát, mert a görbéket egyenként nézi.

Ellenőrzés: Venn-diagram; 511 tartományból 511 van meg és összefüggő, 126 metszéspont.

Források: [Ruskey & Weston 2004](#ruskeyweston2004), [Griggs, Killian & Savage 2004](#griggs2004), [Bultena & Ruskey 1998](#bultena1998).

## 10 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Edwards, tíz halmaz (számított) | Venn-diagram | igen | nem | igen | a szerkesztés igazolt, a rajz nem |

### Edwards, tíz halmaz (számított)

`venn-10g-set-edwards-computed`

Edwards szerkesztése nem ér véget nyolc halmaznál: minden új halmaz egy fogaskerék, kétszer annyi foggal, mint az előző. A tíz halmaz közül az utolsónak 128 foga van, a rajznak 1023 tartománya és 1022 metszéspontja. Tíz halmazra nem létezik szimmetrikus Venn-diagram, mert a 10 nem prímszám, ez a szerkesztés viszont bármennyi halmazra működik.

A képlet a szerkesztés saját megvalósítása ebben a projektben; az arányokat úgy választottuk, hogy a legkisebb tartomány minél nagyobb legyen. Az eredményt az ellenőrzés igazolja. A legkisebb tartományokhoz nagyítani kell.

Ellenőrzés: Venn-diagram; 1023 tartományból 1023 van meg és összefüggő, 1022 metszéspont.

Források: [Edwards 1989](#edwards1989), [Csanády 2026](#csanady2026).

## 11 halmaz

| Diagram | Ellenőrzés | Egyszerű | Szimmetrikus rajz | Monoton | Eredet |
| --- | --- | --- | --- | --- | --- |
| Newroz | Venn-diagram | igen | igen | igen | igazolt |

### Newroz

`venn-11-set-newroz`

Az első egyszerű, szimmetrikus Venn-diagram tizenegy halmazra. Khalegh Mamakani és Frank Ruskey fedezte fel 2012 márciusában; az 1960-as évek óta nyitott kérdés volt, hogy létezik-e ilyen. A kurd és perzsa tavaszünnepről nevezték el: a szó jelentése „az új nap”, angolul pedig úgy hangzik, mint a „new rose”, azaz új rózsa. 2047 tartománya és 2046 metszéspontja van. A rajz a cikkükben közölt metszéssorozatból készült.

Az elrendezés a miénk: az azonos mélységű metszéspontok egy körön vannak, egyenletesen elosztva, amennyire a sorrendjük engedi.

Ellenőrzés: Venn-diagram; 2047 tartományból 2047 van meg és összefüggő, 2046 metszéspont.

Források: [Mamakani & Ruskey 2012](#mamakani2012newroz).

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
- <a id="carroll2000"></a>Carroll, J. (2000). Drawing Venn triangles. Technical Report HPL-2000-73, HP Labs. (The link leads to the page of the survey with the coordinates.) <https://www.combinatorics.org/files/Surveys/ds5/VennTriangleEJC.html>
- <a id="carroll2007"></a>Carroll, J., Ruskey, F., & Weston, M. (2007). Which n-Venn diagrams can be drawn with convex k-gons? Discrete & Computational Geometry, 37, 619–628. <https://doi.org/10.1007/s00454-007-1311-1>
- <a id="chowruskey2007"></a>Chow, S., & Ruskey, F. (2007). Minimum area Venn diagrams whose curves are polyominoes. Mathematics Magazine, 80, 91–103. <https://doi.org/10.1080/0025570X.2007.11953462>
- <a id="mamakani2012newroz"></a>Mamakani, K., & Ruskey, F. (2012). A new rose: the first simple symmetric 11-Venn diagram. arXiv:1207.6452. <https://arxiv.org/abs/1207.6452>
- <a id="ruskeyweston2004"></a>Ruskey, F., & Weston, M. (2004). More fun with symmetric Venn diagrams. In Third International Conference on FUN with Algorithms, Isola d’Elba, 235–246. Journal version: Theory of Computing Systems, 39 (2006), 413–423, doi:10.1007/s00224-005-1243-1. <https://webhome.cs.uvic.ca/~ruskey/Publications/PseudoSymmetric/PseudoSymmetric.html>
- <a id="bultena1998"></a>Bultena, B., & Ruskey, F. (1998). Venn diagrams with few vertices. The Electronic Journal of Combinatorics, 5, R44. <https://doi.org/10.37236/1382>
