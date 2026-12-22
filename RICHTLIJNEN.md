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
- **Kleurfamilies:** tinten van één kleur delen dezelfde kleurtoon (OKLCH): groen 127°, blauw 244°, terracotta 51°, goud 77°, lichte neutrale tinten 82°, donkere 135°.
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
