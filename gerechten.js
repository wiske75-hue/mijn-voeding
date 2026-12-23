/* Getekende gerechten: elk recept wordt getekend zoals het op tafel komt.
   1. soort() herkent het afgewerkte gerecht (soep, wrap, ovenschotel, stapel pannenkoeken…)
   2. zoek() leest welke ingrediënten erin zitten
   3. de tekening van dat gerecht vult kom, pan, pot of bord met veel kleine stukjes
   Zelfde naam = altijd dezelfde tekening (vast willekeurgetal per naam). */
(()=>{
const L='#5a4636',O=' stroke="'+L+'" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" ',B=' stroke="'+L+'" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" ',N=' fill="none" stroke-linecap="round" stroke-linejoin="round" ';
const f1=x=>Math.round(x*10)/10;
const c=(x,y,r,f,e)=>'<circle cx="'+f1(x)+'" cy="'+f1(y)+'" r="'+f1(r)+'" fill="'+f+'"'+(e||'')+'/>';
const e=(x,y,a,b,f,s,r)=>'<ellipse cx="'+f1(x)+'" cy="'+f1(y)+'" rx="'+f1(a)+'" ry="'+f1(b)+'" fill="'+f+'"'+(s||'')+(r?' transform="rotate('+f1(r)+' '+f1(x)+' '+f1(y)+')"':'')+'/>';
const p=(d,f,s)=>'<path d="'+d+'" fill="'+f+'"'+(s||'')+'/>';
const l=(d,k,w,o)=>'<path d="'+d+'" stroke="'+k+'" stroke-width="'+w+'"'+(o?' opacity="'+o+'"':'')+N+'/>';
const at=(s,x,y,k,r)=>'<g transform="translate('+f1(x)+' '+f1(y)+')'+(r?' rotate('+Math.round(r)+')':'')+(k&&k!==1?' scale('+f1(k*10)/10+')':'')+'">'+s+'</g>';

/* ---------- losse stukjes, ongeveer 14 breed ---------- */
const blok=(a,b,d)=>p('M-6-3l6-3 6 3-6 3z',a,O)+p('M-6-3v6l6 3v-6z',b,O)+p('M6-3v6l-6 3v-6z',d||b,O);
const plak=(rand,vlees,zaad)=>c(0,0,6.6,rand,O)+c(0,0,5,vlees)+(zaad||'');
const S={
 framboos:p('M-5-2q0-4 5-4t5 4q0 6-5 8-5-2-5-8z','#d9506d',O)+'<g fill="#ee8299">'+c(-2.2,-2.6,1.3,'#ee8299')+c(1.4,-3,1.3,'#ee8299')+c(-.4,.2,1.3,'#ee8299')+c(2.6,.2,1.2,'#ee8299')+c(.6,3,1.1,'#ee8299')+'</g>',
 bes:c(0,0,4.6,'#56639f',O)+c(-1.4,-1.6,1.2,'#a4aedb')+l('M-.4 1.2l1.2-1 1.2 1','#3b4678',.9),
 braam:c(0,0,4.8,'#4a3a5e',O)+c(-1.6,-1.6,1.2,'#8d7ba6')+c(1.4,-1,1.2,'#75628f')+c(0,1.8,1.2,'#75628f'),
 aardbei:p('M-6-3q6-4 12 0 1 7-6 10-7-3-6-10z','#e0503f',O)+p('M-3.4-1.6q3.4-2 6.8 0 .4 4-3.4 6-3.800-2-3.400-6z','#f6a596')+l('M0-.6v3.600','#fbe1da',1.200),
 banaan:c(0,0,6,'#f8e9ab',O)+c(0,0,4.400,'#fdf5d2')+c(-1,-.6,.7,'#b99b52')+c(1.200,-.2,.7,'#b99b52')+c(0,1.200,.7,'#b99b52'),
 appel:p('M-7 2q7-11 14 0-7 5-14 0z','#fbf3d6',O)+l('M-6.800 1.600q6.800-10.400 13.600 0','#cf4a3b',2)+c(0,.8,.7,'#6f4a36'),
 peer:p('M-7 2q7-11 14 0-7 5-14 0z','#fbf6df',O)+l('M-6.800 1.600q6.800-10.400 13.600 0','#a9bd58',2),
 kiwi:plak('#8a6a42','#94bf4e',c(0,0,1.900,'#f1efc8')+c(-3,-.6,.6,'#3d3228')+c(3,.4,.6,'#3d3228')+c(-.6,-3,.6,'#3d3228')+c(.8,3,.6,'#3d3228')),
 mango:blok('#fbc564','#f2a53e','#e8962f'),
 ananas:p('M-6 4l3-9h6l3 9q-6 3-12 0z','#f6d35c',O)+l('M-3 3l2-7M2 3.400l-.6-7','#d9ab35',.9),
 druif:c(0,0,4.800,'#8f4b6c',O)+c(-1.500,-1.700,1.300,'#d9a5bd'),
 sinaas:c(0,0,6.600,'#ef9a3c',O)+c(0,0,5,'#fbc26b')+l('M0-4.600v9.200M-4-2.300l8 4.600M-4 2.300l8-4.600','#fdebc8',1),
 dadel:e(0,0,6.600,3.600,'#7a4a30',O)+l('M-4-.8q4-1.600 7.600-.4','#b98560',1),
 noot:p('M-5 0q0-4.400 5.200-4.400T5 0q-1 4.200-5 4.200T-5 0z','#d9a76a',O)+l('M-3 .4q3-2 6-.2','#a87542',1),
 walnoot:p('M-5 0q-1-4 2.500-4.400Q0-6 2.500-4.400 6-4 5 0q0 4-5 5-5-1-5-5z','#c4935c',O)+l('M0-4.400v8.800M-3-2q1.500 1 0 3M3-2q-1.500 1 0 3','#8a5f36',1),
 pistache:e(0,0,4.600,3,'#a9bf5e',O)+l('M-3 0h6','#7d9440',.8),
 granola:p('M-6 1l1.500-4 4-1.600 4 .8 2 3.400-2.500 3.600-5 .8z','#c98f4f',O)+e(-1.600,-1,2.200,1.300,'#e8c48c','',-20)+e(2,.8,2,1.200,'#dcb072','',25),
 vlok:e(0,0,3.600,2.300,'#ecd9ae',' stroke="#b59a68" stroke-width=".8"')+l('M-2 0h4','#c9b07c',.7),
 choco:p('M-5-3l7-1.500 3 5-7 3z','#6f4a36',O)+l('M-3-2l5-1','#a67c62',1),
 tomaat:c(0,0,6.200,'#d9503a',O)+c(0,0,4.600,'#ee8064')+p('M-3.400-1.200q1.700-2.600 3-.4-.4 2.200-3 .4zM.8 2q1.500-2.600 3-.4-.6 2-3 .4z','#f8d59a')+p('M.6-3.200q2.400-.6 3 1.200-1.800 1-3-1.200zM-3 2.400q1.600-1.200 2.400.6-1 1.400-2.400-.6z','#f8d59a'),
 tomaatpart:p('M-7 1q3-7 9-6 5 1 5 4-7 1-11 6-3-1-3-4z','#d9503a',O)+p('M-4 1.600q3-4.400 7-3.800-4 1.400-6 5-1-.2-1-1.200z','#f3a085'),
 komkommer:plak('#6f9a4c','#e3f0c8',c(0,-2,.7,'#b7d08e')+c(-1.900,1,.7,'#b7d08e')+c(1.900,1,.7,'#b7d08e')),
 courgette:plak('#4f7d3c','#f0f2ca',c(-1.600,0,.7,'#ccd49a')+c(1.500,1,.7,'#ccd49a')),
 aubergine:blok('#f1e4c4','#5b3f6e','#4b3260'),
 paprika:p('M-7 3q1-8 8-8 5 0 6 4l-3 1q-1-2.400-3.400-2.200Q-3-1.600-3.600 4z','#dc4a36',O)+l('M-5 1q1-4.600 5.600-4.700','#f7a08f',1.100),
 paprikageel:p('M-7 3q1-8 8-8 5 0 6 4l-3 1q-1-2.400-3.400-2.200Q-3-1.600-3.600 4z','#f0b93a',O)+l('M-5 1q1-4.600 5.600-4.700','#fbe3a0',1.100),
 wortel:c(0,0,5,'#ea8636',O)+c(0,0,2.600,'#f6ac68'),
 broccoli:p('M-2 1h4l1 6h-6z','#c2d39a',O)+p('M-7 1q-1.500-4 2-5 .5-3.600 4.500-3.400Q4-8 5-4.200 8.500-3 7 1q-3 2.600-7 1.400Q-4 3.600-7 1z','#5f8f48',O)+c(-3,-2.400,1.500,'#8db868')+c(1.500,-4.200,1.500,'#8db868')+c(3.800,-1,1.300,'#8db868'),
 bloemkool:p('M-2 1h4l1 6h-6z','#dfe6bd',O)+p('M-7 1q-1.500-4 2-5 .5-3.600 4.500-3.400Q4-8 5-4.200 8.500-3 7 1q-3 2.600-7 1.400Q-4 3.600-7 1z','#f6ecd2',O)+c(-3,-2.400,1.400,'#fffaf0')+c(1.500,-4.200,1.400,'#fffaf0'),
 blad:p('M-9 3q1-9 9-9 7 0 9 5-3 6-10 5.500Q-6 5-9 3z','#7fae57',O)+l('M-7 2.400q6-4 13-3.400M-1 0l1-3M2-.6l2 2.600','#4f7d3c',1),
 spinazie:p('M-8 2q2-8 9-7 6 1 7 5-4 5-9 4.500Q-6 4.600-8 2z','#4f8543',O)+l('M-6 1.600q6-3 11.500-2','#8cbc74',1),
 rucola:p('M-9 1l3-2 1-3 2.500 2 2-3 2.500 3 3-1-.5 3 4 1.500q-4 3.500-9 2.500T-9 1z','#6da04c',O)+l('M-7 1.200q6-1 13 .3','#a9cf85',1),
 kool:p('M-7 2q0-7 7-7t7 6q-2 2-4 1-1 3-4 1.600Q-4 6-7 2z','#b9d08a',O)+l('M-5 1.600q5-5 9-2','#eef5d6',1.100),
 paksoi:p('M-9 1q3-3 6-1.500l6-1q0 3-6 3.500-4 1-6-1z','#f1f3dc',O)+p('M1-3q4-5 8-1 1 6-4 7-5 0-4-6z','#5b9148',O),
 avocado:p('M-9 4q1-10 9-10 7 0 9 6-4-3-9-2-6 1-9 6z','#d5e291',O)+l('M-8.600 3q1-8.400 8.600-8.400 6.500 0 8.500 4.800','#6f9440',1.700),
 mais:c(-2.400,0,2.300,'#f3c845',O)+c(2,-1,2.300,'#f6d364',O)+c(.4,2.600,2.200,'#f3c845',O),
 erwt:c(-2.600,.4,2.700,'#86b854',O)+c(2.400,-1,2.700,'#9ccb69',O),
 edamame:e(-2,0,3.600,2.500,'#9cc765',O,-20)+e(3,1.600,3.400,2.400,'#86b854',O,25),
 sperzie:l('M-10 1q9-4 20-1',L,4.400)+l('M-10 1q9-4 20-1','#6fa04a',2.500),
 asperge:l('M-10 2q9-3 17-2',L,5)+l('M-10 2q9-3 17-2','#83ae58',3)+p('M5-3l6 2.600L6 3z','#5f8f48',O),
 prei:c(0,0,5,'#9cbf68',O)+c(0,0,3.300,'#e2eec0')+c(0,0,1.400,'#b8d088'),
 ui:'<ellipse rx="6" ry="4.200" stroke="'+L+'" stroke-width="3"'+N+'/><ellipse rx="6" ry="4.200" stroke="#c98bb6" stroke-width="1.600"'+N+'/>',
 champignon:p('M-7 0q0-6.500 7-6.500T7 0Q5 1.500 2.300 1L2 5.500h-4L-2.300 1Q-5 1.500-7 0z','#efe0c8',O)+l('M-4.600-1.200q4.600-3.600 9.200 0','#a98863',1.200),
 olijf:c(0,0,3.700,'#4d4356',O)+c(0,0,1.500,'#c05a43'),
 witloof:p('M-10 2q8-8 19-4 1 4-3 6-9 3-16-2z','#fbf7dc',O)+l('M-7 2q8-4 14-3','#d9d28e',1),
 pompoen:blok('#f6ad52','#e88a34','#d97a28'),
 zoet:blok('#f29a55','#e17c35','#d26d29'),
 biet:blok('#a83a63','#8a2b50','#7a2246'),
 aardappel:p('M-8 1q1-7 8-6.500T8 0Q6 6 0 5.600T-8 1z','#edc668',O)+l('M-5-1q3-3 7-2.400','#fbe7ac',1.300)+l('M-3 3q4 1.600 7-.8','#c08d3a',1),
 kip:p('M-7.500 1.500q-1-6 5-6.500 7-1.500 10 3.500 1 5-5 6.500-8 1.500-10-3.500z','#e3b274',O)+l('M-4-1.800q4-2.400 8-.6','#fbe3b8',1.500)+l('M-3 2.600l3-1.600M1.500 3l3-1.600','#a86f3c',1.300),
 rund:p('M-7.500 1.500q-1-6 5-6.500 7-1.500 10 3.500 1 5-5 6.500-8 1.500-10-3.500z','#8a5237',O)+l('M-4-1.800q4-2.400 8-.6','#c08c68',1.400)+l('M-3 2.600q3 1 6-.6','#5f3522',1.200),
 gehakt:p('M-4.500.6q0-4 4-4T5 0Q4 4 0 4T-4.500.6z','#8f5a3b',O)+l('M-2-.8q2-1.400 3.800-.4','#c69570',1),
 bal:c(0,0,7.200,'#94603f',O)+l('M-4-2.600q3-3.400 7-2','#cf9f78',1.700)+c(2,2.600,.9,'#6b4028')+c(-2,2,.8,'#6b4028'),
 tofu:blok('#fbf0cf','#ecc983','#dcb468'),
 tempeh:blok('#e9cf9f','#c79a5c','#b5874a'),
 garnaal:l('M-4 5a6 6 0 1 1 8-7',L,6.400)+l('M-4 5a6 6 0 1 1 8-7','#f3936f',4.200)+l('M-6.800-1l2.600 1.200M-3-4.600l1.400 2.400M1.600-4.800l-.4 2.600','#fde1d2',1.200)+p('M3-2.800l4-2 .6 4z','#e5744f',O),
 zalmblok:blok('#fbb08b','#ee8258','#de7046')+l('M-3-3.400l6 1M-1-4.600l5 .9','#fde0d0',.9),
 tonijn:p('M-6 1l3-5 6 0 4 3-3 4-7 1z','#d9b49a',O)+l('M-3-1l5-.6M-2 1.600l5-.8','#b0836a',.9),
 ham:p('M-8 2q1-7 8-6.500T8 0q-2 2-4 .6Q2 4-1 2.400-4 6-8 2z','#f0a39a',O)+l('M-5 .4q4-3.400 9-2','#fdd9d3',1.200),
 spek:p('M-7-2l3-1.600 4 1.400 4-1.600 3 1.600v4l-3-1.400-4 1.600-4-1.400-3 1.600z','#cf6a5a',O)+l('M-6 .2l2.600-1.200 3.600 1.300 3.600-1.500 2.400 1.200','#f7d3c6',1.300),
 worst:p('M-9 2q0-6 6-6h6q6 0 6 5-1 4-6 4H-4q-5 0-5-3z','#a5603d',O)+l('M-5-1.600h8','#dca47c',1.400)+l('M-3-3.600l1.600 3M1.400-3.600l1.600 3','#7a4027',1),
 eihalf:e(0,0,8,6.600,'#fffaf0',O)+c(0,.3,3.800,'#f2a92e',' stroke="#d98f1f" stroke-width=".8"')+c(-1.200,-1,1,'#fbd98a'),
 eidooier:p('M-12 0q-1-8 7-8 5-4 11 0 8-.6 7 7 0 8-8 7-5 4-11 1-7 0-6-7z','#fffaf0',O)+c(0,-.4,4.800,'#f5a92c',O)+c(-1.700,-2.200,1.300,'#fde2a0'),
 feta:blok('#fffdf6','#f3ead6','#e9ddc4'),
 mozza:c(0,0,5.400,'#fffdf6',O)+l('M-2.600-2q2-1.500 4 0','#e5d9c0',1.200),
 kaasrasp:l('M-5 2l4-4M-1 3l5-3M0-3l5 1','#f7dc8a',1.700),
 kaasblok:blok('#f9dc86','#eebf52','#e0ad3e'),
 penne:p('M-9-1.600l14-3.400q3 2 2.600 5.600L-6 4.600q-3-2.200-3-6.200z','#f0cf82',O)+e(6,-2.200,1.700,2.800,'#c9973f',O,-12)+l('M-6 .4l10-2.600M-5.400 2.400L4 0','#cfa352',.9),
 gnocchi:e(0,0,6.600,4.700,'#f6e3b2',O)+l('M-3-2.600q1 2.500 0 5M0-3.200q1 3 0 6M3-2.600q1 2.500 0 5','#d3b06c',1),
 ravioli:p('M-7-5l2 1 2-1 2 1 2-1 2 1 2-1 2 1v9l-2-1-2 1-2-1-2 1-2-1-2 1-2-1z','#f4dc9d',O)+e(0,0,3.600,2.600,'#e5bd66'),
 friet:l('M-10 2L10-2',L,5)+l('M-10 2L10-2','#f2c757',3.200)+l('M-8 1L7-2','#fbe5a0',1),
 linze:e(0,0,3.200,2.300,'#a86b3e',' stroke="'+L+'" stroke-width=".8"')+l('M-1.500-.6h2.400','#dba877',.8),
 kikker:c(0,0,4.200,'#e8c47c',O)+l('M-1.500-1.600q1.700-1 3 .2','#fbeabf',1.100),
 boon:p('M-5 0q0-3.600 5-3.600T5 0q0 3.200-3 2.800Q0 1.600-2 2.800-5 3-5 0z','#8f3b31',O)+l('M-2.600-1.500q2.600-1 5 0','#cc8076',1),
 boonwit:p('M-5 0q0-3.600 5-3.600T5 0q0 3.200-3 2.800Q0 1.600-2 2.800-5 3-5 0z','#f5ead0',O),
 kruid:p('M0 4Q-1 0-5 0q0-4 4-3Q0-6 2-4q4-1 3 3Q1-.4 0 4z','#5f9546',' stroke="#3f6b2e" stroke-width=".9" stroke-linejoin="round"'),
 basil:p('M-6 1q3-6 11-3-2 7-11 3z','#5b9a45',O)+l('M-4 .8q4-2 7-2.300','#a5cf8a',.9),
 lente:c(0,0,2.500,'#8dbb5e',' stroke="#4f7d3c" stroke-width="1"')+c(0,0,1,'#e8f3d0'),
 limoen:p('M-8 0a8 8 0 0 0 16 0z','#8dbb4c',O)+p('M-6 .4a6 6 0 0 0 12 0z','#dff0b0')+l('M0 .6v5M0 .6l-3.600 3.600M0 .6l3.600 3.600','#8dbb4c',.9),
 citroen:p('M-8 0a8 8 0 0 0 16 0z','#f0c63c',O)+p('M-6 .4a6 6 0 0 0 12 0z','#fdf0b0')+l('M0 .6v5M0 .6l-3.600 3.600M0 .6l3.600 3.600','#f0c63c',.9),
 sesam:e(0,0,1.500,.9,'#fbf1d8',' stroke="#a98f62" stroke-width=".5"'),
 chia:c(0,0,.9,'#3d3a36'),
 cashew:l('M-3.500 2.500q-1.500-5 3-5.500 3.500 0 4 2.500',L,4.600)+l('M-3.500 2.500q-1.500-5 3-5.500 3.500 0 4 2.500','#f0d6a2',2.900),
 wortelrasp:l('M-6 2q5-6 11-3M-5 4q6-5 11-2M-3-3q4-2 8 2','#ea8636',1.900)
};

/* elk stukje staat één keer in de pagina; tekeningen verwijzen ernaar en blijven zo klein */
const vast=document.createElement('div');vast.setAttribute('aria-hidden','true');vast.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
vast.innerHTML='<svg width="0" height="0"><defs>'+Object.keys(S).map(k=>'<g id="gs-'+k+'">'+S[k]+'</g>').join('')+'</defs></svg>';
document.body.prepend(vast);Object.keys(S).forEach(k=>{S[k]='<use href="#gs-'+k+'"/>'});

/* ---------- welk woord hoort bij welk stukje ---------- */
const W=[ /* [sleutel, herkenning, groep] p=hoofdstuk g=groente f=fruit t=topping z=zetmeel b=peulvrucht */
 ['zalm',/zalm|salmon|forel/,'p'],['garnaal',/garna|scampi|gamba|shrimp|prawn/,'p'],['tonijn',/tonijn|tuna/,'p'],['stick',/visstick/,'p'],['witvis',/kabeljauw|koolvis|\bvis\b|visfilet|pangasius|tilapia|heek|zeebaars|dorade|schelvis|wijting|cod\b|pladijs|tong\b/,'p'],
 ['bal',/balletje|gehaktbal|meatball|bitterbal|falafel/,'p'],['worst',/worst|chipolata|sausage/,'p'],['gehakt',/gehakt|bolognese|bolognaise|mince/,'p'],['kip',/\bkip|kalkoen|chicken|gyros|shoarma/,'p'],['rund',/rund|biefstuk|steak|stoofvlees|varken|\blam|beef|entrecote|côte/,'p'],
 ['spek',/spek|bacon|lardons|chorizo|pancetta/,'p'],['ham',/\bhesp|\bham\b|salami|prosciutto|serrano/,'p'],['tempeh',/tempeh|seitan/,'p'],['tofu',/tofu/,'p'],['ei',/\bei\b|\bei[,.]|eieren|eitje|\beggs?\b/,'p'],
 ['mozza',/mozzarella|burrata/,'t'],['feta',/feta|geitenkaas|halloumi|cottage|ricotta/,'t'],['kaasrasp',/(?<!pinda|smeer)kaas(?!ch)|parmezaan|cheese|gruy|emmental|cheddar/,'t'],
 ['linze',/linzen|dahl|\bdal\b|lentil/,'b'],['kikker',/kikkererwt|chickpea/,'b'],['boon',/kidney|zwarte bonen|bruine bonen|chilibonen|(?<!sperzie|soja|witte |snij|tuin|koffie|cacao)bonen|black bean/,'b'],['boonwit',/witte bonen|cannellini/,'b'],
 ['pasta',/pasta(?!saus)|spaghetti|penne|tagliatelle|macaroni|orzo|fusilli|linguine|farfalle|rigatoni/,'z'],['noedel',/noedel|noodle|\bmie\b|udon|ramen|soba/,'z'],['rijst',/rijst(?!wafel|azijn|papier|noedel)|\brice|risotto/,'z'],['graan',/quinoa|couscous|bulgur|parelgort|freekeh|tabouleh|boekweit/,'z'],
 ['zoet',/zoete aardappel|bataat|sweet potato/,'z'],['friet',/friet|frites|fries/,'z'],['puree',/puree|stoemp|hutsepot|stamppot/,'z'],['aardappel',/(?<!zoete )aardappel|krieltje|potato/,'z'],
 ['bloemkool',/bloemkool|cauliflower/,'g'],['broccoli',/broccoli/,'g'],['spinazie',/spinazie|boerenkool|snijbiet|spinach|kale/,'g'],['rucola',/rucola|raketsla|waterkers/,'g'],['blad',/\bsla\b|slamix|veldsla|botersla|little gem|ijsberg|lettuce/,'g'],['kool',/spitskool|witte kool|savooi|chinese kool|andijvie|spruit/,'g'],['paksoi',/paksoi|pak choi|bok choy/,'g'],
 ['witloof',/witloof|witlof/,'g'],['tomaat',/tomaat|tomaten(?!saus|puree|blok|pulp)|tomaatjes|tomato(?! sauce)/,'g'],['avocado',/avocado|guacamole/,'g'],['komkommer',/komkommer|cucumber|augurk/,'g'],['paprika',/paprika(?!poeder)|puntpaprika|pepper\b/,'g'],['wortel',/wortel|carrot/,'g'],['courgette',/courgette|zucchini/,'g'],['aubergine',/aubergine/,'g'],['champignon',/champignon|paddenstoel|mushroom|shiitake/,'g'],
 ['edamame',/edamame|sojaboon/,'g'],['erwt',/(?<!kikker|spliet)erwt|peultje|sugar snap/,'g'],['mais',/maïs|\bmais\b|corn\b/,'g'],['sperzie',/sperzie|boontjes|haricot|snijbonen|green bean/,'g'],['asperge',/asperge/,'g'],['prei',/\bprei|venkel|selder/,'g'],['pompoen',/pompoen|butternut|pumpkin/,'g'],['biet',/biet|beet/,'g'],['ui',/rode ui|\bui\b|\buien\b|sjalot|onion/,'g'],['olijf',/olijven|olijfjes|olives/,'g'],
 ['bes',/bosbes|blauwe bes|bessen|blueberr/,'f'],['braam',/braam|bramen/,'f'],['aardbei',/aardbei|strawberr/,'f'],['framboos',/framboos|frambozen|raspberr/,'f'],['banaan',/banaan|bananen|banana/,'f'],['appel',/(?<!aard|granaat)appel|apple/,'f'],['peer',/\bpeer|\bperen/,'f'],['kiwi',/kiwi/,'f'],['mango',/mango|perzik|abrikoos|nectarine|papaja/,'f'],['ananas',/ananas/,'f'],['druif',/druif|druiven/,'f'],['sinaas',/sinaas|mandarijn|orange/,'f'],['dadel',/dadel/,'f'],
 ['granola',/granola|muesli|cruesli|speculoos|crunch/,'t'],['pistache',/pistache/,'t'],['walnoot',/walnoot|walnoten|pecan/,'t'],['cashew',/cashew/,'t'],['noot',/noten\b|amandel|hazelno|pinda(?!kaas)|nuts?\b/,'t'],['choco',/chocola|choco|cacao/,'t'],['chia',/chia|lijnzaad/,'t'],['sesam',/sesam/,'t'],['kruid',/peterselie|koriander|bieslook|dille|munt/,'t'],['basil',/basilicum|pesto/,'t']
];
const zoek=(naam,ings)=>{const uit={p:[],g:[],f:[],t:[],z:[],b:[]},gezien=new Set();
  [naam].concat(ings||[]).forEach(x=>{const s=String(x||'').toLowerCase();W.map(([k,re,g])=>[k,g,s.search(re)]).filter(q=>q[2]>=0).sort((a,b)=>a[2]-b[2]).forEach(([k,g])=>{if(!gezien.has(k)){gezien.add(k);uit[g].push(k)}})});return uit};

/* ---------- tekengereedschap ---------- */
let R=()=>.5,teller=0;
const zaai=s=>{let h=2166136261;for(const x of s)h=Math.imul(h^x.charCodeAt(0),16777619);R=()=>{h=Math.imul(h^(h>>>15),2246822519)+0x6D2B79F5|0;let t=Math.imul(h^(h>>>13),3266489917);return((t^(t>>>16))>>>0)/4294967296}};
const rnd=(a,b)=>a+(b-a)*R();
/* strooi stukjes gelijkmatig in een ovaal, achteraan eerst, zodat ze overlappen zoals echt eten */
const strooi=(ks,n,x,y,a,b,k,vrij)=>{ks=ks.filter(q=>S[q]);if(!ks.length)return '';const P=[],h0=rnd(0,6);
  for(let i=0;i<n;i++){const r=Math.sqrt((i+.5)/n),h=h0+i*2.39996;P.push([x+Math.cos(h)*r*a+rnd(-2,2),y+Math.sin(h)*r*b+rnd(-1.500,1.500),ks[i%ks.length]])}
  return P.sort((q,w)=>q[1]-w[1]).map(([X,Y,q])=>at(S[q],X,Y,k*rnd(.92,1.08),vrij===0?0:rnd(-(vrij||35),vrij||35))).join('')};
const korrel=(n,x,y,a,b,kl,w,len)=>{let d='';for(let i=0;i<n;i++){const r=Math.sqrt((i+.5)/n),h=i*2.39996,q=rnd(0,3.140);d+='M'+f1(x+Math.cos(h)*r*a)+' '+f1(y+Math.sin(h)*r*b)+'l'+f1(Math.cos(q)*len)+' '+f1(Math.sin(q)*len*.7)}return l(d,kl,w)};
const knip=(vorm,inhoud)=>{const id='gk'+(++teller);return '<clipPath id="'+id+'">'+vorm+'</clipPath><g clip-path="url(#'+id+')">'+inhoud+'</g>'};
const slier=(x,y,a,b,kl,licht)=>{let g='';for(let q=0;q<6;q++){let d='';for(let i=0;i<9;i++){const h=rnd(0,6.280),r=Math.sqrt(R())*.86,X=x+Math.cos(h)*r*a,Y=y+Math.sin(h)*r*b*(1-q*.08)-q*1.200,w=rnd(10,19),s=R()<.5?-1:1;d+='M'+f1(X-w)+' '+f1(Y+rnd(-2,3))+'q'+f1(w*.5)+' '+f1(-9*s)+' '+f1(w)+' 0t'+f1(w)+' '+f1(rnd(-3,3))}g+=l(d,L,4.300)+l(d,q%2?licht:kl,2.700)}return g};
const damp='<g class="dst" stroke="#a8977c" stroke-width="1.800" fill="none" stroke-linecap="round" opacity=".7"><path d="M66 16c-4-5 4-8 0-14"/><path d="M82 13c-4-5 4-7 0-12"/><path d="M98 16c-4-5 4-8 0-14"/></g>';
const schaduw=(x,y,a)=>e(x||80,y||110,a||54,5,L,' opacity=".13"');
const SERVIES=[['#f8f1e3','#e6d8bd','#c98a63'],['#dfe6d6','#b9c7ab','#8ba07a'],['#dbe5ea','#adc0cb','#7e9aab'],['#f3dfcd','#ddb99b','#b97b55'],['#f6ead0','#dfc894','#c39c4a']];
let sv=SERVIES[0];
const bord=()=>schaduw(80,107,60)+e(80,67,71,40,sv[1],B)+e(80,63,71,40,sv[0],B)+e(80,62,67,37,'none',' stroke="'+sv[2]+'" stroke-width="1.600" opacity=".55"')+e(80,63,54,28.500,'#fffcf4',' stroke="'+sv[1]+'" stroke-width="1.400"');
const kom=(vul,binnen)=>schaduw(80,111,40)+p('M11 50Q13 96 56 109h48Q147 96 149 50z',sv[1],B)+p('M16 62Q24 96 58 106h14Q34 92 28 60z','#fff',' opacity=".28"')+l('M17 72Q80 104 143 72',sv[2],2.200,.55)+
  e(80,50,69,35,sv[0],B)+knip('<ellipse cx="80" cy="50" rx="62" ry="30"/>',e(80,50,62,30,vul)+(binnen||''))+e(80,50,62,30,'none',O);
const pan=(vul,binnen)=>schaduw(72,108,50)+l('M122 40L154 20',L,11)+l('M122 40L154 20','#4b4a48',7.600)+l('M128 34.500L150 21','#8a8680',1.600)+p('M9 58q0 38 61 42 61-4 61-42z','#3f3f3e',B)+e(70,56,61,36,'#57565a',B)+knip('<ellipse cx="70" cy="56" rx="54" ry="30"/>',e(70,56,54,30,vul)+(binnen||''))+e(70,56,54,30,'none',O);
const pot=(vul,binnen,kl)=>{kl=kl||['#7fa3b5','#a9c6d2','#5f8496'];return schaduw(80,112,46)+l('M15 56q-12-2-10 7 2 8 14 7M145 56q12-2 10 7-2 8-14 7',L,7)+l('M15 56q-12-2-10 7 2 8 14 7M145 56q12-2 10 7-2 8-14 7',kl[0],3.800)+p('M14 50v38q0 20 40 22h52q40-2 40-22V50z',kl[0],B)+p('M20 64v24q2 12 18 16-10-12-9-34z','#fff',' opacity=".25"')+e(80,50,66,33,kl[1],B)+knip('<ellipse cx="80" cy="50" rx="59" ry="28"/>',e(80,50,59,28,vul)+(binnen||''))+e(80,50,59,28,'none',O)};
const oven=(vul,binnen)=>schaduw(80,110,62)+p('M7 74l3 20q2 10 14 10h112q12 0 14-10l3-20z',sv[1],B)+l('M12 88h136',sv[2],2.200,.5)+p('M27 20h106q10 0 12 10l8 44q1 10-10 10H17Q6 84 7 74l8-44q2-10 12-10z',sv[0],B)+
  knip('<path d="M32 27h96q8 0 9 7l7 36q1 7-7 7H23q-8 0-7-7l7-36q1-7 9-7z"/>','<rect width="160" height="100" fill="'+vul+'"/>'+(binnen||''))+p('M32 27h96q8 0 9 7l7 36q1 7-7 7H23q-8 0-7-7l7-36q1-7 9-7z','none',O);
const plank=()=>schaduw(80,95,70)+p('M8 74v8q0 8 10 8h124q10 0 10-8v-8z','#b98650',B)+p('M22 32h116q8 0 9 7l5 34q1 9-9 9H17q-10 0-9-9l5-34q1-7 9-7z','#dcb07a',B)+l('M22 46h60M96 40h36M18 66h36M70 72h66','#c49559',1.300,.8);
const saus=(x,y,a,b,kl,rand)=>p('M'+(x-a)+' '+y+'q-2-'+f1(b*.8)+' '+f1(a*.5)+'-'+f1(b*.9)+' '+f1(a*.4)+'-'+f1(b*.5)+' '+f1(a*.9)+'-1 '+f1(a*.6)+' 2 '+f1(a*.2)+' '+f1(b)+' -2 '+f1(b*.8)+' -'+f1(a*.6)+' '+f1(b*.8)+' -'+f1(a*.5)+' '+f1(b*.3)+' -'+f1(a)+' 0-'+f1(a*.6)+'-2-'+f1(a*.5)+'-'+f1(b*.8)+'z',kl,rand===0?'':O);
const berg=(x,y,a,h,kl,n,korrelkl)=>p('M'+(x-a)+' '+y+'q2-'+h+' '+a+'-'+h+'t'+a+' '+h+'q-'+f1(a*.4)+' '+f1(h*.4)+' -'+a+' '+f1(h*.4)+'t-'+a+'-'+f1(h*.4)+'z',kl,O)+korrel(n||34,x,y-h*.28,a*.78,h*.5,korrelkl||'#dccdae',1.700,2.800);
const krul=(kl,x,y)=>l('M'+(x-22)+' '+(y+4)+'q8-16 26-12 16 4 10 12-8 8-20 3-8-5 2-9 8-2 12 2',kl,2.600);

/* ---------- grote hoofdstukken voor op een bord ---------- */
const GROOT={
 zalm:p('M-27 3q2-14 22-15 24-1 32 7 2 5-3 9-14 8-34 8-17 0-17-9z','#f0906c',B)+p('M-27 3q0 9 17 9 20 0 34-8 2-1.500 3-3.500v5q-1 3-4 5-14 7-33 7Q-27 17-27 9z','#d9704b',B)+l('M-17-6q6 5 5 14M-6-10q7 7 6 18M6-11q6 7 5 17M17-9q4 5 3 12','#fcd3bf',2.200)+l('M-20-1q8-7 22-8','#fff',1.500,.6),
 witvis:p('M-27 3q2-14 22-15 24-1 32 7 2 5-3 9-14 8-34 8-17 0-17-9z','#fbf1da',B)+p('M-27 3q0 9 17 9 20 0 34-8 2-1.500 3-3.500v5q-1 3-4 5-14 7-33 7Q-27 17-27 9z','#e8cf9c',B)+l('M-17-6q6 5 5 14M-6-10q7 7 6 18M6-11q6 7 5 17','#dfc48e',1.700)+l('M-18 0q6-7 18-8M4-8q10-1 17 3','#d9a457',2,.8),
 kip:p('M-29 4q-1-15 15-16 14-3 28 3 15 3 14 11-3 9-22 11-33 3-35-9z','#e2ad6c',B)+l('M-14-10q5 9 1 21M-3-12q6 10 2 23M8-10q6 9 2 20M18-6q4 6 1 13','#fdf0d6',3.200)+l('M-14-10q5 9 1 21M-3-12q6 10 2 23M8-10q6 9 2 20M18-6q4 6 1 13','#9c6636',1)+l('M-23-2q2-6 7-7','#fbe0b3',2),
 rund:p('M-28 3q-1-15 16-16 16-3 28 4 13 4 11 12-4 9-22 10-31 2-33-10z','#7d4830',B)+p('M-2-13q18-1 27 7 4 9-8 14-9 3-15 3 6-12-4-24z','#c4645a',O)+l('M4-11q7 9 1 22M12-9q6 8 1 18M20-5q3 5 0 11','#7d4830',1.500)+l('M-22-1l12-8M-20 5l14-11M-15 9l11-9','#4f2a1b',1.800),
 worst:at(S.worst,-6,-3,2.400,-14)+at(S.worst,6,6,2.400,-8),
 bal:at(S.bal,-13,2,1.300)+at(S.bal,3,-4,1.300)+at(S.bal,16,3,1.300)+at(S.bal,0,8,1.300),
 burgertje:e(0,2,20,12,'#87543a',B)+l('M-12-3q9-6 22-3','#c08c68',2),
 tofu:at(S.tofu,-14,2,1.500)+at(S.tofu,2,-4,1.500)+at(S.tofu,16,4,1.500)+at(S.tofu,-1,9,1.500),
 ei:at(S.eidooier,-9,-2,1.300)+at(S.eidooier,11,5,1.300)
};
GROOT.tempeh=GROOT.tofu.split(S.tofu).join(S.tempeh);
GROOT.ham=at(S.ham,-10,-2,1.900)+at(S.ham,9,3,1.900);GROOT.spek=at(S.spek,-6,-4,2,-8)+at(S.spek,4,5,2,4);
GROOT.garnaal=at(S.garnaal,-15,1,1.300)+at(S.garnaal,1,-5,1.300,20)+at(S.garnaal,15,3,1.300)+at(S.garnaal,-2,9,1.300,-15);
GROOT.stick=[[-14,-5,-12],[4,-7,8],[-6,5,4],[14,5,-10]].map(([x,y,q])=>at(p('M-17-4h30l4 3v7h-30l-4-3z','#e3a24a',B)+p('M-17-4h30l4 3h-30z','#f4c676')+l('M-10 3h2M0 4h2M9 3h2M-5 1h2','#b97530',1.600),x,y,1,q)).join('');
GROOT.gehakt=GROOT.bal;GROOT.tonijn=GROOT.witvis;

const kleurSaus=t=>/kriek/.test(t)?'#8e2f3f':/pesto|spinazieroom|groene curry/.test(t)?'#8dab58':/tomat|tomaat|bolog|arrabb|marinara|napol|tikka|massala|masala|paprikasaus|chili/.test(t)?'#d3573a':/room|carbonara|alfredo|kaassaus|champignon|vol-au-vent|bechamel/.test(t)?'#f3e2b6':/kokos|curry|korma|kerrie|kurkuma|pinda|sat[eé]/.test(t)?'#e6a742':/soja|teriyaki|hoisin|oester|ketjap/.test(t)?'#9c6238':'';
const zonder=(a,...x)=>a.filter(q=>!x.includes(q));

/* ---------- de gerechten ---------- */
const T={
 potje(n,t,F){const fr=F.f.length?F.f:['framboos'],chia=/chia/.test(n),cho=/choco|cacao/.test(t),basis=cho?'#a87c5c':'#f4e8cd',vorm='<path d="M47 34q0-7 7-7h52q7 0 7 7v62q0 12-12 12H59q-12 0-12-12z"/>',KL={framboos:'#dc6a80',aardbei:'#e4705f',bes:'#7680b8',braam:'#6d5a86',mango:'#f3b04e',banaan:'#f6e3a0',appel:'#e3bf7c',peer:'#e6d596',kiwi:'#9cc45c'}[fr[0]]||'#dc6a80';
  return schaduw(84,111,40)+knip(vorm,'<rect x="40" y="20" width="80" height="94" fill="'+basis+'"/><path d="M40 82q20-6 40 0t40-2v34H40z" fill="'+KL+'"/><path d="M40 52q20 5 40 0t40 2v8q-20 5-40 0t-40 2z" fill="#fffaf0"/>'+korrel(cho?20:34,80,72,30,9,'#c9ad78',2,2.200)+korrel(16,80,42,30,6,'#c9ad78',2,2.200)+(chia?korrel(60,80,66,32,24,'#4a443d',1.700,.3):''))+
   '<path d="M47 34q0-7 7-7h52q7 0 7 7v62q0 12-12 12H59q-12 0-12-12z" fill="#dfeaf0" fill-opacity=".16" '+B+'/>'+l('M53 42v46','#fff',3.400,.75)+l('M44 32h72',L,7)+l('M44 32h72','#e9f0f2',4)+strooi(fr.slice(0,2).concat(fr[0]),9,80,24,25,6,1.150)+strooi(F.t.filter(x=>x!=='kaasrasp').slice(0,1),3,82,20,17,4,.9)+
   l('M130 104L146 46',L,5)+l('M130 104L146 46','#cdbfa6',2.800)+e(147.500,38,5.500,9,'#ddd1bb',B,14)},
 pap(n,t,F){const fr=F.f.length?F.f:['banaan'],cho=/choco|cacao/.test(t);
  return kom(cho?'#b08462':'#ecdcb4',korrel(70,80,50,58,27,cho?'#8f6546':'#cdb27c',2.200,2.800)+l('M30 44q20-9 44-6','#fff',2.200,.5)+l('M36 62q22 12 46-2 18-10 40 0','#d08f35',2.400,.85))+strooi([fr[0]],7,58,46,24,13,1.250)+(fr[1]?strooi([fr[1]],6,104,52,17,11,1.200):strooi(F.t.length?F.t.slice(0,1):[fr[0]],5,104,52,17,10,1.100))+strooi(zonder(F.t,'kaasrasp').slice(0,2),4,84,62,18,5,.9)+damp},
 yoghurt(n,t,F){const cot=/cottage/.test(n),hartig=!F.f.length&&F.g.length,st=hartig?F.g:F.f.length?F.f:['bes'],smo=/smoothie|aça|acai/.test(n),kl=smo?({bes:'#8f7fb5',framboos:'#e08a9a',aardbei:'#ea9a90',mango:'#f5c063',kiwi:'#b3cf7c',spinazie:'#a8c477'}[st[0]]||'#c98fae'):'#fffdf7',cr=zonder(F.t,'kaasrasp','feta','chia');
  return kom(kl,cot?korrel(60,80,50,56,26,'#efe4cb',5,.2)+korrel(50,80,50,56,26,'#ffffff',4,.2):krul('#e9dec5',88,52)+l('M28 48q16-16 44-18','#fff',2.600,.8))+strooi([st[0]],10,54,46,26,14,1.400)+(st[1]?strooi([st[1]],7,106,48,18,12,1.350):'')+strooi(cr.length?cr.slice(0,2):hartig?['kruid']:/havermout|vlokken/.test(t)?['vlok']:[st[1]||st[0]],st[1]?6:12,st[1]?80:106,st[1]?66:52,st[1]?22:21,st[1]?6:14,1.200)+(F.t.includes('chia')?korrel(26,84,54,40,18,'#4a443d',1.700,.3):'')+(/honing|siroop/.test(t)?l('M66 68q14-8 24 0t26-4','#dc9a35',2.600):'')},
 smoothie(n,t,F){const k=F.f[0],kl=/choco|cacao|koffie/.test(t)?'#a5765a':F.g.includes('spinazie')||/groen/.test(n)?'#9cc065':{aardbei:'#ec8f8a',framboos:'#e27a90',bes:'#8d7fb8',braam:'#8a6fa0',mango:'#f4b04c',ananas:'#f5d362',kiwi:'#a9cb68',sinaas:'#f3a64a',banaan:'#f5e2a6'}[k]||(/melk/.test(n)?'#fffdf6':'#f2ddae');
  return schaduw(80,111,38)+l('M88 30L102 6h13',L,5.200)+l('M88 30L102 6h13','#e9937a',3)+knip('<path d="M50 20h60l-9 80q-1 9-10 9H69q-9 0-10-9z"/>','<rect x="44" y="32" width="74" height="80" fill="'+kl+'"/>'+e(80,33,32,5,'#fff',' opacity=".55"')+l('M58 46l5 48','#fff',4.500,.55)+korrel(18,84,70,20,28,'#fff',1.700,.3))+p('M50 20h60l-9 80q-1 9-10 9H69q-9 0-10-9z','#dfeaf0',B+'fill-opacity=".14"')+(k?at(S[k],112,22,1.500,-12)+at(S[k],36,101,1.400,10)+at(S[k],124,102,1.300,-14):'')+(F.f[1]?at(S[F.f[1]],24,104,1.300,-10):'')+(/melk/.test(n)?'':strooi(['kruid'],1,68,27,2,1,1.200))},
 melkfruit(n,t,F){const k=F.f[0]||'banaan';return bord()+(k==='banaan'?l('M26 58q8 26 42 24',L,15)+l('M26 58q8 26 42 24','#f3cf4f',11.500)+l('M29 60q9 20 36 19','#fbe79a',3)+c(25,56,3.200,'#7a5a2e')+c(69,82,3,'#7a5a2e'):strooi([k],6,46,66,18,12,1.500))+schaduw(108,88,20)+p('M88 24h40l-4 56q0 8-8 8h-16q-8 0-8-8z','#eef4f6',B)+p('M90 38h36l-3 41q0 6-7 6h-16q-7 0-7-6z','#fffef9')+e(108,38,18,3.600,'#fff',O)+l('M96 46l2 32','#dfe6e8',2.600)},
 pannenkoek(n,t,F){const fr=F.f.length?F.f:['aardbei','bes'],wafel=/wafel/.test(n);let g=bord();
  for(let i=0;i<5;i++){const y=74-i*7.500,x=80+[0,2,-2,1,0][i];g+=p('M'+(x-37)+' '+y+'v5q2 14 37 14t37-14v-5z','#f3d79a',B)+e(x,y,37,14.500,'#cf8f48',B)+e(x,y-.6,32,11.500,'#dda35a')}
  return g+(wafel?l('M54 40l44 10M62 36l42 9M58 50l36-16M72 54l34-15','#b57a35',1.800):l('M58 40q10-6 24-6','#f3cf95',2.200))+p('M62 42q4-9 18-8t18 8q6 8 1 20-2 6-5 0-1-8-6-9-5 0-6 10-2 7-6 0 0-8-6-9-8-3-8-12z','#e0a03c',' opacity=".92"')+l('M68 42q6-5 13-4','#fbe0a0',1.700)+strooi(fr.slice(0,2),7,80,37,18,6,1.250)+strooi(fr.slice(0,2),5,80,90,52,3,1.050)},
 wrap(n,t,F){const v=zonder(F.g,'ui').slice(0,3),h=F.p[0]?({ei:'eihalf',zalm:'zalmblok',witvis:'tonijn'}[F.p[0]]||F.p[0]):F.b[0]||'kikker',vul=[h,v[0]||'blad','blad',v[1]||'tomaat',h,v[2]||'blad'];
  const half=(x,y,r)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+p('M-19-12l4 50q1 9 15 9t15-9l4-50z','#efd9a8',B)+p('M9 0l3 38q-2 7-8 8 5-20 5-46z','#d9b878',' opacity=".6"')+[[-8,8],[2,20],[-6,30],[6,34],[7,8]].map(([a,b])=>e(a,b,2.600,1.600,'#c99a58')).join('')+e(0,-12,19,12.500,'#f7e8c6',B)+e(0,-12,15.500,9.500,/hummus/.test(t)?'#e9cd94':'#fbf3da',O)+strooi(vul,8,0,-12.500,10.500,5,.78)+'</g>';
  return bord()+strooi(['blad','rucola'],5,80,76,42,8,1.200)+half(58,42,-13)+half(100,46,12)},
 taco(n,t,F){const h=F.p[0]||F.b[0]||'gehakt',v=F.g.length?F.g:['tomaat','avocado'];let g=plank();
  [[44,56],[80,60],[116,56]].forEach(([x,y])=>{g+=p('M'+(x-20)+' '+(y+20)+'q0-40 22-40t22 40z','#d9a94f',B)+strooi(['blad',h,v[0],h,v[1]||'ui','kaasrasp'],14,x,y-7,18,10,1.100)+p('M'+(x-22)+' '+(y+22)+'q-1-25 19-27 24 2 24 27z','#efc76d',B)+korrel(9,x,y+10,14,8,'#c8923a',2.200,.3)});return g},
 toast(n,t,F){const wafel=/rijstwafel|maiswafel|cracker/.test(n),stok=/stokbrood|baguette|ciabatta|smos/.test(n),hum=/hummus/.test(n),pin=/pindakaas|notenpasta|amandelpasta/.test(n),av=F.g.includes('avocado'),zoet=F.f.length>0;
  const smeer=pin?'#c98d4c':av?'#bfd47c':hum?'#e6c88d':/choco/.test(n)?'#7a5340':/ricotta|cottage|kwark|smeerkaas|geitenkaas|skyr/.test(t)?'#fffaf0':zoet?'#fbf0d2':'#fbeec2';
  const h=F.p.filter(x=>x!=='gehakt')[0],kaas=/(?<!pinda|smeer|cottage )kaas/.test(n)&&!/cottage/.test(n),gr=zonder(F.g,'avocado','blad','rucola'),bl=F.g.find(x=>/blad|rucola|spinazie/.test(x));
  const beleg=(x,y,a,b)=>{let g='';if(bl)g+=strooi([bl],5,x,y,a*.8,b*.7,1.200);if(kaas)g+=p('M'+(x-a*.88)+' '+(y-b*.55)+'l'+f1(a*1.700)+' '+f1(-b*.2)+' '+f1(a*.08)+' '+f1(b*1.350)+' '+f1(-a*1.700)+' '+f1(b*.3)+'z','#f7cf62',O)+c(x-a*.2,y,1.800,'#e0ad3e')+c(x+a*.3,y+b*.2,1.500,'#e0ad3e');
   if(h==='ham'||(h==='kip'&&/kalkoen/.test(n)))g+=strooi([h==='ham'?'ham':'ham'],3,x,y,a*.45,b*.35,1.700);else if(h==='ei')g+=/spiegel|gebakken/.test(t)||av?at(S.eidooier,x,y-1,1.350):[-1,0,1].map(i=>at(S.eihalf,x+i*a*.5,y+(i?2:-3),.98,i*10)).join('');else if(h==='zalm')g+=strooi(['zalmblok'],4,x,y,a*.55,b*.45,1.200);else if(h)g+=strooi([h],5,x,y,a*.6,b*.5,1.100);
   if(zoet)g+=strooi([F.f[0]],7,x,y,a*.72,b*.62,1.300,18);if(gr[0])g+=strooi([gr[0]],h||kaas?3:6,x+(h||kaas?a*.3:0),y+(h?b*.35:0),a*(h||kaas?.45:.68),b*(h||kaas?.4:.58),h||kaas?1.150:1.250,15);if(av&&!h)g+=strooi(['avocado'],3,x,y,a*.5,b*.4,1.300,12);
   return g+(/honing/.test(n)?l('M'+(x-a*.6)+' '+(y+2)+'q6-7 12 0t12 0 12-2','#dc9a35',2.200):'')+(zoet?'':strooi(['kruid'],2,x,y,a*.5,b*.5,.8))};
  if(wafel){const r=(x,y)=>p('M'+(x-29)+' '+y+'v6q3 17 29 17t29-17v-6z','#ddc493',B)+e(x,y,29,18.500,'#f7ebcd',B)+korrel(34,x,y,25,15,'#dcc594',3.200,.3)+e(x,y,23,13.500,smeer,' opacity=".96"')+beleg(x,y-1,24,14);return bord()+r(52,56)+r(107,66)}
  if(stok){const r=(x,y,q)=>'<g transform="rotate('+q+' '+x+' '+y+')">'+p('M'+(x-52)+' '+y+'q0-17 20-17h64q20 0 20 17v5q0 14-20 14h-64q-20 0-20-14z','#c98945',B)+e(x,y,49,14,'#fbf0d2',O)+e(x,y,45,11.500,smeer)+beleg(x,y-2,44,10)+'</g>';return plank()+r(80,42,-4)+r(82,68,-4)}
  const snee=(x,y,q)=>'<g transform="rotate('+q+' '+x+' '+y+')">'+p('M'+(x-29)+' '+(y+20)+'v-24q-7-3-5-12 4-11 34-11t34 11q2 9-5 12v24q0 5-5 5h-48q-5 0-5-5z','#a96f36',B)+p('M'+(x-29)+' '+(y+15)+'v-24q-7-3-5-10 4-9 34-9t34 9q2 7-5 10v24q0 5-5 5h-48q-5 0-5-5z','#d79a55',B)+p('M'+(x-25)+' '+(y+13)+'v-24q-6-2-4-7 4-6 29-6t29 6q2 5-4 7v24q0 3-3 3h-43q-3 0-3-3z','#f6e2b4')+p('M'+(x-21)+' '+(y+10)+'q-3-12-1-23 8-7 22-6t22 5q2 12-1 23-10 5-21 4t-21-3z',smeer)+beleg(x,y-1,24,14)+'</g>';
  return bord()+snee(49,56,-7)+snee(109,64,6)},
 tosti(n,t,F){return bord()+[[58,54,-8],[100,66,6]].map(([x,y,q])=>'<g transform="rotate('+q+' '+x+' '+y+')">'+p('M'+(x-30)+' '+(y+18)+'l30-38 30 38z','#a96f36',B)+p('M'+(x-31)+' '+(y+12)+'l31-38 31 38z','#dda35a',B)+l('M'+(x-14)+' '+(y+3)+'l12-14M'+(x-2)+' '+(y+4)+'l12-13','#a96f36',2.600)+p('M'+(x-30)+' '+(y+13)+'h60v3q-6 0-8 4t-6-1-9 1-10 0-10 1-9-4-8-1z','#f7cf62',O)+l('M'+(x-26)+' '+(y+13.500)+'h52','#ee9d92',2.600)+'</g>').join('')+strooi(['blad','tomaat'],4,124,42,12,6,1)},
 omelet(n,t,F){const v=zonder(F.g.concat(F.p.filter(x=>!/^ei$/.test(x)).map(x=>/kalkoen/.test(n)&&x==='kip'?'ham':x)),'avocado');if(!v.length)v.push('kruid');const br=/boterham|brood|toast/.test(n);
  return bord()+(br?at(p('M96 34q14-10 34-4 8 4 4 10l-2 18q-18 8-36 2z','#d79a55',B)+p('M100 37q13-7 28-3 6 3 2 7l-2 13q-13 5-27 1z','#f6e2b4'),1,-9):'')+p('M26 66q2-34 50-36 46 0 52 30-6 10-22 14-34 12-62 6-16-4-18-14z','#e2aa3e',B)+strooi(v.slice(0,4),14,72,73,40,8,1.050)+p('M26 62q4-32 50-33 44 0 51 27-20 14-50 16-34 2-51-10z','#f8d468',B)+l('M40 54q10-14 32-15M84 41q14 2 22 8','#fdeeb4',3)+[[56,58],[78,50],[96,60],[68,64]].map(([x,y])=>e(x,y,5.500,2.400,'#dc9f3c',' opacity=".7"',rnd(-20,10))).join('')+strooi(['lente','kruid'],8,78,54,36,10,.85)},
 shakshuka(n,t,F){return pan('#cf4a2f',strooi(['paprika','tomaatpart','ui'].concat(F.g.includes('spinazie')?['spinazie']:[]),22,70,57,50,26,1)+l('M24 48q18-16 42-18','#f09a7c',2.400,.7))+at(S.eidooier,46,50,1.300)+at(S.eidooier,88,45,1.300,20)+at(S.eidooier,70,70,1.350,-10)+strooi(F.t.includes('feta')?['kruid','feta']:['kruid'],9,70,57,46,22,.75)+damp.replace(/M66/,'M56').replace(/M82/,'M72').replace(/M98/,'M88')},
 roerei(n,t,F){let g='';for(let i=0;i<13;i++){const h=i*2.400,r=Math.sqrt((i+.5)/13);g+=[x=>x][0]('');}
  const W2=[];for(let i=0;i<15;i++){const r=Math.sqrt((i+.5)/15),h=i*2.400;W2.push([80+Math.cos(h)*r*36,58+Math.sin(h)*r*17])}
  W2.sort((a,b)=>a[1]-b[1]);g=W2.map(([x,y],i)=>at(p('M-11 2q-1-8 6-8 6-4 12 1 6 2 4 7-4 5-10 3-9 3-12-3z',i%3?'#f8d25e':'#fbe08a',O)+l('M-5-2q4-3 8-1','#fff3c4',1.600),x,y,1.050,rnd(-25,25))).join('');
  return bord()+g+strooi(zonder(F.g,'avocado').slice(0,2).concat('lente'),9,80,56,34,14,.95)},
 eieren(n,t,F){const s=F.g[0]||'tomaat';return bord()+[[52,50],[78,44],[104,50],[62,68],[92,68]].map(([x,y],i)=>at(S.eihalf,x,y,1.700,rnd(-16,16))).join('')+strooi([s],5,122,66,8,8,1.250)+strooi([s],3,38,68,7,5,1.250)+strooi(['kruid'],5,80,58,34,14,.8)},
 soep(n,t,F){const kl=/tomaat|tomaten|gazpacho|paprika/.test(n)?'#dc5a37':/pompoen|wortel|zoete aardappel|linzen/.test(n)?'#e88f3a':/erwt|broccoli|spinazie|courgette|prei|waterkers|groene/.test(n)?'#93b45a':/champignon|paddenstoel/.test(n)?'#c4a27a':/bloemkool|asperge|witloof|knolselder|aardappel/.test(n)?'#f2e4bd':/ui(en)?soep/.test(n)?'#b9793c':/tomaat|tomaten/.test(t)?'#dc5a37':'#ecb958';
  const held=/kippensoep|bouillon|ramen|pho|minestrone|groentesoep|miso|noedel|goulash/.test(n),st=F.p.map(x=>x==='ei'?'eihalf':x==='zalm'?'zalmblok':x).concat(held?F.g:[],F.b).filter(x=>S[x]);
  return kom(kl,(F.z.includes('noedel')||F.z.includes('pasta')||/ramen|pho|vermicelli/.test(n)?slier(74,54,40,18,'#f3dc98','#f9e8b4'):'')+l('M30 42q18-14 46-16','#fff',2.600,.45))+(held?strooi(st.length?st:['wortel','prei','kip'],14,80,52,50,21,1.100):l('M54 54q10-13 28-9 16 5 6 13-12 7-20 0','#fff6e0',3.200,.9)+strooi(st.length?st.slice(0,2):[],st.length?8:0,88,50,36,15,1.100))+strooi(['kruid'],held?5:7,78,52,30,13,1.050)+damp},
 pasta(n,t,F){const lang=/spaghetti|tagliatelle|linguine|noedel|noodle|\bmie\b|udon|pad thai|carbonara|soba|bami/.test(n)||(F.z.includes('noedel')&&!F.z.includes('pasta')),wok=/noedel|noodle|\bmie\b|udon|pad thai|soba|bami/.test(n)||F.z[0]==='noedel',gn=/gnocchi/.test(n),ra=/ravioli|tortellini/.test(n),
   ks=kleurSaus(n)||kleurSaus(t)||(wok?'#9c6238':'#d3573a'),ht=F.p.filter(x=>x!=='ei'||wok).map(x=>({ei:'eihalf',zalm:'zalmblok',witvis:'tonijn'}[x]||x)),v=F.g.slice(0,3),bolo=/bolog|gehakt/.test(n)||F.p[0]==='gehakt';let g;
  if(lang){g=kom(wok?'#c98f4e':'#e7c878',slier(80,50,64,30,wok?'#e2b368':'#f3d88e',wok?'#efc983':'#f9e6b0'));g+=wok?strooi(ht.slice(0,1).concat(v,ht[0]||'paprika'),17,80,47,46,20,1.150)+strooi(['lente','sesam'],10,80,48,42,17,.95):p('M44 50q2-15 22-15 26-5 40 5 14 8 6 18-12 12-36 11-34 0-32-19z',ks,O)+(ks==='#f3e2b6'?'':l('M54 46q10-8 24-7','#f6a88c',2,.7))+(bolo?strooi(['gehakt'],14,79,51,28,12,1.050):strooi(ht.concat(v).slice(0,3),10,79,49,28,12,1.100))+strooi(['basil'],3,80,44,11,5,1.300)+strooi(['kaasrasp'],5,80,48,24,9,1)}
  else{const st=gn?'gnocchi':ra?'ravioli':'penne';g=kom(gn||ra?'#dcb768':'#d9a94f',strooi([st],46,80,51,58,28,1.300,70));const lk=ks==='#8dab58'?'#7fa64a':ks;
   g+=bolo?p('M44 50q2-15 22-15 26-5 40 5 14 8 6 18-12 12-36 11-34 0-32-19z',ks,O)+strooi(['gehakt'],14,79,51,28,12,1.050):l('M34 50q12-9 24-4M70 38q14-6 26 1M88 62q16 4 28-6M46 66q12 6 26 1',lk,5,.85);
   g+=bolo?'':strooi(ht.slice(0,1).concat(v,F.t.filter(x=>x==='mozza'||x==='feta')),13,80,48,45,20,1.180);g+=strooi(['basil'],4,80,46,24,10,1.150)+strooi(['kaasrasp'],bolo?6:4,80,48,28,11,.95)}
  return g+damp},
 stoof(n,t,F){if(F.z.includes('rijst'))return T.curry(n,t,F);const friet=F.z.includes('friet')||/stoofvlees|stoverij|carbonade/.test(n),kl=/chili|goulash|tomat|tomaat|ratatouille/.test(t)&&!friet?'#b8472c':'#8a4f2c',st=(F.p.map(x=>({ei:'eihalf'}[x]||x)).concat(F.b,F.g.filter(x=>x!=='ui'))).filter(x=>S[x]);
  if(/vol-au-vent|videe|koninginnenhapje/.test(n)){return bord()+(friet||F.z.includes('friet')?strooi(['friet'],20,114,54,20,16,1.050,80):strooi(['blad','tomaat'],8,116,56,18,14,1.200))+saus(68,77,31,13,'#f7e7bd')+p('M36 48v22q2 11 24 11t24-11V48z','#d99a4e',B)+l('M38 56q22 9 44 0M38 63q22 9 44 0M38 70q22 9 44 0','#b57a35',1.500)+e(60,48,24,11,'#eabf74',B)+e(60,47,19,8,'#f7e7bd',O)+strooi(['kip','champignon','bal'],8,60,44,15,6,.8)+strooi(['kruid'],3,60,42,10,3,.9)+damp}
  if(friet){let g=bord();return g+strooi(['friet'],22,109,56,25,17,1.050,80)+saus(56,64,28,20,kl)+strooi(['rund'],9,58,62,20,11,1.250)+strooi(['kruid'],3,58,60,16,8,.9)+strooi(['blad'],3,88,86,16,3,1)}
  return pot(kl,strooi(st.length?st:['rund','wortel'],26,80,51,55,24,1.080)+l('M34 42q18-13 44-15','#fff',2.200,.35),SERVIES.indexOf(sv)%2?['#c5694b','#e09a7e','#9c4d33']:null)+strooi(['kruid','lente'],7,80,50,36,14,.95)+(F.z.includes('rijst')?'':'')+damp},
 curry(n,t,F){const kl=kleurSaus(n)||(/dahl|\bdal\b|linzen/.test(n)?'#e3a03c':kleurSaus(t)||'#e6a742'),st=F.p.map(x=>({ei:'eihalf',zalm:'zalmblok',witvis:'tonijn'}[x]||x)).concat(F.b,F.g.filter(x=>!/ui|tomaat/.test(x))).filter(x=>S[x]&&!(x==='linze'));
  return kom(kl,(F.b.includes('linze')?korrel(60,58,54,44,24,'#f2c069',3.200,.6)+korrel(30,58,54,42,22,'#bf7a26',2,.6):'')+l('M24 46q10-14 26-17','#fff',2.200,.5))+(F.g.includes('spinazie')?strooi(['spinazie'],3,48,60,20,8,1):'')+strooi(zonder(st,'spinazie').slice(0,4),st.length?13:0,54,50,33,19,1.120)+berg(110,60,33,29,'#fffaf0',46)+strooi(['kruid'],5,70,46,34,13,1)+at(S.limoen,134,60,1.250,-20)+damp},
 roerbak(n,t,F){const st=F.p.map(x=>({ei:'eihalf',zalm:'zalmblok',witvis:'tonijn'}[x]||x)).concat(F.g,F.b).filter(x=>S[x]);const noed=F.z.includes('noedel');if(noed)return T.pasta(n,t,F);const gr=F.z.includes('graan');
  return kom(gr?'#e9cf97':'#fffaf0',korrel(90,80,50,59,28,gr?'#c9a563':'#d9caa9',1.900,2.800))+strooi((st.length?st:['kip','paprika','broccoli']).slice(0,4),19,78,47,38,18,1.180)+(kleurSaus(t)?l('M50 60q14 8 30 3t28 2',kleurSaus(t),3.200,.75):'')+strooi(['lente','sesam'],10,80,47,38,16,.95)+damp},
 rijstpan(n,t,F){const risotto=/risotto/.test(n),kl=risotto?'#f6e6bb':/paella/.test(n)?'#f0be4c':/nasi|gebakken rijst|jambalaya/.test(n)?'#e2ae62':'#f3d48f',st=F.p.map(x=>({ei:'eihalf',zalm:'zalmblok'}[x]||x)).concat(F.g,F.b).filter(x=>S[x]).filter(x=>!(x==='eihalf'&&/nasi/.test(n)));const b=korrel(110,70,54,54,28,risotto?'#d9bf85':'#fbe6ae',2.300,3.200)+strooi(st.length?st:['erwt','wortel','kip'],20,70,54,46,23,1.080);
  return /paella|jambalaya/.test(n)?pan(kl,b)+at(S.citroen,34,60,1.300,-20)+at(S.citroen,106,60,1.300,20):kom(kl,at(b,10,-4))+strooi(risotto?['kaasrasp','kruid']:['lente','kruid'],8,80,48,36,15,1)+(/nasi/.test(n)?at(S.eidooier,82,42,1.500):'')+damp},
 kombowl(n,t,F){const gr=F.z.includes('graan'),h=(F.p.map(x=>({ei:'eihalf',zalm:'zalmblok',witvis:'tonijn'}[x]||x)).concat(F.b)).filter(x=>S[x]),v=F.g.map(x=>x==='wortel'?'wortelrasp':x).concat(F.f.filter(x=>x==='mango')),vak=[...h.slice(0,2),...v];if(!vak.length)vak.push('blad','tomaat','komkommer');for(let i=0,m=vak.length;vak.length<5;i++)vak.push(vak[i%m]);
  const P=[[80,30,24,7],[118,43,17,11],[104,65,20,9],[56,65,20,9],[42,43,17,11]],V=vak.slice(0,5);
  return kom(gr?'#ecd29a':'#fffaf0',korrel(90,80,50,59,28,gr?'#c9a563':'#d9caa9',1.900,2.800))+V.map((k,i)=>k==='avocado'?[0,1,2,3].map(j=>at(S.avocado,P[i][0]-8+j*5,P[i][1]-3+j*2.600,1.300,-12)).join(''):strooi([k],k==='wortelrasp'?9:k==='blad'||k==='spinazie'?6:7,P[i][0],P[i][1],P[i][2]*.8,P[i][3],1.120,k==='komkommer'?12:35)).join('')+strooi(['sesam'],16,80,50,46,20,1.100)+strooi(['lente'],4,80,48,14,6,1)+l('M58 50q10-6 20 0t22 0',/pinda|tahin|hummus/.test(t)?'#d9ab62':'#fdf3da',2.600,.95)},
 salade(n,t,F){const gr=F.z.includes('graan')||F.z.includes('rijst'),li=F.b.includes('linze'),v=zonder(F.g,'blad','rucola','spinazie'),h=F.p.map(x=>({ei:'eihalf',zalm:'zalmblok',witvis:'tonijn'}[x]||x)).concat(zonder(F.b,'linze')),tp=F.t.filter(x=>/feta|mozza|walnoot|noot|cashew/.test(x)),mix=h.concat(v.length?v:['tomaat','komkommer'],tp).filter(x=>S[x]).slice(0,6);
  if(li||gr)return kom(li?'#9a6a42':F.z.includes('rijst')?'#fbf4e2':'#ecd29a',li?strooi(['linze'],80,80,50,59,28,1.150):korrel(130,80,50,59,28,'#c9a052',2.500,1.200)+korrel(60,80,50,58,27,'#fdf0c8',2.300,.8))+strooi(mix,22,80,49,50,22,1.050)+strooi(['kruid','rucola'],8,80,48,42,17,1);
  const bl=F.g.filter(x=>/blad|rucola|spinazie/.test(x));if(!bl.length)bl.push('blad');bl.push('blad');return kom('#5f8f48',strooi(bl.concat('spinazie'),26,80,50,58,27,1.350,170))+strooi(bl,9,80,20,46,3,1.250,30)+strooi(mix,19,80,47,46,20,1.180)+strooi(bl,5,80,48,44,18,.95)+l('M52 52q10-7 18 0t18 0 18-2','#f8ecc4',2.200,.8)},
 caprese(n,t,F){let g=bord();const P=[];for(let i=0;i<14;i++){const h=i/14*6.283-1.200;P.push([80+Math.cos(h)*36,60+Math.sin(h)*18,i])}
  P.sort((a,b)=>a[1]-b[1]).forEach(([x,y,i])=>{g+=i%2?e(x,y,11.500,9,'#fffdf6',B)+l('M'+(x-6)+' '+(y-3)+'q4-3 8-1','#e2d6bc',1.500):at(S.tomaat,x,y,1.850)});
  return g+strooi(['basil'],9,80,58,38,17,1.350)+strooi(F.g.includes('blad')||F.g.includes('rucola')?['blad']:['basil'],5,80,60,12,6,1.200)+l('M46 60q10-8 18 0t20 0 24-3','#5b3324',2)},
 ovenschotel(n,t,F){const gek=/crumble/.test(n),sho=F.p.filter(x=>x!=='ei').concat(F.g).filter(x=>S[x]);
  if(gek){const fr=F.f.length?F.f:['appel'];return oven('#d98a4a',strooi(fr.slice(0,2),14,80,52,58,22,1.350)+strooi(['granola'],30,80,50,60,24,1.250)+strooi([fr[0]],7,80,50,50,16,1.300))+damp}
  if(/witloof|witlof/.test(n)){let g='';[36,58,80,102,124].forEach((x,i)=>{g+=at(p('M-10-20q10-9 20 0l1 40q-11 8-22 0z','#ee9d92',B)+l('M-7-14q7-4 14 0M-8 0q8-4 16 0M-8 12q8-4 16 0','#fbd3cc',1.500)+p('M-6-21q6-10 12 0-6 4-12 0z','#fbf7dc',O),x,52,1,rnd(-3,3))});return oven('#f3dfa8',g+p('M10 40q12-9 24-2t24-3 24 4 24-3 24 3 24-2v26q-12 7-24 1t-24 3-24-3-24 3-24-4-24 3z','#f8e2a0',O)+[[34,46],[60,56],[82,46],[106,55],[128,48],[48,60],[94,62]].map(([x,y])=>e(x,y,7,3.200,'#d9963a',' opacity=".75"',rnd(-20,20))).join('')+strooi(['kruid'],5,80,50,54,12,.8))+damp}
  if(/gevulde?/.test(n)){const gv=['paprika','courgette','aubergine','tomaat','zoet'].find(k=>F.g.includes(k)||F.z.includes(k))||'paprika',K={paprika:['#d5442f','#f08a75'],courgette:['#4f7d3c','#eef0c4'],aubergine:['#5b3f6e','#f0e2c0'],tomaat:['#d9503a','#f08a75'],zoet:['#b8622a','#f2a05c']}[gv],vl=[F.p[0]==='kip'?'kip':'gehakt'].concat(zonder(F.g,gv).slice(0,2),'mais');return oven('#eadbb8',[[44,40],[108,38],[50,64],[114,64]].map(([x,y])=>e(x,y,28,12.500,K[0],B)+e(x,y-1,23,9,K[1],O)+strooi(vl.filter(q=>S[q]),10,x,y-3,17,5,.95)+strooi(['kaasrasp','kruid'],4,x,y-5,14,3,.9)).join(''))+damp}
  if(/parmentier|shepherd|puree/.test(n)){let d='';for(let y=32;y<78;y+=8)d+='M14 '+y+'q8-6 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0';return oven('#f6dd9a',l(d,'#dba851',2.800)+l(d.replace(/M14 /g,'M16 '),'#fdf0c6',1.700,.8)+strooi(['kruid'],8,80,50,56,18,.85))+damp}
  if(/lasagne|moussaka/.test(n)){return bord()+p('M34 58l40-20 52 14v26l-42 20-50-16z','#c8452c',B)+[0,1,2].map(i=>l('M34 '+(63+i*7)+'l50 16 42-20',L,4.600)+l('M34 '+(63+i*7)+'l50 16 42-20',/moussaka/.test(n)&&i%2?'#6b4b7c':'#f6dd9c',3)).join('')+p('M34 58l40-20 52 14-42 22q-5 9-9 0-7 9-11-3-7 6-10-4-8 3-20-9z','#f8d775',B)+[[62,52],[84,50],[98,57],[78,62]].map(([x,y])=>e(x,y,6.500,2.900,'#d98a35',' opacity=".8"')).join('')+strooi(['basil'],3,82,48,8,4,1.300)+strooi(['rucola'],3,124,78,10,5,1)+damp}
  return oven('#f3d98c',strooi((F.z.includes('pasta')?['penne']:F.z.includes('aardappel')?['aardappel']:[]).concat(sho.length?sho:['aardappel','broccoli']),28,80,52,64,24,1.200)+strooi(['kaasrasp'],22,80,52,64,24,1.500)+[[40,42],[72,58],[104,44],[122,62],[52,66],[88,36]].map(([x,y])=>saus(x,y,11,6.500,'#f9dc84',0)+e(x+2,y,5,2.300,'#d9963a',' opacity=".7"')).join('')+strooi(sho.slice(0,3),9,80,50,58,20,1.050)+strooi(['kruid'],7,80,50,58,20,.85))+damp},
 quiche(n,t,F){const v=F.p.filter(x=>x!=='ei').concat(F.g,F.t.filter(x=>x==='feta')).filter(x=>S[x]);let r='';for(let i=0;i<30;i++){const h=i/30*6.283;r+=e(80+Math.cos(h)*62,56+Math.sin(h)*34,7.500,6,'#d99a4e',O)}
  return schaduw(80,107,58)+p('M16 58q4 40 64 44 60-4 64-44z','#c4803a',B)+r+e(80,56,57,29.500,'#f8d977',B)+l('M36 46q16-14 42-15','#fdf0bd',2.600)+[[50,52],[82,42],[108,54],[74,68],[98,70]].map(([x,y])=>e(x,y,7.500,3.300,'#dc9f3c',' opacity=".65"')).join('')+strooi((v.length?v:['spinazie','tomaat']).slice(0,4),19,80,56,46,22,1.120)+strooi(['kruid'],6,80,56,42,18,.8)+l('M80 56L136 72M80 56l24 27','#b9793c',1.800)},
 pizza(n,t,F){const v=F.p.concat(F.g,F.t.filter(x=>x!=='kaasrasp')).filter(x=>S[x]);return plank()+p('M14 56q4 34 66 36 62-2 66-36z','#b9793c',B)+e(80,54,66,34,'#e2ad62',B)+e(80,54,57,28,'#d3472d',O)+[[52,46],[84,38],[110,50],[70,62],[98,66],[44,60]].map(([x,y])=>saus(x,y,13,8,'#fbe9b0')).join('')+strooi((v.length?v:['tomaat','mozza']).slice(0,4),16,80,53,47,22,1.150)+strooi(['basil'],6,80,53,40,18,1.200)},
 burger(n,t,F){return bord()+strooi(['friet'],11,118,72,18,12,.95,80)+p('M36 78h64q2 15-12 15H48q-14 0-12-15z','#cf8a44',B)+p('M30 72q6-6 12 0t12 0 12 0 12 0 12 0 12 0q2 8-6 8H36q-8 0-6-8z','#86b559',B)+l('M36 67h64',L,11)+l('M36 67h64',/kip/.test(n)?'#dfa75f':F.p.includes('rund')||F.p.includes('gehakt')||!F.b.length?'#7d4a30':'#a8743e',8)+p('M34 58h68l-8 8-8-3-8 8-10-8-8 5-9-6-9 3z','#f7c94f',B)+l('M38 56h60',L,7)+l('M38 56h60','#dc4a36',4)+p('M32 53q0-31 36-31t36 31q0 3-4 3H36q-4 0-4-3z','#dc9a4e',B)+l('M42 42q5-12 20-14','#f6d19a',3)+[[56,34],[68,29],[80,34],[64,42],[78,44],[90,43]].map(([x,y])=>at(S.sesam,x,y,1.500,rnd(-40,40))).join('')},
 ballen(n,t,F){const cho=/choco|cacao/.test(t),kl=cho?'#7a5340':'#b98450';return bord()+[[56,54],[82,48],[108,56],[68,70],[96,72],[82,58]].map(([x,y])=>c(x,y,13.500,kl,B)+l('M'+(x-7)+' '+(y-5)+'q5-6 12-4',cho?'#b48a70':'#e6bd8a',2.200)+korrel(12,x,y+1,9,9,/kokos/.test(t)?'#fffaf0':'#ecd3a0',2.300,1)).join('')},
 cake(n,t,F){const cho=/choco|cacao|brownie/.test(t),kl=cho?['#6f4a36','#54362a','#8f6650']:['#efc983','#c98945','#fbe5b4'],st=(F.f.concat(F.t.filter(x=>/noot|choco/.test(x)))).filter(x=>S[x]);
  if(/muffin|cupcake/.test(n))return bord()+[[50,56],[108,58],[80,72]].map(([x,y])=>p('M'+(x-17)+' '+y+'l5 23h24l5-23z','#c9825a',B)+l('M'+(x-9)+' '+(y+3)+'l2 18M'+x+' '+(y+3)+'v19M'+(x+9)+' '+(y+3)+'l-2 18','#8f5436',1.300)+p('M'+(x-21)+' '+(y+1)+'q-3-12 7-14 4-13 15-12t14 12q10 3 6 14-9 6-21 6t-21-6z',kl[0],B)+l('M'+(x-11)+' '+(y-9)+'q4-8 12-8',kl[2],2.500)+strooi(st.length?st.slice(0,2):['choco'],5,x,y-9,12,6,.85)).join('');
  if(/brownie|blondie|reep|repen|\bbars?\b|flapjack/.test(n))return plank()+[[50,46],[96,42],[72,64],[120,62]].map(([x,y])=>p('M'+(x-20)+' '+y+'l16-10 26 6v14l-16 11-26-7z',kl[1],B)+p('M'+(x-20)+' '+y+'l16-10 26 6-16 11z',kl[0],B)+strooi(st.length?st.slice(0,2):['noot','choco'],4,x+1,y-1,11,3,.7)).join('');
  if(/koek|cookie/.test(n))return bord()+[[52,50],[90,46],[116,62],[64,70],[94,74]].map(([x,y])=>e(x,y+3,20,11.500,'#a96f36',B)+e(x,y,20,11.500,cho&&/cacao/.test(n)?'#7a5340':'#dda660',B)+strooi(st.length?st.slice(0,2):['choco'],5,x,y-1,13,6,.8)).join('');
  if(/taart|cheesecake|tiramisu/.test(n))return bord()+p('M30 66l74-32 22 10v24L52 92 30 84z','#f6e2b4',B)+l('M31 74l22 9 72-24',cho?'#6f4a36':'#e48a92',4)+l('M31 84l21 8 74-24','#b9793c',5)+p('M30 66l74-32 22 10-74 32z',cho?'#7a5340':'#fffaf0',B)+strooi(st.length?st.slice(0,2):['aardbei'],7,82,52,28,6,1.150);
  return plank()+p('M34 46q0-10 10-14 30-12 62-6 16 4 16 14v28q0 6-8 7l-66 6q-14 0-14-8z',kl[1],B)+p('M34 46q0-13 16-13t18 13v28q0 7-8 7H42q-8 0-8-7z',kl[0],B)+korrel(16,51,60,12,14,kl[1],2.200,.5)+p('M118 56q0-11 13-11t13 11l-1 18q0 5-5 5h-14q-5 0-5-5z',kl[0],B)+strooi(st.length?st.slice(0,2):['noot'],7,86,34,28,4,1)},
 ijs(n,t,F){const k=F.f[0]||'aardbei',kl={aardbei:'#f0a3a0',framboos:'#e58398',mango:'#f7c060',banaan:'#f8e9ab',bes:'#9a8cc2'}[k]||'#fbf0d2';return kom('#fffaf0')+[[56,40],[102,40],[80,48]].map(([x,y],i)=>c(x,y,19,[kl,'#fbf0d2',kl][i],B)+l('M'+(x-11)+' '+(y-7)+'q6-9 17-7','#fff',3,.7)).join('')+strooi([k],7,82,62,40,6,1.150)},
 snack(n,t,F){const all=F.f.concat(F.g),dip=/hummus/.test(n)?'#e6c88d':/pindakaas|notenpasta/.test(n)?'#c0833f':/cottage|yoghurt|kwark|skyr|dip/.test(n)?'#fffdf6':'',extra=F.t.map(x=>x==='kaasrasp'?'kaasblok':x).filter(x=>!(x==='feta'&&dip)&&S[x]);
  const stok=(kl,li)=>l('M-14 3L14-3',L,8.400)+l('M-14 3L14-3',kl,6)+l('M-11 1L11-3.600',li,1.500);
  if(dip&&F.g.length){const K={wortel:['#ea8636','#fbc48c'],komkommer:['#8fbb62','#eaf5d2'],paprika:['#dc4a36','#f7a08f']};let g=plank();const ks=F.g.filter(x=>K[x]);if(!ks.length)ks.push('wortel');for(let i=0;i<14;i++){const k=K[ks[i%ks.length]],x=i<7?18+i*2+14:104+(i-7)*3+8,y=40+(i%7)*5.600;g+=at(stok(k[0],k[1]),x,y,1.050,i<7?-14:10)}
   return g+p('M50 50q2 30 20 34h20q18-4 20-34z',sv[1],B)+e(80,50,31,15,sv[0],B)+e(80,50,26,11.500,dip,O)+krul(dip==='#fffdf6'?'#e3d7bd':'#c99f58',78,50)+strooi(['kruid','kikker'].slice(0,/hummus/.test(n)?2:1),4,82,48,12,4,.8)}
  if(/edamame/.test(n))return kom('#8fb45c',strooi(['edamame'],40,80,50,58,27,1.700,90))+strooi(['edamame'],12,80,44,42,14,1.800,90)+korrel(26,80,46,44,18,'#fff',1.900,.4);
  if(/chocola/.test(n))return plank()+[[40,44],[58,40],[44,58],[62,54],[48,72],[66,68]].map(([x,y])=>p('M'+(x-9)+' '+(y-4)+'l16-3 3 10-16 4z','#6f4a36',B)+p('M'+(x-5)+' '+(y-2)+'l9-1.600 1.600 5-9 2z','#8b614a')).join('')+strooi(extra.filter(x=>x!=='choco').length?extra.filter(x=>x!=='choco'):all.length?all:['noot'],14,110,56,26,18,1.350);
  if(/reep/.test(n))return bord()+at(p('M-32-9h60l6 6v14l-6 4h-60l-6-5v-14z','#7a5340',B)+l('M-28-5h54','#b48a70',2.600)+[-18,-4,10,22].map(x=>l('M'+x+'-8q4 8 0 21','#54362a',1.700)).join(''),62,54,1,-10)+strooi(all.length?all.slice(0,1):extra.length?extra:['noot'],6,112,70,18,10,1.500);
  const st=all.length?all:F.p.map(x=>x==='ei'?'eihalf':x).filter(x=>S[x]);if(!st.length)st.push('noot');
  return bord()+strooi([st[0]],15,dip||st[1]||extra[0]?62:80,60,dip||st[1]||extra[0]?30:42,19,1.500,st[0]==='appel'||st[0]==='peer'?25:40)+(dip?p('M92 52q2 22 12 24h14q12-2 14-24z',sv[1],B)+e(112,52,21,10.500,sv[0],B)+e(112,52,17,7.800,dip,O)+l('M102 51q6-5 12-1t8-1','#fff',2,.6):(st[1]||extra[0])?strooi([st[1]||extra[0]],12,113,60,18,15,1.350):'')},
 rauw(n,t,F){return T.snack(n,t,F)},
 mossel(n,t,F){let g='';for(let i=0;i<20;i++){const r=Math.sqrt((i+.5)/20),h=i*2.400;g+=at(p('M-10 0q3-9 12-7 8 2 8 7-4 6-11 5-7 0-9-5z','#3f4657',O)+p('M-6 0q3-5 8-4t5 4q-4 3-8 3t-5-3z','#f2b277'),80+Math.cos(h)*r*48,46+Math.sin(h)*r*21,1.150,rnd(-60,60))}return pot('#e9dcb8',g,['#4c4b4a','#6d6b69','#333'])+strooi(['kruid','prei'],8,80,44,42,16,.9)+damp},
 stamppot(n,t,F){const g=F.g.length?F.g:['wortel'],oranje=/wortel|hutsepot|pompoen/.test(t);return bord()+berg(80,74,49,46,oranje?'#f3c069':'#f1e2a4',0)+strooi(g.slice(0,2),18,80,63,38,14,.72)+l('M46 60q10-16 26-20M96 42q14 5 20 16','#fff6d6',2.600,.7)+at(S.worst,74,50,2.300,-10)+at(S.worst,92,62,2.300,-4)+strooi(['kruid'],4,62,72,22,6,.9)+damp},
 /* niets herkend: een gedekt bord, zonder iets te beloven dat er niet in zit */
 stolp(){return bord()+l('M80 24v-3',L,4)+c(80,17,5,'#d4a557',B)+p('M34 66q0-42 46-42t46 42q-46 14-92 0z','#e3e4dd',B)+p('M34 66q46 14 92 0v5q-46 14-92 0z','#c9cbc1',B)+l('M46 58q4-22 24-26','#fff',4,.85)},
 bordje(n,t,F){const h=F.p.find(x=>GROOT[x]),z=F.z[0],v=F.g.filter(x=>x!=='ui'||F.g.length<2),ks=kleurSaus(n);let g=bord();
  g+=z==='rijst'?berg(108,58,29,25,'#fffaf0',40):z==='graan'?berg(108,58,29,24,'#eccf92',44,'#c39a4d'):z==='puree'?berg(108,60,29,24,'#f7e4a6',0)+l('M92 48q8-8 17-3t16 1M94 56q10-5 24-1','#dfb964',2):z==='pasta'?strooi(['penne'],14,108,52,24,14,1.100,70):z==='noedel'?slier(108,52,26,14,'#f3d88e','#f9e6b0'):!z?strooi([v[1]||v[0]||'blad'],10,109,50,22,12,1.350):strooi([z==='zoet'?'zoet':z==='friet'?'friet':'aardappel'],z==='friet'?18:12,109,52,23,14,z==='friet'?1:1.250,z==='friet'?80:30);
  if(!v.length)v.push('blad','tomaat');
  if(v[0]==='sperzie'||v[0]==='asperge'){for(let i=0;i<9;i++)g+=at(S[v[0]],50+(i%3)*4,38+i*2.700,1.700,-10+rnd(-7,7))}else g+=strooi([v[0]],10,51,46,24,10,1.350);
  if(v[z?1:2])g+=strooi([v[z?1:2]],6,120,76,13,6,1.150);
  if(ks)g+=saus(72,76,34,17,ks);
  return g+(h?at(GROOT[h],74,71,1.080,-4):F.b.length?strooi(F.b,16,74,72,26,10,1.200):strooi(v.slice(0,3),12,74,72,28,10,1.250))+strooi(['kruid'],4,74,68,20,6,.85)+(h==='zalm'||h==='witvis'?at(S.citroen,36,70,1.300,-16):'')+damp}
};

/* ---------- welk gerecht wordt het? eerst de naam, dan de bereiding ---------- */
function soort(n,t,m,cat,F){const is=re=>re.test(n);
 if(is(/overnight|chia ?pudding|bircher|trifle|in een pot/))return 'potje';
 if(is(/smoothie ?bowl|aça[iï]|acai/))return 'yoghurt';
 if(is(/^gevulde ei|^(gekookte )?eitjes/))return 'eieren';
 if(is(/wentelteef/))return 'toast';
 if(is(/baked oats/))return 'pap';
 if(is(/balletjes.*\bbrood$/))return 'bordje';
 if(is(/^(?!brood|boterham|toast|stokbrood).*salade.*\bbrood$/))return 'salade';
 if(is(/bananenmelk|fruitmelk|chocomelk|chocolademelk|smoothie|shake|latte|\bchai|limonade|lassi|\bsap\b|drankje/))return 'smoothie';
 if(is(/glas melk/))return 'melkfruit';
 if(is(/pannenkoek|pancake|(?<!rijst|mais|maïs)wafel|cr[eê]pe/))return 'pannenkoek';
 if(is(/crumble/))return 'ovenschotel';
 if(is(/muffin|cupcake|brownie|blondie|koekje|\bkoek\b|cookie|flapjack|cheesecake|tiramisu|bananenbrood|banana bread|\bcake|mueslireep|havermoutreep|havermoutrepen/))return 'cake';
 if(is(/energ\w* ?(bal|bites)|bliss|dadelbal|eiwitbal|proteïnebal/))return 'ballen';
 if(is(/roomijs|\bijs\b|ijsje|nice ?cream|sorbet/))return 'ijs';
 if(is(/pizza|flammkuchen|plaattaart/))return 'pizza';
 if(is(/quiche|frittata|hartige taart|groentetaart/))return 'quiche';
 if(is(/taart/))return F.f.length||/suiker|choco/.test(t)?'cake':'quiche';
 if(is(/ovenschotel|gratin|lasagne|moussaka|gevulde?\b|parmentier|shepherd|uit de oven met kaas|(witloof|witlof).*(ham|hesp|kaas|oven)|(ham|hesp).*(witloof|witlof)/))return 'ovenschotel';
 if(is(/mossel/))return 'mossel';
 if(is(/burger/))return 'burger';
 if(is(/taco|nacho/))return 'taco';
 if(is(/wrap|burrito|fajita|tortilla|d[uü]r[uü]m|pita|quesadilla|kapsalon/))return 'wrap';
 if(is(/omelet/))return 'omelet';
 if(is(/shakshuka/))return 'shakshuka';
 if(is(/roerei|scrambled/))return 'roerei';
 if(is(/tosti|croque/))return 'tosti';
 if(is(/toast|boterham|sandwich|\bbrood(je|jes)?\b|bagel|stokbrood|baguette|ciabatta|crostini|bruschetta|rijstwafel|maiswafel|cracker|smos/)&&!is(/gehaktbrood/))return 'toast';
 if(is(/soep|bouillon|ramen|\bpho\b|velout|minestrone|gazpacho/))return 'soep';
 if(is(/stamppot|stoemp|hutsepot|boerenkool met/))return 'stamppot';
 if(is(/curry|dahl|\bdal\b|masala|korma|kerrie|sat[eé]/))return 'curry';
 if(is(/chili|stoof|stoverij|goulash|rago[uû]t|hachee|ratatouille|carbonade|vol-au-vent|tajine|cassoulet/))return 'stoof';
 if(is(/risotto|paella|nasi|gebakken rijst|jambalaya|pilaf/))return 'rijstpan';
 if(is(/pasta|spaghetti|noedel|penne|tagliatelle|macaroni|orzo|\bmie\b|udon|bami|pad thai|fusilli|linguine|gnocchi|ravioli|tortellini|farfalle|rigatoni|carbonara|bolog/))return is(/salade/)?'pasta':'pasta';
 if(is(/caprese/))return 'caprese';
 if(is(/poke|buddha|bowl/)&&!F.f.some(x=>x!=='mango'))return 'kombowl';
 if(is(/salade|couscous|tabouleh|quinoa|bulgur/)&&!(is(/bulgur|quinoa/)&&F.p.length&&!is(/salade/)))return 'salade';
 if(is(/^(griekse )?(volle |magere )?(yoghurt|kwark|skyr)/))return 'yoghurt';
 if(is(/havermout|porridge|\bpap\b|griesmeel|rijstpap/))return 'pap';
 if(is(/yoghurt|kwark|skyr|granola|muesli|cottage/)&&!is(/^(dadel|appel|peer|wortel|paprika|komkommer)/))return 'yoghurt';
 if(is(/gekookte ei|eitjes|gevulde ei/))return 'eieren';
 if(is(/spiegelei|gebakken ei|uitsmijter/))return 'bordje';
 if(is(/roerbak|\bwok/))return 'roerbak';
 if(is(/(?<!kip|kalkoen|spek|biefstuk|vis)(reep\b|reepjes)|^(pure |melk|zwarte )?chocola|^edamame|\bdip\b|crudit|snoep(groente|tomaat)/)||is(/hummus|pindakaas|notenpasta/)&&!F.p.length&&!F.z.length||F.f.length&&!F.p.length&&!F.z.length&&!F.b.length&&n.search(/appel|peer|druif|druiven|dadel|banaan|fruit|mandarijn|sinaas/)===0)return 'snack';
 const leeg=!F.p.length&&!F.z.length&&!F.b.length;
 if(cat==='t'&&leeg&&(F.f.length||F.g.length||F.t.length))return 'snack';
 /* de naam zegt niets: kijk hoe het gemaakt wordt */
 if(m){if(/blender|mixer/.test(m)&&/glas/.test(m))return 'smoothie';if(/ovenschaal|gratineer/.test(m))return 'ovenschotel';if(/staafmixer|bouillon/.test(m)&&/kom/.test(m))return 'soep'}
 if(cat==='o'&&!F.z.length&&(F.p.length?F.p[0]==='ei'&&F.p.length===1:F.f.length))return F.p.length?'roerei':'yoghurt';
 if(leeg&&!F.g.length&&!F.f.length)return 'stolp';
 if(leeg&&F.f.length)return 'snack';
 const groot=F.p.some(x=>/zalm|witvis|rund|worst/.test(x))||/filet|dijen|borst|schnitzel|bout/.test(n);
 if((F.z.includes('rijst')||F.z.includes('graan')||F.z.includes('noedel'))&&!groot)return 'roerbak';
 if(!F.p.length&&!F.z.length&&!F.b.length&&F.g.length)return 'salade';
 return 'bordje'}

/* elke tekening één keer maken; de verwijzingen (gk…) krijgen telkens een nieuw nummer, zodat ze op de pagina uniek blijven */
const klaar=new Map();
window.dishSVG=function(naam,cat,ings,hoe){const k=[naam,cat,(ings||[]).join(';'),hoe].join('|');let v=klaar.get(k);
 if(!v){if(klaar.size>300)klaar.clear();v=teken(naam,cat,ings,hoe);klaar.set(k,v);return v}
 if(!v.includes('gk'))return v;const n=++teller;return v.replace(/\bgk(\d+)/g,'gk$1x'+n)};
function teken(naam,cat,ings,hoe){
 const n=String(naam||'').toLowerCase(),t=n+' '+(ings||[]).join(' ').toLowerCase(),F=zoek(n,ings);zaai(n||'gerecht');sv=SERVIES[Math.floor(R()*SERVIES.length)];
 let g;const s=soort(n,t,String(hoe||'').toLowerCase(),cat,F);try{g=T[s](n,t,F)}catch(x){g=bord()}
 return '<svg class="dish" data-soort="'+s+'" viewBox="0 0 160 118" aria-hidden="true">'+g+'</svg>'}
})();
