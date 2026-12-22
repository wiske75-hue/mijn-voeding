# DESIGN.md – Mijn voeding

De eigen stijl van de app, in één document. Wie iets bouwt of aanpast, leest dit eerst.
De waarden staan als variabelen in `style.css`; `RICHTLIJNEN.md` bevat de uitleg en de controlelijst.
De opzet volgt [awesome-design-md](https://github.com/VoltAgent/awesome-design-md). Er is geen stijl van een merk overgenomen.

## Sfeer
Een warm keukenschrift: crèmekleurig papier, aardetinten, getekende tafereeltjes en rustige cijfers.
Vriendelijk en nooit streng. Je opent de app om iets te doen, dus herkenbaarheid gaat voor verrassing.

## Kleur (licht / donker)
| Rol | Variabele | Licht | Donker |
|---|---|---|---|
| Achtergrond | `--bg` | #f7f3ec | #121412 |
| Kaart | `--surf` | #fffefb | #1c1f1b |
| Zacht vlak | `--soft` | #efe9de | #262a24 |
| Tekst | `--ink` | #2b2824 | #eee9e0 |
| Tekst, minder belangrijk | `--mut` | #655f55 | #a7a99c |
| **Actie en gekozen** | `--pri` / `--onpri` | #4f5b40 / #fffefb | #d9bf8f / #1c1f1b |
| Tweede knop, plusknop | `--sec` / `--onsec` | #e6e9dc / #4f5b40 | #293026 / #dae4cd |
| Calorieën en accent | `--acc` / `--acct` (tekst) | #c17d53 / #8f5434 | #e0a27c / #eaaf8e |

- **Eén actiekleur.** Hoofdknop, gekozen dag, gekozen tabje, gekozen filter en vinkje gebruiken allemaal `--pri`.
- **Terracotta is geen knopkleur.** Het staat voor calorieën, het actieve icoon in de tabbalk en accenten in tekeningen.
- Voedingswaarden hebben vaste kleuren: eiwit blauw, koolhydraten goud, vet terracottaroze, vezels groen.

## Letters
Titels in Young Serif, al de rest in Manrope. Losse cijfers altijd in Manrope: die van Young Serif zijn ongelijk van hoogte. Reeks: 11 · 12 · 13 · 14 · 15 · 16 · 18 · 20 · 23 · 28 · 34 px.

## Vorm
| Rond | Waarvoor |
|---|---|
| 8 px | kleine stempels en labels |
| 14 px | invulvakken, vakken binnen een kaart, dagen |
| 20 px | kaarten |
| 28 px | vensters en de tabbalk |
| rond | knoppen, filters, pillen |

Uitzonderingen: balkjes (3–7 px) en vlakken die binnen een andere ronding passen (buitenste ronding min de tussenruimte).

## Diepte
Kaarten: een zachte schaduw met licht van boven (`--sh2`). Vensters: `--sh3` boven een gedimde achtergrond. Meer niveaus zijn er niet.

## Beweging
Indrukken 160 ms, venster 500 ms, sluiten 200 ms, zacht uitlopend, nooit verend. Zie `RICHTLIJNEN.md`.

## Tekeningen van gerechten
Een recept zonder foto krijgt een tekening van **het afgewerkte gerecht zoals het op tafel komt** (`gerechten.js`).
- Eerst het gerecht herkennen (soep, wrap, ovenschotel, omelet, stapel pannenkoeken…), dan wat erin zit.
- Bruine lijn `#5a4636`, licht van linksboven, schuin van boven bekeken, zodat je in de kom of op het bord kijkt.
- Teken alleen wat in het recept staat; een takje groene kruiden als garnering mag. Niets herkend? Dan een gedekt bord, geen gokje.
- Effen achtergrond: geen patroontjes achter het eten.

## Wel en niet
- Wel: één hoofdknop per scherm of kaart, de foto of tekening van een gerecht laten spreken, regels groeperen in één kaart.
- Niet: een nieuwe kleur, lettergrootte of ronding buiten deze lijst, kaders in kaders, emoji als icoon, verwijtende tekst.
