/* Basisgegevens. Voedingswaarden per 100 g (of 100 ml): afgeronde gemiddelden van gangbare producten.
   Barcodes die met 87104000 beginnen zijn voorbeeldcodes om de scanner uit te proberen.
   un = eenheid [enkelvoud, meervoud] met uw = gewicht per stuk en st = kleinste stap (1 of 0,5 stuk).
   tags: dieet/allergie (lact glut noot vis ei vlees) en voedingsstoffen (ijzer omega3 magn b6 complex antiox vitc). */
const CATS=[['fruit','Fruit'],['groente','Groente'],['zuivel','Zuivel & eieren'],['eiwit','Vlees, vis & vega'],['granen','Brood, granen & aardappelen'],['noten','Noten, zaden & smeersels'],['snack','Snacks & zoet'],['saus','Sauzen & oliën'],['drank','Dranken'],['overig','Overig']];
const CAT=[
// id, naam, kcal, eiwit, koolh, vet, vezels, portie, gram, barcode, bijgerecht, categorie, eenheid, stap, tags
['havermout','Havermout',372,13,60,7,10,'1 portie',40,'',0,'granen','',0,'glut magn complex'],
['brood','Volkorenbrood',230,10,40,3,7,'1 snee',35,'8710400000013',0,'granen','snee|sneden',1,'glut complex magn'],
['wrap','Volkoren wrap',300,9,48,7,6,'1 wrap',60,'8710400000075',1,'granen','wrap|wraps',1,'glut complex'],
['rijstwafel','Rijstwafel',380,8,80,3,3,'1 rijstwafel',8,'8710400000129',1,'granen','rijstwafel|rijstwafels',1,''],
['pasta','Volkoren pasta (droog)',350,13,65,2.5,8,'1 portie',75,'',1,'granen','',0,'glut complex magn'],
['rijst','Zilvervliesrijst (droog)',355,8,74,2.5,3.5,'1 portie',70,'',1,'granen','',0,'complex magn'],
['quinoa','Quinoa (droog)',368,14,64,6,7,'1 portie',65,'',1,'granen','',0,'complex ijzer magn'],
['aardappel','Aardappelen',77,2,16,0.1,2,'1 portie',250,'',1,'granen','',0,'complex vitc'],
['zoeteaard','Zoete aardappel',86,1.6,20,0.1,3,'1 portie',250,'',1,'granen','',0,'complex antiox'],
['granola','Granola',450,9,62,17,7,'1 portie',40,'8710400000154',1,'granen','',0,'glut noot'],
['kwark','Magere kwark',59,10.5,3.8,0.2,0,'1 bakje',200,'8710400000020',0,'zuivel','',0,'lact'],
['skyr','Skyr naturel',63,11,4,0.2,0,'1 potje',150,'',0,'zuivel','',0,'lact'],
['griekse','Griekse yoghurt 10%',121,6,3.5,10,0,'1 schaaltje',150,'8710400000037',0,'zuivel','',0,'lact'],
['melk','Halfvolle melk',46,3.5,4.7,1.5,0,'1 glas',200,'8710400000044',0,'zuivel','',0,'lact'],
['ei','Ei',140,12.5,0.5,9.8,0,'1 ei',55,'',0,'zuivel','ei|eieren',1,'ei b6'],
['cottage','Cottage cheese',98,11,3.4,4.3,0,'1 portie',100,'8710400000082',0,'zuivel','',0,'lact'],
['kaas','Jonge kaas 48+',356,25,0,28,0,'1 plak',20,'8710400000099',1,'zuivel','plak|plakken',1,'lact'],
['mozza','Mozzarella light',165,19,1,9,0,'1 bol',125,'',1,'zuivel','bol|bollen',0.5,'lact'],
['kip','Kipfilet',110,23,0,1.5,0,'1 portie',125,'',0,'eiwit','',0,'vlees b6'],
['ham','Hesp (gekookte ham)',110,19,1,3,0,'1 sneetje',20,'',1,'eiwit','sneetje|sneetjes',1,'vlees'],
['gehakt','Rundergehakt mager',170,20,0,10,0,'1 portie',100,'',0,'eiwit','',0,'vlees ijzer'],
['zalm','Zalm',200,20,0,13,0,'1 moot',125,'',0,'eiwit','moot|moten',1,'vis omega3 b6'],
['tonijn','Tonijn in water (uitgelekt)',110,25,0,1,0,'1 blikje',112,'8710400000068',0,'eiwit','blikje|blikjes',0.5,'vis omega3'],
['tofu','Tofu',125,13,2,7,1,'1 portie',125,'',0,'eiwit','',0,'ijzer magn'],
['kikker','Kikkererwten (blik, uitgelekt)',120,7,16,2.5,5,'half blik',120,'',1,'eiwit','',0,'ijzer complex magn'],
['bonen','Kidneybonen (blik, uitgelekt)',100,7,14,0.5,6,'half blik',125,'',1,'eiwit','',0,'ijzer complex'],
['linzen','Linzen (gekookt)',116,9,20,0.4,8,'1 portie',150,'',1,'eiwit','',0,'ijzer complex magn'],
['banaan','Banaan',89,1.1,20,0.3,2.6,'1 banaan',120,'',0,'fruit','banaan|bananen',0.5,'b6 magn'],
['appel','Appel',52,0.3,12,0.2,2.4,'1 appel',150,'',0,'fruit','appel|appels',0.5,'antiox'],
['sinaas','Sinaasappel',47,0.9,12,0.1,2.4,'1 sinaasappel',150,'',0,'fruit','sinaasappel|sinaasappels',1,'vitc'],
['bessen','Blauwe bessen',57,0.7,12,0.3,2.4,'1 handje',75,'',0,'fruit','',0,'antiox'],
['framboos','Frambozen',52,1.2,12,0.7,6.5,'1 handje',75,'',0,'fruit','',0,'antiox vitc'],
['aardbei','Aardbeien',32,0.7,7.7,0.3,2,'1 schaaltje',125,'',0,'fruit','',0,'antiox vitc'],
['broccoli','Broccoli',34,2.8,4.5,0.4,3,'1 portie',150,'',1,'groente','',0,'vitc antiox'],
['spinazie','Spinazie',23,2.9,3.6,0.4,2.2,'1 portie',100,'',1,'groente','',0,'ijzer magn'],
['paprika','Paprika',31,1,6,0.3,2,'1 paprika',150,'',0,'groente','paprika|paprika\'s',0.5,'vitc antiox'],
['tomaat','Tomaat',18,0.9,3.9,0.2,1.2,'1 tomaat',100,'',0,'groente','tomaat|tomaten',1,'antiox vitc'],
['komkommer','Komkommer',12,0.6,2,0.1,0.7,'halve komkommer',150,'',0,'groente','',0,''],
['wortel','Wortelen',41,0.9,10,0.2,2.8,'1 portie',100,'',0,'groente','',0,'antiox'],
['champignon','Champignons',22,3.1,3.3,0.3,1,'1 portie',100,'',1,'groente','',0,''],
['sla','Sla',15,1.3,2,0.2,1.3,'1 portie',50,'',1,'groente','',0,''],
['avocado','Avocado',160,2,9,15,6.7,'1 avocado',140,'',1,'groente','avocado|avocado\'s',0.5,'magn'],
['pinda','Pindakaas',600,25,13,48,6,'1 eetlepel',15,'8710400000051',1,'noten','',0,'noot magn'],
['amandel','Amandelen',610,21,7,52,12,'1 handje',25,'8710400000112',0,'noten','',0,'noot magn'],
['hummus','Hummus',280,7,12,22,6,'2 eetlepels',30,'8710400000105',1,'saus','',0,'ijzer'],
['olie','Olijfolie',884,0,0,100,0,'1 eetlepel',10,'',1,'saus','',0,''],
['mayo','Mayonaise',680,1,3,75,0,'1 eetlepel',15,'8710400000167',1,'saus','',0,'ei'],
['honing','Honing',304,0.3,82,0,0,'1 theelepel',10,'',1,'saus','',0,''],
['choco','Pure chocolade 70%',580,8,34,43,11,'2 blokjes',20,'8710400000136',0,'snack','',0,'magn ijzer'],
['speculoos','Speculoos',484,5.6,72,19,1.7,'1 koekje',7.5,'',0,'snack','koekje|koekjes',1,'glut'],
['reep','Proteïnereep',360,33,35,11,8,'1 reep',55,'8710400000143',0,'snack','reep|repen',1,'lact glut'],
['ui','Ui',40,1.1,9,0.1,1.7,'1 ui',100,'',1,'groente','ui|uien',0.5,''],
['rodeui','Rode ui',40,1.1,9,0.1,1.7,'1 rode ui',100,'',1,'groente','rode ui|rode uien',0.5,''],
['knoflook','Knoflook',149,6.4,33,0.5,2.1,'1 teentje',5,'',1,'groente','teentje|teentjes',1,''],
['citroen','Citroen',29,1.1,9,0.3,2.8,'1 citroen',100,'',1,'fruit','citroen|citroenen',0.5,'vitc'],
['courgette','Courgette',17,1.2,3.1,0.3,1,'1 courgette',250,'',1,'groente','courgette|courgettes',0.5,''],
['prei','Prei',31,1.5,7,0.3,1.8,'1 prei',150,'',1,'groente','prei|preien',0.5,''],
['erwten','Erwten (diepvries)',81,5.4,14,0.4,5.1,'1 portie',100,'',1,'groente','',0,''],
['mais','Maïs (blik, uitgelekt)',80,2.5,15,1.2,2.5,'1 portie',100,'',1,'groente','',0,''],
['tomblok','Tomatenblokjes (blik)',24,1.2,4,0.2,1,'1 blik',400,'',1,'groente','',0,''],
['passata','Passata',30,1.3,5,0.2,1.2,'1 portie',100,'',1,'saus','',0,''],
['boter','Boter',740,0.6,0.6,82,0,'1 eetlepel',15,'',1,'saus','',0,'lact'],
['room','Kookroom light',150,3,4,13,0,'1 eetlepel',15,'',1,'zuivel','',0,'lact'],
['yoghurt','Magere yoghurt',40,4,5,0.1,0,'1 schaaltje',150,'',0,'zuivel','',0,'lact'],
['parmezaan','Parmezaan',392,35,0,28,0,'1 eetlepel',10,'',1,'zuivel','',0,'lact'],
['feta','Feta',264,14,4,21,0,'1 portie',30,'',1,'zuivel','',0,'lact'],
['ricotta','Ricotta',150,8,3,11,0,'1 portie',50,'',1,'zuivel','',0,'lact'],
['bloem','Bloem',350,10,72,1.2,3,'1 eetlepel',10,'',1,'granen','',0,'glut'],
['couscous','Couscous (droog)',360,12,72,1.5,5,'1 portie',70,'',1,'granen','',0,'glut'],
['noedels','Noedels (droog)',360,12,72,2,3,'1 portie',75,'',1,'granen','',0,'glut'],
['suiker','Suiker',400,0,100,0,0,'1 theelepel',5,'',1,'snack','',0,''],
['bouillon','Bouillon',220,10,20,12,0,'1 blokje',10,'',1,'saus','blokje|blokjes',1,''],
['kokosmelk','Kokosmelk',190,1.6,3,19,0,'1 portie',100,'',1,'saus','',0,''],
['sojasaus','Sojasaus',53,8,5,0.1,0.8,'1 eetlepel',15,'',1,'saus','',0,'glut'],
['pesto','Pesto',450,5,6,45,1,'1 eetlepel',15,'',1,'saus','',0,'noot lact'],
['chia','Chiazaad',490,17,8,31,34,'1 eetlepel',12,'',1,'noten','',0,''],
['garnaal','Garnalen',80,18,0.5,0.8,0,'1 portie',100,'',0,'eiwit','',0,'vis'],
['kalkoen','Kalkoenfilet',105,24,0,1,0,'1 portie',125,'',0,'eiwit','',0,'vlees'],
['spek','Spekblokjes',300,15,0,27,0,'1 portie',50,'',0,'eiwit','',0,'vlees'],
].map(([id,name,kcal,p,c,f,vz,pl,pg,code,side,cat,un,st,tags])=>({id,name,brand:'',kcal,p,c,f,vz,por:[{n:pl,g:pg}],code,side:!!side,cat,un:un?un.split('|'):null,uw:un?pg:0,st:st||1,tags:tags?tags.split(' '):[],isCat:true}));

/* Recepten: [naam, soort, sfeer, minuten, ingrediënten (id, gram)] */
const RECIPES=[
['Kwark met frambozen en granola','snack','zoet licht snel',3,[['kwark',200],['framboos',100],['granola',25]]],
['Skyr met blauwe bessen en honing','snack','zoet licht snel',3,[['skyr',150],['bessen',75],['honing',10]]],
['Griekse yoghurt met aardbeien','snack','zoet licht snel',3,[['griekse',150],['aardbei',125]]],
['Kwark met speculoos en appel','snack','zoet snel',3,[['kwark',150],['speculoos',15],['appel',75]]],
['Appel met pindakaas','snack','zoet snel',2,[['appel',150],['pinda',15]]],
['Rijstwafels met pindakaas en banaan','snack','zoet snel',3,[['rijstwafel',16],['pinda',15],['banaan',60]]],
['Pure chocolade met amandelen','snack','zoet snel',1,[['choco',20],['amandel',15]]],
['Proteïnereep met sinaasappel','snack','zoet snel',1,[['reep',55],['sinaas',150]]],
['Paprikareepjes met hummus','snack','hartig licht snel',3,[['paprika',150],['hummus',40]]],
['Wortel en komkommer met hummus','snack','hartig licht snel',4,[['wortel',100],['komkommer',100],['hummus',40]]],
['Cottage cheese met komkommer en tomaat','snack','hartig licht snel',3,[['cottage',150],['komkommer',100],['tomaat',100]]],
['Rijstwafels met cottage cheese en tomaat','snack','hartig licht snel',3,[['rijstwafel',16],['cottage',75],['tomaat',100]]],
['Gekookte eieren met tomaat','snack','hartig snel',10,[['ei',110],['tomaat',100]]],
['Overnight oats met banaan','maaltijd','zoet snel',5,[['havermout',40],['melk',150],['banaan',60],['kwark',100]]],
['Warme havermout met appel','maaltijd','zoet warm snel',10,[['havermout',50],['melk',200],['appel',75]]],
['Boterhammen met kaas en tomaat','maaltijd','hartig snel',5,[['brood',70],['kaas',40],['tomaat',100]]],
['Boterhammen met ei en sla','maaltijd','hartig snel',10,[['brood',70],['ei',110],['sla',20]]],
['Boterhammen met hesp en komkommer','maaltijd','hartig snel',5,[['brood',70],['ham',40],['komkommer',75]]],
['Omelet met spinazie en champignons','maaltijd','hartig warm snel',10,[['ei',110],['spinazie',100],['champignon',100],['olie',5]]],
['Wrap met kip, paprika en hummus','maaltijd','hartig snel',10,[['wrap',60],['kip',100],['paprika',75],['hummus',30]]],
['Tonijnsalade met kikkererwten','maaltijd','hartig licht snel',10,[['tonijn',112],['kikker',120],['tomaat',100],['komkommer',100],['olie',5]]],
['Caprese met mozzarella en sla','maaltijd','hartig licht snel',5,[['mozza',125],['tomaat',200],['sla',50],['olie',5]]],
['Linzensalade met tomaat en komkommer','maaltijd','hartig licht',10,[['linzen',150],['tomaat',100],['komkommer',100],['olie',5]]],
['Quinoabowl met kikkererwten en avocado','maaltijd','hartig licht',20,[['quinoa',60],['kikker',120],['avocado',70],['spinazie',50]]],
['Zalm met broccoli en zilvervliesrijst','maaltijd','hartig warm',25,[['zalm',125],['broccoli',150],['rijst',60]]],
['Kip met zoete aardappel en broccoli','maaltijd','hartig warm',30,[['kip',125],['zoeteaard',200],['broccoli',150],['olie',5]]],
['Tofu-roerbak met broccoli en rijst','maaltijd','hartig warm',20,[['tofu',150],['broccoli',150],['rijst',60],['olie',5]]],
['Volkoren pasta met gehakt en tomatensaus','maaltijd','hartig warm',25,[['pasta',75],['gehakt',100],['tomaat',200],['spinazie',50]]],
['Chili met bonen en rijst','maaltijd','hartig warm',30,[['gehakt',100],['bonen',125],['paprika',100],['rijst',60]]]
].map(([name,type,moods,min,ing])=>({name,type,moods:moods.split(' '),min,ing}));

/* Sjablonen voor "maak het met wat je in huis hebt": alleen combinaties die bij elkaar passen.
   Elk vak: [rol, opties, gram (optioneel), verplicht?]. Vaste kleine hoeveelheden (olie, honing) schalen niet mee. */
const TEMPLATES=[
{t:'{0} met {1}{2? en }',type:'snack',moods:'zoet licht snel',slots:[['basis',['kwark','skyr','griekse','cottage'],null,1],['fruit',['framboos','bessen','aardbei','banaan','appel'],null,1],['crunch',['granola','amandel','honing'],null,0]]},
{t:'Boterhammen met {1}{2? en }',type:'maaltijd',moods:'hartig snel',slots:[['brood',['brood'],70,1],['beleg',['kaas','ham','ei','hummus','cottage','avocado','tonijn','mozza'],null,1],['groente',['tomaat','komkommer','sla','paprika'],75,0]]},
{t:'Boterham met pindakaas en {2}',type:'snack',moods:'zoet snel',slots:[['brood',['brood'],35,1],['beleg',['pinda'],15,1],['fruit',['banaan','appel'],60,1]]},
{t:'Rijstwafels met {1}{2? en }',type:'snack',moods:'hartig licht snel',slots:[['brood',['rijstwafel'],16,1],['beleg',['cottage','kaas','ham','hummus','avocado'],null,1],['groente',['tomaat','komkommer'],75,0]]},
{t:'Wrap met {1}{2? en }{3? en }',type:'maaltijd',moods:'hartig snel',slots:[['brood',['wrap'],60,1],['eiwit',['kip','tonijn','ei','tofu','ham','kikker'],null,1],['groente',['paprika','sla','tomaat','komkommer','spinazie','wortel'],75,1],['dip',['hummus','avocado','cottage'],30,0]]},
{t:'Omelet met {1}{2? en }',type:'maaltijd',moods:'hartig warm snel',slots:[['ei',['ei'],110,1],['groente',['spinazie','champignon','paprika','tomaat','broccoli'],100,1],['kaas',['kaas','mozza'],20,0],['vet',['olie'],5,0]]},
{t:'{0} met {1} en {2}',type:'maaltijd',moods:'hartig warm',slots:[['eiwit',['kip','zalm','gehakt','tofu'],null,1],['groente',['broccoli','spinazie','paprika','champignon','wortel'],150,1],['zetmeel',['rijst','pasta','aardappel','zoeteaard','quinoa'],null,1],['vet',['olie'],5,0]]},
{t:'Salade met {1}{2? en }',type:'maaltijd',moods:'hartig licht',slots:[['basis',['sla','spinazie'],50,1],['eiwit',['tonijn','kip','ei','mozza','kikker','linzen'],null,1],['groente',['tomaat','komkommer','paprika','wortel','avocado'],100,1],['vet',['olie'],5,0]]},
{t:'{0} met {1}',type:'snack',moods:'zoet snel',slots:[['fruit',['appel','banaan','sinaas','bessen','framboos','aardbei'],null,1],['noten',['amandel','pinda'],15,1]]},
{t:'{0} met {1}',type:'snack',moods:'hartig licht snel',slots:[['groente',['paprika','komkommer','wortel'],150,1],['dip',['hummus','cottage'],40,1]]},
{t:'Havermout met {1} en {2}',type:'maaltijd',moods:'zoet warm snel',slots:[['granen',['havermout'],45,1],['melk',['melk','skyr','kwark'],null,1],['fruit',['banaan','appel','bessen','framboos','aardbei'],null,1]]}
];
const FIXED=['olie','honing','mayo'];
/* Wat niet samengaat in een sjabloon */
const NOGO=[['pinda','tomaat'],['pinda','komkommer'],['honing','cottage'],['tonijn','avocado'],['zalm','pasta']];

const SLOTS=[['o','Ontbijt'],['l','Lunch'],['d','Diner'],['t','Tussendoor']];
const DAYS=['zo','ma','di','wo','do','vr','za'];
const DAYL=['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
const MON=['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
const MONL=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const ACTS=[[1.2,'Weinig beweging (zittend werk)'],[1.375,'Licht actief (1–3× per week sporten)'],[1.55,'Gemiddeld actief (3–5× per week)'],[1.725,'Zeer actief (6–7× per week)']];
const DOELEN=[['afvallen','Afvallen'],['recomp','Body recompositie'],['houden','Op gewicht blijven'],['aankomen','Aankomen / spieren opbouwen']];
const PRESETS=[['Gebalanceerd',25,45,30],['Eiwitrijk',30,40,30],['Recompositie',35,35,30],['Minder koolhydraten',30,30,40]];
const MEASURES=[['w','Gewicht','kg'],['vet','Vetpercentage','%'],['taille','Taille','cm'],['heup','Heup','cm'],['borst','Borst','cm'],['buik','Buik','cm'],['armL','Bovenarm links','cm'],['armR','Bovenarm rechts','cm'],['dijL','Dij links','cm'],['dijR','Dij rechts','cm']];
const VIEWS=[['overzicht','Overzicht'],['w','Gewicht'],['vet','Vetpercentage'],['taille','Taille'],['heup','Heup'],['borst','Borst'],['buik','Buik'],['armen','Armen'],['dijen','Dijen'],['cyclus','Cyclus']];
const DEF={train:{on:false,days:[],extra:250},kcal:2000,pp:25,pc:45,pf:30,vz:30,doel:'afvallen',sex:'v',age:35,h:168,w:70,act:1.375,streef:'',cyc:{on:false,len:28,plen:5},quiz:null};

/* Cyclus: wat je lichaam in elke fase kan gebruiken (algemene informatie, geen medisch advies) */
const PHASES={
 men:{n:'Menstruatie',kleur:'var(--men)',kort:'Rust en aanvullen',
  need:['IJzer: mager rood vlees, linzen, kikkererwten, spinazie (samen met vitamine C, zoals paprika of sinaasappel, neemt je lichaam het beter op)','Omega-3 tegen krampen: zalm of tonijn','Warme, voedzame maaltijden en genoeg water'],
  avoid:['Veel zout (meer vocht vasthouden)','Alcohol en veel koffie (kunnen krampen en een opgeblazen gevoel erger maken)'],
  tip:'Je energie is vaak lager: rustiger bewegen zoals wandelen of yoga is prima.',tags:['ijzer','omega3','vitc']},
 fol:{n:'Folliculaire fase',kleur:'var(--fol)',kort:'Energie stijgt',
  need:['Je lichaam gaat nu goed om met koolhydraten: volkoren granen en fruit passen goed','Vezels en gefermenteerde zuivel (yoghurt, skyr, kwark)','Genoeg eiwit: goed moment om spieren op te bouwen'],
  avoid:['Niets speciaals: sterk bewerkte snacks blijven het best beperkt'],
  tip:'Energie en motivatie stijgen: een goed moment voor zwaardere trainingen en nieuwe gewoontes.',tags:['complex','antiox']},
 ov:{n:'Eisprong',kleur:'var(--ov)',kort:'Licht en fris',
  need:['Lichte, verse maaltijden met veel groente','Antioxidanten: bessen, paprika, tomaat, broccoli','Vezels en voldoende eiwit'],
  avoid:['Veel suiker en alcohol'],
  tip:'Vaak je sterkste dagen. Je hebt soms iets minder trek.',tags:['antiox','vitc']},
 lut:{n:'Luteale fase',kleur:'var(--lut)',kort:'Iets meer nodig',
  need:['Je verbruik ligt iets hoger (ongeveer 100–300 kcal per dag): een extra eiwitrijke snack mag','Magnesium tegen trek en spanning: pure chocolade 70%, noten, havermout, banaan','Complexe koolhydraten voor een stabiele bloedsuiker: havermout, volkoren brood, zoete aardappel','Vitamine B6: banaan, kip, zalm'],
  avoid:['Veel zout en snelle suikers (vocht vasthouden, schommelende trek)','Veel koffie en alcohol, zeker vlak voor je menstruatie'],
  tip:'Meer trek is normaal in deze fase. Plan een snack in, dan blijft het binnen je budget.',tags:['magn','complex','b6']}
};

/* Korte quiz over je eetgewoontes */
const QUIZ=[
 {k:'meals',q:'Hoeveel keer eet je meestal per dag?',o:[['2','2 maaltijden'],['3','3 maaltijden'],['3s','3 maaltijden en 1–2 snacks'],['klein','Veel kleine eetmomenten']]},
 {k:'ontbijt',q:'Ontbijt je?',o:[['altijd','Altijd'],['soms','Soms'],['nooit','Bijna nooit']]},
 {k:'trek',q:'Wanneer heb je de meeste trek of zin in snacks?',o:[['ochtend','In de ochtend'],['middag','In de namiddag'],['avond','\'s Avonds'],['laat','Laat op de avond']]},
 {k:'smaak',q:'Ben je eerder zoet of hartig?',o:[['zoet','Zoet'],['hartig','Hartig'],['beide','Allebei']]},
 {k:'dieet',q:'Hoe eet je?',o:[['alles','Ik eet alles'],['vega','Vegetarisch'],['pesco','Vegetarisch met vis'],['vegan','Veganistisch']]},
 {k:'niet',q:'Wat eet of verdraag je niet?',multi:1,o:[['lact','Lactose / zuivel'],['glut','Gluten'],['noot','Noten'],['vis','Vis'],['ei','Ei'],['geen','Niets daarvan']]},
 {k:'tijd',q:'Hoeveel tijd heb je op een weekdag om te koken?',o:[['15','Minder dan 15 minuten'],['30','15 tot 30 minuten'],['60','Meer dan 30 minuten']]},
 {k:'meer',q:'Wanneer eet je vaak meer dan je wilde?',multi:1,o:[['stress','Bij stress'],['verveling','Uit verveling'],['weekend','In het weekend'],['sociaal','Met vrienden of familie'],['moe','Als ik moe ben'],['nooit','Bijna nooit']]},
 {k:'sport',q:'Hoe vaak beweeg of sport je per week?',o:[['0','Bijna nooit'],['2','1–2 keer'],['4','3–4 keer'],['5','5 keer of meer']]},
 {k:'moeilijk',q:'Wat vind je het moeilijkst?',multi:1,o:[['eiwit','Genoeg eiwit eten'],['groente','Genoeg groente en vezels'],['snoep','Niet te veel snoepen'],['porties','Mijn porties'],['regelmaat','Regelmatig eten']]}
];

/* voorbeeldrecepten: worden één keer in je receptenboek gezet */
const EXR=[
{
"id": "ex1",
"name": "Overnight oats met frambozen",
"cat": "o",
"por": 1,
"time": 5,
"tags": [
"Meal prep"
],
"ing": "45 g havermout\n150 ml halfvolle melk\n100 g magere kwark\n75 g frambozen\n1 tl honing\n1 el chiazaad",
"tools": "Bokaal of potje met deksel\nLepel",
"steps": "Doe de havermout en het chiazaad in de bokaal.\nRoer de melk en de kwark erdoor tot alles goed gemengd is.\nLeg de frambozen erop en schenk de honing erover.\nSluit de bokaal en zet hem minstens 4 uur of een nacht in de koelkast.\nRoer 's ochtends even door. Te dik? Voeg een scheutje melk toe."
},
{
"id": "ex2",
"name": "Wrap met kip, hummus en paprika",
"cat": "l",
"por": 2,
"time": 15,
"tags": [],
"ing": "2 volkoren wraps\n200 g kipfilet\n4 el hummus\n1 paprika\n50 g sla\n1 tl olijfolie\npeper en zout",
"tools": "Koekenpan\nSnijplank en mes",
"steps": "Snijd de kipfilet in reepjes en kruid met peper en zout.\nVerhit de olijfolie in de pan en bak de kip in 6 à 8 minuten gaar.\nSnijd de paprika in dunne reepjes.\nVerwarm de wraps kort in een droge pan.\nBesmeer elke wrap met 2 eetlepels hummus.\nVerdeel de sla, de paprika en de kip erover, rol op en snijd schuin door."
},
{
"id": "ex3",
"name": "Zalm met zoete aardappel en broccoli",
"cat": "d",
"por": 2,
"time": 30,
"tags": [
"Ovenschotel"
],
"ing": "2 moten zalm\n400 g zoete aardappel\n300 g broccoli\n1 el olijfolie\n1 teentje knoflook\n½ citroen\npeper en zout",
"tools": "Oven\nBakplaat met bakpapier\nKookpot",
"steps": "Verwarm de oven voor op 200 °C.\nSchil de zoete aardappel en snijd hem in blokjes van 2 cm.\nMeng de blokjes met de helft van de olijfolie, peper en zout en spreid ze op de bakplaat. Bak 15 minuten.\nLeg de zalm erbij, besprenkel met de rest van de olie, de geperste knoflook en wat citroensap. Bak nog 12 minuten.\nKook intussen de broccoli 5 minuten in water met een snufje zout.\nVerdeel alles over twee borden en leg er een partje citroen bij."
},
{
"id": "ex4",
"name": "Skyr met blauwe bessen en amandelen",
"cat": "t",
"por": 1,
"time": 3,
"tags": [],
"ing": "150 g skyr naturel\n75 g blauwe bessen\n15 g amandelen",
"tools": "Kommetje",
"steps": "Schep de skyr in een kommetje.\nLeg de blauwe bessen erop.\nHak de amandelen grof en strooi ze erover."
}
];
