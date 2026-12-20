/* Basisgegevens. Voedingswaarden per 100 g (of 100 ml), afgeronde gemiddelden van gangbare producten.
   De barcodes die met 87104000 beginnen zijn voorbeeldcodes om de scanner uit te proberen. */
const CAT=[
['havermout','Havermout',372,13,60,7,10,'1 portie',40,'',0],
['brood','Volkorenbrood',230,10,40,3,7,'1 snee',35,'8710400000013',0],
['kwark','Magere kwark',59,10.5,3.8,0.2,0,'1 bakje',150,'8710400000020',0],
['griekse','Griekse yoghurt 10%',121,6,3.5,10,0,'1 schaaltje',150,'8710400000037',0],
['melk','Halfvolle melk',46,3.5,4.7,1.5,0,'1 glas',200,'8710400000044',0],
['ei','Ei',140,12.5,0.5,9.8,0,'1 ei',55,'',0],
['banaan','Banaan',89,1.1,20,0.3,2.6,'1 stuk',120,'',0],
['appel','Appel',52,0.3,12,0.2,2.4,'1 stuk',150,'',0],
['bessen','Blauwe bessen',57,0.7,12,0.3,2.4,'1 handje',75,'',0],
['sinaas','Sinaasappel',47,0.9,12,0.1,2.4,'1 stuk',150,'',0],
['pinda','Pindakaas',600,25,13,48,6,'1 eetlepel',15,'8710400000051',1],
['kip','Kipfilet',110,23,0,1.5,0,'1 filet',150,'',0],
['zalm','Zalm',200,20,0,13,0,'1 moot',125,'',0],
['gehakt','Rundergehakt mager',170,20,0,10,0,'1 portie',100,'',0],
['tofu','Tofu',125,13,2,7,1,'1 portie',100,'',0],
['tonijn','Tonijn in water',110,25,0,1,0,'1 blikje',120,'8710400000068',0],
['pasta','Volkoren pasta (droog)',350,13,65,2.5,8,'1 portie',75,'',1],
['rijst','Zilvervliesrijst (droog)',355,8,74,2.5,3.5,'1 portie',75,'',1],
['aardappel','Aardappelen',77,2,16,0.1,2,'1 portie',250,'',1],
['wrap','Volkoren wrap',300,9,48,7,6,'1 wrap',60,'8710400000075',1],
['broccoli','Broccoli',34,2.8,4.5,0.4,3,'1 portie',150,'',1],
['paprika','Paprika',31,1,6,0.3,2,'1 stuk',150,'',0],
['komkommer','Komkommer',12,0.6,2,0.1,0.7,'halve',150,'',0],
['tomaat','Tomaat',18,0.9,3.9,0.2,1.2,'1 stuk',100,'',0],
['spinazie','Spinazie',23,2.9,3.6,0.4,2.2,'1 portie',100,'',1],
['avocado','Avocado',160,2,9,15,6.7,'halve',70,'',1],
['cottage','Cottage cheese',98,11,3.4,4.3,0,'1 portie',100,'8710400000082',0],
['kaas','Jonge kaas 48+',356,25,0,28,0,'1 plak',20,'8710400000099',1],
['mozza','Mozzarella light',165,19,1,9,0,'1 bol',125,'',1],
['hummus','Hummus',280,7,12,22,6,'2 eetlepels',30,'8710400000105',1],
['amandel','Amandelen',610,21,7,52,12,'1 handje',25,'8710400000112',0],
['rijstwafel','Rijstwafel',380,8,80,3,3,'1 stuk',8,'8710400000129',1],
['olie','Olijfolie',884,0,0,100,0,'1 eetlepel',10,'',1],
['kikker','Kikkererwten (blik)',120,7,16,2.5,5,'half blik',120,'',1],
['bonen','Kidneybonen (blik)',100,7,14,0.5,6,'half blik',125,'',1],
['choco','Pure chocolade 70%',580,8,34,43,11,'2 blokjes',20,'8710400000136',0],
['reep','Proteïnereep',360,33,35,11,8,'1 reep',55,'8710400000143',0],
['honing','Honing',304,0.3,82,0,0,'1 theelepel',10,'',1],
['granola','Granola',450,9,62,17,7,'1 portie',45,'8710400000150',1],
['sla','Sla',15,1.3,2,0.2,1.3,'1 portie',50,'',1],
['mayo','Mayonaise',680,1,3,75,0,'1 eetlepel',15,'8710400000167',1]
].map(([id,name,kcal,p,c,f,vz,pl,pg,code,side])=>({id,name,brand:'',kcal,p,c,f,vz,por:[{n:pl,g:pg}],code,side:!!side,cat:true}));

const RECIPES=[
['Kwark met blauwe bessen en honing',[['kwark',200],['bessen',75],['honing',10]]],
['Omelet met spinazie en tomaat',[['ei',110],['spinazie',100],['tomaat',100],['olie',5]]],
['Wrap met kip, paprika en hummus',[['wrap',60],['kip',100],['paprika',75],['hummus',20]]],
['Tonijnsalade met kikkererwten',[['tonijn',120],['kikker',120],['tomaat',100],['komkommer',100],['olie',5]]],
['Zalm met broccoli en rijst',[['zalm',125],['broccoli',150],['rijst',60]]],
['Rijstwafels met pindakaas en banaan',[['rijstwafel',16],['pinda',15],['banaan',60]]],
['Cottage cheese met komkommer en tomaat',[['cottage',150],['komkommer',100],['tomaat',100]]],
['Appel met pindakaas',[['appel',150],['pinda',15]]],
['Paprikareepjes met hummus',[['paprika',150],['hummus',40]]],
['Overnight oats met bessen',[['havermout',40],['melk',150],['bessen',50]]],
['Tofu-roerbak met broccoli en rijst',[['tofu',150],['broccoli',150],['rijst',60],['olie',5]]],
['Griekse yoghurt met granola',[['griekse',150],['granola',30]]],
['Amandelen met pure chocolade',[['amandel',15],['choco',10]]],
['Volkoren pasta met gehakt en tomaat',[['pasta',75],['gehakt',100],['tomaat',200],['spinazie',50]]],
['Gekookte eieren met tomaat',[['ei',110],['tomaat',100]]],
['Proteïnereep met sinaasappel',[['reep',55],['sinaas',150]]],
['Boterham met ei en sla',[['brood',70],['ei',55],['sla',20]]],
['Chili met bonen en rijst',[['gehakt',100],['bonen',125],['paprika',100],['rijst',60]]]
].map(([name,ing])=>({name,ing}));

const SLOTS=[['o','Ontbijt'],['l','Lunch'],['d','Diner'],['t','Tussendoor']];
const DAYS=['zo','ma','di','wo','do','vr','za'];
const DAYL=['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
const MON=['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
const MONL=['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const ACTS=[[1.2,'Weinig beweging (zittend werk)'],[1.375,'Licht actief (1–3× per week sporten)'],[1.55,'Gemiddeld actief (3–5× per week)'],[1.725,'Zeer actief (6–7× per week)']];
const DOELEN=[['afvallen','Afvallen'],['houden','Op gewicht blijven'],['aankomen','Aankomen / spieren opbouwen']];
const PRESETS=[['Gebalanceerd',25,45,30],['Eiwitrijk',30,40,30],['Minder koolhydraten',30,30,40],['Sportief / duur',20,55,25]];
const MEASURES=[['w','Gewicht','kg'],['vet','Vetpercentage','%'],['taille','Taille','cm'],['heup','Heup','cm'],['borst','Borst','cm'],['buik','Buik','cm'],['arm','Bovenarm','cm'],['dij','Dij','cm']];
const DEF={kcal:2000,pp:25,pc:45,pf:30,vz:30,doel:'afvallen',sex:'v',age:35,h:168,w:70,act:1.375,water:8,streef:''};
