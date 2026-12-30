# Ontwerprichtlijnen

Deze app volgt de [Web Interface Guidelines van Vercel](https://github.com/vercel-labs/web-interface-guidelines).
Bij elke aanpassing controleren we minstens:

- **Tikken:** elke knop heeft een tikzone van minstens 44 px (desnoods onzichtbaar groter gemaakt). Geen dubbeltik-zoom op knoppen, inzoomen op de pagina blijft mogelijk.
- **Focus:** zichtbare focusrand bij toetsenbordgebruik, ook voor keuzemenu's in een pil.
- **Namen:** knoppen met enkel een icoon hebben een beschrijvende naam voor schermlezers; decoratieve tekeningen zijn verborgen voor schermlezers.
- **Invullen:** invulvelden minstens 16 px; plakken mag altijd; voorbeeldtekst eindigt op "…"; technische velden zonder autocorrectie.
- **Ongedaan maken:** verwijderen kan altijd ongedaan gemaakt worden via de melding onderaan.
- **Beweging:** respecteer "minder beweging" van het toestel; nooit `transition: all`; balkjes en staafjes vullen met een verschuiving (transform), nooit door breedte of hoogte te animeren.
- **Uitlijnen:** vaste lijnen (16 rand · 32 binnenkant · 80 tekst na icoon).
- **Hoeken:** binnenste hoek = buitenste hoek − rand − tussenruimte, nooit kleiner dan de helft.
- **Cijfers:** vergelijkbare cijfers met even brede cijfertekens; getallen en datums in Belgisch-Nederlandse notatie.
- **Tekst:** koppen evenwichtig over regels verdeeld; lange namen breken netjes af; het "…"-teken in plaats van "...".
- **Optisch centreren:** pijltjes (‹ › ⌄) staan een fractie verschoven naar hun punt, zodat ze er gecentreerd uitzien.
- **Kleurfamilies:** tinten van één kleur delen dezelfde kleurtoon (OKLCH): groen 135°, blauw 244°, bietenrood 5°, goud 85°, neutrale tinten 140° (v48).
- **Kleur:** licht en donker thema, kleur van de browserbalk past bij de achtergrond, status nooit enkel met kleur.
- **Titel:** de titel van het venster toont het huidige scherm.
- **Veilige zones:** rekening houden met de inkeping en de balk onderaan het scherm.

## Inzichten uit toonaangevend webdesign (dec 2026)

**Platformrichtlijnen (Apple HIG, Material 3 Expressive)**
- Duidelijkheid en terughoudendheid: de inhoud staat centraal, de bediening valt niet op.
- Tikzones minstens 44 pt; 3 tot 5 hoofdbestemmingen onderaan.
- Verende, natuurlijke beweging; grotere, krachtigere titels om de structuur te tonen.
- Toegankelijkheid en donker thema zijn een basisvereiste.

**Vakmanschap (Linear, Stripe, Vercel)**
- Kwaliteit zit in details; elk contactpunt krijgt dezelfde zorg.
- Een rustige, vlakke opmaak met perfecte witruimte en typografie oogt verzorgder dan veel schaduw.
- Scheiding met fijne randjes en zachte, gelaagde schaduwen.

**Gezondheids- en voedingsapps**
- Lege schermen leggen uit wat er komt én bieden de volgende stap aan.
- Geleidelijk tonen: geavanceerde functies pas als er genoeg gegevens zijn.
- Vertrouwen: duidelijk waar je gegevens staan, maar niet opdringerig.
- Rustig tempo bij het begin: niet alles tegelijk vragen of tonen.

**Toegepast in de app**
- Lege schermen (Boodschappen, Voortgang) hebben een knop voor de volgende stap.
- Het coach-rapport verschijnt pas vanaf 3 ingevulde dagen.
- De kop is compacter; de synchronisatiestatus verschijnt enkel als synchronisatie aanstaat.
- Vensters en knoppen veren mee (spring-beweging), behalve bij "minder beweging".

Bronnen: developer.apple.com/design/human-interface-guidelines · stripe.com/sessions/2024/craft-and-beauty-the-business-value-of-form-in-function · figma.com/blog/stripe-sessions-linear-figma · toptal.com/designers/ux/empty-state-ux-design · blog.logrocket.com/ux-design/empty-states-ux-examples · uxpin.com/studio/blog/what-is-mobile-ui

## Beweging volgens Emil Kowalski

- **Moet het bewegen?** Wat je tientallen keren per dag ziet (tabs wisselen, balkjes), beweegt kort of niet. Vensters en meldingen krijgen een normale animatie. Enkel zeldzame momenten (mijlpalen, feestjes) mogen speels zijn.
- **Curves:** in en uit beeld met een sterke ease-out `cubic-bezier(.23,1,.32,1)`; verschuiven op het scherm met ease-in-out `cubic-bezier(.77,0,.175,1)`; vensters met de iOS-curve `cubic-bezier(.32,.72,0,1)`. Nooit ease-in.
- **Duur:** knopdruk 100–160 ms; gewone bewegingen onder 300 ms; vensters 500 ms; meldingen 400 ms `ease`.
- **Knopdruk:** schaal 0.97, nooit vanaf scale(0).
- **Vensters (zoals Vaul):** naar beneden vegen sluit; een snelle veeg (sneller dan 0,11 px/ms) volstaat; naar boven trekken geeft weerstand; loslaten veert terug; sluiten schuift snel weg.
- **Meldingen (zoals Sonner):** binnenkomen en weggaan langs dezelfde kant; opzij of naar beneden wegvegen.
- **Muis-effecten** (hover) enkel op toestellen met een muis, zodat er op een gsm niets blijft "hangen".
- **Minder beweging:** staat dat aan op het toestel, dan valt alle verplaatsing weg.

Bronnen: emilkowal.ski/ui/great-animations · emilkowal.ski/ui/good-vs-great-animations · emilkowal.ski/ui/building-a-drawer-component · github.com/emilkowalski/skills

## UI UX Pro Max – eindcontrole (v30)

Bron: [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), de regels in `pro-rules.md` en de checklist "Pre-Delivery".

- **Contrast:** gewone tekst minstens 4,5 : 1 tegenover de achtergrond, in licht en donker apart gemeten.
- **Tekstgrootte:** geen tekst kleiner dan 12 px. Uitzonderingen (11 px): de labels in de tabbalk, die altijd naast een icoon staan, en "1.030 / 2.000" binnen in de ring, waar meer niet past.
- **Geen emoji als icoon:** het zaadje is een getekend SVG-icoon in dezelfde lijnstijl als de rest.
- **Schermgroottes:** getest op een klein toestel (320 px), liggend en op een tablet; nergens zijwaarts scrollen.
  - Klein scherm: de ring staat boven de voedingswaarden en de tab heet kort "Lijst". Schermlezers horen nog altijd "Boodschappen".
  - Liggend: de tekening van je maatje wordt niet groter dan 420 px.
- **Tikvlakken:** minstens 44 × 44 px (sinds v25).
- **Indrukfeedback:** binnen 80–150 ms (sinds v29).
- **Minder beweging:** wordt gerespecteerd.

## Impeccable – polish (v31)

Bron: [Impeccable](https://github.com/pbakaus/impeccable) van Paul Bakaus, het deel "craft floor", "polish" en "Operate mode", en de lijst met ontwerpfouten waarop het controleert. Deze app valt onder **Operate**: je komt hier om iets te doen, dus herkenbaarheid en rust gaan voor verrassing.

- **Lettertype:** titels in *Young Serif*, niet in Fraunces. Fraunces staat op hun lijst van overgebruikte lettertypes. De tekst blijft in Manrope en beide lettertypes staan in de app zelf. Het browser maakt geen nep-vet: `font-synthesis-weight:none`.
- **Geen verende curves:** bewegingen stoppen met exponentieel uitlopen, `cubic-bezier(.16,1,.3,1)`, zonder door te schieten of na te wippen.
- **Geen balkje aan één kant van een afgeronde kaart.** Gebruik een volledige rand, een tint of een icoon.
- **Geen weeswoordjes:** `text-wrap:pretty` op lopende tekst. Titels die over meerdere regels lopen, krijgen minstens 1,3 regelafstand.
- **Browseroppervlakken in eigen kleuren:** selectie, tekstcursor, scrollbalk en focusrand.
- **Bewust behouden, op uitdrukkelijke vraag:** de crèmekleurige achtergrond en de getekende maatje- en receptscènes. Impeccable zou die normaal afraden, maar volgens hun eigen regel "the brief wins" gaat de vraag van de gebruiker voor.
- **Tabbalk:** de kolom van "Boodschappen" is iets breder, zodat het woord niet wordt afgeknipt.

## Kleine details van goede apps (v32)

Aanleiding: een TikTok over "20 UI-details die de beste apps hebben". Enkel de beschrijving was leesbaar, het lijstje zelf staat in de video. Gekozen wat voor een gsm-app nuttig is:

- **Elke tab onthoudt waar je was.** Tik je opnieuw op de tab waar je al bent, dan ga je naar boven, net zoals in de meeste Android- en iPhone-apps. Een knop in de inhoud die naar een andere tab gaat, begint wel bovenaan.
- **Laadblokjes (skeleton)** terwijl iets van het internet komt: bij online zoeken (bestond al) en nu ook bij het opzoeken van een barcode.
- **Toetsenbord:** de zoekvakken bij recepten tonen een vergrootglas als Enter-knop (`enterkeyhint="search"`).
- **Al aanwezig:** korte trilling bij toevoegen, afvinken en verwijderen (uit te zetten in Instellingen), ongedaan maken in plaats van "weet je het zeker?", en het juiste cijfertoetsenbord bij hoeveelheden.
- **Niet van toepassing:** de "safe triangle" van Amazon. Die is voor submenu's die openen als je er met een muis over beweegt, en die heeft deze app niet.

## Wetten van UX (v33)

Bron: [Laws of UX van Jon Yablonski](https://lawsofux.com/), via een TikTok met 20 wetten. Waar de app staat:

- **Peak-end rule** (we onthouden het beste moment en het einde): nieuw. Na 20 uur sluit de coachzin je dag warm af met wat goed ging, bijvoorbeeld "Mooie dag: je eiwit gehaald en genoeg gedronken. Slaap lekker." Ook als er niets bijzonders was, blijft de toon vriendelijk. Een volledig afgevinkte boodschappenlijst eindigt met "Je bent klaar voor de week."
- **Goal-gradient effect** (hoe dichter bij het doel, hoe meer je doorzet): nieuw balkje "3 van 4 in je kar" bij de boodschappen. Bestond al bij de ring, de macro's, het water en de weekuitdaging.
- **Zeigarnik effect** (onafgewerkte dingen blijven hangen): de coachzin noemt wat er nog open staat, bijvoorbeeld "Nog 970 kcal en 41 g eiwit…".
- **Progressive disclosure:** "Meer voor deze dag" en de filters bij recepten staan ingeklapt.
- **Recognition over recall:** recent, vaak en favorieten bij het toevoegen.
- **Default effect:** het juiste eetmoment volgens het uur en je laatste hoeveelheid als standaard.
- **Tesler's law:** de app rekent zelf portie, weekbudget en recepten om.
- **Paradox of the active user:** uitleg in context in plaats van een handleiding, plus lege schermen met een knop.
- **Serial position effect:** Vandaag staat eerst en Voortgang laatst in de tabbalk.
- **Aesthetic-usability, Proximity, Common region, Similarity, Von Restorff:** gedekt door de eerdere ronden (uitlijnen, kaarten, één opvallende hoofdknop).

## Refactoring UI (v34)

Bron: [Refactoring UI](https://www.refactoringui.com/) van Adam Wathan en Steve Schoger.

- **Vaste typeschaal:** 11 · 12 · 13 · 14 · 15 · 16 · 18 · 20 · 23 · 28 · 34 px. Er waren 25 losse maten (12,5 / 13,5 / 17 / 19 / …), die zijn allemaal naar de dichtstbijzijnde stap gezet. Geen meeschalende maten (`clamp`, `vw`) in de app: het getal in de ring is altijd 28 px (23 px op een heel klein scherm).
- **Minder kaders:** bij elkaar horende instellingen staan in één groep met dunne scheidingslijnen, niet in vijf aparte kaarten.
- **Al in orde:**
  - schaduwen in twee lagen met licht van boven;
  - een beperkt kleurenpalet (8 tekstkleuren) met warme grijzen;
  - hiërarchie via kleur en dikte in plaats van enkel grootte;
  - labels gecombineerd met de waarde ("84 g eiwit");
  - getallen rechts uitgelijnd;
  - genummerde bereidingsstappen;
  - lege schermen met een actie;
  - labels in formulieren dichter bij hun eigen invulvak dan bij het vorige.
- **Bewust niet:** gekleurde accentranden aan één kant van een kaart. Dat raadt het boek wel aan, maar Impeccable verbiedt het, en die regel volgen we.

## Awesome designs (v35)

Bron: [awesome-design-md](https://github.com/VoltAgent/awesome-design-md), met vooral Oura, Airbnb en Pinterest als voorbeeld van aanpak. De eigen stijl staat nu vast in `DESIGN.md`.

- Vijf hoekrondingen (8 · 14 · 20 · 28 · rond) in plaats van een twintigtal.
- Eén actiekleur voor alles wat je kan doen of gekozen hebt.

## Taste skill (v36)

Bron: [taste-skill](https://github.com/Leonxlnx/taste-skill). Vooral bedoeld voor websites; dit is wat voor deze app nuttig was.

- Versiering die niets vertelt is weg: blaadjes voor titels, het patroontje achter gerechten, gloed rond ring en balkjes.
- Knoppen zeggen wat ze doen ("Portie opslaan", "Recept verwijderen", "Niet meer herhalen").
- Foutmeldingen zeggen wat je kan doen.
- Tekeningen tonen het echte onderwerp: het afgewerkte gerecht.
- De crèmekleur, terracotta en de sierletter zijn in v48 vervangen op vraag van de gebruiker.

## 20 ontwerpbegrippen (v37)

Bron: een TikTok-filmpje van @charles.unemployed, "20 Design Terms You Should Know".

- **Shared element transition:** het plaatje op een receptkaart groeit door tot het grote plaatje in het recept.
- **Tabular numbers en x-height:** cijfers altijd in Manrope, nooit in de sierletter.
- **Touch target:** plus en min bij porties zijn 44 breed.
- **Skeleton screen:** tijdens het inlezen van een link zie je al de vorm van het recept.
- Was al in orde en gemeten: geen verspringende inhoud, veilige randen, gelijke kleurtonen, tekst zonder verloren woord, uitklappen wat je zelden nodig hebt.

## Taste skill, deel 2: gewone taal (v38)

Bron: [taste-skill](https://github.com/Leonxlnx/taste-skill), de delen *taste-copywriting*, *workspace* en *operations*. In v36 ging het vooral over het uitzicht, nu over de woorden.

- **Eén handeling, één woord:** vastleggen heet overal "Opslaan". "Bewaard" mag enkel nog als toestand ("Bewaard op dit toestel"). Op de boodschappenlijst zetten heet overal "Op mijn lijst", op een dag zetten "Op mijn dag".
- **Een knop zegt los gelezen wat ze doet:** niet "Nieuw", "Foto weg", "Voeg toe" of "Alles opnieuw".
- **Een melding zegt wat er gebeurde:** "Havermout toegevoegd" in plaats van "Toegevoegd".
- **Beweer niets wat de app niet weet:** of een download gelukt is, of hoeveel jij in een bepaalde fase verbruikt.
- **Alles wat je verwijdert kan terug,** ook een eigen portie, een startdag van je cyclus, een aangepast product en een vast item.
- **Tekst past, ook op 320 px:** voedingswaarden in een lijst gaan naar een tweede regel in plaats van over elkaar te schuiven.
- Bij elke versie: `VERSIE` in `sw.js` én `APPV` in `app.js` ophogen.
- **Dubbel tikken telt één keer:** een venster dat aan het sluiten is, neemt geen tikken meer aan.

## Veilig en snel (v39)

- **Opslag:** elk onderdeel staat apart in IndexedDB (`mijnvoeding-data`). Enkel wat verandert, wordt weggeschreven. Verander gegevens altijd met `put`/`del` uit `store.js`, nooit rechtstreeks in `S`.
- **Verhuis uit localStorage:** de oude tekst (`mijnvoeding:data`) blijft 30 dagen staan. Bij elke start wint per onderdeel het nieuwste.
- **Gaat de opslag niet open,** dan toont de app dat en stopt ze. Ze begint nooit stil met een lege of oude toestand.
- **Opstarten** gebeurt in `start()`, pas na `loadStore()`.
- **Openen:** de app start vanaf het toestel, niet vanaf het internet. Staat er een nieuwe versie klaar, dan vraagt ze om te vernieuwen.
- **Controles:** `node --test tests/*.test.mjs` voor elke nieuwe versie. Schrijf bij een opgeloste fout een controle bij.

## Eten dat je echt zou maken (v40)

- **Een maaltijd heeft smaak:** pasta, rijst, frietjes, wraps en salades krijgen altijd een saus of dressing die erbij past. Nieuwe gerechten en sjablonen komen in `ideeen.js`, met stappen en in eigen woorden.
- **Een idee opent als een recept:** zelfde venster (`openIdee` → `openRecipe('idee')`), dus wat je aan recepten verbetert, geldt ook voor ideeën.
- **Afwisseling:** `wissel` geeft elke dag een andere volgorde, `pasGegeten` duwt recente gerechten naar onder en `spreid` voorkomt drie keer hetzelfde na elkaar.
- **Zoeken staat bovenaan** elke lijst met producten, met de beste treffer eerst.
- **Ingetikt werk gaat niet verloren:** een nieuw product staat als kladje op het toestel tot het opgeslagen is.
- **Aanmoediging:** korte, warme zinnen in `ZIN` en `MAATZIN`. Geen schuldgevoel, geen "Goed bezig" op herhaling. `beurt` zorgt dat een zin pas terugkomt als de andere geweest zijn.
- **Zaadjes** (`ZA`) enkel verhogen: het saldo wordt telkens opnieuw berekend, dus verlagen neemt iets af van wat iemand al had.
- **Klassen niet hergebruiken:** `.rk` had twee betekenissen en maakte een reuzencirkel. Geef een nieuw onderdeel een eigen naam.
- **Hoeveelheden tik je precies in,** in een maaltijd (`openMealAmount`), een recept (`openIngEdit`) en bij "Op mijn dag". Rekenen gebeurt tijdens het typen, zonder het venster te hertekenen.
- **Nieuw product staat bovenaan** elke lijst waaruit je kiest, nooit onder de lijst.

## Beveiliging (v43)

- **Nooit een sleutel in de code.** `sleutelFout` weigert geheime sleutels; de controles zoeken naar vergeten sleutels.
- **Alles van buiten gaat door `schoon(kind,id,data)`** (`store.js`): back-up en synchronisatie. Nieuw veld met vrije tekst? Zet het in `TEKST` en toon het met `esc()`. Nieuw soort gegevens? Ook in `supabase.sql` en `SQL` bij `docs_geldig`.
- **Links en foto-adressen** enkel via `webURL` (http of https).
- **Streng beleid in `index.html`** (Content-Security-Policy): enkel eigen scripts, dus geen `onclick="…"` in html en geen scripts van elders.
- **Accounts mengen nooit vanzelf:** `Sync.kijkEigenaar` stopt de synchronisatie als de gegevens op het toestel van een ander account zijn.
- **`supabase.sql` en `SQL` in `store.js` zijn gelijk** en mogen opnieuw uitgevoerd worden.
- **Ook getallen en kleuren gaan door `esc()`** (v45): opgeslagen waarden vertrouwen we nooit, ook al keek `schoon` ze na.
- **Beschadigde opslag:** lukt het openen niet, dan start de app opnieuw met enkel wat door `schoon` raakt. Er wordt niets gewist.
- **Eerste keer synchroniseren:** eerst ophalen, dan versturen (v46). Vult de app zelf iets in bij de instellingen, zet die naam dan ook in `automatischIsOud`.

## Laden, fouten en lege schermen (v49)

- **Duurt iets mogelijk langer dan een kwartseconde?** `wacht('Back-up maken…', belofte)`, of de klasse `laadt` op de tekst die zegt wat er loopt. Haal ze weg zodra het klaar is, ook bij een fout.
- **Fouten:** zeg wat er niet lukte en wat je kan doen. Toon nooit de tekst van de browser of van Supabase; `nlErr` vertaalt ze.
- **Leeg scherm:** zeg wat er komt en geef één knop vooruit.
- **Knoppen** zijn minstens 44 px, knoppen met een opdracht (`.btn`) 48 px (v50). Enkel de zeven dagen naast elkaar mogen op 320 px smaller zijn.

## Snelheid (v47)

- **Gegevens nooit ter plekke aanpassen.** Altijd een nieuw object via `put`. Daarop steunt al het onthouden rekenwerk (`goals`, `prod`, `dayTot`, `dagStat`, `recInfo`). Nieuw onthouden rekenwerk? Wis het in `leegCaches` en zet het in de test "snel én juist".
- **Dagtotaal van een bewaarde dag:** `dayTot(k)`, niet `tot(dayItems(k))`.
- **Tekeningen en lange lijsten** worden pas getekend als ze in beeld komen (`content-visibility`). Geef ze altijd een vaste maat, zodat niets verspringt.
- **Stijl aanpassen?** Wijzig de bestaande regel in `style.css` in plaats van dezelfde regel onderaan nog eens te schrijven.

## Rust (v48)

- **Kleur:** porselein als achtergrond, tuingroen voor alles wat je kiest of doet, bietenrood (`--acc`) enkel voor "erboven" en wat aandacht vraagt. De tekeningen van eten en het Maatje brengen de rest van de kleur. Geen kleurverlopen achter schermen of kaarten.
- **Letter:** alles in Manrope. Maten: 12, 13, 15, 20 en 28 px (`--t-xs` tot `--t-xl`); 16 px enkel in invulvelden, de onderbalk mag kleiner. Diktes 600 en 700, titels 700. Geen hoofdletterlabels.
- **Witruimte:** enkel 2, 4, 8, 12, 16, 24 en 32 px. **Hoeken:** 8, 12, 16, 24 px of helemaal rond.
- **Aanwijzen:** alle hover-regels staan samen in één blok "rust" onderaan `style.css`, enkel voor muis of pen: een kleine tintverschuiving of iets diepere schaduw, 160 ms. Op een telefoon doet het indrukken dat werk.

## Sterren en dagboek (v51)

- **Score:** `stars` op het recept (1 tot 5, per 0,5) met `starsAt`. Ideeën uit de app: `settings.main.stars`, op naam. Ontbreekt de score, dan bestaat het veld niet. Alles door `sterOk`.
- **Recept opnieuw opbouwen** (bewerken, opslaan)? Neem `stars` en `starsAt` mee.
- **Suggesties:** elke rangschikking gebruikt `sterSc`; verzin geen tweede formule.
- **Dagboek:** `recVanItem` beslist of een item een stappenplan heeft. Hernoem een idee in `ideeen.js` niet zomaar: oude dagboekitems en scores vinden het via zijn naam.

## Trainingslogboek en budget (v52)

- **Los van elkaar:** een training loggen of plannen verandert nooit je calorieën. Extra komt enkel uit `day.ex`, dat jij zelf aanzet.
- **Dag:** `tr` = lijst van `{id,type,min,int,naam?,note?,t}`, `int` 1 tot 3. `ex` = extra kcal. Wijzig via `setDag`; die ruimt lege velden en lege dagen op.
- **Vroeger:** dagen vóór `train.van` volgen `train.oud` (automatisch extra). Verander die twee nooit, anders verschuiven oude budgetten.
- **Budget opvragen?** Altijd `gDay(k)`, nooit zelf optellen.
- **Coach-rapport:** notities en eigen namen van trainingen gaan er niet in.

## Slimme suggesties, tips en uitleg (v53)

- **Training in suggesties:** `trFocus(k)` en `trFit(m,F,snack)` zijn de enige plek waar dat berekend wordt. Elke rangschikking trekt `trFit` af.
- **Nu voor jou:** `nuPicks` gebruikt `pickPool(..., vast=true)`: geen toeval, dus de lijst verspringt niet. Hooguit 2 dingen tekort als er iets in de koelkast staat.
- **Uitleg:** staat in `WAAROM` (tips.js), enkel met een bron die iemand echt nakeek. `n` zegt hoe stevig het bewijs is; is het zwak, zeg dat dan. Geen gezondheidsclaim zonder `WAAROM`.
- **Weekoverzicht:** `good/bad/notice` blijven tekst; `goodW/badW/noticeW` houden op dezelfde plaats de sleutel van de uitleg.
- **Tonen wijzigt nooit gegevens:** welke tip je zag, staat in `localStorage`, niet in de instellingen.
- **Tips:** nieuw id per tip, nooit hergebruiken. Praktische tips hebben geen bron nodig; tips over gezondheid wel. Noem je een product, zet het dan in het vijfde veld (dieet en allergie).

## Gewicht per week (v54)

- **Alleen volle weken tellen:** `gewWeken()` voor elke berekening; `weekAvgs()` bevat ook de lopende week (`open`), enkel om te tonen.
- **Verschil met de week ervoor:** `weekCh`. Heeft die week geen metingen, dan tonen we geen verschil. Nooit een gat als één week rekenen.
- **Tempo:** `gewTempo()` = eindstand min beginstand, gedeeld door het echte aantal weken, over hooguit vier weken (ongeveer één cyclus). Geen tweede formule maken.
- **Dagdoel aanpassen** stellen we pas voor na drie weken op rij in de tijd, met genoeg metingen en een goed ingevuld dagboek, en nooit onder 1.200 (vrouw) of 1.500 kcal (man).
- Losse metingen zijn nooit de basis van een conclusie. Kleur (goed of minder goed) enkel bij afvallen en aankomen.

## Extra calorieën uit je training (v55)

- **Nooit vanzelf:** `exVoorstel(k)` rekent een voorstel uit, enkel een tik van de gebruiker zet het in `ex`. Wijzigt de training later, dan blijft `ex` staan en tonen we het nieuwe voorstel.
- **Altijd drie getallen:** gewoon doel, erbij, totaal. Op de dag staat enkel één regel met de som (`.somr`); macro's en uitleg staan in het venster (`openPlus`). Geen tabel op de voorpagina.
- **Eigen cijfers gaan voor:** `tr[].kcal` (horloge, totaal van de activiteit) vervangt de schatting; `trKcal` trekt rust eraf.
- `gDay` geeft `basis` en `plus` mee; de gewone velden zijn het totaal.
- **Verdeling:** `exm` wordt mee bewaard op de dag, zodat voorbije dagen niet veranderen. Zonder `exm` (voor v55) zijn het koolhydraten.
- **Beloningen** (eiwit gehaald, zaadjes) blijven tegenover het gewone eiwitdoel: extra eten mag een doel niet moeilijker maken.
- Verbruik is een schatting. Toon het afgerond en zeg dat het een voorstel is.

## Maatje, zaadjes en kalender (v57)

- **Zaadjes:** dagen voor `ZVAN` volgen `ZA`, dagen vanaf `ZVAN` volgen `ZN` (hooguit 6 per dag, gewoon invullen geeft er 2; een ras van 20 is zo haalbaar in ongeveer een week, ook als niet elk doel lukt). Nieuw tempo nodig? Een nieuwe datum erbij, nooit oude waarden verlagen. Prijzen van bestaande spulletjes ook nooit verhogen: het saldo wordt telkens herrekend.
- **Bedragen in tekst** komen uit `zTar(datum)`, nooit vast getypt.
- **Rassen** staan in `dieren.js` (`RAS`): dier, naam, prijs, kleur en kenmerken. Een nieuw ras is meestal één regel. De keuze staat in `maatje.ras`, de kleur hoort bij het ras (`mtKleurId`).
- **Aanzetten** gaat altijd via `mtAan`: die zorgt dat er maar één hoed, bril of uitzicht tegelijk is (`MTGRP`) en geeft een nieuw object terug.
- **Kamer** (muur, behang, vloer, gordijn), kapsels en kleuren blijven gratis.
- **Geen stempels of dagkaartjes.** Terugkijken gebeurt in de kalender: vlam = calorieën, halter = eiwit, druppel = water. Vorm en vaste plaats dragen de betekenis, niet enkel de kleur; het label leest het voor.

## Synchroniseren (v59)

- **Volgnummer van de server** (`docs.seq`, trigger `docs_bewaak`) bepaalt wat een toestel nog moet ophalen. Nooit `updated_at` gebruiken als grens: dat is de klok van een toestel, en een wijziging die lang offline stond zou dan gemist worden.
- **`updated_at` beslist enkel wie wint.** De databank weigert een oudere versie over een nieuwere, en de app haalt altijd eerst op en verstuurt daarna.
- **SQL gewijzigd?** Pas `supabase.sql` en `SQL` samen aan, test op een echte Postgres (`PGTEST="-h … -U …" node --test tests/databank.test.mjs`), ook op een databank met de vorige code, en geef in `nlErr` een duidelijke melding als de oude code nog draait.
- **Wat de databank weigert** (te groot) houdt de rest niet tegen en blijft in de rij.

## Typen, gratis diensten, gescande producten en ideeën (v60)

- **Tijdslimiet:** elke vraag aan een gratis dienst gaat via `haal(u, eind, …)`, met `eind = straks(WACHT)` (6 seconden). Eén `eind` voor alle pogingen samen, en de klok loopt tot de inhoud binnen is. Nooit een losse `fetch` achter een laadscherm.
- **Lukt het niet:** meteen een uitweg op hetzelfde scherm. Barcode: productformulier met de code al ingevuld. Link: tekstveld, link bewaard. Zeg eerlijk wat er scheelt (geen internet, geen antwoord, niet gevonden). Langer proberen mag enkel op vraag, op de achtergrond, en overschrijft nooit wat iemand zelf invulde.
- **Gescande producten:** `saveOff` bewaart meteen op het toestel, `vindCode` zoekt altijd eerst daar. Een product dat er al staat, wordt nooit overschreven door Open Food Facts. Scan je iets nieuws, dan vraagt `.offchk` één keer of het klopt.
- **Typen:** `nlDelen` knipt de zin, `zoekNL` vindt het product, `parseNL` rekent. Gewone woorden staan in `NLW` (los van `SYN`, dat is voor recepten). Hoeveelheden voor beleg (`BELEG`) en melk of suiker in de koffie (`INKOFFIE`) gelden per boterham of tas. Nieuw woord? Zet er een zin bij in `tests/hulp.test.mjs`.
- **Ideeën:** de vier tegels en de grote knoppen Snack en Maaltijd blijven. Een versie met twee hoofdknoppen (v60) vond de gebruiker minder handig; niet opnieuw invoeren zonder dat erom gevraagd wordt.
- **Namen** bovenaan een bestand moeten uniek zijn over alle bestanden heen: een functie in `app.js` met de naam van een functie in `store.js` neemt die over en dan opent de app niet meer.

## Start en tempo bij Lichaam (v62)

- **Start** is de allereerste meting, niet het eerste weekgemiddelde. `openStart()` (v63) bewaart geen apart getal, maar voegt een vroegere meting toe of verbetert de eerste.
- **Tempo en aantal weken** bovenaan komen uit `gewLijn()`: alle weekgemiddelden, ook de lopende week. Gaat het gewicht niet richting doel, dan zeggen we dat en verzinnen we geen aantal weken.
- **Advies over het dagdoel** blijft op `gewTempo()` (laatste volle weken): daar telt wat er nu gebeurt.
