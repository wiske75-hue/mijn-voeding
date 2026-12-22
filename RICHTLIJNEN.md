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
