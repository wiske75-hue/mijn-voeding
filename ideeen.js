/* Ideeën om te maken. Eerst vaste gerechten (IDEEBOEK), daarna sjablonen die een gerecht samenstellen uit wat je in huis hebt.
   Hoeveelheden zijn voor 1 portie. Eigen teksten en combinaties, geen overgenomen recepten.
   Regel voor de smaak: droge pasta, rijst of vlees krijgt altijd een saus, dressing of iets smeuïgs, en die past bij de rest.
   Opbouw per gerecht:
     # naam
     s|m (snack of maaltijd)  sfeer  minuten  momenten (o l d t)
     product gram, product gram…
     + kruiden die niet meetellen
     - stap
     > tip */
const IDEEBOEK=`
# Kwark met frambozen en granola
s zoet,licht,snel 3 ot
kwark 200, framboos 100, granola 25
- Schep de kwark in een kommetje.
- Leg de frambozen erop. Diepvries kan ook: laat ze eerst een kwartier ontdooien, het sap maakt de kwark lekker roze.
- Strooi de granola er pas op het laatst over, dan blijft hij krokant.

# Skyr met blauwe bessen en honing
s zoet,licht,snel 3 ot
skyr 150, bessen 75, honing 10
- Roer de skyr los in een kommetje.
- Verdeel de bessen erover.
- Laat de honing er in een dun straaltje over lopen.

# Griekse yoghurt met aardbeien en balsamico
s zoet,licht,snel 5 t
griekse 150, aardbei 125, honing 5, balsamico 5
- Snijd de aardbeien in vieren.
- Meng ze met de honing en de balsamico en laat ze 3 minuten staan. Zo komt er een siroopje vrij.
- Schep de yoghurt in een kommetje en giet de aardbeien met hun sap erover.
> Geen balsamico in huis? Een beetje citroensap werkt ook.

# Kwark met speculoos en warme appel
s zoet,snel 8 t
kwark 150, appel 75, speculoos 15
+ kaneel
- Snijd de appel in blokjes en verwarm ze met een scheutje water en wat kaneel 5 minuten in een pannetje, tot ze zacht zijn.
- Schep de kwark in een kommetje en leg de warme appel erop.
- Verkruimel de speculoos erover.

# Appel met pindakaas
s zoet,snel 2 t
appel 150, pinda 15
- Snijd de appel in partjes.
- Dip ze in de pindakaas.
> Even in de microgolf (15 seconden) en de pindakaas wordt een smeuïge dip.

# Rijstwafels met pindakaas en banaan
s zoet,snel 3 t
rijstwafel 16, pinda 15, banaan 60
- Besmeer de rijstwafels met de pindakaas.
- Leg er plakjes banaan op.

# Pure chocolade met amandelen
s zoet,snel 1 t
choco 20, amandel 15
- Leg de blokjes chocolade en de amandelen in een schaaltje.
- Eet ze samen: het bittere en het romige passen goed bij elkaar.

# Proteïnereep met sinaasappel
s zoet,snel,na 1 t
reep 55, sinaas 150
- Pel de sinaasappel en verdeel hem in partjes.
- Eet ze bij je reep.

# Paprikareepjes met hummus
s hartig,licht,snel 3 t
paprika 150, hummus 40
+ paprikapoeder
- Snijd de paprika in reepjes.
- Schep de hummus in een kommetje en strooi er wat paprikapoeder over.
- Dippen maar.

# Rauwkost met tzatziki
s hartig,licht,snel 5 t
wortel 100, komkommer 100, tzatziki 50
- Snijd de wortel en de komkommer in staafjes.
- Dip ze in de tzatziki.

# Cottage cheese met tomaat en bieslook
s hartig,licht,snel 3 lt
cottage 150, komkommer 80, tomaat 100
+ bieslook; peper
- Snijd de komkommer en de tomaat in kleine blokjes.
- Roer ze door de cottage cheese.
- Werk af met bieslook en flink wat peper.

# Rijstwafels met gerookte zalm en kruidenkaas
s hartig,snel 4 t
rijstwafel 16, kruidenkaas 20, gerzalm 30, komkommer 50
+ dille
- Besmeer de rijstwafels met kruidenkaas.
- Leg er plakjes komkommer en de gerookte zalm op.
- Werk af met een beetje dille of peper.

# Gevulde eitjes met mosterd
s hartig,snel 12 t
ei 110, mayo 10, mosterd 5
+ paprikapoeder; peper en zout
- Kook de eieren 9 minuten en laat ze schrikken onder koud water.
- Pel ze, snijd ze doormidden en prak het geel met de mayonaise en de mosterd.
- Schep het mengsel terug in de eitjes en strooi er paprikapoeder over.

# Griekse yoghurt met mango en pistache
s zoet,licht,snel 3 ot
griekse 150, mango 100, pistache 10
- Snijd de mango in blokjes.
- Schep de yoghurt in een kommetje en leg de mango erop.
- Hak de pistachenoten grof en strooi ze erover.

# Skyr met kiwi en lijnzaad
s zoet,licht,snel 3 ot
skyr 150, kiwi 100, lijnzaad 10, honing 5
- Pel de kiwi en snijd hem in schijfjes.
- Leg ze op de skyr.
- Werk af met het lijnzaad en de honing.

# Cottage cheese met ananas
s zoet,licht,snel,na 3 t
cottage 150, ananas 100
+ munt
- Snijd de ananas in stukjes.
- Schep de cottage cheese in een kommetje en leg de ananas erop.
- Lekker met een blaadje munt.

# Peer met geitenkaas en walnoten
s zoet,hartig,snel 5 t
peer 150, geitenk 20, walnoot 10, honing 5
- Snijd de peer in plakjes.
- Verkruimel de geitenkaas en de walnoten erover.
- Werk af met een beetje honing.

# Chiapudding met frambozen
s zoet,licht 5 ot
chia 20, melk 200, framboos 75, honing 5
- Meng het chiazaad met de melk en de honing in een potje.
- Roer na 5 minuten nog eens, zo krijg je geen klontjes.
- Zet minstens 2 uur of een nacht in de koelkast en leg de frambozen erop.

# Edamame met sojasaus en sesam
s hartig,licht,snel 6 t
edamame 125, sojasaus 10, sesam 5
+ chilivlokken
- Kook de edamame 4 minuten in water met wat zout en giet af.
- Meng met de sojasaus.
- Strooi de sesam en wat chilivlokken erover.

# Druiven met jonge kaas
s zoet,hartig,snel 2 t
druiven 100, kaas 30
- Snijd de kaas in blokjes.
- Was de druiven en leg ze erbij.

# Banaan uit de pan met kwark
s zoet,warm,snel 7 t
banaan 100, kwark 150, honing 5, boter 5
+ kaneel
- Snijd de banaan overlangs doormidden.
- Bak hem 2 minuten per kant in de boter, met de honing en wat kaneel.
- Leg de warme banaan op de koude kwark.

# Bessensmoothie met skyr
s zoet,licht,snel 5 ot
skyr 100, melk 150, bessen 75, banaan 60
- Doe alles in de blender. Bevroren bessen maken hem lekker koud.
- Mix een minuut tot hij glad is.
- Te dik? Voeg een scheutje melk toe.

# Mini-pizza op een wrap
s hartig,warm,snel 12 lt
wrap 60, passata 40, mozza 60, champignon 40
+ oregano
- Verwarm de oven voor op 200 °C.
- Bestrijk de wrap met de passata en leg er plakjes champignon en mozzarella op.
- Bak 8 minuten tot de randjes krokant zijn en strooi er oregano over.

# Tomaat met mozzarella en pesto
s hartig,licht,snel 4 t
tomaat 150, mozza 60, pesto 10
+ basilicum
- Snijd de tomaat en de mozzarella in schijfjes.
- Leg ze om en om op een bord.
- Verdeel de pesto erover.

# Rijstwafels met banaan en honing
s zoet,snel,voor 3 t
rijstwafel 24, banaan 100, honing 10
- Leg plakjes banaan op de rijstwafels.
- Laat de honing erover lopen.
> Licht verteerbaar: ideaal een uurtje voor je training.

# Boterham met banaan en honing
s zoet,snel,voor 3 ot
brood 35, banaan 100, honing 10
+ kaneel
- Rooster de boterham.
- Leg er plakjes banaan op en werk af met honing en een beetje kaneel.

# Dadels met skyr
s zoet,snel,voor 2 t
dadels 30, skyr 150
+ kaneel
- Snijd de dadels in stukjes.
- Roer ze met wat kaneel door de skyr.

# Bananenmelk met kaneel
s zoet,snel,voor 3 t
banaan 120, melk 250
+ kaneel
- Doe de banaan, de melk en wat kaneel in de blender.
- Mix tot het schuimt en drink meteen.

# Kwark met banaan en granola
s zoet,snel,na 3 ot
kwark 250, banaan 100, granola 30
- Schep de kwark in een kommetje.
- Leg er plakjes banaan op en strooi de granola erover.

# Skyr met bessen en havermout
s zoet,snel,na 3 ot
skyr 200, bessen 100, havermout 30, honing 5
- Roer de havermout en de honing door de skyr en laat even staan, dan wordt hij zacht.
- Leg de bessen erop.

# Overnight oats met banaan
m zoet,snel 5 o
havermout 40, melk 150, banaan 60, kwark 100
+ kaneel
- Meng de havermout, de melk en de kwark in een potje, met wat kaneel.
- Zet een nacht in de koelkast.
- Leg 's ochtends plakjes banaan erop.

# Overnight oats met pindakaas en frambozen
m zoet,snel 5 o
havermout 45, melk 150, skyr 100, pinda 15, framboos 75
- Meng de havermout, de melk en de skyr in een potje.
- Draai de pindakaas er losjes door, zodat je slierten houdt.
- Zet een nacht in de koelkast en leg er 's ochtends frambozen op.

# Warme havermout met appel en kaneel
m zoet,warm,snel 10 o
havermout 50, melk 200, appel 75, walnoot 10, honing 5
+ kaneel; snufje zout
- Breng de melk met de havermout, wat kaneel en een snufje zout zacht aan de kook en roer 5 minuten.
- Snijd de appel in blokjes en laat ze de laatste 2 minuten meewarmen.
- Schep in een kom en werk af met de walnoten en de honing.

# Baked oats met blauwe bessen
m zoet,warm 30 o
havermout 50, ei 55, melk 100, banaan 60, bessen 60
+ bakpoeder; kaneel
- Verwarm de oven voor op 180 °C.
- Prak de banaan en meng met de havermout, het ei, de melk, een halve theelepel bakpoeder en wat kaneel.
- Doe in een ovenschaaltje, duw de bessen erin en bak 25 minuten.

# Havermoutpannenkoekjes met banaan
m zoet,warm 15 o
havermout 40, ei 110, banaan 100, skyr 100, boter 5, honing 5
+ kaneel
- Mix de havermout, de eieren, de banaan en wat kaneel tot een glad beslag.
- Smelt de boter in de pan en bak er kleine pannenkoekjes van, 2 minuten per kant.
- Serveer met de skyr en een beetje honing.

# Wentelteefjes met aardbeien
m zoet,warm,snel 12 o
brood 70, ei 55, melk 60, boter 5, aardbei 100, kwark 80
+ kaneel
- Klop het ei los met de melk en wat kaneel.
- Laat de boterhammen er aan beide kanten in weken.
- Bak ze in de boter goudbruin, 3 minuten per kant.
- Serveer met de kwark en de aardbeien.

# Croque met hesp en kaas
m hartig,warm,snel 10 ol
brood 70, ham 40, kaas 40, mosterd 5, boter 5, tomaat 100
+ peper
- Besmeer één boterham dun met mosterd en beleg met de kaas en de hesp.
- Leg de tweede boterham erop en besmeer de buitenkant met de boter.
- Bak in de pan of het croque-ijzer goudbruin.
- Snijd de tomaat in partjes en geef ze erbij.

# Smos met kaas en hesp
m hartig,snel 7 l
stokbrood 90, kaas 20, ham 40, ei 55, sla 20, tomaat 50, mayo 10
+ peper en zout
- Kook het ei 9 minuten hard, pel het en snijd het in plakjes.
- Snijd het stokbrood open en besmeer het met de mayonaise.
- Beleg met de kaas, de hesp, de sla, de tomaat en het ei.

# Boterhammen met eiersalade
m hartig,snel 12 ol
brood 70, ei 110, mayo 10, griekse 20, sla 20
+ bieslook; peper en zout
- Kook de eieren 9 minuten, laat ze schrikken en pel ze.
- Prak ze met de mayonaise, de yoghurt, bieslook, peper en zout.
- Verdeel over de boterhammen en leg er sla op.

# Boterhammen met tonijnsalade
m hartig,snel 6 l
brood 70, tonijn 80, mayo 15, augurk 30, tomaat 60, sla 20
+ peper
- Meng de tonijn met de mayonaise en de fijngesneden augurk.
- Beleg de boterhammen met sla, tomaat en de tonijnsalade.

# Boterham met avocado en ei
m hartig,snel 10 ol
brood 70, avocado 50, ei 55, citroen 10
+ chilivlokken; peper en zout
- Rooster het brood.
- Prak de avocado met een beetje citroensap, peper en zout en smeer hem open.
- Bak of pocheer het ei en leg het erop, met wat chilivlokken.

# Toast met gerookte zalm en kruidenkaas
m hartig,snel 6 ol
brood 70, gerzalm 60, kruidenkaas 30, komkommer 50, citroen 10
+ dille; peper
- Rooster de boterhammen en besmeer ze met de kruidenkaas.
- Leg er dunne plakjes komkommer en de zalm op.
- Werk af met wat citroensap, dille en peper.

# Roerei met spinazie op toast
m hartig,warm,snel 10 ol
ei 110, spinazie 80, brood 70, boter 5, melk 20
+ peper en zout
- Laat de spinazie slinken in een pan, druk het vocht eruit en leg opzij.
- Klop de eieren los met de melk. Smelt de boter en roer de eieren op een zacht vuur tot ze net gestold zijn.
- Meng de spinazie erdoor en schep op de geroosterde boterhammen.

# Omelet met champignons en kaas
m hartig,warm,snel 10 old
ei 110, champignon 100, kaas 20, boter 5, brood 35
+ peterselie; peper en zout
- Bak de champignons in de boter tot ze goudbruin zijn.
- Klop de eieren los met peper en zout en giet ze erover.
- Strooi de kaas erop zodra de onderkant stolt, vouw dicht en laat nog een minuut staan.
- Geef er een boterham bij.

# Omelet met kalkoen en een boterham
m hartig,warm,snel,na 10 old
ei 165, kalkoen 50, brood 70, tomaat 100, boter 5
+ bieslook; peper en zout
- Snijd de kalkoen en de tomaat in blokjes en bak ze 4 minuten in de boter.
- Giet de losgeklopte eieren erbij en laat op een zacht vuur stollen.
- Werk af met bieslook en eet met de boterhammen.

# Shakshuka met ei en paprika
m hartig,warm 25 old
ei 110, tomblok 200, paprika 100, ui 50, olie 5, brood 35, feta 20
+ komijn; paprikapoeder; peper en zout
- Fruit de ui en de paprika 6 minuten in de olie, met komijn en paprikapoeder.
- Voeg de tomatenblokjes toe en laat 10 minuten indikken.
- Maak twee kuiltjes, breek de eieren erin en laat 6 minuten stollen met het deksel op de pan.
- Verkruimel de feta erover en dip met het brood.

# Wrap met kip, paprika en hummus
m hartig,snel 12 l
wrap 60, kip 100, paprika 75, hummus 30, sla 20, olie 5
+ paprikapoeder; peper en zout
- Snijd de kip in reepjes, kruid ze en bak ze 6 minuten in de olie.
- Verwarm de wrap kort in een droge pan en besmeer hem met de hummus.
- Beleg met de sla, de paprika en de kip en rol op.

# Wrap met kip en looksaus
m hartig,warm,snel 15 ld
wrap 60, kip 110, looksaus 15, sla 30, tomaat 60, rodeui 20, olie 5
+ kebabkruiden
- Snijd de kip in dunne reepjes en bak ze krokant in de olie met kebabkruiden.
- Verwarm de wrap en besmeer hem met de looksaus.
- Vul met sla, tomaat, rode ui en de kip.

# Wrap met kalkoen en kruidenkaas
m hartig,snel,na 5 l
wrap 60, kalkoen 100, kruidenkaas 30, sla 30, komkommer 50
+ peper
- Besmeer de wrap tot aan de rand met kruidenkaas.
- Leg de kalkoen, de sla en reepjes komkommer erop.
- Rol strak op en snijd schuin door.

# Quesadilla met bonen en kaas
m hartig,warm,snel 12 ld
wrap 120, zwbonen 80, kaas 40, mais 40, salsa 50
+ komijn; chilipoeder
- Prak de bonen grof met wat komijn en chilipoeder.
- Verdeel ze met de maïs en de kaas over één wrap en leg de andere erop.
- Bak 3 minuten per kant in een droge pan tot de kaas smelt.
- Snijd in punten en dip in de salsa.

# Pita met falafel en tzatziki
m hartig,warm 15 ld
pita 65, falafel 90, tzatziki 50, tomaat 60, komkommer 60, sla 20
- Bak de falafel volgens de verpakking krokant in de oven of de pan.
- Snijd de tomaat en de komkommer in blokjes.
- Warm de pita op, snijd hem open en vul met de sla, de groenten, de falafel en de tzatziki.

# Griekse pita met kip
m hartig,warm 20 ld
pita 65, kipdij 110, tzatziki 50, tomaat 60, rodeui 20, sla 20, olie 5
+ oregano; paprikapoeder; citroensap
- Snijd de kip in reepjes en kruid met oregano, paprikapoeder en wat citroensap.
- Bak ze in de olie 8 minuten tot ze bruin en gaar zijn.
- Vul de warme pita met sla, tomaat, rode ui, de kip en de tzatziki.

# Tonijnsalade met kikkererwten en citroen
m hartig,licht,snel 10 l
tonijn 112, kikker 100, tomaat 100, komkommer 80, rodeui 20, olie 10, citroen 20
+ peterselie; peper en zout
- Spoel de kikkererwten af en meng ze met de tonijn.
- Snijd de groenten klein en doe ze erbij.
- Klop de olie los met het citroensap, peper en zout en meng alles.

# Caesarsalade met kip
m hartig,licht 20 ld
kip 125, sla 80, stokbrood 30, parmezaan 10, yoghurtdr 30, tomaat 80, olie 5
+ peper en zout
- Snijd het brood in blokjes en bak ze met de helft van de olie krokant.
- Bak de kip in de rest van de olie gaar, 5 minuten per kant, en snijd in plakjes.
- Meng de sla en de tomaat met de dressing.
- Leg de kip en de croutons erop en rasp de kaas erover.

# Salade met geitenkaas, appel en honing
m hartig,licht,snel 10 ld
geitenk 50, sla 60, appel 75, walnoot 15, brood 35, honing 10, balsamico 10, olie 5
- Leg de geitenkaas op de boterham, druppel de helft van de honing erover en zet 5 minuten onder de grill.
- Klop de rest van de honing met de balsamico en de olie tot een dressing.
- Meng de sla, de appel en de walnoten met de dressing en leg het toastje erop.

# Caprese met mozzarella en pesto
m hartig,licht,snel 6 l
mozza 125, tomaat 200, sla 40, pesto 15, stokbrood 45, balsamico 5
+ basilicum
- Snijd de tomaat en de mozzarella in plakken en leg ze om en om op de sla.
- Verdeel de pesto en een paar druppels balsamico erover.
- Eet met het stokbrood.

# Griekse salade met feta en brood
m hartig,licht,snel 10 l
feta 50, tomaat 150, komkommer 120, rodeui 25, olijven 25, olie 10, citroen 10, pita 45
+ oregano
- Snijd de tomaat, de komkommer en de ui in grove stukken.
- Meng met de olijven, de olie, citroensap en oregano.
- Leg de feta erop en eet met de warme pita.

# Linzensalade met feta en rode biet
m hartig,licht 10 l
linzen 150, biet 100, feta 40, sla 30, walnoot 10, balsamico 10, olie 5, mosterd 5
- Klop de balsamico, de olie en de mosterd tot een dressing.
- Snijd de biet in blokjes en meng met de linzen en de dressing.
- Schep op de sla en verkruimel de feta en de walnoten erover.

# Couscous met feta, munt en citroen
m hartig,licht 15 ld
couscous 60, feta 50, komkommer 100, tomaat 100, kikker 60, olie 10, citroen 25
+ munt; peper en zout
- Giet evenveel kokend water als couscous over de couscous en laat 5 minuten afgedekt staan.
- Klop de olie met het citroensap, peper en zout.
- Roer de couscous los en meng met de groenten, de kikkererwten en de dressing.
- Werk af met de feta en de munt.

# Pastasalade met kip en pesto
m hartig,licht 20 l
pastawit 65, kip 90, pesto 20, tomaat 100, rucola 25, mozza 40
+ peper
- Kook de pasta gaar en spoel hem kort koud.
- Bak de kip in blokjes in 7 minuten gaar.
- Meng de pasta met de pesto en een lepel kookwater.
- Schep de kip, de tomaat, de mozzarella en de rucola erdoor.
> Ook lekker koud, om mee te nemen.

# Quinoabowl met kikkererwten en avocado
m hartig,licht 20 ld
quinoa 60, kikker 100, avocado 60, spinazie 40, tomaat 80, yoghurtdr 30
+ paprikapoeder; komijn
- Kook de quinoa 12 minuten en laat uitdampen.
- Bak de kikkererwten 6 minuten in een droge pan met paprikapoeder en komijn, tot ze krokant zijn.
- Schep alles in een kom en verdeel de yoghurtdressing erover.

# Pokebowl met zalm
m hartig,licht 20 ld
gerzalm 80, rijstwit 65, edamame 50, komkommer 80, wortel 50, avocado 40, sojasaus 15, sesam 5
+ rijstazijn
- Kook de rijst en laat hem lauw worden. Lekker met een scheutje rijstazijn.
- Snijd de groenten in dunne reepjes.
- Schep de rijst in een kom, leg alles in vakjes erop en besprenkel met de sojasaus en de sesam.

# Rodelinzensoep met wortel en kokos
m hartig,warm 30 ld
rodelinzen 60, wortel 100, ui 50, kokosmelk 50, currypasta 10, bouillon 5, brood 35
- Fruit de ui met de currypasta 3 minuten in een kookpot.
- Voeg de wortel in schijfjes, de linzen, de bouillon en 500 ml water toe en kook 20 minuten.
- Roer de kokosmelk erdoor en mix de soep glad. Eet met brood.

# Tomatensoep met balletjes
m hartig,warm 30 ld
passata 200, gehakt 75, wortel 60, ui 40, bouillon 5, room 15, brood 70
+ laurier; peper en zout
- Fruit de ui en de wortel 5 minuten.
- Voeg de passata, 300 ml water, de bouillon en een blaadje laurier toe. Kook 15 minuten en mix glad.
- Rol kleine balletjes van het gehakt en laat ze 7 minuten meekoken.
- Roer de room erdoor en eet met brood.

# Pompoensoep met spek
m hartig,warm 30 ld
pompoen 250, ui 50, spek 25, bouillon 5, cremefr 15, brood 70
+ nootmuskaat; peper
- Bak het spek krokant en leg het opzij. Fruit de ui in hetzelfde vet.
- Voeg de pompoen in blokjes, de bouillon en 400 ml water toe en kook 15 minuten.
- Mix glad met wat nootmuskaat.
- Werk af met de crème fraîche en het spek.

# Kippensoep met noedels
m hartig,warm 20 ld
kip 100, noedels 45, wortel 60, paksoi 80, bouillon 10, sojasaus 10, gember 5
+ chilivlokken
- Breng 500 ml water met de bouillon, de gember en de sojasaus aan de kook.
- Laat de kip in dunne reepjes er 5 minuten in garen.
- Voeg de wortel, de paksoi en de noedels toe en kook nog 4 minuten.

# Pasta met kip in romige champignonsaus
m hartig,warm,na 20 d
pastawit 75, kip 120, champignon 100, kookroom 50, parmezaan 10, sjalot 20, olie 5
+ tijm; peper en zout
- Kook de pasta gaar en houd een kopje kookwater apart.
- Bak de kip in blokjes goudbruin in de olie. Voeg de sjalot en de champignons toe en bak 5 minuten.
- Giet de room erbij, met wat tijm en een scheutje kookwater, en laat 3 minuten inkoken.
- Meng de pasta erdoor en strooi de parmezaan erover.

# Pasta met kip, pesto en spinazie
m hartig,warm,na 20 d
pastawit 75, kip 120, pesto 20, spinazie 75, cremefr 15, tomaat 80
+ peper
- Kook de pasta gaar.
- Bak de kip in reepjes 7 minuten en laat de spinazie en de tomaat meeslinken.
- Zet het vuur uit en roer de pesto en de crème fraîche erdoor.
- Meng met de pasta.

# Spaghetti bolognese
m hartig,warm 30 d
pastawit 75, gehakt 100, tomblok 200, wortel 50, ui 40, tompuree 15, parmezaan 10, olie 5
+ Italiaanse kruiden; look; peper en zout
- Fruit de ui, de look en de fijngesneden wortel 5 minuten in de olie.
- Voeg het gehakt toe en bak het rul en bruin. Bak de tomatenpuree een minuut mee.
- Giet de tomatenblokjes erbij, met Italiaanse kruiden, en laat minstens 15 minuten pruttelen.
- Serveer met de spaghetti en de parmezaan.
> Maak meteen het dubbele: de saus kan je perfect invriezen.

# Pasta met zalm en citroenroomsaus
m hartig,warm,snel 18 d
pastawit 70, zalm 100, kookroom 50, spinazie 75, citroen 15
+ dille; peper en zout
- Kook de pasta gaar.
- Bak de zalm in blokjes 4 minuten en haal hem uit de pan.
- Laat de spinazie slinken, giet de room erbij en breng op smaak met citroensap, dille en peper.
- Schep de pasta en de zalm voorzichtig door de saus.

# Pasta met tonijn, tomaat en olijven
m hartig,warm,snel 15 ld
pastawit 75, tonijn 100, tomblok 200, olijven 20, ui 40, olie 5
+ look; chilivlokken; oregano
- Fruit de ui en de look in de olie.
- Voeg de tomatenblokjes, de olijven en wat chilivlokken toe en laat 8 minuten indikken.
- Warm de tonijn even mee en meng met de pasta.

# Pasta carbonara met erwtjes
m hartig,warm,snel 15 d
pastawit 75, spek 30, ei 55, parmezaan 15, erwten 60
+ veel zwarte peper
- Kook de pasta en laat de erwtjes de laatste 3 minuten meekoken. Houd een kopje kookwater apart.
- Bak het spek krokant.
- Klop het ei los met de parmezaan en veel peper.
- Meng de pasta van het vuur met het spek en het eimengsel. Een scheutje kookwater maakt er een romige saus van.

# Pasta met garnalen in tomatenroomsaus
m hartig,warm,snel 18 d
pastawit 70, garnaal 120, passata 100, kookroom 30, courgette 100, olie 5
+ look; chilivlokken; peterselie
- Bak de courgette in halve maantjes 4 minuten in de olie, met look en chilivlokken.
- Voeg de garnalen toe en bak ze 2 minuten tot ze roze zijn.
- Roer de passata en de room erdoor en laat 3 minuten pruttelen.
- Meng met de pasta en werk af met peterselie.

# Macaroni met hesp en kaassaus
m hartig,warm 25 d
pastawit 70, ham 60, melk 150, bloem 10, boter 10, kaas 30, broccoli 100
+ nootmuskaat; peper en zout
- Kook de macaroni en laat de broccoli de laatste 4 minuten meekoken.
- Smelt de boter, roer de bloem erdoor en giet de melk er beetje bij beetje bij tot je een gladde saus hebt.
- Roer de kaas erdoor en breng op smaak met nootmuskaat.
- Meng de macaroni, de hesp en de broccoli door de saus.

# Volkoren pasta met linzenbolognese
m hartig,warm 25 d
pasta 70, linzen 120, tomblok 200, wortel 50, ui 40, parmezaan 10, olie 5
+ look; Italiaanse kruiden
- Fruit de ui, de look en de wortel 6 minuten in de olie.
- Voeg de tomatenblokjes, de linzen en Italiaanse kruiden toe en laat 12 minuten pruttelen.
- Serveer over de pasta met de parmezaan.

# Pasta met gegrilde groenten en ricotta
m hartig,warm 25 d
pasta 75, aubergine 100, courgette 100, passata 100, ricotta 50, olie 10
+ look; basilicum
- Snijd de groenten in blokjes en bak ze 10 minuten in de olie, met look.
- Voeg de passata toe en laat 5 minuten sudderen.
- Meng met de pasta en schep de ricotta er in toefjes op.

# Gnocchi met pesto, tomaat en mozzarella
m hartig,warm,snel 15 ld
gnocchi 200, pesto 20, tomaat 150, mozza 60, rucola 20
- Bak de gnocchi 8 minuten in een pan met antiaanbaklaag tot ze goudbruin zijn.
- Voeg de tomaat in stukjes toe en bak 3 minuten mee.
- Roer de pesto erdoor, leg de mozzarella erop en laat even smelten onder een deksel.
- Werk af met de rucola.

# Gnocchi in spinazieroomsaus met spek
m hartig,warm,snel 15 d
gnocchi 180, spek 25, spinazie 120, kookroom 50, parmezaan 10
+ nootmuskaat; peper
- Bak het spek krokant en laat de spinazie erbij slinken.
- Kook de gnocchi tot ze bovendrijven.
- Roer de room, de parmezaan en wat nootmuskaat bij de spinazie en meng de gnocchi erdoor.

# Kip met champignonroomsaus en frietjes
m hartig,warm 30 d
kip 130, champignon 120, kookroom 50, frieten 130, sla 40, boter 5
+ peper en zout; tijm
- Bak de frietjes in de oven of airfryer volgens de verpakking.
- Kruid de kip en bak hem in de boter 5 à 6 minuten per kant. Houd warm.
- Bak de champignons in dezelfde pan, giet de room erbij en laat 3 minuten inkoken met wat tijm.
- Giet de saus over de kip en geef er de frietjes en de sla bij.

# Frietjes met kipreepjes en fritessaus
m hartig,warm 25 d
frieten 130, kip 130, paneermeel 15, ei 30, fritessaus 20, sla 40, tomaat 80, olie 5
+ paprikapoeder; peper en zout
- Bak de frietjes in de oven of airfryer.
- Haal de kipreepjes door het losgeklopte ei en dan door het paneermeel met paprikapoeder.
- Bak ze in de olie 3 à 4 minuten per kant krokant.
- Geef er de sla, de tomaat en de fritessaus bij.

# Steak met frietjes en pepersaus
m hartig,warm,na 25 d
biefstuk 150, frieten 130, peperroom 50, sla 40, tomaat 60, boter 5
+ peper en zout
- Haal het vlees op tijd uit de koelkast. Bak de frietjes in de oven of airfryer.
- Bak de biefstuk in de hete boter 2 à 3 minuten per kant en laat 5 minuten rusten onder folie.
- Warm de pepersaus op in dezelfde pan, zo neemt ze de smaak van het vlees mee.
- Serveer met de frietjes en de sla.

# Biefstuk met krieltjes en kruidenboter
m hartig,warm,na 25 d
biefstuk 150, krieltjes 220, sperzie 150, boter 10, olie 5
+ peterselie; look; peper en zout
- Bak de krieltjes 15 minuten in de olie tot ze goudbruin zijn.
- Kook de boontjes 8 minuten in water met wat zout.
- Prak de boter met look en peterselie.
- Bak de biefstuk 2 à 3 minuten per kant en laat de kruidenboter erop smelten.

# Stoofvlees met frietjes
m hartig,warm 150 d
stoofvl 150, ui 80, bier 150, brood 20, mosterd 10, frieten 130, sla 40, boter 5
+ tijm; laurier; peper en zout
- Bak het vlees rondom bruin in de boter en haal het uit de pot. Fruit daarin de ui.
- Doe het vlees terug, met het bier, tijm en laurier.
- Besmeer het brood met mosterd, leg het erop en laat 2 uur zachtjes stoven. Het brood bindt de saus.
- Serveer met de frietjes en de sla.
> Morgen is het nog lekkerder. Ideaal om op zondag te maken.

# Vol-au-vent met puree
m hartig,warm 45 d
kip 120, champignon 80, melk 100, boter 10, bloem 10, wortel 50, aardappel 220, citroen 10
+ nootmuskaat; peper en zout
- Kook de kip met de wortel 20 minuten in licht gezouten water. Pluk de kip klein en houd een kopje kookvocht apart.
- Kook de aardappelen gaar en stamp ze met de helft van de melk en wat nootmuskaat.
- Smelt de boter, roer de bloem erdoor en maak met het kookvocht en de rest van de melk een gladde saus.
- Bak de champignons en roer ze met de kip en wat citroensap door de saus.

# Witloof met hesp in kaassaus
m hartig,warm 45 d
witloof 250, ham 60, melk 150, kaas 40, boter 10, bloem 10, aardappel 200
+ nootmuskaat; peper en zout
- Stoof het witloof 15 minuten zachtjes gaar en laat het goed uitlekken.
- Maak een saus met de boter, de bloem en de melk. Smelt twee derde van de kaas erin en kruid met nootmuskaat.
- Rol elk stronkje in een sneetje hesp, leg in een ovenschaal, giet de saus erover en strooi de rest van de kaas erop.
- Bak 20 minuten op 200 °C. Kook intussen de aardappelen en stamp ze.

# Balletjes in tomatensaus met puree
m hartig,warm 35 d
gehakthoh 100, passata 200, ui 40, aardappel 220, melk 30, paneermeel 10, boter 5
+ tijm; laurier; nootmuskaat; peper en zout
- Meng het gehakt met het paneermeel, peper en zout en rol er balletjes van.
- Bak ze rondom bruin in de boter en fruit de ui mee.
- Giet de passata erbij met tijm en laurier en laat 15 minuten pruttelen.
- Kook de aardappelen, stamp ze met de melk en nootmuskaat en serveer samen.

# Gehaktballetjes met krieken en brood
m hartig,warm 30 ld
gehakt 110, krieken 120, ui 30, stokbrood 75, boter 5
+ peper en zout
- Rol balletjes van het gehakt met peper en zout.
- Bak ze met de ui in de boter in 12 minuten gaar en bruin.
- Warm de krieken op in hun sap en laat ze wat inkoken.
- Serveer de balletjes met de krieken en het brood.

# Zalm met broccoli en citroenboter
m hartig,warm 25 d
zalm 125, broccoli 150, rijstwit 60, boter 10, citroen 15
+ dille; peper en zout
- Kook de rijst gaar en stoom de broccoli 5 minuten.
- Bak de zalm 4 minuten op het vel en 2 minuten op de andere kant.
- Smelt de boter in dezelfde pan met het citroensap en wat dille.
- Lepel de citroenboter over de zalm en de broccoli.

# Zalm teriyaki met rijst
m hartig,warm,na 20 d
zalm 125, teriyaki 25, rijstwit 65, broccoli 120, wortel 50, sesam 5
- Kook de rijst.
- Bak de zalm 3 minuten per kant. Giet de teriyakisaus erbij en laat ze glanzend inkoken.
- Roerbak de broccoli en de wortel 5 minuten, ze mogen nog wat beet hebben.
- Serveer met de sesam erover.

# Kabeljauw met prei in mosterdroom
m hartig,warm 25 d
kabeljauw 150, prei 150, kookroom 40, mosterd 10, aardappel 220, boter 5
+ peper en zout; bieslook
- Kook de aardappelen in de schil.
- Stoof de prei in ringen 8 minuten in de boter. Roer de room en de mosterd erdoor.
- Leg de vis erop, doe het deksel op de pan en laat 7 minuten zachtjes garen.
- Werk af met bieslook.

# Vissticks met puree, erwtjes en tartaar
m hartig,warm 25 d
vissticks 120, aardappel 200, erwten 100, melk 30, mayo 15, augurk 20
+ nootmuskaat; peper en zout
- Bak de vissticks in de oven of de pan volgens de verpakking.
- Kook de aardappelen, stamp ze met de melk en wat nootmuskaat. Kook de erwtjes 3 minuten.
- Meng de mayonaise met de fijngesneden augurk en peper tot een snelle tartaarsaus.

# Mosselen met groenten en frietjes
m hartig,warm 25 d
mosselen 200, selder 60, ui 50, wortel 50, wijn 80, frieten 120, fritessaus 15, boter 5
+ peper; peterselie
- Bak de frietjes in de oven of airfryer.
- Stoof de selder, de ui en de wortel 5 minuten in de boter in een grote pot.
- Voeg de mosselen en de wijn toe en kook ze 5 minuten met het deksel op de pot, tot ze open zijn. Schud één keer om.
- Gooi mosselen weg die dicht blijven. Serveer met de frietjes en de saus.

# Varkenshaasje met mosterdsaus en boontjes
m hartig,warm 30 d
varkhaas 140, mosterd 10, kookroom 40, sperzie 150, krieltjes 200, boter 10
+ tijm; peper en zout
- Bak de krieltjes in de helft van de boter goudbruin. Kook de boontjes 8 minuten.
- Bak het vlees rondom bruin in de rest van de boter, nog 8 minuten op een zacht vuur, en laat rusten.
- Roer de mosterd en de room los in de pan en laat kort inkoken.
- Snijd het vlees in plakken en giet de saus erover.

# Kip met appelmoes en krieltjes
m hartig,warm 35 d
kipdij 130, appelmoes 100, krieltjes 220, olie 5, sla 30, mayo 10
+ kippenkruiden; peper en zout
- Kruid de kip en leg hem met de krieltjes en de olie op een bakplaat.
- Bak 25 à 30 minuten op 200 °C, tot de kip gaar is en de krieltjes krokant.
- Serveer met de appelmoes, de sla en een lepeltje mayonaise.

# Kip met zoete aardappel en looksaus
m hartig,warm,na 35 d
kip 125, zoeteaard 220, broccoli 150, looksaus 15, olie 5
+ paprikapoeder; peper en zout
- Snijd de zoete aardappel in frietjes, meng met de olie en paprikapoeder en bak ze 25 minuten op 210 °C.
- Leg de kip er na 10 minuten bij.
- Stoom de broccoli 5 minuten.
- Dip alles in de looksaus.

# Hamburger met alles erop
m hartig,warm 20 d
gehakt 110, brioche 50, kaas 20, sla 20, tomaat 50, augurk 20, ketchup 15, mosterd 5, olie 5
+ peper en zout
- Vorm een platte burger van het gehakt en kruid hem royaal.
- Bak hem in de olie op een hoog vuur, 3 à 4 minuten per kant. Laat de kaas de laatste minuut smelten.
- Rooster het broodje kort en besmeer het met ketchup en mosterd.
- Beleg met de sla, de burger, de tomaat en de augurk.

# Rijst met kip in zoetzure saus
m hartig,warm,voor 20 d
rijstwit 70, kip 110, paprika 100, ananas 80, chilisaus 25, sojasaus 10, olie 5
- Kook de rijst.
- Bak de kip in blokjes goudbruin in de olie.
- Voeg de paprika en de ananas toe en roerbak 4 minuten.
- Roer de zoete chilisaus en de sojasaus erdoor en serveer met de rijst.

# Kip met cashewnoten en noedels
m hartig,warm,snel 18 d
noedels 60, kip 110, peultjes 80, paprika 80, cashew 15, sojasaus 15, honing 5, olie 5
+ look; gember
- Kook de noedels en spoel ze kort af.
- Bak de kip in reepjes in de olie met look en gember.
- Voeg de groenten toe en roerbak 4 minuten op een hoog vuur.
- Roer de sojasaus, de honing en de noedels erdoor en strooi de cashewnoten erover.

# Noedels met garnalen en paksoi
m hartig,warm,snel 15 d
noedels 60, garnaal 125, paksoi 150, sojasaus 15, chilisaus 10, olie 5
+ look; gember
- Kook de noedels en giet ze af.
- Bak de garnalen 2 minuten in de olie met look en gember en haal ze uit de pan.
- Roerbak de paksoi 3 minuten.
- Doe alles samen met de sojasaus en de chilisaus en schep goed om.

# Tofu-roerbak met pindasaus
m hartig,warm 20 d
tofu 140, broccoli 120, wortel 50, rijst 60, pinda 20, sojasaus 15, limoen 10, olie 5
+ gember; chilivlokken
- Kook de rijst. Dep de tofu droog, snijd in blokjes en bak ze krokant in de olie.
- Roerbak de broccoli en de wortel 5 minuten mee.
- Roer de pindakaas los met de sojasaus, limoensap en 3 lepels warm water tot een saus.
- Giet de saus over de tofu en serveer met de rijst.

# Gebakken rijst met ei en erwtjes
m hartig,warm,snel 15 ld
rijstwit 65, ei 110, erwten 60, wortel 50, lenteui 15, sojasaus 15, olie 5
- Kook de rijst en laat hem afkoelen. Restjes van gisteren zijn nog beter.
- Bak de wortel en de erwtjes 4 minuten in de olie.
- Schuif ze opzij, roer de eieren gaar in dezelfde pan en doe de rijst en de sojasaus erbij.
- Bak op een hoog vuur en strooi de lente-ui erover.

# Tempeh met rijst en teriyaki
m hartig,warm,na 20 d
tempeh 110, rijst 60, edamame 60, teriyaki 25, paprika 80, olie 5
+ sesam
- Kook de rijst.
- Snijd de tempeh in reepjes en bak ze bruin in de olie.
- Voeg de paprika en de edamame toe, giet de teriyakisaus erbij en laat 2 minuten inkoken.

# Rode curry met kip en groenten
m hartig,warm 25 d
kip 110, rijstwit 60, kokosmelk 80, currypasta 15, paprika 80, sperzie 60, limoen 10
+ basilicum of koriander
- Kook de rijst.
- Bak de currypasta een minuut, voeg de kip in reepjes toe en bak ze rondom.
- Giet de kokosmelk erbij, doe de groenten erin en laat 8 minuten pruttelen.
- Breng op smaak met limoensap.

# Kikkererwtencurry met spinazie
m hartig,warm 25 d
kikker 130, tomblok 150, kokosmelk 60, spinazie 100, ui 50, currypasta 15, rijst 50
- Kook de rijst.
- Fruit de ui met de currypasta 3 minuten.
- Voeg de tomatenblokjes, de kokosmelk en de kikkererwten toe en laat 12 minuten pruttelen.
- Laat de spinazie op het einde meeslinken.

# Garnalencurry met mango
m hartig,warm,snel 18 d
garnaal 130, rijstwit 60, kokosmelk 80, currypasta 15, mango 80, paprika 80
+ koriander; limoensap
- Kook de rijst.
- Bak de currypasta en de paprika 3 minuten, giet de kokosmelk erbij en laat 5 minuten pruttelen.
- Voeg de garnalen en de mango toe en warm 3 minuten mee.
- Werk af met limoensap en koriander.

# Chili con carne met rijst
m hartig,warm 30 d
gehakt 100, bonen 100, tomblok 200, paprika 80, ui 40, rijstwit 50, cremefr 15, olie 5
+ komijn; chilipoeder; look
- Bak het gehakt rul in de olie, met de ui en de look.
- Voeg de paprika, komijn en chilipoeder toe en bak 3 minuten mee.
- Giet de tomatenblokjes en de bonen erbij en laat 15 minuten pruttelen.
- Serveer met de rijst en een lepel crème fraîche.

# Bulgur met kipdij, courgette en tzatziki
m hartig,warm 25 d
bulgur 60, kipdij 120, courgette 150, tzatziki 40, citroen 10, olie 5
+ oregano; paprikapoeder; munt
- Kook de bulgur 12 minuten.
- Bak de kip met oregano en paprikapoeder 10 minuten in de olie en haal hem uit de pan.
- Bak de courgette in plakjes in hetzelfde vet goudbruin.
- Meng alles met wat citroensap en schep de tzatziki erop.

# Halloumi met couscous en geroosterde groenten
m hartig,warm 30 d
halloumi 60, couscous 55, paprika 100, courgette 100, rodeui 40, olie 5, yoghurtdr 25
+ paprikapoeder; munt
- Rooster de groenten met de olie en paprikapoeder 20 minuten op 210 °C.
- Laat de couscous 5 minuten wellen in kokend water.
- Bak de halloumi in plakjes 2 minuten per kant in een droge pan.
- Schep alles op een bord met de yoghurtdressing.

# Gevulde paprika met gehakt en rijst
m hartig,warm 45 d
paprika 200, gehakt 90, rijstwit 35, passata 150, kaas 20, ui 30, olie 5
+ Italiaanse kruiden; look
- Kook de rijst en verwarm de oven voor op 200 °C.
- Bak het gehakt rul in de olie met de ui en de look en meng met de rijst en de helft van de passata.
- Vul de halve paprika's, giet de rest van de passata eromheen en strooi de kaas erover.
- Bak 25 minuten in de oven.

# Bloemkoolgratin met hesp
m hartig,warm 35 d
bloemkool 300, ham 60, kookroom 50, kaas 35, aardappel 150
+ nootmuskaat; peper en zout
- Kook de aardappelschijfjes en de bloemkool 8 minuten en giet goed af.
- Doe ze met de hesp in een ovenschaal en giet de room met nootmuskaat erover.
- Strooi de kaas erop en gratineer 15 minuten op 210 °C.

# Lasagne van courgette
m hartig,warm 45 d
courgette 200, gehakt 100, passata 200, ricotta 60, mozza 50, ui 40, olie 5
+ look; Italiaanse kruiden
- Snijd de courgette in dunne linten en gril of bak ze kort.
- Bak het gehakt rul in de olie met de ui, giet de passata erbij en laat 10 minuten pruttelen.
- Leg laagjes courgette, saus en ricotta in een ovenschaal en eindig met de mozzarella.
- Bak 20 minuten op 200 °C.

# Zelfgemaakte pizza met champignons en hesp
m hartig,warm 25 d
pizzadeeg 125, passata 70, mozza 60, ham 40, champignon 60, rucola 15
+ oregano
- Verwarm de oven voor op 220 °C.
- Bestrijk het deeg met de passata en oregano.
- Verdeel de mozzarella, de hesp en de champignons erover.
- Bak 12 minuten en leg de rucola erop.

# Preistamppot met worst en mosterd
m hartig,warm 30 d
aardappel 250, prei 150, worst 100, melk 40, mosterd 10, boter 5
+ nootmuskaat; peper en zout
- Kook de aardappelen met de prei 18 minuten gaar.
- Bak de worst in de boter op een zacht vuur rondom bruin, ongeveer 12 minuten.
- Stamp de aardappelen en de prei met de melk en wat nootmuskaat.
- Serveer met de worst, het braadvocht en de mosterd.

# Stokbrood met kalkoen en kruidenkaas
m hartig,snel,voor 5 l
stokbrood 80, kalkoen 60, tomaat 80, kruidenkaas 20
+ peper
- Besmeer het stokbrood met de kruidenkaas.
- Beleg met de kalkoen en de tomaat en werk af met peper.
`;
/* Nieuwe producten bij deze gerechten (zelfde opbouw als CAT in data.js) */
const CAT2=[
['fritessaus','Fritessaus',430,0.8,9,43,0,'1 eetlepel',15,'saus','ei'],
['looksaus','Looksaus',420,1,7,43,0.2,'1 eetlepel',15,'saus','ei'],
['cocktails','Cocktailsaus',400,1,12,38,0.3,'1 eetlepel',15,'saus','ei'],
['tartaar','Tartaarsaus',420,1,7,43,0.3,'1 eetlepel',15,'saus','ei'],
['yoghurtdr','Yoghurtdressing',150,1.5,8,12,0.2,'2 eetlepels',30,'saus','lact ei'],
['tzatziki','Tzatziki',110,4,4,8.5,0.4,'2 eetlepels',40,'saus','lact'],
['teriyaki','Teriyakisaus',140,3.5,30,0.2,0.2,'2 eetlepels',30,'saus','glut'],
['peperroom','Peperroomsaus',120,2,6,9.5,0.3,'1 portie',50,'saus','lact'],
['salsa','Tomatensalsa',35,1.2,6.5,0.2,1.4,'2 eetlepels',40,'saus',''],
['balsamico','Balsamicoazijn',90,0.5,17,0,0,'1 eetlepel',10,'saus',''],
['appelmoes','Appelmoes',70,0.2,16,0.1,1.3,'1 schaaltje',100,'fruit',''],
['krieken','Krieken (bokaal, met sap)',75,0.6,17,0.1,0.8,'1 portie',120,'fruit',''],
['kruidenkaas','Verse kruidenkaas light',150,8,4,11,0.3,'1 eetlepel',20,'zuivel','lact'],
['halloumi','Halloumi',325,22,2,26,0,'2 plakjes',60,'zuivel','lact'],
['krieltjes','Krieltjes',80,2,16,0.3,1.8,'1 portie',200,'granen','complex'],
['pita','Pitabroodje',265,9,53,1.5,2.5,'1 pitabroodje',65,'granen','glut'],
['falafel','Falafel',250,8,24,13,6,'4 balletjes',90,'eiwit','ijzer'],
['vissticks','Vissticks',210,13,19,9,1.2,'4 vissticks',120,'eiwit','vis glut'],
['worst','Verse worst',270,16,2,22,0,'1 worst',100,'eiwit','vlees'],
/* gewone dagelijkse dingen, zodat typen in gewone woorden werkt (v60). Laatste veld: eenheid, enkelvoud|meervoud */
['koffie','Koffie',1,0.1,0,0,0,'1 tas',150,'drank',''],
['thee','Thee',1,0,0.2,0,0,'1 tas',200,'drank',''],
['cappuc','Cappuccino',38,2.5,3.5,1.6,0,'1 tas',180,'drank','lact'],
['cola','Cola',42,0,10.6,0,0,'1 glas',200,'drank',''],
['colaz','Cola zero',0,0,0,0,0,'1 glas',200,'drank',''],
['sinsap','Sinaasappelsap',43,0.7,9.5,0.1,0.2,'1 glas',200,'drank','vitc'],
['appelsap','Appelsap',46,0.1,11,0.1,0.1,'1 glas',200,'drank',''],
['chocom','Chocomelk',75,3.4,11,1.8,0.5,'1 glas',200,'drank','lact'],
['witbrood','Witbrood',265,9,49,3,2.7,'1 snee',35,'granen','glut','snee|sneden'],
['pistolet','Pistolet',275,9,55,1.8,3,'1 pistolet',60,'granen','glut','pistolet|pistolets'],
['sandwich','Zachte sandwich',290,9,50,6,2.5,'1 sandwich',50,'granen','glut lact','sandwich|sandwiches'],
['croissant','Croissant',410,8,45,21,3,'1 croissant',50,'granen','glut lact','croissant|croissants'],
['beschuit','Beschuit',400,12,74,5,4,'1 beschuit',10,'granen','glut','beschuit|beschuiten'],
['cornfl','Cornflakes',378,7,84,0.9,3,'1 portie',30,'granen','glut'],
['muesli','Muesli',368,10,62,7,8,'1 portie',40,'granen','glut noot'],
['bolo','Spaghetti bolognaise',135,7,17,4,1.5,'1 bord',400,'granen','glut vlees'],
['lasagne','Lasagne',143,7.5,12,7,1,'1 portie',350,'granen','glut lact vlees'],
['pannek','Pannenkoek',197,6,27,7,1,'1 pannenkoek',70,'granen','glut lact ei','pannenkoek|pannenkoeken'],
['americain','Filet américain (préparé)',220,14,3,17,0.3,'1 portie',50,'eiwit','vlees ei'],
['salami','Salami',420,21,1.5,37,0,'3 sneetjes',15,'eiwit','vlees'],
['pate','Paté',320,13,4,28,0,'1 plakje',30,'eiwit','vlees'],
['frika','Frikandel',247,12,7,19,1,'1 frikandel',70,'eiwit','vlees glut','frikandel|frikandellen'],
['kroket','Kroket',248,8,22,14,1,'1 kroket',65,'eiwit','glut lact','kroket|kroketten'],
['plattek','Platte kaas (halfvol)',75,8,4,3,0,'1 bakje',150,'zuivel','lact'],
['smeerk','Smeerkaas',240,11,6,19,0,'1 portie',20,'zuivel','lact'],
['chocop','Choco (chocoladepasta)',545,6,57,31,3,'1 eetlepel',20,'noten','noot lact'],
['confit','Confituur',245,0.4,60,0.1,1,'1 eetlepel',20,'noten',''],
['hagel','Hagelslag',450,6,66,18,5,'1 eetlepel',15,'noten',''],
['notenmix','Gemengde noten',610,18,15,53,7,'1 handje',25,'noten','noot magn'],
['melkch','Melkchocolade',540,7,57,31,2,'2 blokjes',20,'snack','lact'],
['chips','Chips',535,6,52,33,4,'1 handje',25,'snack',''],
['wafel','Suikerwafel',455,6,55,23,1.5,'1 wafel',55,'snack','glut lact ei','wafel|wafels'],
['ijsje','Roomijs',209,3.5,24,11,0.5,'1 bolletje',50,'snack','lact','bolletje|bolletjes'],
['peperk','Peperkoek',313,3.5,70,1.5,3,'1 snee',25,'snack','glut','snee|sneden'],
['soep','Groentesoep',36,1.2,5,1,1.2,'1 kom',250,'groente','']
];
CAT2.forEach(([id,name,kcal,p,c,f,vz,n,g,cat,tags,un])=>CAT.push({id,name,brand:'',kcal,p,c,f,vz,por:[{n,g}],code:'',side:cat==='saus',cat,un:un?un.split('|'):null,uw:un?g:0,st:1,tags:tags?tags.split(' '):[],isCat:true}));
/* kenmerken die in de oude lijst ontbraken: nodig om allergieën uit de quiz te respecteren */
Object.entries({lact:'geitenk burrata mozzvol mascarp cremefr kookroom slagroom gruyere bladerdeeg',glut:'pastawit bulgur gnocchi stokbrood bladerdeeg pizzadeeg paneermeel bier speculoos',noot:'pistache walnoot cashew pindas hazelnoot'}).forEach(([t,ids])=>ids.split(' ').forEach(id=>{const p=CAT.find(x=>x.id===id);if(p&&!p.tags.includes(t))p.tags.push(t)}));
/* smaakmakers schalen niet mee: een lepel saus blijft een lepel saus */
FIXED.push('sla','rucola','mosterd','sojasaus','citroen','limoen','knoflook','gember','balsamico','bouillon','boter','ketchup','fritessaus','looksaus','cocktails','tartaar','yoghurtdr','pesto','currypasta','chilisaus','teriyaki','sesam','parmezaan','tompuree','bloem','paneermeel');

const RECIPES=IDEEBOEK.trim().split(/\n\s*\n/).map(b=>{const L=b.split('\n'),[t,sf,min,mom]=L[1].split(' '),pak=c=>L.filter(x=>x[0]===c).map(x=>x.slice(2));
  return {name:L[0].slice(2),type:t==='s'?'snack':'maaltijd',moods:sf.split(','),min:+min,mom,ing:L[2].split(', ').map(x=>{const [id,g]=x.split(' ');return [id,+g]}),extra:pak('+').flatMap(x=>x.split('; ')),steps:pak('-'),tips:pak('>')}});

/* Korte namen zoals je ze zegt */
const KORT={brood:'brood',pasta:'volkoren pasta',pastawit:'pasta',rijst:'zilvervliesrijst',rijstwit:'rijst',aardappel:'aardappelen',zoeteaard:'zoete aardappel',kwark:'kwark',skyr:'skyr',griekse:'Griekse yoghurt',yoghurt:'yoghurt',cottage:'cottage cheese',kaas:'kaas',mozza:'mozzarella',mozzvol:'mozzarella',kip:'kip',kipdij:'kip',kalkoen:'kalkoen',ham:'hesp',gehakt:'gehakt',gehakthoh:'gehakt',tonijn:'tonijn',garnaal:'garnalen',spek:'spekjes',kikker:'kikkererwten',bonen:'kidneybonen',zwbonen:'zwarte bonen',linzen:'linzen',ei:'ei',pinda:'pindakaas',bessen:'blauwe bessen',tomblok:'tomatensaus',passata:'tomatensaus',kookroom:'roomsaus',room:'roomsaus',cremefr:'crème fraîche',mais:'maïs',erwten:'erwtjes',sperzie:'boontjes',gerzalm:'gerookte zalm',kruidenkaas:'kruidenkaas',peperroom:'pepersaus',salsa:'tomatensalsa',yoghurtdr:'yoghurtdressing',noedels:'noedels',quinoa:'quinoa',couscous:'couscous',bulgur:'bulgur',varkhaas:'varkenshaasje',biefstuk:'biefstuk',frieten:'frietjes',choco:'chocolade',champignon:'champignons',wortel:'wortel'};
const kort=id=>{if(KORT[id])return KORT[id];const p=CAT.find(x=>x.id===id);return KORT[id]=p?p.name.replace(/\s*\(.*?\)/g,'').toLowerCase():id};

/* Sjablonen: een gerecht uit je koelkast. Elk vak: [opties, gram, soort]
   soort 1 = moet in huis zijn, 0 = mag weg, 2 = moet erbij maar mag je ook nog kopen (de eerste optie die past).
   pas: welke opties van twee vakken samen lekker zijn, bv. {0:{kip:'kookroom pesto'}} geldt voor vak "bij". */
const PASTASAUS={kip:'kookroom room pesto passata tomblok cremefr',kipdij:'kookroom room pesto passata tomblok',kalkoen:'kookroom room pesto',gehakt:'tomblok passata',gehakthoh:'tomblok passata',zalm:'kookroom room cremefr pesto',gerzalm:'cremefr kookroom room',tonijn:'tomblok passata',garnaal:'passata tomblok kookroom room',ham:'kookroom room',spek:'kookroom room',linzen:'tomblok passata',kikker:'tomblok passata pesto',mozza:'pesto passata tomblok'};
const BORDSAUS={kip:'looksaus fritessaus kookroom pesto tzatziki',kipdij:'looksaus tzatziki fritessaus kookroom',kalkoen:'kookroom looksaus fritessaus',biefstuk:'peperroom fritessaus looksaus',varkhaas:'mosterd kookroom peperroom',zalm:'tzatziki cremefr tartaar kookroom',kabeljauw:'tartaar cremefr kookroom',vissticks:'tartaar fritessaus cocktails',worst:'mosterd fritessaus appelmoes',falafel:'tzatziki looksaus hummus',gehakt:'peperroom fritessaus ketchup',tempeh:'teriyaki',halloumi:'yoghurtdr tzatziki'};
const WRAPSAUS={kip:'looksaus hummus tzatziki yoghurtdr kruidenkaas salsa',kipdij:'looksaus tzatziki yoghurtdr',kalkoen:'kruidenkaas hummus yoghurtdr',ham:'kruidenkaas mosterd',tonijn:'yoghurtdr mayo',falafel:'tzatziki hummus looksaus',gehakt:'salsa looksaus',gerzalm:'kruidenkaas',tofu:'chilisaus',zwbonen:'salsa',halloumi:'tzatziki hummus',ei:'kruidenkaas mayo'};
const GR='tomaat komkommer paprika sla wortel spinazie';
const TEMPLATES=[
{t:'Pasta met {1} en {2} in {3}',type:'maaltijd',moods:'hartig warm na',mom:'d',min:20,vak:[['pastawit pasta gnocchi',75,1],[Object.keys(PASTASAUS).join(' '),110,1],['champignon spinazie broccoli courgette paprika prei erwten tomaat aubergine',100,1],['kookroom tomblok pesto',0,2],['parmezaan',10,0],['olie',5,0]],bij:[1,3],pas:PASTASAUS,extra:'look; peper en zout',
 s:['Kook de {0} gaar en houd een kopje kookwater apart.','Bak de {1} met wat look tot alles gaar en licht gekleurd is.','Voeg de {2} toe en bak 4 à 5 minuten mee.','Roer de {3} erdoor met een scheutje kookwater en laat 3 minuten zachtjes pruttelen.','Meng de pasta door de saus en proef of er nog peper of zout bij moet.']},
{t:'Roerbak van {1} en {2} met {3}',type:'maaltijd',moods:'hartig warm snel',mom:'d',min:18,vak:[['noedels rijstwit rijst',65,1],['kip kipdij garnaal tofu tempeh biefstuk ei',120,1],['broccoli paprika wortel paksoi peultjes tauge champignon sperzie courgette',120,1],['sojasaus teriyaki chilisaus',20,2],['cashew sesam',10,0],['olie',5,0]],extra:'look; gember',
 s:['Kook de {0} volgens de verpakking en giet af.','Verhit een beetje olie in een wok of grote pan en bak de {1} op een hoog vuur, met look en gember.','Voeg de {2} toe en roerbak 4 minuten. Het mag nog wat beet hebben.','Giet de {3} erbij en laat even inkoken tot alles glanst.','Meng met de {0} of serveer ze ernaast.']},
{t:'Curry met {1} en {2}',type:'maaltijd',moods:'hartig warm',mom:'d',min:25,vak:[['rijstwit rijst',60,1],['kip kipdij garnaal kikker tofu linzen kabeljauw',120,1],['paprika broccoli spinazie sperzie bloemkool wortel courgette erwten',120,1],['kokosmelk',80,2],['currypasta',15,2]],extra:'koriander; limoensap',
 s:['Kook de {0}.','Bak de currypasta een minuut in een diepe pan, tot het lekker ruikt.','Bak de {1} kort mee en giet de kokosmelk erbij.','Voeg de {2} toe en laat 8 à 10 minuten zachtjes pruttelen, tot alles gaar is.','Werk af met wat limoensap en serveer met de {0}.']},
{t:'{0} met {1}, {2} en {3}',type:'maaltijd',moods:'hartig warm na',mom:'d',min:30,vak:[[Object.keys(BORDSAUS).join(' '),130,1],['frieten krieltjes aardappel zoeteaard',0,1],['broccoli sperzie sla spinazie wortel bloemkool erwten courgette witloof tomaat',120,1],['looksaus kookroom mosterd',0,2],['olie boter',5,0]],bij:[0,3],pas:BORDSAUS,extra:'peper en zout; paprikapoeder',
 s:['Bak de {1} in de oven, de airfryer of de pan goudbruin, of kook ze gaar.','Kruid de {0} met peper, zout en wat paprikapoeder.','Bak de {0} op een middelhoog vuur tot hij mooi bruin en gaar is.','Maak intussen de {2} klaar.','Serveer alles samen met de {3}.']},
{t:'Wrap met {1}, {2} en {3}',type:'maaltijd',moods:'hartig snel',mom:'ld',min:12,vak:[['wrap pita',60,1],[Object.keys(WRAPSAUS).join(' '),90,1],[GR+' avocado mais',60,1],['looksaus hummus salsa',0,2],['sla rucola',20,0]],bij:[1,3],pas:WRAPSAUS,extra:'peper en zout',
 s:['Maak de {1} klaar: bak wat rauw is gaar en goed gekruid.','Warm de {0} kort op in een droge pan. Dan breekt hij niet.','Besmeer hem met de {3}.','Beleg met de {2} en de {1} en rol of vouw dicht.']},
{t:'Salade met {1}, {2} en {3}',type:'maaltijd',moods:'hartig licht snel',mom:'ld',min:12,vak:[['sla spinazie rucola',50,1],['tonijn kip ei mozza kikker linzen feta gerzalm geitenk halloumi',100,1],['tomaat komkommer paprika wortel avocado biet mais appel',100,1],['yoghurtdr balsamico pesto',0,2],['brood stokbrood pita',45,2],['walnoot olijven',10,0]],naam:{balsamico:'balsamicodressing'},erbij:{balsamico:['olie',10]},extra:'peper en zout',
 s:['Was de {0} en snijd de {2} in stukjes.','Maak de {1} klaar: bak of kook wat dat nodig heeft en laat even afkoelen.','Meng de {0} en de {2} met de {3}.','Leg de {1} erop en eet met het {4}.']},
{t:'Boterhammen met {1}, {2} en {3}',type:'maaltijd',moods:'hartig snel',mom:'ol',min:6,vak:[['brood stokbrood',70,1],['kaas ham ei tonijn kalkoen gerzalm mozza kip',50,1],['tomaat komkommer sla rucola augurk avocado',50,1],['mayo mosterd kruidenkaas',0,2]],bij:[1,3],pas:{kaas:'mosterd mayo',ham:'mosterd mayo kruidenkaas',ei:'mayo',tonijn:'mayo',kalkoen:'kruidenkaas mayo mosterd',gerzalm:'kruidenkaas',mozza:'pesto',kip:'mayo looksaus pesto'},extra:'peper',
 s:['Besmeer het {0} dun met de {3}.','Beleg met de {1} en de {2}.','Werk af met wat peper.']},
{t:'Omelet met {1} en {2}',type:'maaltijd',moods:'hartig warm snel',mom:'old',min:10,vak:[['ei',110,1],['spinazie champignon paprika tomaat courgette prei ui',100,1],['kaas feta ham geitenk mozza spek',25,1],['boter olie',5,0],['brood stokbrood',35,2]],extra:'peper en zout; bieslook',
 s:['Bak de {1} 4 minuten in de pan.','Klop de eieren los met peper en zout en giet ze erover.','Verdeel de {2} erover en laat op een zacht vuur stollen.','Vouw de omelet dubbel en eet hem met het {4}.']},
{t:'{0} met {1}, feta en citroen',type:'maaltijd',moods:'hartig licht',mom:'ld',min:20,vak:[['couscous bulgur quinoa',60,1],['paprika courgette tomaat komkommer aubergine wortel',150,1],['kikker kip kipdij linzen garnaal',90,1],['feta',40,2],['citroen',20,2],['olie',10,0]],extra:'munt of peterselie; komijn',
 s:['Laat de {0} garen zoals op de verpakking staat.','Snijd de {1} klein en bak of rooster wat je liever warm eet.','Warm de {2} op of bak gaar, met wat komijn.','Meng alles met citroensap en een beetje olie.','Verkruimel de feta erover en werk af met verse kruiden.']},
{t:'{0}soep met {1}',type:'maaltijd',moods:'hartig warm licht',mom:'ld',min:25,vak:[['tomblok pompoen broccoli courgette bloemkool wortel prei champignon',250,1],['linzen kikker ham kip spek feta',60,1],['ui',50,2],['bouillon',5,2],['brood stokbrood pita',70,2]],naam:{tomblok:'tomaten',champignon:'champignon'},extra:'peper en zout',
 s:['Fruit de ui 3 minuten in een kookpot.','Voeg de groenten in stukjes, de bouillon en 400 ml water toe en kook 15 minuten.','Mix de soep glad.','Warm de {1} mee op, of bak ze eerst gaar als dat nodig is, en schep ze in de soep.','Eet met het {4}.']},
{t:'Ovenschotel met {0}, {1} en kaas',type:'maaltijd',moods:'hartig warm',mom:'d',min:40,vak:[['kip ham gehakt spek zalm tonijn',110,1],['broccoli bloemkool prei courgette witloof spinazie',200,1],['aardappel krieltjes pastawit gnocchi',0,1],['kookroom room',50,2],['kaas mozza gruyere',30,1]],extra:'nootmuskaat; peper en zout',
 s:['Verwarm de oven voor op 200 °C.','Kook de {2} en de {1} bijna gaar en giet goed af.','Bak de {0} kort aan als dat nodig is.','Doe alles in een ovenschaal, giet de room met nootmuskaat, peper en zout erover en strooi de kaas erop.','Bak 20 minuten tot de kaas goudbruin is.']},
{t:'{0} met {1} en {2}',type:'snack',moods:'zoet licht snel',mom:'ot',min:3,vak:[['kwark skyr griekse yoghurt',0,1],['framboos bessen aardbei banaan appel mango kiwi peer ananas',90,1],['granola amandel walnoot pistache honing speculoos lijnzaad',12,2]],
 s:['Schep de {0} in een kommetje.','Leg de {1} erop, in stukjes.','Werk af met de {2}.']},
{t:'Boterham met pindakaas en {2}',type:'snack',moods:'zoet snel voor',mom:'ot',min:3,vak:[['brood',35,1],['pinda',15,1],['banaan appel aardbei',60,1]],
 s:['Rooster het brood als je het graag knapperig hebt.','Smeer de pindakaas erop en leg er plakjes {2} op.']},
{t:'Rijstwafels met {1} en {2}',type:'snack',moods:'hartig licht snel',mom:'t',min:4,vak:[['rijstwafel',16,1],['cottage kruidenkaas hummus avocado',35,1],['tomaat komkommer radijs',60,1]],extra:'peper',
 s:['Besmeer de rijstwafels met de {1}.','Leg er plakjes {2} op en werk af met peper.']},
{t:'{0} om te dippen in {1}',type:'snack',moods:'hartig licht snel',mom:'t',min:4,vak:[['paprika komkommer wortel selder radijs',150,1],['hummus tzatziki kruidenkaas cottage',40,1]],
 s:['Snijd de {0} in staafjes.','Schep de {1} in een kommetje en dip.']},
{t:'{0} met {1}',type:'snack',moods:'zoet snel',mom:'t',min:2,vak:[['appel banaan peer druiven',0,1],['amandel walnoot pinda kaas',15,1]],pas:{appel:'amandel walnoot pinda kaas',banaan:'pinda walnoot',peer:'walnoot kaas',druiven:'kaas amandel'},bij:[0,1],
 s:['Snijd de {0} in stukjes.','Eet ze samen met de {1}.']},
{t:'Smoothie met {0} en {1}',type:'snack',moods:'zoet licht snel na',mom:'ot',min:4,vak:[['banaan mango',80,1],['bessen framboos aardbei ananas spinazie',75,1],['skyr kwark yoghurt',100,1],['melk',150,1]],
 s:['Doe alles in de blender.','Mix een minuut tot hij glad is. Te dik? Voeg wat melk of water toe.']},
{t:'Havermout met {1}, {2} en {3}',type:'maaltijd',moods:'zoet warm snel',mom:'o',min:8,vak:[['havermout',50,1],['melk',200,1],['banaan appel bessen framboos aardbei peer',80,1],['walnoot amandel pinda honing chia',10,1]],t2:'Havermout met {2} en {3}',extra:'kaneel; snufje zout',
 s:['Breng de melk met de havermout en een snufje zout zacht aan de kook.','Roer 4 à 5 minuten tot hij romig is.','Schep in een kom met de {2}, de {3} en wat kaneel.']}
];
/* Wat niet samengaat */
const NOGO=[['pinda','tomaat'],['pinda','komkommer'],['tonijn','avocado'],['tonijn','appel'],['tonijn','biet'],['kikker','appel'],['kip','biet'],['ei','appel'],['mozza','biet'],['mozza','appel'],['mozza','wortel'],['mozza','mais'],['geitenk','mais'],['geitenk','komkommer'],['gerzalm','mais'],['gerzalm','paprika'],['gerzalm','erwten'],['tonijn','broccoli'],['tonijn','prei'],['tonijn','witloof'],['tonijn','pesto'],['ei','paksoi'],['kikker','prei'],['feta','sojasaus'],['speculoos','ananas'],['speculoos','mango'],['speculoos','kiwi'],['zalm','kaas'],['kaas','avocado'],['tomaat','worst'],['zoeteaard','vissticks'],['zoeteaard','worst'],['mosterd','sla'],['tzatziki','radijs'],['tzatziki','selder']];
