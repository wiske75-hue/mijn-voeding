/* Mijn voeding – schermen en knoppen */
{
/* ---------- Hulpjes ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf0=new Intl.NumberFormat('nl-BE',{maximumFractionDigits:0}),nf1=new Intl.NumberFormat('nl-BE',{maximumFractionDigits:1}),nf2=new Intl.NumberFormat('nl-BE',{maximumFractionDigits:2});
const n0=x=>nf0.format(Math.round(x||0)),n1=x=>nf1.format(x||0);
const num=v=>{let x=String(v??'').trim().replace(/\s/g,'');if(!x)return 0;
  if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(x))x=x.replace(/\./g,'').replace(',','.');
  else if(/^-?\d{1,3}(,\d{3})+\.\d+$/.test(x))x=x.replace(/,/g,'');
  else x=x.replace(',','.');
  return +x||0};
const r1=x=>Math.round((+x||0)*10)/10;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pk=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
/* rekenen met datums gebeurt duizenden keren per scherm: elke uitkomst één keer uitrekenen */
const onthoud=f=>{const C=new Map();return (a,b)=>{const q=b===undefined?a:a+'|'+b;let v=C.get(q);if(v===undefined){if(C.size>8000)C.clear();v=f(a,b);C.set(q,v)}return v}};
const addD=onthoud((k,n)=>{const d=pk(k);d.setDate(d.getDate()+n);return key(d)});
const diffD=(a,b)=>Math.round((pk(a)-pk(b))/864e5);
const today=()=>key(new Date());
const monday=onthoud(k=>{const d=pk(k);d.setDate(d.getDate()-(d.getDay()+6)%7);return key(d)});
const nice=k=>{const d=pk(k);return DAYS[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]};
const nItems=n=>n+(n===1?' item':' items');
const frac=n=>{const w=Math.floor(n+1e-9),h=n-w>.25&&n-w<.75;return (w?w:'')+(h?'½':'')||'0'};
const I={
seed:'<svg class="seed" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-8"/><path d="M12 13c0-4-3-6.5-7.5-6.5 0 4 3 6.5 7.5 6.5z" fill="currentColor" fill-opacity=".25"/><path d="M12 11c0-3.5 2.6-6 6.5-6 0 3.5-2.6 6-6.5 6z" fill="currentColor" fill-opacity=".25"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M14.6 5l-7 7 7 7"/></svg>',
 r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9.4 5l7 7-7 7"/></svg>',
 down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 9.7l6 6 6-6"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
 scan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 8v8M10 8v8M13 8v8M17 8v8"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
 rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 9a5 5 0 0 1 8 0l-2.5 2.5"/></svg>',
 cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2.2 11h10.6L20.5 7H6.6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>',
 dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 19.5h14"/></svg>',
 table:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
 dots:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="18.5" cy="12" r="1.9"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
 starF:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
 trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>',
 move:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M14 7l5 5-5 5"/></svg>',
 book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h12v17l-6-4-6 4z"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="5"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
 swipe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>',
 drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5c3.2 4 5.5 7.1 5.5 10a5.5 5.5 0 0 1-11 0c0-2.9 2.3-6 5.5-10z"/></svg>',
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
 dumb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/></svg>',
 filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
 cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
 link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
 pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'
};
const ck=on=>'<span class="ck'+(on?' on':'')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
const MC={p:'var(--p)',c:'var(--c)',f:'var(--f)',vz:'var(--vz)'};

/* ---------- Gegevens ---------- */
/* Onthouden rekenwerk. put() zet altijd een nieuw object neer, dus een zelfde object = zelfde uitkomst.
   Pas gegevens daarom nooit ter plekke aan. leegCaches(soort) wist wat van die soort afhangt. */
let gC=null,gS=null;
const goals=()=>{const s=S.settings.main;if(!gC||gS!==s){gC=maakDoelen(s||{});gS=s}return gC};
const maakDoelen=s=>{const g={...DEF,...s,cyc:{...DEF.cyc,...(s.cyc||{})},train:{on:false,days:[],extra:250,...(s.train||{})}};g.p=g.kcal*g.pp/100/4;g.c=g.kcal*g.pc/100/4;g.f=g.kcal*g.pf/100/9;return g};
/* Trainingen en budget staan los van elkaar.
   Dag: tr = je gelogde trainingen, ex = extra calorieën die jij zelf aanzette.
   Tot v51 kreeg een trainingsdag vanzelf extra. Dagen van vóór train.van houden dat, volgens train.oud (de instelling van toen). */
const trOud=k=>{const t=goals().train;return !t.van?(t.on?t:null):k<t.van&&t.oud&&t.oud.on?t.oud:null};
const trDef=k=>{const t=trOud(k)||goals().train;return t.on&&t.days.includes(pk(k).getDay())?'train':'rest'};
const trVan=k=>(S.days[k]&&S.days[k].tr)||[];
const trPlan=k=>(S.days[k]&&S.days[k].dt)||trDef(k);
const dayType=k=>trVan(k).length?'train':trPlan(k);
const extraVan=k=>{const o=trOud(k);return o?(trPlan(k)==='train'?+o.extra||250:0):+(S.days[k]&&S.days[k].ex)||0};
/* exm = verdeling van die extra calorieën in % eiwit, koolhydraten en vet. Dagen zonder exm (voor v55) hielden alles in koolhydraten. */
const exGram=(ex,m)=>({p:ex*m[0]/400,c:ex*m[1]/400,f:ex*m[2]/900});
const exmVan=k=>!trOud(k)&&S.days[k]&&S.days[k].exm||[0,100,0];
/* basis = je gewone doel, plus = wat de training toevoegt, en de gewone velden zijn het nieuwe totaal */
function gDay(k){const g=goals(),ex=extraVan(k),isTrain=dayType(k)==='train';if(!ex&&!isTrain)return g;if(!ex)return {...g,isTrain,ex};
  const plus=exGram(ex,exmVan(k));return {...g,kcal:g.kcal+ex,p:g.p+plus.p,c:g.c+plus.c,f:g.f+plus.f,isTrain,ex,basis:g,plus}}
const keepDay=d=>(d.recDone&&d.recDone.length)||(d.water&&d.water.length)||(d.tr&&d.tr.length)||d.ex||d.dt||d.tt;
/* velden van een dag wijzigen; een leeg veld verdwijnt, een lege dag ook */
function setDag(k,o){const n={...(S.days[k]||{}),...o};n.items=n.items||[];Object.keys(o).forEach(q=>{if(!n[q]||(q==='tr'&&!n.tr.length))delete n[q]});return n.items.length||keepDay(n)?put('days',k,n):del('days',k)}
/* eenmalig: de oude instelling vastzetten, zodat voorbije dagen hun budget houden */
function trVast(){const t=goals().train;if(t.on&&!t.van)saveSet({train:{...t,van:today(),oud:{on:true,days:t.days.slice(),extra:+t.extra||250}}})}
const quiz=()=>goals().quiz||{};
const saveSet=o=>put('settings','main',{...(S.settings.main||{}),...o});
const fixP=p=>{const por=(p.por&&p.por.length?p.por:[{n:'100 g',g:100}]);return {brand:'',cat:'overig',tags:[],...p,vz:+p.vz||0,por}};
const CATI=new Map(CAT.map(c=>[c.id,c])),pM=new Map();
const prod=id=>{const o=S.products[id];if(!o)return CATI.get(id)||null;const h=pM.get(id);if(h&&h.o===o)return h.p;
  const c=CATI.get(id),p=c?fixP({...c,...o,id,isCat:true,edited:true}):fixP({...o,id});pM.set(id,{o,p});return p};
let pC=null,prodV=0;
function leegCaches(soort){spC=null;uC=null;stC=null;if(!soort||soort==='products'){pC=null;pM.clear();prodV++}}
const prods=()=>pC||(pC=[...CAT.map(c=>prod(c.id)),...Object.keys(S.products).filter(id=>!CATI.has(id)).map(prod)]);
const dayItems=k=>(S.days[k]&&S.days[k].items)||[];
const tot=items=>items.reduce((a,i)=>({kcal:a.kcal+(+i.kcal||0),p:a.p+(+i.p||0),c:a.c+(+i.c||0),f:a.f+(+i.f||0),vz:a.vz+(+i.vz||0)}),{kcal:0,p:0,c:0,f:0,vz:0});
/* totaal van een bewaarde dag: één keer optellen per dag */
const dtC=new WeakMap();
const dayTot=k=>{const its=dayItems(k);let t=dtC.get(its);if(!t){t=Object.freeze(tot(its));if(its.length)dtC.set(its,t)}return t};
const forG=(p,g)=>({kcal:p.kcal*g/100,p:p.p*g/100,c:p.c*g/100,f:p.f*g/100,vz:(+p.vz||0)*g/100});
const macLine=m=>'<span class="slot-m">'+macDots(m)+'</span>';
const macDots=m=>[['p','eiwit'],['c','koolh.'],['f','vet'],['vz','vezels']].map(([k,n])=>'<span class="md"><i style="background:'+MC[k]+'"></i>'+n0(m[k])+' g '+n+'</span>').join('');
const buzz=()=>{try{if((S.settings.main||{}).haptic!==false&&navigator.vibrate)navigator.vibrate(15)}catch(e){}};
const slotName=s=>(SLOTS.find(x=>x[0]===s)||SLOTS[0])[1];
const SLOTL={o:'ontbijt',l:'lunch',d:'diner',t:'tussendoortje'};
const SI={
 o:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>',
 l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 12h17a8.5 8 0 0 1-17 0z"/><path d="M8.5 8.5c0-1.6 1.2-1.6 1.2-3.2M13.5 8.5c0-1.6 1.2-1.6 1.2-3.2"/></svg>',
 d:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/></svg>',
 t:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8c-1.6-1.3-4.6-1.5-6 .6-1.9 2.8-.4 8 1.6 10.4 1.3 1.6 2.6 1.9 4.4 1 1.8.9 3.1.6 4.4-1 2-2.4 3.5-7.6 1.6-10.4-1.4-2.1-4.4-1.9-6-.6z"/><path d="M12 8c0-2 .8-3.6 2.8-4.3"/></svg>'};
const macSlot=m=>'<span class="slot-m">'+[['p','eiwit'],['c','koolh.'],['f','vet']].map(([k,n])=>'<span><i style="background:'+MC[k]+'"></i>'+n0(m[k])+' g '+n+'</span>').join('')+'</span>';
const favs=()=>goals().fav||[];
const isFav=k=>favs().includes(k);
const togFav=k=>{const f=favs().slice(),i=f.indexOf(k);if(i>=0)f.splice(i,1);else f.unshift(k);saveSet({fav:f});return i<0};
const okKey=k=>k[0]==='m'?!!S.meals[k.slice(2)]:!!prod(k.slice(2));
const keyName=k=>k[0]==='m'?(S.meals[k.slice(2)]||{}).name:(prod(k.slice(2))||{}).name;
const toParts=its=>its.flatMap(i=>i.parts?i.parts:[{name:i.name,brand:i.brand||'',pid:i.pid,g:i.g,amt:i.amt,kcal:i.kcal,p:i.p,c:i.c,f:i.f,vz:i.vz||0}]);
const pvHTML=m=>'<span><b>'+n0(m.kcal)+'</b>kcal</span><span><b>'+n1(m.p)+' g</b>eiwit</span><span><b>'+n1(m.c)+' g</b>koolh.</span><span><b>'+n1(m.f)+' g</b>vet</span><span><b>'+n1(m.vz||0)+' g</b>vezels</span>';
const brandOf=p=>p.brand?p.brand:(p.isCat?'Algemeen':'');
/* realistische hoeveelheden: hele sneden, halve bananen, grammen afgerond */
function roundReal(p,g){
  if(p.un&&p.uw){const n=Math.max(p.st,Math.round(g/p.uw/p.st)*p.st);return Math.round(n*p.uw)}
  if(g<=0)return 0;if(g<30)return Math.max(5,Math.round(g/5)*5);if(g<200)return Math.round(g/5)*5;return Math.round(g/10)*10;
}
function amtText(p,g){
  if(p.un&&p.uw){const n=g/p.uw;if(Math.abs(n*2-Math.round(n*2))<.05)return frac(n)+' '+(n<=1?p.un[0]:p.un[1])+' ('+n0(g)+' g)'}
  return n0(g)+' g';
}
const fresh=new Set();
function setDay(k,items){
  const cur=S.days[k]||{},old=new Set((cur.items||[]).map(i=>i.id));items.forEach(i=>{if(!old.has(i.id))fresh.add(i.id)});
  if(!items.length){if(keepDay(cur))return put('days',k,{...cur,items:[]});return del('days',k)}
  return put('days',k,{...cur,items});
}

/* dieet en allergieën uit de quiz */
function allowed(p){
  if(!p)return false;const q=quiz(),t=p.tags||[];
  if(q.dieet==='vega'&&(t.includes('vlees')||t.includes('vis')))return false;
  if(q.dieet==='pesco'&&t.includes('vlees'))return false;
  if(q.dieet==='vegan'&&(t.includes('vlees')||t.includes('vis')||t.includes('lact')||t.includes('ei')||p.id==='honing'))return false;
  for(const x of (q.niet||[]))if(x!=='geen'&&t.includes(x))return false;
  return true;
}

/* recent en vaak gebruikt (per moment van de dag) */
let uC=null;
function usage(){
  if(uC)return uC;
  const rec=[],seen=new Set(),cnt={},last={},sc={},sr={},ss={};
  Object.keys(S.days).sort().reverse().forEach(d=>{const its=dayItems(d);for(let i=its.length-1;i>=0;i--){const e=its[i];
    const k=e.pid?'p:'+e.pid:e.mid&&S.meals[e.mid]?'m:'+e.mid:null;if(!k)continue;const s=e.slot||'o';
    cnt[k]=(cnt[k]||0)+1;if(!last[k])last[k]=e;if(!seen.has(k)){seen.add(k);rec.push(k)}
    (sc[s]=sc[s]||{})[k]=(sc[s][k]||0)+1;ss[s]=ss[s]||new Set();if(!ss[s].has(k)){ss[s].add(k);(sr[s]=sr[s]||[]).push(k)}}});
  return uC={rec:rec.filter(okKey).slice(0,30),freq:Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).filter(okKey).slice(0,30),cnt,last,sc,sr};
}
/* ---------- Cyclus ---------- */
function cycStarts(){return Object.keys(S.cycle).sort()}
function cycLen(){const g=goals(),s=cycStarts(),d=[];for(let i=1;i<s.length;i++){const x=diffD(s[i],s[i-1]);if(x>=21&&x<=40)d.push(x)}
  return d.length?Math.round(d.slice(-6).reduce((a,b)=>a+b,0)/Math.min(6,d.length)):g.cyc.len}
function cycInfo(k){
  const g=goals();if(!g.cyc.on)return null;const s=cycStarts().filter(x=>x<=k);if(!s.length)return null;
  const L=cycLen(),start=s[s.length-1];let day=diffD(k,start)+1,pred=false;
  if(day>L+7){day=((day-1)%L)+1;pred=true}
  const ov=L-14,pl=g.cyc.plen;
  const ph=day<=pl?'men':day<ov-1?'fol':day<=ov+1?'ov':'lut';
  return {day,ph,pred,L,late:ph==='lut'&&day>L-5,P:PHASES[ph]};
}
function nextPeriod(k){const s=cycStarts();if(!s.length)return null;const L=cycLen();let n=s[s.length-1];while(n<=k)n=addD(n,L);return n}

/* ---------- Toestand ---------- */
function defSlot(){const h=new Date().getHours();return h<10?'o':h<14?'l':h<17?'t':h<21?'d':'t'}
const tabY={};
const st={tab:'dag',date:today(),week:monday(today()),mseg:'instellingen',iseg:'recepten',rq:'',rcat:'',rfOpen:false,pv:'inzicht',insm:'kcal',pmore:false,perOpen:false,pm:'w',per:'30',ks:defSlot(),sel:null,want:null,mood:'',pq:'',qs:null};

/* ---------- Melding ---------- */
let tt;
function toast(msg,label,fn,ms){$('#toastMsg').classList.remove('laadt');const el=$('#toast'),host=dlg.open?dlg:document.body;if(el.parentNode!==host)host.appendChild(el);$('#toastMsg').textContent=msg;const b=$('#toastBtn');b.textContent=label||'';b.classList.toggle('hid',!label);b.onclick=()=>{fn&&fn();hideT()};$('#toast').classList.remove('hid','out');clearTimeout(tt);tt=setTimeout(hideT,ms||5000)}
/* laat zien dat er iets loopt; pas na een kwartseconde, zodat snelle dingen niet flitsen */
async function wacht(msg,belofte){const m=$('#toastMsg');let aan=false;const k=setTimeout(()=>{toast(msg,'',null,12e4);m.classList.add('laadt');aan=true},250);
  try{return await belofte}finally{clearTimeout(k);m.classList.remove('laadt');if(aan&&m.textContent===msg)hideT()}}
function hideT(){const el=$('#toast');if(el.classList.contains('hid'))return;el.classList.add('out');clearTimeout(tt);tt=setTimeout(()=>{el.classList.add('hid');el.classList.remove('out');el.style.transform='';el.style.opacity=''},320)}
/* melding wegvegen (Sonner): opzij of naar beneden, een snelle veeg volstaat */
{const el=$('#toast');let g=null;
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;g={x:e.clientX,y:e.clientY,t:performance.now(),dx:0,dy:0,id:e.pointerId,on:false}});
 el.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;g.dx=e.clientX-g.x;g.dy=Math.max(0,e.clientY-g.y);if(!g.on&&Math.hypot(g.dx,g.dy)<5)return;if(!g.on){g.on=true;el.setPointerCapture(g.id);el.style.transition='none';clearTimeout(tt)}
   const ax=Math.abs(g.dx)>g.dy;el.style.transform=ax?'translateX('+g.dx+'px)':'translateY('+g.dy+'px)';el.style.opacity=String(1-Math.min(.6,Math.max(Math.abs(g.dx),g.dy)/300))});
 const up=e=>{if(!g||e.pointerId!==g.id)return;const q=g;g=null;if(!q.on)return;const dist=Math.max(Math.abs(q.dx),q.dy),v=dist/Math.max(1,performance.now()-q.t);el.style.transition='';
   if(dist>80||v>.11){const ax=Math.abs(q.dx)>q.dy;el.style.transform=ax?'translateX('+(q.dx>0?'':'-')+'110%)':'translateY(120%)';el.style.opacity='0';setTimeout(()=>{el.classList.add('hid');el.style.transform='';el.style.opacity=''},300)}
   else{el.style.transform='';el.style.opacity='';tt=setTimeout(hideT,4000)}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
window.toast=toast;

/* ---------- Venster ---------- */
const dlg=$('#dlg');let onClose=null;
function sheet(title,html,sub){
  if(onClose){const f=onClose;onClose=null;f()}
  $('#sh').onclick=null;
  $('#sh').innerHTML='<button class="handle" data-close aria-label="Venster sluiten"></button><div class="sh-h"><h3>'+esc(title)+(sub?'<small>'+esc(sub)+'</small>':'')+'</h3><button class="icon-btn" data-close aria-label="Sluiten">'+I.x+'</button></div>'+html;
  $('#sh').querySelectorAll('input:not([type=file]),textarea').forEach(x=>{if(x.maxLength<0)x.maxLength=x.tagName==='TEXTAREA'?30000:x.type==='url'?2000:x.inputMode==='decimal'||x.inputMode==='numeric'?16:200});
  if(closingA){closingA.onfinish=null;closingA.cancel();closingA=null;dlg.style.transform=''}
  if(!dlg.open)dlg.showModal();$('#sh').scrollTop=0;
}
/* sluiten schuift het venster snel naar beneden weg (ease-out, 200ms), zoals Vaul */
let closingA=null;
function closeSheet(){if(!dlg.open||closingA)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){dlg.close();return}
  const tr=getComputedStyle(dlg).transform;dlg.style.transition='';
  closingA=dlg.animate([{transform:tr==='none'?'translateY(0)':tr},{transform:'translateY(100%)'}],{duration:200,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'});
  closingA.onfinish=()=>{const a=closingA;closingA=null;dlg.style.transform='';dlg.close();a.cancel()}}
/* dubbel tikken: terwijl het venster sluit doet een tik niets meer, anders staat iets twee keer op je dag */
['click','submit'].forEach(t=>dlg.addEventListener(t,e=>{if(closingA&&!e.target.closest('#toast')){e.preventDefault();e.stopImmediatePropagation()}},true));
const REDUCED=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* venster groeit vloeiend uit de kaart waarop je tikte */
function growFrom(r0){try{const r1=dlg.getBoundingClientRect();if(!r1.width)return;const sc=Math.max(.2,r0.width/r1.width),dx=(r0.left+r0.width/2)-(r1.left+r1.width/2),dy=r0.top-r1.top;
  dlg.style.animation='none';dlg.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+sc+')',opacity:.35,borderRadius:'40px'},{transform:'none',opacity:1,borderRadius:'28px'}],{duration:380,easing:'cubic-bezier(.2,.85,.25,1)'}).onfinish=()=>{dlg.style.animation=''};dlg.style.transformOrigin='50% 0'}catch(e){}}
/* het plaatje van de kaart groeit door tot het grote plaatje in het venster (gedeeld element).
   Kan de browser dat niet, dan groeit het hele venster uit de kaart. */
function openVanKaart(kaart,open){
  if(REDUCED()){open();return}
  const pl=kaart.querySelector('.rph'),r0=kaart.getBoundingClientRect();
  if(!document.startViewTransition||!pl){open();growFrom(r0);return}
  const bg=pl.classList.contains('has')?getComputedStyle(pl).backgroundImage:'';let hero=null;
  pl.style.viewTransitionName='gerecht';document.documentElement.classList.add('vt-recept');
  const klaar=()=>{pl.style.viewTransitionName='';if(hero)hero.style.viewTransitionName='';document.documentElement.classList.remove('vt-recept')};
  const v=document.startViewTransition(()=>{pl.style.viewTransitionName='';dlg.style.animation='none';open();hero=$('#sh .rhero');if(hero){hero.style.viewTransitionName='gerecht';if(bg&&bg!=='none'&&!hero.style.backgroundImage)hero.style.backgroundImage=bg}});
  v.ready.catch(()=>{});v.updateCallbackDone.catch(()=>{});v.finished.then(klaar,klaar)}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))closeSheet()});
dlg.addEventListener('close',()=>{dlg.style.animation='';const el=$('#toast');if(el.parentNode===dlg)document.body.appendChild(el);if(onClose){const f=onClose;onClose=null;f()}});
/* venster naar beneden vegen om te sluiten (Emil Kowalski / Vaul):
   een snelle veeg volstaat, naar boven trekken geeft weerstand, loslaten veert terug met de iOS-curve */
let dr=null,drJust=false;
dlg.addEventListener('click',e=>{if(drJust){drJust=false;e.stopPropagation();e.preventDefault()}},true);
dlg.addEventListener('pointerdown',e=>{if(e.button>0||dr||closingA||!e.target.closest('.handle,.sh-h')||e.target.closest('.sh-h button'))return;dr={y:e.clientY,t:performance.now(),dy:0,id:e.pointerId,moved:false}});
dlg.addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;const d=e.clientY-dr.y;
  if(!dr.moved){if(Math.abs(d)<4)return;dr.moved=true;dlg.style.transition='none';try{dlg.setPointerCapture(dr.id)}catch(x){}}
  dr.dy=d>0?d:-Math.sqrt(-d)*2;dlg.style.transform='translateY('+dr.dy+'px)'});
const drEnd=e=>{if(!dr||(e&&e.pointerId!==dr.id))return;const d=dr;dr=null;if(!d.moved)return;
  drJust=true;setTimeout(()=>drJust=false,60);const v=Math.abs(d.dy)/Math.max(1,performance.now()-d.t),go=d.dy>0&&(d.dy>dlg.offsetHeight*.3||v>.11);
  dlg.style.transition='transform .5s cubic-bezier(.32,.72,0,1)';
  if(go){closeSheet()}else{dlg.style.transform='';setTimeout(()=>{if(!dr)dlg.style.transition=''},520)}};
dlg.addEventListener('pointerup',drEnd);dlg.addEventListener('pointercancel',drEnd);
const slotSel=(id,v)=>'<select id="'+id+'">'+SLOTS.map(([s,n])=>'<option value="'+s+'"'+(s===v?' selected':'')+'>'+n+'</option>').join('')+'</select>';
const momentSel=(id,v)=>'<details class="more"><summary><span>Moment: <b>'+slotName(v)+'</b></span><small>wijzigen</small><i class="chev">'+I.down+'</i></summary>'+slotSel(id,v).replace('<select','<select data-momentsel')+'</details>';
const catSel=(id,v)=>'<select id="'+id+'">'+CATS.map(([c,n])=>'<option value="'+c+'"'+(c===v?' selected':'')+'>'+n+'</option>').join('')+'</select>';

/* ---------- Render ---------- */
let rT,lastTab='';
function render(){
  trVast();
  document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.toggle('sel',b.dataset.tab===st.tab));
  document.title=({dag:'Vandaag',week:'Week',ideeen:'Recepten',lijst:'Boodschappen',voortgang:'Voortgang'}[st.tab]||'Mijn voeding')+' · Mijn voeding';
  const v=$('#view');
  if(st.tab!==lastTab){if(lastTab){v.classList.remove('vin');void v.offsetWidth;v.classList.add('vin')}lastTab=st.tab}
  /* lange productlijst: de rij waar je was, blijft precies staan */
  const anker=scrollY>=200&&v.querySelector('.list.lang')?[...v.querySelectorAll('.list.lang [data-editprod]')].map(x=>({id:x.dataset.editprod,y:x.getBoundingClientRect().top})).find(x=>x.y>60):null;
  v.innerHTML=st.tab==='dag'?viewDay():st.tab==='week'?viewWeek():st.tab==='voortgang'?viewProgress():st.tab==='ideeen'?(st.iseg==='ideeen'?viewIdeas():viewRecipes()):st.tab==='lijst'?viewShop():viewMore();
  if(anker){const x=[...v.querySelectorAll('[data-editprod]')].find(e=>e.dataset.editprod===anker.id);if(x)scrollBy({top:x.getBoundingClientRect().top-anker.y,behavior:'instant'})}
  document.body.classList.toggle('dag',st.tab==='dag');
  if(st.tab==='dag')animRing();else ringPrev=null;
  countUp(v);document.body.classList.remove('tod-o','tod-m','tod-a');document.body.classList.add('tod-'+(new Date().getHours()<11?'o':new Date().getHours()<18?'m':'a'));
  if(fresh.size)setTimeout(()=>fresh.clear(),450);
  if(st.tab==='voortgang')drawChart();
  if(st.tab==='meer')bindMore();
  if(st.tab==='ideeen'&&st.iseg!=='ideeen')bindRec();
  const nOpen=Object.values(S.shop).filter(x=>!x.done).length,lb=document.querySelector('nav.tabs [data-tab="lijst"]');
  if(lb){let nb=lb.querySelector('.nb');if(nOpen){if(!nb){nb=document.createElement('span');nb.className='nb';lb.appendChild(nb)}nb.textContent=nOpen}else if(nb)nb.remove()}
  $('#btnMore').classList.toggle('sel',st.tab==='meer');
  if(st.tab==='ideeen')fillFotos(v);
  selbar();
}
onChange=soort=>{leegCaches(soort);clearTimeout(rT);rT=setTimeout(render,30)};

/* ---------- VANDAAG ---------- */
/* getallen lopen zacht naar hun nieuwe waarde */
const CU={};let cuDate=null;
function countUp(root){if(cuDate!==st.date){for(const k in CU)delete CU[k];cuDate=st.date}
  root.querySelectorAll('[data-cu]').forEach(el=>{const k=el.dataset.cu,v=+el.dataset.v,from=CU[k],suf=el.textContent.replace(/^[\d.,]+/,'');CU[k]=v;
    if(from==null||from===v||REDUCED())return;const t0=performance.now();el.textContent=n0(from)+suf;
    const step=now=>{const x=Math.min(1,(now-t0)/650),e=1-Math.pow(1-x,3);if(!el.isConnected)return;el.textContent=n0(from+(v-from)*e)+suf;if(x<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
/* begroeting en seizoensaccent */
function greetHTML(k){if(k!==today())return '';const h=new Date().getHours(),its=dayItems(k).length,mo=new Date().getMonth();
  const hi=h<6?'Goeienacht':h<12?'Goeiemorgen':h<18?'Goeiemiddag':'Goeienavond';
  const L=h<12?(its?'Goed begonnen.':'Een rustige start, met iets lekkers.'):h<18?(gDay(k).isTrain?'Trainingsdag: eet je goed vooraf?':'Neem even een moment voor jezelf.'):'Tijd om het rustig aan te doen.';
  const fx=mo===11||mo<2?'sn':mo<5?'bl':mo<8?'zo':'hf';
  return '<span class="szfx '+fx+'" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>'}
/* kroon rond de ring: eiwit, koolhydraten en vet, elk een derde */
function crownHTML(t,g){
  return [['p',0],['c',120],['f',240]].map(([x,a0])=>{const v=Math.min(1,(t[x]||0)/(g[x]||1)),d=(108*v).toFixed(1),done=x==='p'?hitG('p',t.p,g.p):v>=.95;
    return '<g style="transform:rotate('+(a0+6)+'deg);transform-origin:60px 60px"><circle class="crt" cx="60" cy="60" r="56" pathLength="360" stroke-dasharray="108 360"/><circle class="crp'+(done?' done':'')+'" cx="60" cy="60" r="56" pathLength="360" stroke="'+MC[x]+'" data-d="'+d+'" stroke-dasharray="'+(ringPrev?d:0)+' 360"/></g>'}).join('');
}
function insights(k){
  const g=gDay(k),t=dayTot(k),rem=g.kcal-t.kcal,q=quiz(),out=[],td=today(),h=new Date().getHours(),ci=cycInfo(k);
  if(!dayItems(k).length)out.push(k<td?'Op deze dag is niets ingevuld.':'Nog niets ingevuld. Begin met je ontbijt, of plan je dag vooruit.');
  else if(rem>0)out.push('Je hebt nog '+n0(rem)+' kcal over, met ruimte voor '+n0(Math.max(0,g.p-t.p))+' g eiwit en '+n0(Math.max(0,g.vz-t.vz))+' g vezels.');
  else out.push('Je zit '+n0(-rem)+' kcal boven je doel. Geen ramp: je weekbudget vangt dit op als je de komende dagen iets lichter eet.');
  if(k===td&&h>=15&&t.p<g.p*.5)out.push('Het is al namiddag en je zit pas op '+n0(t.p)+' g eiwit. Een bakje magere kwark of skyr (± 20 g) helpt je op weg.');
  if(dayItems(k).length&&t.vz<g.vz*.5&&(k<td||h>=17))out.push('Vezels blijven achter ('+n0(t.vz)+' van '+n0(g.vz)+' g). Groente bij je avondeten of een handje frambozen helpt.');
  const prev=[];for(let i=1;i<=7;i++){const d=addD(k,-i),x=dayItems(d);if(x.length)prev.push(tot(x).kcal)}
  if(prev.length>=3&&dayItems(k).length&&k<td){const a=prev.reduce((x,y)=>x+y,0)/prev.length;if(Math.abs(t.kcal-a)>300)out.push('Deze dag zat '+n0(Math.abs(t.kcal-a))+' kcal '+(t.kcal>a?'boven':'onder')+' je gemiddelde van de week ervoor.')}
  if(ci){out.push('Cyclusdag '+ci.day+' ('+ci.P.n.toLowerCase()+'): '+ci.P.tip);if(ci.ph==='lut')out.push('Meer trek is normaal: in onderzoek eten vrouwen in deze fase gemiddeld ongeveer 170 kcal per dag meer. Kies een eiwitrijke snack, zoals kwark met wat pure chocolade.');if(ci.ph==='men')out.push('Denk aan ijzer: linzen, mager rood vlees of spinazie, samen met iets met vitamine C.')}
  if(q.trek==='avond'||q.trek==='laat'){if(k===td&&h<19&&rem>250)out.push('Je hebt \'s avonds vaak trek. Houd ongeveer 200 kcal over voor een avondsnack, dan blijft het binnen je budget.')}
  if((q.moeilijk||[]).includes('regelmaat')&&k===td&&h>=13&&!dayItems(k).some(i=>i.slot==='l'))out.push('Je wilde regelmatiger eten: heb je al geluncht?');
  if(k===td&&!dayItems(addD(td,1)).length&&h>=18)out.push('Tip: plan je ontbijt van morgen alvast, dan begin je rustig.');
  return out.slice(0,6);
}
/* ---------- Gewoontes, favorieten en vaste items ---------- */
const sigOf=its=>its.map(x=>x.pid?'p'+x.pid:x.mid?'m'+x.mid:'q'+x.name).sort().join('|');
function habits(k,s){
  const m={};
  for(let i=1;i<=60;i++){const its=dayItems(addD(k,-i)).filter(x=>x.slot===s&&(x.pid||x.mid));if(its.length<2||its.length>6)continue;
    const sig=sigOf(its);if(!m[sig])m[sig]={n:0,items:its};m[sig].n++}
  return Object.values(m).filter(x=>x.n>=3).sort((a,b)=>b.n-a.n).slice(0,2);
}
function quickFavs(s){
  const u=usage(),f=favs().filter(okKey),sc=u.sc[s]||{},out=f.slice().sort((a,b)=>(sc[b]||0)-(sc[a]||0));
  Object.keys(sc).sort((a,b)=>sc[b]-sc[a]).filter(k=>okKey(k)&&sc[k]>=2&&!out.includes(k)).forEach(k=>out.push(k));
  return {list:out.slice(0,6).map(k=>({k,n:keyName(k)})),nf:Math.min(f.length,6)};
}
function addKeys(keys,slot){
  return keys.map(k=>{if(k[0]==='m'){const m=S.meals[k.slice(2)];return m?entryM(m,k.slice(2),1,slot):null}
    const p=prod(k.slice(2));if(!p)return null;const a=defAmt(p);return entryP(p,a.g,a.u,a.q,slot)}).filter(Boolean);
}
function addWithUndo(date,add,msg){
  if(!add.length)return;const ids=new Set(add.map(i=>i.id));setDay(date,[...dayItems(date),...add]);buzz();
  toast(msg,'Ongedaan maken',()=>setDay(date,dayItems(date).filter(i=>!ids.has(i.id))));
}
const copyIt=(i,slot)=>{const {rec,est,...x}=i;return {...x,id:uid(),slot:slot||i.slot,t:Date.now()}};
const recurList=()=>goals().recur||[];
const recOf=e=>e&&e.rec?(recurList().find(r=>r.id===e.rec)||null):null;
function applyRecur(k){
  const R=recurList();if(!R.length||k>today())return;
  const day=S.days[k]||{},done=day.recDone||[],wd=pk(k).getDay();
  const add=R.filter(r=>k>=r.from&&!done.includes(r.id)&&(r.days==='all'||(wd>0&&wd<6)));
  if(!add.length)return;
  const its=add.map(r=>{const it={...r.item,id:uid(),slot:r.slot,rec:r.id};fresh.add(it.id);return it});
  put('days',k,{...day,items:[...(day.items||[]),...its],recDone:[...done,...add.map(r=>r.id)]});
}
/* v: '' (niet herhalen), 'all' (elke dag) of 'wk' (op weekdagen) */
function saveRecur(it,v,date){
  const R=recurList().slice(),ix=it.rec?R.findIndex(r=>r.id===it.rec):-1;
  if(!v){const {rec,...x}=it;if(ix>=0){R.splice(ix,1);saveSet({recur:R});toast(it.name+' komt niet meer vanzelf terug')}return x}
  const {id,rec,...item}=it;
  if(ix>=0){R[ix]={...R[ix],days:v,slot:it.slot,item};saveSet({recur:R});return it}
  const rid='r'+uid();R.push({id:rid,slot:it.slot,item,days:v,from:date});saveSet({recur:R});
  const cur=S.days[date]||{};put('days',date,{...cur,items:cur.items||[],recDone:[...(cur.recDone||[]),rid]});
  return {...it,rec:rid};
}
const recSel=v=>'<span class="pillb'+(v?' on':'')+'">'+I.rep+'<select id="recsel" aria-label="Herhalen"><option value="">Niet herhalen</option><option value="all"'+(v==='all'?' selected':'')+'>Elke dag</option><option value="wk"'+(v==='wk'?' selected':'')+'>Op weekdagen</option></select></span>';
const recMsg=v=>v==='all'?' · komt elke dag terug':v==='wk'?' · komt elke weekdag terug':'';

/* ---------- Doelen: hoe sta je ervoor? ---------- */
/* eiwit en vezels zijn een minimum (meer is goed), koolhydraten en vet een maximum */
const MINK={p:1,vz:1};
const hitG=(k,v,g)=>k==='kcal'?kcalOk(v,g):MINK[k]?v>=g*.95:v<=g*1.05;
function macroRow(n,k,v,g){
  const isMin=!!MINK[k],sc=Math.max(g*1.2,v)||1,gp=g/sc*100,ok=isMin&&v>=g*.95,ov=!isMin&&v>g*1.05;
  const fw=(isMin?v:Math.min(v,g))/sc*100,ow=ov?(v-g)/sc*100:0;
  const txt=ok?'✓ gehaald':ov?n0(v-g)+' g te veel':'nog '+n0(Math.max(0,g-v))+' g';
  return '<div class="mrow'+(ok?' ok':ov?' ov':'')+'" aria-label="'+n+': '+n0(v)+' van '+n0(g)+' gram, '+txt.replace('✓ ','')+'"><span>'+n+'</span><span class="v"><b data-cu="m'+k+'" data-v="'+v+'">'+n0(v)+' g</b> · '+txt+'</span><div class="bar"><i class="fill" style="--fill:'+fw.toFixed(2)+';background:'+(ok?'var(--good)':MC[k])+'"></i>'+(ow?'<i class="ovr" style="left:'+gp+'%;width:'+ow+'%"></i>':'')+'<u style="left:'+gp+'%"></u></div></div>';
}
/* weekritme: hoeveel dagen op rij binnen je doel, en hoe vaak eiwit gehaald */
function rhythm(k){
  const g=goals(),td=today(),R=streakInfo(),out=[];
  if(R.cur>=2)out.push(R.cur+' dagen op rij binnen je doel'+(R.free.length?' · vrije dag op '+R.free.map(d=>DAYL[pk(d).getDay()]).join(' en '):''));
  if(R.best>R.cur&&R.best>=3)out.push('beste reeks: '+R.best);
  const mon=monday(k),days=[];for(let i=0;i<7;i++){const d=addD(mon,i);if(d<=td&&dayItems(d).length)days.push(dayTot(d))}
  const ph=days.filter(t=>hitG('p',t.p,g.p)).length;
  if(days.length>=2)out.push('eiwit '+ph+' van '+days.length+' dagen gehaald');
  return out.join(' · ');
}
let coachC={},cheer=null,prevReach=null;
const LCH='mijnvoeding:cheer';
/* teksten die afwisselen: per dagdeel schuift de reeks één op, dus je ziet pas dezelfde zin als alle andere geweest zijn */
const dagNr=k=>Math.floor(Date.UTC(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8))/864e5);
const uurBlok=()=>Math.floor(new Date().getHours()/3);
const beurt=(L,k,x)=>L[(((dagNr(k||today())*3+uurBlok()+(x||0))%L.length)+L.length)%L.length];
const ZIN={
 leeg:['Eén ding invullen is genoeg om te starten.','Je hoeft vandaag niet perfect te eten. Gewoon beginnen telt.','Waar krijg je vandaag energie van? Zet het erin.','Eerst eten, dan de rest van de wereld.','Een goede dag begint met iets dat je lekker vindt.','Nieuwe dag, schone lei. Wat staat er op het menu?','Nog niets ingevuld. Vijf tikken en je bent weg.','Vandaag bouw je verder op alles wat je al deed.'],
 bezig:['Je hebt nog {k} kcal. Ruimte voor iets waar je echt zin in hebt.','Nog {k} kcal te gaan, en je bent goed op weg.','Mooi tempo. Er is nog {k} kcal voor de rest van je dag.','Je houdt dit bij, en dat is het halve werk. Nog {k} kcal over.','Kleine keuzes tellen op. Je hebt nog {k} kcal om mee te spelen.'],
 eiwit:['Nog {p} g eiwit. Een skyr of twee eitjes brengen je al een heel eind.','Eiwit houdt je langer verzadigd: nog {p} g te gaan.','Nog {p} g eiwit voor je spieren. Kip, vis, bonen of kwark, wat wordt het?'],
 vezel:['Nog {v} g vezels. Een stuk fruit of wat bonen helpen meteen.','Tip voor een blije buik: nog {v} g vezels, bijvoorbeeld uit volkoren brood of groenten.'],
 groen:['Nog geen groenten vandaag. Een handje tomaatjes telt ook.','Iets groens erbij? Je bord wordt er mooier van, en jij voelt je beter.'],
 water:['Tijd voor een glas water? Je hebt vandaag nog niets genoteerd.','Een groot glas water doet vaak meer dan je denkt.'],
 idee:['Zin in {i}? Dat past vandaag perfect.','Idee voor straks: {i}.','Wat dacht je van {i}? Je hebt er nog ruimte voor.','Geen inspiratie? {I} past bij wat je nog over hebt.'],
 reeks:['Al {n} van de laatste 7 dagen ingevuld. Dat is een gewoonte aan het worden.','{n} dagen bijgehouden deze week. Daar mag je trots op zijn.','De laatste week vulde je {n} dagen in. Volhouden kan je dus.'],
 over:['Je zit {o} kcal boven je doel. Eén dag verandert niets, je week telt.','{o} kcal extra vandaag. Heb je ervan genoten? Dan is het goed.','Iets meer dan gepland, en dat hoort erbij. Morgen gewoon verder.'],
 raak:['Precies genoeg gegeten vandaag. Dat voelt vast goed.','Op je doel. Zo ziet een geslaagde dag eruit.','Je dag klopt helemaal. Knap gedaan.','Je hebt goed voor jezelf gezorgd vandaag.'],
 slotleeg:['Je dag staat genoteerd, en dat is wat telt. Slaap lekker.','Niet elke dag hoeft top te zijn. Je was er vandaag bij, dat is genoeg.','Klaar voor vandaag. Morgen krijg je een nieuwe kans.'],
 slot:['Vandaag heb je {w}. Slaap lekker.','Terugkijken mag: {w}. Knap.','Dit pakt niemand je nog af: {w}. Rust goed uit.'],
 plan:['Alvast kiezen wat je eet, scheelt straks veel gedoe.','Een halfje plannen nu is rust voor later.','Zet er alvast één maaltijd in. De rest volgt vanzelf.']
};
const MAATZIN={
 ochtend:['Goeiemorgen! De koffie staat klaar.','Rek je even uit. Vandaag wordt een fijne dag.','Zal ik vast de tafel dekken?','Ik ruik vers brood!','Raampje open, frisse lucht binnen.','Samen maken we er iets van vandaag.'],
 bezig:['Kijk jou bezig!','Stap voor stap, jij kan dit.','Dat ziet er lekker uit. Mag ik proeven?','Ik ben je grootste supporter.','Vandaag loopt als een trein.','Je zorgt goed voor jezelf, ik zie het.'],
 middag:['Even pauze? Je hebt het verdiend.','Vergeet jezelf niet, hé.','Ik bewaar een plekje voor jou aan tafel.','Tijd voor iets lekkers, denk ik.','Kom er even bij zitten.'],
 avond:['Pantoffels aan. De dag zit er bijna op.','Vandaag heb je genoeg gedaan.','Het lampje brandt. Kom je erbij?','{D} ligt al te soezen.','Een warme thee en dan naar bed.','Trots op jou, ook op een gewone dag.'],
 eiwit:['Eiwit gehaald! Voel je die spierballen?','Sterk bezig, letterlijk.','Doel binnen. Ik maak een vreugdedansje!'],
 water:['Proost! Op jou.','Slokje voor jou, slokje voor de plantjes.','Ah, dat doet deugd.'],
 vol:['Waterdoel gehaald. Wij bloeien!','Alles op! De plantjes klappen mee.'],
 train:['Trainingsdag! Ik moedig je aan vanaf hier.','Eet goed vooraf, dan ga je als een raket.','Schoenen aan? Zet hem op!'],
 weekend:['Weekend! Vandaag mag het rustig.','Uitslapen telt ook als zorgen voor jezelf.','Tijd om iets lekkers te koken?'],
 terug:['Dit was een dag om te bewaren.','Mooie herinnering, deze dag.'],
 straks:['Ik kijk er nu al naar uit.','Alvast plannen? Slim van jou.']
};
const CHEER={kcal:'Je caloriedoel is geraakt. Dat deed jij!',p:'Eiwitdoel gehaald. Sterk!',vz:'Vezeldoel gehaald. Je buik zegt dankjewel.',w:'Waterdoel gehaald. Je plantje bloeit!'};
function checkCheer(k,t,g){
  if(k!==today()){prevReach=null;return}
  const reach={kcal:kcalOk(t.kcal,g.kcal),p:hitG('p',t.p,g.p),vz:hitG('vz',t.vz,g.vz),w:wSum(k)>0&&wSum(k)>=wGoal()};
  if(prevReach&&prevReach.date===k){let done=[];try{const x=JSON.parse(localStorage.getItem(LCH)||'{}');if(x.date===k)done=x.done||[]}catch(e){}
    const nw=['kcal','p','vz','w'].filter(x=>reach[x]&&!prevReach[x]&&!done.includes(x));
    if(nw.length){const NM={kcal:'je caloriedoel',p:'je eiwitdoel',vz:'je vezeldoel',w:'je waterdoel'};cheer={date:k,until:Date.now()+7000,txt:nw.length>1?'Je haalde '+nw.map(x=>NM[x]).join(' én ')+'. Wat een dag!':CHEER[nw[0]],glow:true};try{localStorage.setItem(LCH,JSON.stringify({date:k,done:[...done,...nw]}))}catch(e){}
      setTimeout(function f(){if(st.tab!=='dag')return;if(sw||lp||dlg.open||st.sel){setTimeout(f,1500);return}render()},7100)}}
  prevReach={date:k,...reach};
}
function coachLine(k,t,g){
  const td=today();if(k<td)return null;const rem=g.kcal-t.kcal,n=dayItems(k).length;
  if(cheer&&cheer.date===k&&Date.now()<cheer.until)return {txt:cheer.txt,cls:'cheer'};
  const vul=(t,o)=>t.replace(/\{(\w)\}/g,(_,x)=>o[x]);
  /* piek-eindregel: 's avonds sluit je de dag af met wat goed ging */
  if(k===td&&new Date().getHours()>=20&&n>=2){const w=[];
    if(hitG('p',t.p,g.p))w.push('je eiwit gehaald');if(g.vz&&t.vz>=g.vz*.95)w.push('genoeg vezels gegeten');
    if(wGoal()&&wSum(k)>=wGoal())w.push('genoeg gedronken');if(rem>=0&&rem<=g.kcal*.1)w.push('je caloriedoel geraakt');
    return {txt:w.length?vul(beurt(ZIN.slot,k),{w:w.length>1?w.slice(0,-1).join(', ')+' en '+w[w.length-1]:w[0]}):beurt(ZIN.slotleeg,k),cls:'good'}}
  if(!n)return {txt:beurt(k===td?ZIN.leeg:ZIN.plan,k),go:'ideeen'};
  if(rem<0)return {txt:vul(beurt(ZIN.over,k),{o:n0(-rem)}),go:'week'};
  if(rem<=g.kcal*.1)return {txt:beurt(ZIN.raak,k),cls:'good'};
  const key=k+'|'+Math.round(t.kcal)+'|'+st.want+'|'+st.mood+'|'+sugN+'|'+Object.keys(S.fridge).length+'|'+trMin(k);
  if(coachC.key!==key){let best=null;try{const R=remaining(k),ci=cycInfo(k),L=[...(Object.keys(S.fridge).length?fridgeIdeas(R,ci):[]),...recipeIdeas(R,ci)].sort((a,b)=>(a.sc+a.miss.length*.1)-(b.sc+b.miss.length*.1));best=L[0]||null}catch(e){}coachC={key,best}}
  /* kies uit wat vandaag echt klopt; elk dagdeel en na elk item komt een ander onderwerp aan bod */
  const b=coachC.best,pr=Math.max(0,g.p-t.p),vz=Math.max(0,(g.vz||0)-t.vz),h=new Date().getHours(),o={k:n0(rem),p:n0(pr),v:n0(vz)},K=['bezig'];
  if(b){o.i=b.name.charAt(0).toLowerCase()+b.name.slice(1);o.I=b.name;K.push('idee')}
  if(pr>=10)K.push('eiwit');if(vz>=6&&h>=13)K.push('vezel');
  if(k===td&&h>=13&&!dayItems(k).some(i=>itPids(i).some(p=>(prod(p)||{}).cat==='groente')||/groent|salade|soep/.test(itNames(i))))K.push('groen');
  if(k===td&&h>=11&&!wSum(k))K.push('water');
  let vol=0;for(let i=0;i<7;i++)if(dayItems(addD(td,-i)).length)vol++;if(vol>=3&&k===td){o.n=vol;K.push('reeks')}
  const s=beurt(K,k,n);return {txt:vul(beurt(ZIN[s],k,n),o),go:s==='reeks'?'week':'ideeen'};
}
const coachHTML=c=>!c?'':'<'+(c.go?'button data-gotab="'+c.go+'"':'div')+' class="coach'+(c.cls?' '+c.cls:'')+'">'+(c.cls?I.ok:I.spark)+'<span>'+esc(c.txt)+'</span>'+(c.go?I.r:'')+'</'+(c.go?'button':'div')+'>';

function itemRow(i,selOn){
  const on=selOn&&st.sel.ids.has(i.id),stp=!selOn&&!i.quick&&((i.pid&&prod(i.pid))||i.parts);
  return '<li class="'+(on?'on ':'')+(fresh.has(i.id)?'fresh':'')+'"><div class="ir">'+(selOn?'<button class="ckb" data-tsel="'+esc(i.id)+'" aria-label="Selecteer '+esc(i.name)+'">'+ck(on)+'</button>':'')+
   '<button class="e" data-entry="'+esc(i.id)+'"><span class="n">'+esc(i.name)+(i.rec?I.rep:'')+'<small>'+(recVanItem(i)?I.book+'Recept · ':'')+esc(i.amt||'')+'</small></span><span class="kc">'+n0(i.kcal)+'</span></button>'+
   (stp?'<span class="ist"><button data-istep="'+esc(i.id)+'" data-d="-1" aria-label="Minder '+esc(i.name)+'">−</button><button data-istep="'+esc(i.id)+'" data-d="1" aria-label="Meer '+esc(i.name)+'">+</button></span>':'')+'</div></li>';
}
let habitCache=[];
function quickCard(k,empty){
  const td=today();let s=st.qs;if(!empty.includes(s))s=empty.includes(defSlot())?defSlot():empty[0];st.qs=s;
  const pv=dayItems(addD(k,-1)).filter(i=>i.slot===s),hb=habits(k,s);habitCache=hb;
  const dayB=[[-1,k===td?'Neem gisteren over':'Neem de dag ervoor over'],[-7,'Zoals vorige '+DAYL[pk(k).getDay()]]].filter(([n])=>dayItems(addD(k,n)).some(i=>empty.includes(i.slot)));
  const qf=quickFavs(s),lbl=!qf.list.length?'':qf.nf&&qf.nf===qf.list.length?'Favorieten':qf.nf?'Favorieten en vaak gekozen':'Vaak bij je '+SLOTL[s];
  const rows=hb.map((h,i)=>'<button class="qrow" data-habit="'+i+'"><span class="plus">'+I.plus+'</span><span class="tx">Je vaste '+SLOTL[s]+'<small>'+esc(h.items.map(x=>x.name).join(', '))+'</small></span><b>'+n0(tot(h.items).kcal)+' kcal</b></button>').join('')+
    (pv.length&&!hb.some(h=>sigOf(h.items)===sigOf(pv))?'<button class="qrow" data-again="'+s+'"><span class="plus">'+I.copy+'</span><span class="tx">Zoals '+(k===td?'gisteren':'de dag ervoor')+'<small>'+esc(pv.map(x=>x.name).join(', '))+'</small></span><b>'+n0(tot(pv).kcal)+' kcal</b></button>':'');
  return '<section class="quick"><div class="qh"><h3>'+(k>td?'Plan vooruit':'Snel toevoegen')+'</h3></div>'+
   (dayB.length?'<div class="qday">'+dayB.map(([n,l])=>'<button class="btn sm" data-dayfrom="'+n+'">'+I.copy+esc(l)+'</button>').join('')+'</div>':'')+
   '<div class="qslots" role="group" aria-label="Moment">'+empty.map(x=>'<button data-qslot="'+x+'" class="'+(x===s?'sel':'')+'" aria-pressed="'+(x===s)+'">'+SI[x]+slotName(x)+'</button>').join('')+'</div>'+
   '<button class="fakesearch" data-add="'+s+'">'+I.search+'<span>Zoek, scan of typ…</span><i>'+I.scan+I.cam+'</i></button>'+
   (rows?'<div class="qlist">'+rows+'</div>':'')+
   (qf.list.length?'<p class="qlbl">'+lbl+'</p><div class="favs">'+qf.list.map(x=>'<button data-fq="'+esc(x.k)+'" aria-label="'+esc(x.n)+' toevoegen aan '+SLOTL[s]+'">'+I.plus+'<span>'+esc(x.n)+'</span></button>').join('')+'</div>':'')+
  '</section>';
}
/* ring met verloop: vult zich vloeiend, het getal telt mee */
let ringPrev=null;
const RC=2*Math.PI*44;
function ringHTML(t,g,rem,over){
  const pct=Math.min(1,Math.max(0,t.kcal/g.kcal)),from=ringPrev?ringPrev.pct:0,ar=Math.round(Math.abs(rem)),near=!over&&pct>=.9,glow=cheer&&cheer.glow&&cheer.date===st.date;if(glow)cheer.glow=false;
  return '<button class="ring2'+(over?' over':near?' near':'')+(glow?' glow':'')+'" data-goals data-pct="'+pct+'" data-rem="'+ar+'" aria-label="'+n0(ar)+' kcal '+(over?'te veel':'over')+'. Doelen openen">'+
   '<svg class="rsvg" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a253"/><stop offset="1" stop-color="#9c5569"/></linearGradient><linearGradient id="rgok" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9a253"/><stop offset="1" stop-color="#a9c79a"/></linearGradient></defs><circle class="rt" cx="60" cy="60" r="44"/><circle class="rtk" cx="60" cy="60" r="44" pathLength="360"/>'+crownHTML(t,g)+'<circle class="rp" cx="60" cy="60" r="44" stroke="'+(over?'var(--acc)':near?'url(#rgok)':'url(#rg)')+'" stroke-dasharray="'+RC.toFixed(1)+'" stroke-dashoffset="'+(RC*(1-from)).toFixed(1)+'"'+(pct<=0?' style="opacity:0"':'')+'/>'+
   (pct>0?'<g class="rdot" style="transform:rotate('+(from*360).toFixed(1)+'deg)"><circle cx="104" cy="60" r="7" class="rdg"/><circle cx="104" cy="60" r="2.8" class="rdc"/></g>':'')+'</svg>'+
   '<span class="rin"><strong id="rnum">'+n0(ringPrev?ringPrev.rem:ar)+'</strong><span>kcal '+(over?'te veel':'over')+(near?' ✓':'')+'</span><small>'+n0(t.kcal)+'\u2009/\u2009'+n0(g.kcal)+'</small></span></button>';
}
function animRing(){
  const b=document.querySelector('.ring2');if(!b){ringPrev=null;return}
  const pct=+b.dataset.pct,rem=+b.dataset.rem,c=b.querySelector('.rp'),el=b.querySelector('#rnum'),from=ringPrev?ringPrev.rem:rem;
  ringPrev={pct,rem};
  const dot=b.querySelector('.rdot');requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.strokeDashoffset=(RC*(1-pct)).toFixed(1);if(dot)dot.style.transform='rotate('+(Math.min(pct,.999)*360).toFixed(1)+'deg)';b.querySelectorAll('.crp').forEach(x=>x.style.strokeDasharray=x.dataset.d+' 360')}));
  if(from!==rem&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const t0=performance.now();
    const step=now=>{const x=Math.min(1,(now-t0)/700),e=1-Math.pow(1-x,3);if(el.isConnected)el.textContent=n0(from+(rem-from)*e);if(x<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
  else el.textContent=n0(rem);
}
function viewDay(){
  ensureReviews();applyRecur(st.date);
  const g=gDay(st.date),k=st.date,items=dayItems(k),t=tot(items),td=today();
  const rem=g.kcal-t.kcal,over=rem<0,mon=monday(k),ci=cycInfo(k),isFut=k>td;
  let strip='';
  for(let i=0;i<7;i++){const d=addD(mon,i),dt=dayTot(d),gk=gDay(d).kcal,w=Math.min(100,dt.kcal/gk*100),c=cycInfo(d);
    const sd=d===td?'':d<td?(dt.kcal?(hitG('kcal',dt.kcal,gk)?'ok':dt.kcal<gk?'lo':'ov'):'no'):(dt.kcal?'pl':'no');
    strip+='<button data-date="'+d+'" class="'+(d===k?'sel ':'')+(d===td?'today':'')+'" aria-label="'+nice(d)+(sd==='ok'?', binnen je doel':sd==='ov'?', boven je doel':sd==='lo'?', onder je doel':sd==='pl'?', gepland':'')+'">'+(c&&c.ph==='men'?'<span class="cy" style="background:var(--men)"></span>':'')+'<span>'+DAYS[pk(d).getDay()]+'</span><b>'+pk(d).getDate()+'</b>'+(sd?'<i class="sd '+sd+'"></i>':'<i><em class="'+(dt.kcal>gk?'over':'')+'" style="width:'+w+'%"></em></i>')+'</button>'}
  let eat=0,plan=0;for(let i=0;i<7;i++){const d=addD(mon,i),c=dayTot(d).kcal;if(d<=td)eat+=c;else plan+=c}
  const wb=weekBudget(mon),wo=eat+plan>wb;
  const label=k===td?'Vandaag':k===addD(td,1)?'Morgen':k===addD(td,-1)?'Gisteren':DAYL[pk(k).getDay()];
  const mo=st.macOpen,mst=x=>MINK[x]?(hitG(x,t[x],g[x])?' ok':''):(t[x]>g[x]*1.05?' ov':'');
  const mac=[['Eiwit','p'],['Koolhydraten','c'],['Vet','f'],['Vezels','vz']].map(([n,x])=>macroRow(n,x,t[x],g[x])).join('');
  checkCheer(k,t,g);const coach=coachHTML(coachLine(k,t,g)),rh=rhythm(k);
  const selOn=st.sel&&st.sel.date===k;
  const empty=SLOTS.map(x=>x[0]).filter(s=>!items.some(i=>i.slot===s));
  const slots=SLOTS.filter(([s])=>!empty.includes(s)).map(([s,name])=>{const its=items.filter(i=>i.slot===s),sm=tot(its);
    return '<section class="slot"><div class="slot-h"><span class="sico">'+SI[s]+'</span><h3>'+name+'<span class="k">'+n0(sm.kcal)+' kcal</span></h3>'+macSlot(sm)+
    (selOn?'':'<button class="mbtn" data-smenu="'+s+'" aria-label="Meer opties voor '+SLOTL[s]+'">'+I.dots+'</button><button class="add" data-add="'+s+'" aria-label="'+name+' toevoegen">'+I.plus+'</button>')+'</div>'+
    '<ul class="items">'+its.map(i=>itemRow(i,selOn)).join('')+'</ul></section>'}).join('');
  const ins=insights(k),rv=latestUnseen(),wDay=S.body[k]&&S.body[k].w,lastW=bodyRows('w').filter(x=>x.d<=k).pop();
  const chips=(k<=td?'<button class="pill-on'+(wDay?'':' dim')+'" data-wsheet>'+I.scale+(wDay?n1(wDay)+' kg':lastW?'Wegen · laatst '+n1(lastW.v)+' kg':'Gewicht noteren')+'</button>':'')+
    (k<=td?(()=>{const ws=wSum(k),wg=wGoal(),wf=wUsage().fav;return '<span class="wchip'+(ws>=wg?' ok':'')+'"><button class="pill-on'+(ws?'':' dim')+'" data-water aria-label="Water: '+Lt(ws)+' van '+Lt(wg)+' liter. Openen">'+plantSVG(ws/wg,ws>=wg?'bl':'')+Lt(ws)+' / '+Lt(wg)+' L'+(ws>=wg?' ✓':'')+'</button><button class="wq" data-wq aria-label="'+wf+' ml water toevoegen">'+I.plus+wf+'</button></span>'})():'')+
    '<button class="pill-on wkp'+(wo?' over':'')+'" data-budget aria-label="Weekbudget openen"><span class="wkr2"><i style="width:'+Math.min(100,(eat+plan)/wb*100).toFixed(0)+'%"></i></span>Week · '+(wo?n0(eat+plan-wb)+' te veel':'nog '+n0(wb-eat-plan))+'</button>'+
    '<button class="pill-on'+(trVan(k).length||g.ex?'':' dim')+'" data-trgo aria-label="Naar je training'+(g.ex?', '+n0(g.ex)+' kcal extra op je budget':'')+'">'+I.dumb+(trVan(k).length?trMin(k)+' min':'Training')+'</button>'+
    (ci?'<button class="cyc" data-cycinfo aria-label="Cyclus: dag '+ci.day+', '+ci.P.n+'"><i style="background:'+ci.P.kleur+'"></i>Cyclusdag '+ci.day+'</button>':'')+
    (mtState().hide?'<button class="pill-on" data-maatje>'+I.seed+''+seeds().bal+' · Mijn Maatje</button>':'');
  const tour=!g.tourDone&&!selOn?'<section class="tour"><h3>Zo werkt het</h3><ul><li><b>'+I.plus+'</b><span>Tik op ＋ om iets toe te voegen, of kies uit Snel toevoegen.</span></li><li><b>−+</b><span>Pas de hoeveelheid aan met − en + naast een item.</span></li><li><b>'+I.l+'</b><span>Veeg een item naar links om het te verwijderen.</span></li><li><b>'+I.swipe+'</b><span>Veeg over het scherm om naar een andere dag te gaan.</span></li><li><b>'+I.check+'</b><span>Houd een item ingedrukt om er meerdere te kiezen.</span></li></ul><button class="btn pri sm" data-tour>Begrepen</button></section>':'';
  return '<section class="hero"><div class="wrap">'+greetHTML(k)+
   '<div class="dayline"><button class="icon-btn" data-nav="-1" aria-label="Vorige dag">'+I.l+'</button><h2>'+label+'<small>'+pk(k).getDate()+' '+MONL[pk(k).getMonth()]+'</small>'+(isFut?'<span class="tag">Gepland</span>':'')+'</h2>'+(k!==td?'<button class="pill-on" data-today>Vandaag</button>':'')+'<button class="icon-btn" data-daymenu aria-label="Meer opties voor deze dag">'+I.dots+'</button><button class="icon-btn" data-nav="1" aria-label="Volgende dag">'+I.r+'</button></div>'+maatjeCard(k)+
   '<div class="strip">'+strip+'</div>'+
   '<div class="sumcard">'+ringHTML(t,g,rem,over)+'<div class="macros">'+mac+'</div>'+(g.basis?'<button class="somr" data-exuitleg aria-label="Je doel: '+n0(g.basis.kcal)+' plus '+n0(g.ex)+' is '+n0(g.kcal)+' kcal. Bekijk de verdeling">'+I.dumb+'<span>'+n0(g.basis.kcal)+' <em>+ '+n0(g.ex)+'</em> = <b>'+n0(g.kcal)+' kcal</b></span>'+I.r+'</button>':'')+coach+
   '</div>'+
   (chips?'<div class="hchips">'+chips+'</div>':'')+
  '</div></section>'+
  '<main class="wrap">'+tour+chCard(k)+slots+(selOn||!empty.length?'':quickCard(k,empty))+(selOn?'':trainCard(k,t)+(k===td?tipHTML():''))+
  (selOn?'':(()=>{const notes=[k===td&&bkDue()?'<button class="mrow2" data-bkdo><span class="ico new">'+I.dl+'</span><span class="tx">Tijd voor een back-up?<small>'+(lastBk()?'Je laatste was '+agoTxt(lastBk()):'Je hebt er nog geen')+' · tik om er nu een te maken</small></span><span class="chev">'+I.r+'</span></button>':'',
     rv?'<button class="mrow2" data-review="'+rv+'"><span class="ico new">'+I.spark+'</span><span class="tx">Je weekoverzicht staat klaar<small>Week van '+esc(nice(rv))+'</small></span><span class="chev">'+I.r+'</span></button>':'',insTeaser()].filter(Boolean),more=notes.length-1;
    return '<div class="mini">'+(notes[0]||'')+'<details><summary class="mrow2"><span class="ico">'+I.bolt+'</span><span class="tx">Meer voor deze dag<small>'+(more>0?more+(more===1?' melding':' meldingen')+' · ':'')+ins.length+(ins.length===1?' tip':' tips')+'</small></span><span class="chev">'+I.down+'</span></summary>'+notes.slice(1).join('')+'<ul>'+ins.map(x=>'<li><span>'+esc(x)+'</span></li>').join('')+'</ul></details></div>'})())+'</main>';
}
/* ---------- Selecteren (lang indrukken) ---------- */
function selbar(){
  const on=st.tab==='dag'&&st.sel&&st.sel.date===st.date;
  $('#selbar').classList.toggle('hid',!on);document.body.classList.toggle('selecting',!!on);
  if(!on)return;const n=st.sel.ids.size;
  $('#selCount').textContent=(n===1?'1 item':n+' items')+' geselecteerd'+(n?' · '+n0(tot(selItems()).kcal)+' kcal':'');
  ['#selCopy','#selMove','#selMeal','#selDel'].forEach(s=>$(s).disabled=!n);
}
const selItems=()=>dayItems(st.sel.date).filter(i=>st.sel.ids.has(i.id));
$('#selCancel').onclick=()=>{st.sel=null;render()};
$('#selCopy').onclick=()=>openCopyTo(selItems(),nItems(selItems().length),false);
$('#selMove').onclick=()=>openCopyTo(selItems(),nItems(selItems().length),true);
$('#selDel').onclick=()=>{const date=st.sel.date,old=dayItems(date),n=st.sel.ids.size;setDay(date,old.filter(i=>!st.sel.ids.has(i.id)));st.sel=null;render();toast(nItems(n)+' verwijderd','Ongedaan maken',()=>setDay(date,old))};
$('#selMeal').onclick=()=>{const its=toParts(selItems());mealDraft={id:null,name:'',items:its};drawMealForm()};
let lp=null,lpFired=false,sw=null,swFired=false,ds=null,dsAt=0;
document.addEventListener('pointerdown',e=>{
  ds=null;if(st.tab==='dag'&&!st.sel&&!dlg.open&&e.isPrimary&&!e.target.closest('.items,input,select,textarea,.scroll,.favs,.qslots,header,nav,.selbar,.toast'))ds={x:e.clientX,y:e.clientY,t:Date.now()};
  const b=e.target.closest('.items button.e');if(!b||st.sel)return;
  lpFired=false;const x=e.clientX,y=e.clientY,ir=b.closest('.ir');sw={b,ir,li:ir.parentNode,x,y,dx:0,on:false};
  lp={x,y,t:setTimeout(()=>{if(sw&&sw.on)return;lpFired=true;sw=null;st.sel={date:st.date,ids:new Set([b.dataset.entry])};buzz();render()},450)}});
const lpCancel=()=>{if(lp){clearTimeout(lp.t);lp=null}};
document.addEventListener('pointermove',e=>{
  if(lp&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>10)lpCancel();
  if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(!sw.on){if(dx<-12&&Math.abs(dx)>Math.abs(dy)*1.3){sw.on=true;sw.li.classList.add('drag')}else if(Math.abs(dy)>12){sw=null;return}}
  if(sw&&sw.on){sw.dx=Math.max(-200,Math.min(0,dx));sw.ir.style.transform='translateX('+sw.dx+'px)'}});
document.addEventListener('pointerup',e=>{lpCancel();if(lpFired)setTimeout(()=>{lpFired=false},0);
  if(sw&&sw.on){const {b,ir,li,dx}=sw;swFired=true;setTimeout(()=>{swFired=false},0);li.classList.remove('drag');
    if(dx<-90){li.classList.add('del');ir.style.transform='translateX(-110%)';buzz();setTimeout(()=>delEntry(b.dataset.entry),160)}else ir.style.transform=''}
  sw=null;
  if(ds){const dx=e.clientX-ds.x,dy=e.clientY-ds.y;if(Math.abs(dx)>70&&Math.abs(dy)<Math.abs(dx)*.6&&Date.now()-ds.t<900){dsAt=Date.now();goDay(dx<0?1:-1)}ds=null}});
document.addEventListener('pointercancel',()=>{lpCancel();if(sw&&sw.on){sw.li.classList.remove('drag');sw.ir.style.transform=''}sw=null;ds=null});
document.addEventListener('click',e=>{if(Date.now()-dsAt<400){e.stopPropagation();e.preventDefault();dsAt=0}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest('.items'))e.preventDefault()});
/* naar een andere dag, met een korte schuifbeweging */
let gdT;
function openDayMenu(){
  const k=st.date,its=dayItems(k);
  sheet('Deze dag','<div class="mlist">'+(its.length?'<button data-dm="copy"><span class="ico">'+I.copy+'</span><span class="tx">Dag kopiëren<small>'+nItems(its.length)+' naar een andere dag</small></span></button>':'')+
   '<button data-dm="from"><span class="ico">'+I.copy+'</span><span class="tx">Kopieer van een andere dag</span></button>'+
   '<button data-dm="budget"><span class="ico">'+I.chart+'</span><span class="tx">Weekbudget en etentje plannen</span></button>'+
   '<button data-dm="recur"><span class="ico">'+I.rep+'</span><span class="tx">Vaste items</span></button>'+
   (its.length?'<button data-dm="sel"><span class="ico">'+I.check+'</span><span class="tx">Items selecteren</span></button>':'')+'</div>',nice(k));
  $('#sh').onclick=e=>{const b=e.target.closest('[data-dm]');if(!b)return;const m=b.dataset.dm;
    if(m==='copy')openCopyTo(dayItems(k),'hele dag ('+nice(k)+')',false);else if(m==='from')openCopy();else if(m==='budget')openBudget();else if(m==='recur')openRecurList();
    else if(m==='sel'){closeSheet();st.sel={date:k,ids:new Set()};render();toast('Tik de items aan die je wilt kiezen')}};
}
function goDay(n){st.date=addD(st.date,n);st.sel=null;render();const v=$('#view');v.classList.remove('sl-l','sl-r');void v.offsetWidth;v.classList.add(n>0?'sl-l':'sl-r');clearTimeout(gdT);gdT=setTimeout(()=>v.classList.remove('sl-l','sl-r'),360)}

/* ---------- Toevoegen ---------- */
let addCtx=null;
function openAdd(slot){
  addCtx={qh:null,slot,date:st.date,tab:usage().rec.length?'recent':favs().length?'fav':'alles',parsed:null,q:'',sel:new Map(),multi:false,added:[],online:null,onlineQ:''};
  sheet('Toevoegen aan '+slotName(slot).toLowerCase(),
   '<div class="sbox">'+I.search+'<input type="search" id="q" placeholder="bv. brood met kaas, koffie" autocomplete="off" enterkeyhint="done" aria-label="Zoek een product, of typ wat je at"><button class="sbtn" id="tScan" aria-label="Barcode scannen">'+I.scan+'</button><button class="sbtn" id="tLabel" aria-label="Foto van het etiket">'+I.cam+'</button></div>'+
   '<div class="tools"><button class="btn" id="tNew">'+I.plus+'Nieuw product</button><button class="btn" id="tQuick">'+I.bolt+'Snel calorieën</button></div>'+
   '<div id="parse"></div><div id="tsug"></div>'+
   '<div class="seg sc" id="addtabs" style="margin:12px 0 0"></div>'+
   '<div class="linkrow"><span class="note" id="addtip"></span><button class="linkb" id="multi"></button></div>'+
   '<ul class="res" id="res"></ul>'+
   '<div class="sticky-add hid" id="addbar"><span id="addcount" style="flex:1;font-weight:700"></span><button class="btn pri" id="addgo"></button></div>',nice(st.date));
  fillRes();
  $('#q').addEventListener('input',e=>{addCtx.q=e.target.value;fillRes()});
  $('#q').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(addCtx.parsed&&addCtx.parsed.items)addParsed();else e.target.blur()}});
  $('#tScan').onclick=()=>openScan();
  $('#tLabel').onclick=()=>openLabel(pid=>openAmount(pid));
  $('#tNew').onclick=()=>{const q=$('#q').value.trim();openProductForm(null,pid=>openAmount(pid),{name:/\d/.test(q)?'':q})};
  $('#tQuick').onclick=()=>openQuick();
  $('#multi').onclick=()=>{addCtx.multi=!addCtx.multi;addCtx.sel.clear();fillRes()};
  $('#addgo').onclick=()=>{if(addCtx.multi)openReview();else{closeSheet();toast(nItems(addCtx.added.length)+' toegevoegd aan '+slotName(addCtx.slot).toLowerCase())}};
}
/* standaard hoeveelheid: wat je de vorige keer nam, anders 1 portie */
function defAmt(p){const la=lastAmount(p.id);let u=la?la.u:0,q=la?la.q:1;if(u!=='g'&&!p.por[+u]){u=0;q=1}const g=u==='g'?num(q):num(q)*p.por[+u].g;return {u,q:num(q),g}}
function quickAdd(k){
  const ix=addCtx.added.findIndex(x=>x.k===k);
  if(ix>=0){const {id}=addCtx.added[ix];addCtx.added.splice(ix,1);setDay(addCtx.date,dayItems(addCtx.date).filter(i=>i.id!==id));fillRes();return}
  let it;
  if(k[0]==='m'){const mid=k.slice(2),m=S.meals[mid];if(!m)return;it=entryM(m,mid,1,addCtx.slot)}
  else if(k[0]==='q'){const e=(addCtx.qh||(addCtx.qh=quickHist()))[k.slice(2)];if(!e)return;it=copyIt(e,addCtx.slot)}
  else{const p=prod(k.slice(2));if(!p)return;const a=defAmt(p);it=entryP(p,a.g,a.u,a.q,addCtx.slot)}
  setDay(addCtx.date,[...dayItems(addCtx.date),it]);addCtx.added.push({k,id:it.id,kcal:it.kcal});buzz();fillRes();
}
function rowHTML(k,extra,cls){
  const on=addCtx.sel.has(k),done=addCtx.added.some(x=>x.k===k),isQ=k[0]==='q',multi=addCtx.multi&&!isQ,fav=!isQ&&isFav(k);
  let name,kc,sub;
  if(k[0]==='m'){const m=S.meals[k.slice(2)];if(!m)return '';name=m.name;kc=tot(m.items).kcal;sub='Maaltijd · '+m.items.length+' producten'}
  else if(isQ){const e=(addCtx.qh||(addCtx.qh=quickHist()))[k.slice(2)];if(!e)return '';name=e.name;kc=e.kcal;sub='Eerder snel ingevuld'}
  else{const p=prod(k.slice(2));if(!p)return '';const a=defAmt(p);name=p.name;kc=p.kcal*a.g/100;
    sub=(cls&&lastAmount(p.id)?'Vorige keer: ':'')+(p.brand?esc(p.brand)+' · ':'')+esc(entryP(p,a.g,a.u,a.q,'o').amt)+(S.fridge[p.id]?' · in je koelkast':'')}
  const lbl=esc(name);
  return '<li'+(cls?' class="'+cls.trim()+'"':'')+'>'+(multi?'<button class="ckb" data-asel="'+esc(k)+'" aria-label="Kies '+lbl+'">'+ck(on)+'</button>':'')+
   '<button class="r" '+(isQ?'data-qadd':multi?'data-asel':'data-apick')+'="'+esc(k)+'"><span class="nm">'+lbl+'</span><span class="kc">'+n0(kc)+' kcal</span><small>'+sub+(extra||'')+'</small></button>'+
   (multi||isQ?'':'<button class="star'+(fav?' on':'')+'" data-fav="'+esc(k)+'" aria-pressed="'+fav+'" aria-label="'+(fav?'Uit je favorieten: ':'Favoriet maken: ')+lbl+'">'+(fav?I.starF:I.star)+'</button>')+
   (multi?'':'<button class="qadd'+(done?' done':'')+'" data-qadd="'+esc(k)+'" aria-label="'+(done?'Toegevoegd. Tik om ongedaan te maken: ':'Meteen toevoegen: ')+lbl+'">'+(done?I.ok:I.plus)+'</button>')+'</li>';
}
function byCat(list,fn){const g={};list.forEach(p=>{(g[p.cat||'overig']=g[p.cat||'overig']||[]).push(p)});return CATS.filter(([c])=>g[c]).map(([c,n])=>'<li class="grp">'+n+'</li>'+g[c].sort((a,b)=>a.name.localeCompare(b.name)).map(fn).join('')).join('')}
function fillRes(){
  const q=addCtx.q.trim().toLowerCase(),u=usage(),s=addCtx.slot;
  const tabs=[['fav','Favorieten'],['recent','Recent'],['vaak','Vaak'],['maaltijden','Maaltijden'],['alles','Alles']];
  $('#addtabs').innerHTML=q?'':tabs.map(([v,n])=>'<button data-atab="'+v+'" class="'+(addCtx.tab===v?'sel':'')+'">'+n+'</button>').join('');
  $('#addtabs').classList.toggle('hid',!!q);
  const P=q&&!addCtx.multi?parseNL(addCtx.q):null;addCtx.parsed=P;$('#parse').innerHTML=P?parseHTML(P):'';
  const msg=t=>'<li class="grp" style="text-transform:none;letter-spacing:0;font-weight:600;font-size:var(--t-m)">'+t+'</li>';
  let h='';
  if(q){
    const nq=norm(q),bon=k=>Math.min(u.cnt[k]||0,20)*.15;
    const ms=Object.keys(S.meals).map(id=>({k:'m:'+id,b:mScore(nq,norm(S.meals[id].name))})).filter(x=>x.b).map(x=>({...x,s:x.b+bon(x.k)})).sort((a,b)=>b.s-a.s);
    const ps=prods().map(p=>({k:'p:'+p.id,name:p.name,b:Math.max(mScore(nq,norm(p.name)),mScore(nq,norm(p.name+' '+(p.brand||'')))*.9,p.code&&p.code.includes(q)?3:0)})).filter(x=>x.b).map(x=>({...x,s:x.b+bon(x.k)})).sort((a,b)=>b.s-a.s||a.name.localeCompare(b.name));
    const qh=addCtx.qh||(addCtx.qh=quickHist()),qs=Object.keys(qh).filter(n=>mScore(nq,n)).slice(0,4).map(n=>'q:'+n);
    const cand=nq.length>=2&&!addCtx.multi?[...ms,...ps].filter(x=>u.cnt[x.k]&&(x.b>=2||nq.length>=4)).sort((a,b)=>b.s-a.s)[0]:null,topK=cand?cand.k:null;
    if(topK)h+='<li class="grp">Eerder door jou gekozen</li>'+rowHTML(topK,'',' topsug');
    const ms2=ms.filter(x=>x.k!==topK),ps2=ps.filter(x=>x.k!==topK);
    if(ms2.length)h+='<li class="grp">Mijn maaltijden</li>'+ms2.map(x=>rowHTML(x.k)).join('');
    if(ps2.length)h+='<li class="grp">Producten</li>'+ps2.map(x=>rowHTML(x.k)).join('');
    if(qs.length&&!addCtx.multi)h+='<li class="grp">Eerder snel ingevuld</li>'+qs.map(k=>rowHTML(k)).join('');
    if(!ms.length&&!ps.length&&!qs.length&&!P)h+='<li class="grp">Niets gevonden in je eigen lijst.</li>';
    if(q.length>=3&&!P){
      if(addCtx.online&&addCtx.onlineQ===q){h+='<li class="grp">Online gevonden (Open Food Facts België)</li>'+(addCtx.online.length?addCtx.online.map((p,i)=>'<li>'+(addCtx.multi?'<button class="ckb" data-osel="'+i+'" aria-label="Kies '+esc(p.name)+'">'+ck(false)+'</button>':'')+'<button class="r" data-opick="'+i+'"><span class="nm">'+esc(p.name)+'</span><span class="kc">'+n0(p.kcal)+' kcal/100 g</span><small>'+(p.brand?esc(p.brand)+' · ':'')+'per 100 g</small></button>'+(addCtx.multi?'':'<button class="qadd" data-oq="'+i+'" aria-label="Meteen toevoegen: '+esc(p.name)+'">'+I.plus+'</button>')+'</li>').join(''):'<li class="grp">Geen resultaten online.</li>')}
      else h+='<li style="border:0"><button class="btn" id="online" style="margin-top:12px">Zoek online: “'+esc(addCtx.q.trim())+'”</button></li>';
    }
  }else if(addCtx.tab==='fav'){const f=favs().filter(okKey);h=f.length?f.map(k=>rowHTML(k)).join(''):msg('Tik op de ster naast een product of maaltijd, dan staat het hier klaar.')}
  else if(addCtx.tab==='recent'){const a=(u.sr[s]||[]).filter(okKey).slice(0,15),b=u.rec.filter(k=>!a.includes(k)).slice(0,20),both=a.length&&b.length;
    h=a.length||b.length?(both?'<li class="grp">Bij je '+SLOTL[s]+'</li>':'')+a.map(k=>rowHTML(k)).join('')+(both?'<li class="grp">Andere momenten</li>':'')+b.map(k=>rowHTML(k)).join(''):msg('Wat je toevoegt, verschijnt hier.')}
  else if(addCtx.tab==='vaak'){const sc=u.sc[s]||{},w=k=>(sc[k]||0)*3+u.cnt[k],ks=Object.keys(u.cnt).filter(okKey).sort((a,b)=>w(b)-w(a)).slice(0,30);
    h=ks.length?ks.map(k=>rowHTML(k,' · '+u.cnt[k]+'×')).join(''):msg('Je meest gebruikte producten verschijnen hier.')}
  else if(addCtx.tab==='maaltijden'){const ks=Object.keys(S.meals).sort((a,b)=>S.meals[a].name.localeCompare(S.meals[b].name));h=ks.length?ks.map(id=>rowHTML('m:'+id)).join(''):msg('Nog geen eigen maaltijden. Tik op ⋯ bij een moment van je dag en kies "Opslaan als maaltijd".')}
  else h=byCat(prods(),p=>rowHTML('p:'+p.id));
  $('#res').innerHTML=h;
  const ts=!q&&!addCtx.multi?timeSugs(s,addCtx.date):[];
  $('#tsug').innerHTML=ts.length?'<p class="qlbl">'+(addCtx.date===today()&&defSlot()===s?'Rond deze tijd':'Vaak bij je '+SLOTL[s])+'</p><div class="favs tsg">'+ts.map(k=>{const dn=addCtx.added.some(x=>x.k===k);return '<button data-qadd="'+esc(k)+'" class="'+(dn?'done':'')+'" aria-label="'+(dn?'Toegevoegd. Tik om ongedaan te maken: ':'Meteen toevoegen: ')+esc(keyName(k))+'">'+(dn?I.ok:I.plus)+'<span>'+esc(keyName(k))+'</span></button>'}).join('')+'</div>':'';
  const ob=$('#online');if(ob)ob.onclick=searchOnline;
  const multi=addCtx.multi,n=multi?addCtx.sel.size:addCtx.added.length;
  $('#multi').textContent=multi?'Stoppen met kiezen':'Meerdere kiezen';
  $('#addtip').textContent=multi?'Tik de producten aan en kies daarna de hoeveelheden.':'Tik ＋ om meteen toe te voegen.';
  $('#addbar').classList.toggle('hid',!n);
  $('#addcount').textContent=multi?n+' gekozen':n+' toegevoegd · '+n0(addCtx.added.reduce((a,x)=>a+x.kcal,0))+' kcal';
  $('#addgo').textContent=multi?'Verder':'Klaar';
}
/* ---------- Typen wat je at: "2 sneden brood met kaas" ---------- */
const NUMW={een:1,'één':1,half:.5,halve:.5,anderhalf:1.5,anderhalve:1.5,twee:2,drie:3,vier:4,vijf:5,zes:6,zeven:7,acht:8,negen:9,tien:10,twaalf:12,paar:2};
const NLU={g:['g',1],gr:['g',1],gram:['g',1],kg:['g',1000],kilo:['g',1000],ml:['g',1],cl:['g',10],dl:['g',100],l:['g',1000],liter:['g',1000],
 snee:['snee',35],sneden:['snee',35],sneetje:['snee',35],sneetjes:['snee',35],
 plak:['plak',20],plakken:['plak',20],plakje:['plak',20],plakjes:['plak',20],
 stuk:['stuk',0],stuks:['stuk',0],stukje:['stuk',0],stukjes:['stuk',0],
 bakje:['bakje',150],bakjes:['bakje',150],potje:['bakje',150],potjes:['bakje',150],pot:['bakje',150],
 el:['eetlepel',15],eetlepel:['eetlepel',15],eetlepels:['eetlepel',15],lepel:['eetlepel',15],lepels:['eetlepel',15],
 tl:['theelepel',5],theelepel:['theelepel',5],theelepels:['theelepel',5],koffielepel:['theelepel',5],koffielepels:['theelepel',5],
 glas:['glas',200],glazen:['glas',200],glaasje:['glas',150],glaasjes:['glas',150],beker:['glas',250],bekers:['glas',250],
 tas:['tas',200],tassen:['tas',200],tasje:['tas',150],kop:['tas',200],koppen:['tas',200],kopje:['tas',150],kopjes:['tas',150],mok:['tas',250],
 blik:['blikje',330],blikje:['blikje',330],blikjes:['blikje',330],flesje:['flesje',330],flesjes:['flesje',330],
 portie:['portie',0],porties:['portie',0],bord:['portie',0],bordje:['portie',0],borden:['portie',0],pak:['portie',0],pakje:['portie',0],
 handje:['handje',25],handjes:['handje',25],handvol:['handje',25],bol:['bol',50],bollen:['bol',50],bolletje:['bol',50],bolletjes:['bol',50],
 kom:['kom',250],kommetje:['kom',200],kommetjes:['kom',200],schaaltje:['kom',150],beetje:['beetje',10],scheutje:['scheutje',15],scheut:['scheutje',20],klontje:['klontje',5],klontjes:['klontje',5]};
/* gewone woorden → product. Enkel voor wat je typt; recepten hebben hun eigen lijst (SYN). Derde veld: gewicht per stuk als dat afwijkt */
const NLW=[
 [/^(wit brood|witbrood|witte (boterham(men)?|toast))$/,'witbrood'],[/^((bruin|volkoren|grijs|meergranen|spelt) ?)?(brood|boterham(men|metjes?|mekes?)?|toast(jes?)?)$/,'brood'],
 [/^((hard|wit|bruin|klein|kaiser) ?)?(broodjes?|pistolet(s|jes?|tekes?)?)$/,'pistolet'],[/^(zachte? )?(sandwich(es|kes?|jes?)?|melkbroodjes?)$/,'sandwich'],[/^(stokbrood|baguette)$/,'stokbrood'],
 [/^((zwarte?|sterke|decaf|deca) )?(koffie(tje|s|tjes)?|espresso('?s)?|lungo('?s)?|americano('?s)?)( zwart)?$/,'koffie'],[/^(cappuccino('?s)?|latte|latte macchiato|koffie verkeerd|flat white)$/,'cappuc'],[/^((groene|zwarte|verse) )?[a-z]*thee(tje|s|tjes)?$/,'thee'],
 [/^(choco|chocopasta|chocoladepasta|hazelnootpasta|nutella)$/,'chocop'],[/^(filet )?(am[eé]ricain|pr[eé]par[eé]|martino)$/,'americain'],[/^((gekookte|rauwe|gerookte) )?(hesp|ham)(enworst)?$/,'ham'],
 [/^((jonge|oude|belegen|jong belegen|goudse|geraspte) )?(kaas|kaasjes?|gouda)$/,'kaas'],[/^(kip|kippenborst|kipfilets?|kippenwit)$/,'kip'],[/^(kalkoen|kalkoenham|kalkoenfilet)$/,'kalkoen'],[/^platte ?kaas$/,'plattek'],[/^(smeerkaas|roomkaas|philadelphia)$/,'smeerk'],
 [/^([a-zé]*(confituur|jam)|marmelade)$/,'confit'],[/^hagelslag$/,'hagel'],[/^(salami|cervelaat)$/,'salami'],[/^(pat[eé]|leverpastei|leverworst)$/,'pate'],[/^(boter|minarine|margarine)$/,'boter'],
 [/^((gekookte?|gebakken|hardgekookte?|zachtgekookte?) )?(ei|eieren|eitjes?)$|^(spiegel|roer)ei(eren|tjes?)?$/,'ei'],[/^omelet(je|ten)?$/,'ei',110],[/^((groene|gemengde) )?(sla|salade|slaatje)$/,'sla'],[/^mayo(naise)?$/,'mayo'],
 [/^(coca[- ]?)?cola$/,'cola'],[/^((coca[- ]?)?cola|pepsi) (zero|light|max)$/,'colaz'],[/^(fruitsap|(vers )?sinaas(appel)?sap|verse? sinaasappelsap)$/,'sinsap'],[/^appelsap$/,'appelsap'],[/^(chocomelk|chocolademelk|c[eé]c[eé]mel)$/,'chocom'],
 [/^(pint(jes?|en)?|pils(je|jes)?)$/,'bier',250],[/^(biertjes?|bier)$/,'bier'],[/^((rode|witte|ros[eé]) )?wijn(tje)?$/,'wijn'],[/^[a-z]*soep(je)?$/,'soep'],
 [/^(friet(en|je|jes)?|frit(es|jes)|patat(je)?)$/,'frieten'],[/^(spaghetti|pasta) (bolognaise|bolognese|bolo)$/,'bolo'],[/^lasagne$/,'lasagne'],[/^(frikandel(len)?|curryworst(en)?)$/,'frika'],[/^(garnaal|kaas|vlees)?kroket(ten|je|jes)?$/,'kroket'],[/^pannenkoek(en|je|jes)?$/,'pannek'],
 [/^(koek(je|jes|en)?|speculoos(jes?)?|speculaas(jes?)?)$/,'speculoos',7.5],[/^(suiker)?wafel(s|tjes?)?$/,'wafel'],[/^(peperkoek|ontbijtkoek)$/,'peperk'],[/^beschuit(en|jes?)?$/,'beschuit'],[/^(cornflakes|ontbijtgranen)$/,'cornfl'],[/^muesli$/,'muesli'],
 [/^(melk)?chocola(de)?$/,'melkch'],[/^(pure|zwarte) chocola(de)?$/,'choco'],[/^(chips|chipjes)$/,'chips'],[/^(roomijs|ijs|ijsjes?)$/,'ijsje'],[/^(gemengde )?(noten|nootjes|notenmix|studentenhaver)$/,'notenmix'],[/^((natuur|magere|volle) ?)?yoghurt(je|jes)?$/,'yoghurt'],[/^croissants?$/,'croissant']];
const WATERW=/^((plat|bruis|spuit|bruisend|mineraal|kraantjes|kraan) ?)?water(tje)?$|^spa( (blauw|rood))?$/;
/* boterhammen, broodjes…: wat erop komt, telt per stuk (gram) */
const BASIS=/^(boterham(men|metjes?|mekes?)?|broodjes?|pistolet(s|jes?|tekes?)?|sandwich(es|kes?|jes?)?|toast(jes?)?|wraps?|beschuit(en|jes?)?)$/,OPBROOD=new Set(['brood','witbrood','pistolet','sandwich','stokbrood','wrap','pita','beschuit','croissant','rijstwafel','brioche']);
const BELEG={kaas:20,ham:20,kalkoen:20,kip:30,americain:30,salami:15,pate:20,smeerk:15,kruidenkaas:15,plattek:30,cottage:30,geitenk:20,mozzvol:30,mozza:30,gruyere:20,chocop:15,pinda:15,confit:15,honing:10,hagel:15,boter:5,mayo:5,mosterd:5,ketchup:5,cocktails:5,looksaus:5,tartaar:5,hummus:20,pesto:10,gerzalm:25,zalm:25,tonijn:30,ei:55,avocado:35,tomaat:30,sla:10,komkommer:20,rucola:10,radijs:20,banaan:60,wortel:20,augurk:10,ui:10,spek:20};
const INKOFFIE={melk:30,suiker:5,honing:10,kookroom:15,slagroom:15,citroen:10,speculoos:7.5};
const VULW=new Set('ik,at,eet,heb,had,dronk,drink,gegeten,gedronken,vanmorgen,vanochtend,vanmiddag,vanavond,vandaag,straks,dan,nog,ook,daarna,erbij,erop,op,daarop,lekker,lekkere,wat,het,de,mijn,als'.split(','));
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function findProd(t){const b=besteProd(t,prods());return b&&b.p}
function besteProd(t,L){
  t=t.trim().replace(/[.!?]+$/,'');if(t.length<2)return null;
  const forms=[t];if(/eren$/.test(t))forms.push(t.slice(0,-4));if(/en$/.test(t))forms.push(t.slice(0,-2));if(/'?s$/.test(t))forms.push(t.replace(/'?s$/,''));
  const u=usage();let best=null;
  for(const p of L){
    const nm=p.name.toLowerCase(),un=(p.un||[]).map(x=>x.toLowerCase());let sc=0;
    for(const f of forms){if(f.length<2)continue;
      if(nm===f||un.includes(f))sc=Math.max(sc,100);
      else if(new RegExp('(^|[\\s(])'+reEsc(f)+'($|[\\s),])').test(nm))sc=Math.max(sc,80-(nm.length-f.length)*.4);
      else if(nm.startsWith(f)||(f.length>=4&&nm.includes(f)))sc=Math.max(sc,66-(nm.length-f.length)*.4);
      else if(nm.length>=4&&(f.endsWith(nm)||new RegExp('(^|\\s)'+reEsc(nm)+'($|\\s)').test(f)))sc=Math.max(sc,58)}
    const kaal=sc;if(sc)sc+=Math.min(12,(u.cnt['p:'+p.id]||0)*2)+(S.fridge[p.id]?2:0);
    if(sc>=50&&(!best||sc>best.sc))best={p,sc,kaal}}
  return best;
}
/* wat je typt → product. Een eigen product dat je vaker neemt, gaat voor op het gewone. id = de soort, voor beleg en melk in de koffie */
function zoekNL(t){
  const forms=[...new Set([t,ingBase(t),t.replace(/(et|t|p|k)?jes?$/,''),t.replace(/jes?$/,'')])].filter(f=>f.length>1),u=usage(),n=id=>u.cnt['p:'+id]||0;
  let w=null;for(const f of forms){const h=NLW.find(([re])=>re.test(f));if(h){w={id:h[1],g:h[2]};break}}
  if(!w)for(const f of forms){const h=SYN.find(([re])=>re.test(f));if(h){w={id:h[1]};break}}
  const e=besteProd(t,prods().filter(p=>!p.isCat));if(e&&(e.kaal===100||(e.kaal>=70&&n(e.p.id)>(w?n(w.id):0))))return {p:e.p,id:w?w.id:e.p.id,vol:e.kaal===100};
  if(w&&prod(w.id))return {p:prod(w.id),id:w.id,g:w.g,vol:true};
  for(const f of forms){const b=besteProd(f,prods());if(b)return {p:b.p,id:b.p.id,vol:b.kaal===100}}
  return null;
}
function nlAmount(p,q,unit){
  const unitIx=p.un&&p.uw?p.por.findIndex(x=>Math.abs(x.g-p.uw)<.01):-1;
  if(q==null&&!unit){const a=defAmt(p);return {g:a.g,u:a.u,q:a.q}}
  q=q==null?1:q;
  if(unit&&unit[0]==='g')return {g:q*unit[1],u:'g',q:q*unit[1]};
  if(unit){const w=unit[0],un=(p.un||[]).map(x=>x.toLowerCase());
    if(unitIx>=0&&(w==='stuk'||w==='portie'||un.some(x=>x.slice(0,4)===w.slice(0,4))))return {g:q*p.uw,u:unitIx,q};
    const ix=p.por.findIndex(x=>x.n.toLowerCase().includes(w));if(ix>=0)return {g:q*p.por[ix].g,u:ix,q};
    if(w==='stuk'||w==='portie')return {g:q*p.por[0].g,u:0,q};
    const g=Math.round(q*unit[1]);return {g,u:'g',q:g}}
  if(unitIx>=0)return {g:q*p.uw,u:unitIx,q};
  return {g:q*p.por[0].g,u:0,q};
}
/* de zin in losse stukken: op komma, "en", "met", + en bij elk nieuw aantal ("2 appels een koffie") */
function nlDelen(raw){
  let s=' '+String(raw||'').toLowerCase().replace(/[’`´]/g,"'").replace(/\n+/g,', ').replace(/\s+/g,' ').trim()+' ';
  s=s.replace(/(?:(\d+)\s?)?([½¼¾⅓⅔])/g,(x,n,f)=>String((+n||0)+Math.round(FRC[f]*100)/100)).replace(/(^|\s)(\d)\/(\d)(?=\s)/g,(x,b,n,d)=>+d?b+Math.round(n/d*100)/100:x);
  /* productnamen waar zelf "en", "met", een komma of een cijfer in staat, blijven heel */
  for(const p of prods()){const nm=p.name.toLowerCase();if(nm.length>3&&(/\s(en|met|&|\+)\s|,|\d/.test(nm)||BASIS.test(nm.split(' ')[0])&&nm.includes(' '))&&s.includes(' '+nm))s=s.replace(new RegExp(' '+reEsc(nm)+'(?=[\\s,])','g'),' '+nm.replace(/ /g,'\u0001').replace(/,/g,'\u0002'))}
  s=s.replace(/ (?:een )?(?:broodje )?smos( met)?(?= )/g,' 125 g stokbrood met sla en tomaat en mayonaise en ').replace(/ (?:(\d+|een) )?croques?( monsieurs?)?(?= )/g,(x,n)=>{const c=+n||1;return ' '+2*c+' boterhammen met '+c+' plak hesp en '+c+' plak kaas'});
  s=s.replace(/ (peper en zout|zout en peper)(?=[ ,])/g,' ').replace(/ zonder [^,]*?(?=,| en | met |\d| $)/g,' ').replace(/ (bij|als|voor) (het |mijn )?(ontbijt|lunch|middageten|avondeten|vieruurtje|tussendoortje)(?=[ ,])/g,' ')
   .replace(/(\d),(\d)/g,'$1.$2').replace(/(\d+(?:\.\d+)?) ?(?:à|a|-|–|tot) ?(\d+(?:\.\d+)?)(?= )/g,(x,a,b)=>String((+a + +b)/2)).replace(/(\d) ?x(?= )/g,'$1').replace(/[,;]|\.(?= )/g,' , ').replace(/ [+&] ?/g,' , ').replace(/ (plus|en ook|en dan|en daarna|samen met)(?= )/g,' , ');
  const T=s.split(/\s+/).filter(t=>t&&!VULW.has(t)),uit=[];let c=[],sep=',',vol=false;
  const isN=t=>t!=null&&(/^\d+(\.\d+)?$/.test(t)||Object.hasOwn(NUMW,t)),isGew=(t,n)=>/^\d+(\.\d+)?(g|gr|gram|kg|ml|cl|dl|l)$/.test(t)||/^\d+(\.\d+)?$/.test(t)&&/^(g|gr|gram|kg|kilo|ml|cl|dl|l|liter)$/.test(n||'');
  const weg=nx=>{if(c.length)uit.push({t:c.join(' '),sep});c=[];sep=nx;vol=false};
  for(let i=0;i<T.length;i++){const t=T[i],n=T[i+1];
    if(t===','||t==='en'||t==='met'){if(c.length)weg(t);else if(t!=='en')sep=t;continue}
    if(c.length&&(isN(t)||isGew(t,n))&&!isN(c[c.length-1])&&c[c.length-1]!=='van'){
      if(isGew(t,n)&&!isN(c[0])&&!isGew(c[0],c[1])){c.push(t);if(/^[\d.]+$/.test(t)){c.push(n);i++}vol=true;continue}
      weg(',')}
    else if(vol)weg(',');
    c.push(t);if(BASIS.test(t)&&n&&!['en','met',',','brood','van'].includes(n)&&!isN(n))weg('met')}
  weg(',');
  return uit.map(x=>({...x,t:x.t.replace(/\u0001/g,' ').replace(/\u0002/g,',')}));
}
function parseNL(raw){
  const D=nlDelen(raw),ok=[],miss=[];let water=0,ctx=null,aantal=false;
  for(let i=0;i<D.length;i++){const {t:txt,sep}=D[i];
    let t=txt,q=null,unit=null,m;
    if((m=t.match(/^(\d+(?:\.\d+)?)\s*(.*)$/))&&m[2]&&!/^[%+]/.test(m[2])){q=+m[1];t=m[2]}
    while((m=t.match(/^(\S+)\s+(.+)$/))&&Object.hasOwn(NUMW,m[1])){q=q==null?NUMW[m[1]]:m[1]==='paar'?2:q*NUMW[m[1]];t=m[2]}
    if((m=t.match(/^([a-zé]+)\.?\s+(.+)$/))&&Object.hasOwn(NLU,m[1])){unit=NLU[m[1]];t=m[2]}
    else if((m=t.match(/^(.+?)(\svan)?\s(\d+(?:\.\d+)?)\s*(g|gr|gram|kg|kilo|ml|cl|dl|l|liter)$/))){t=m[1];q=(q||1)*m[3];unit=NLU[m[4]]}
    t=t.replace(/^(van|de|het|een)\s+/,'').trim();
    if(!t||/^(peper|zout|kruiden|azijn|ijsblokjes|suikervrij|volkoren|wit|bruin|zwart|gezond)$/.test(t))continue;
    if(q!=null||unit)aantal=true;
    if(WATERW.test(t)){water+=Math.round((q==null?1:q)*(unit&&unit[1]||200));ctx=null;continue}
    const z=zoekNL(t);
    /* "sla tomaat": elk woord is op zich een product, het geheel niet */
    const W=t.split(' ');if(!(z&&z.vol)&&W.length>1&&W.length<5&&W.every(x=>{const y=zoekNL(x);return y&&y.vol})){D.splice(i+1,0,...W.slice(1).map(x=>({t:x,sep:'en'})));D[i]={t:txt.slice(0,txt.length-t.length)+W[0],sep};i--;continue}
    if(!z){miss.push(t);continue}
    const p=z.p,vrij=q==null&&!unit,b=ctx&&vrij&&(ctx.s==='brood'?BELEG[z.id]:sep!==','?INKOFFIE[z.id]:0);
    if(b){const g=Math.round(b*ctx.n*10)/10,ix=p.uw?p.por.findIndex(x=>Math.abs(x.g-p.uw)<.01):-1;ok.push({p,...(ix>=0&&g%p.uw===0?{g,u:ix,q:g/p.uw}:{g,u:'g',q:g})});continue}
    if(unit&&unit[0]==='kom'&&(/\(droog\)/.test(p.name)||['havermout','granola','muesli','cornfl'].includes(z.id)))unit=NLU.portie;
    const a=z.g&&(!unit||unit[0]==='stuk')?{g:z.g*(q==null?1:q),u:'g',q:z.g*(q==null?1:q)}:nlAmount(p,q,unit);if(!(a.g>0))continue;if(a.g>5000){miss.push(t);continue}
    ok.push({p,id:z.id,om:/^omelet/.test(t),...a});
    if(OPBROOD.has(z.id)){const n=a.u!=='g'?a.q:Math.max(1,Math.round(a.g/50));ctx={s:'brood',n:z.id==='wrap'?n*2:n}}
    else if(z.id==='koffie'||z.id==='thee')ctx={s:'kop',n:a.u!=='g'?a.q:Math.max(1,Math.round(a.g/200))};
    else if(!(ctx&&sep!==','&&BELEG[z.id]))ctx=null;
  }
  /* "omelet met 3 eieren": de eieren zijn de omelet */
  const om=ok.findIndex(x=>x.om);if(om>=0&&ok.some((x,i)=>i!==om&&x.id==='ei'))ok.splice(om,1);
  return (ok.length||water)&&(aantal||D.length>1)?{ok,miss,water}:null;
}
function parseHTML(P){
  const its=P.ok.map(x=>entryP(x.p,x.g,x.u,x.q,addCtx.slot)),n=its.length+(P.water?1:0);P.items=its;
  return '<div class="parse"><small>Zo begrijp ik het</small>'+its.map(i=>'<div class="pl"><span>'+esc(i.name)+'<small>'+esc(i.amt)+'</small></span><b class="kc">'+n0(i.kcal)+' kcal</b></div>').join('')+
   (P.water?'<div class="pl"><span>Water<small>'+n0(P.water)+' ml, telt bij je water</small></span></div>':'')+
   P.miss.map(m=>'<div class="pl miss">“'+esc(m)+'” ken ik nog niet.'+(m===P.miss[0]?' Ik zoek het meteen na het toevoegen.':'')+'</div>').join('')+
   '<button class="btn pri wide" data-nladd>'+I.plus+(n===1?'Toevoegen':'Alle '+n+' toevoegen')+(its.length?' · '+n0(tot(its).kcal)+' kcal':'')+'</button></div>';
}
function addParsed(){
  const P=addCtx.parsed;if(!P||!P.items||!(P.items.length||P.water))return;
  const its=P.items.map(i=>({...i,id:uid(),slot:addCtx.slot}));if(its.length)setDay(addCtx.date,[...dayItems(addCtx.date),...its]);
  if(P.water)addWater(addCtx.date,P.water,true);
  its.forEach(i=>addCtx.added.push({k:'nl:'+i.id,id:i.id,kcal:i.kcal}));buzz();
  /* wat ik niet kende, staat meteen klaar om op te zoeken */
  const rest=P.miss[0]||'';addCtx.q=rest;$('#q').value=rest;fillRes();
  toast((its.length?nItems(its.length)+' toegevoegd aan '+SLOTL[addCtx.slot]:n0(P.water)+' ml water toegevoegd')+(P.miss.length?'. Nog te zoeken: '+P.miss.join(', '):''));
}

/* Open Food Facts, met België als land */
/* gratis diensten zijn soms traag: na WACHT stoppen we altijd. De klok loopt door tot ook de inhoud binnen is (lees), niet enkel het eerste teken van leven. */
const WACHT=6000,straks=ms=>performance.now()+ms;
async function haal(u,eind,o,lees){const c=new AbortController(),t=setTimeout(()=>c.abort(),Math.max(0,eind-performance.now()));try{return await lees(await fetch(u,{...(o||{}),signal:c.signal}))}finally{clearTimeout(t)}}
const OFF_FIELDS='code,product_name,product_name_nl,product_name_fr,brands,nutriments,serving_quantity,categories_tags';
async function searchOnline(){
  const q=addCtx.q.trim();$('#online').textContent='Zoeken…';$('#online').disabled=true;$('#online').classList.add('laadt');
  const ol=$('#online').closest('li');if(ol)ol.insertAdjacentHTML('afterend',[1,2,3].map(i=>'<li class="skel" aria-hidden="true" style="--i:'+i+'"><i></i><i></i></li>').join(''));
  try{if(navigator.onLine===false)throw new Error('offline');const j=await haal('https://be.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&lc=nl&page_size=25&fields='+OFF_FIELDS,straks(WACHT),null,r=>{if(!r.ok)throw new Error('off '+r.status);return r.json()});
    if(!$('#online'))return;addCtx.online=(j.products||[]).map(p=>offToProd(p,p.code)).filter(Boolean);addCtx.onlineQ=q.toLowerCase();fillRes()}
  catch(e){const li=$('#online')&&$('#online').closest('li');if(!li)return;$('#sh').querySelectorAll('#res .skel').forEach(x=>x.remove());
    li.innerHTML='<div class="warn" role="status">'+(navigator.onLine===false?'Je hebt nu geen internet. Online zoeken lukt dan niet.':'Open Food Facts antwoordt nu niet.')+' Neem de waarden over van de verpakking, dan kan je meteen verder.<div class="actions"><button class="btn pri" id="offzelf">Zelf invullen</button><button class="btn" id="online">Opnieuw zoeken</button></div></div>';
    $('#online').onclick=searchOnline;$('#offzelf').onclick=()=>openProductForm(null,pid=>openAmount(pid),{name:q})}
}
function offCat(tags){tags=tags||[];const m=[['fruit',['en:fruits','en:fresh-fruits','en:berries']],['groente',['en:vegetables','en:fresh-vegetables','en:salads']],['zuivel',['en:dairies','en:cheeses','en:yogurts','en:milks','en:eggs','en:fermented-milk-products']],['eiwit',['en:meats','en:fishes','en:seafood','en:meat-alternatives','en:poultries','en:legumes','en:hams','en:prepared-meats']],['granen',['en:breads','en:cereals-and-potatoes','en:pastas','en:breakfast-cereals','en:rices','en:cereals-and-their-products']],['noten',['en:nuts','en:spreads','en:seeds','en:nut-butters','en:peanut-butters']],['snack',['en:snacks','en:sweet-snacks','en:chocolates','en:biscuits','en:confectioneries','en:desserts','en:salty-snacks']],['saus',['en:sauces','en:condiments','en:fats','en:vegetable-oils','en:dressings']],['drank',['en:beverages','en:waters','en:coffees','en:teas']]];
  for(const [c,l] of m)if(l.some(x=>tags.includes(x)))return c;return 'overig'}
function offToProd(p,code){
  if(!p)return null;const n=p.nutriments||{};let kcal=n['energy-kcal_100g'];
  if(kcal==null&&n.energy_100g!=null)kcal=n.energy_100g/4.184;if(kcal==null)return null;const per=(x,m)=>{x=r1(x);return x>=0&&x<=m?x:0};
  const name=String(p.product_name_nl||p.product_name_fr||p.product_name||'').trim().slice(0,200);if(!name)return null;
  const sq=+p.serving_quantity,por=sq>0&&sq<2000?[{n:'1 portie',g:sq},{n:'100 g',g:100}]:[{n:'100 g',g:100}];
  const tags=[];const ct=p.categories_tags||[];if(ct.some(x=>/dair|chees|yogurt|milk/.test(x)))tags.push('lact');if(ct.some(x=>/meat|poultr|ham/.test(x)))tags.push('vlees');if(ct.some(x=>/fish|seafood/.test(x)))tags.push('vis');
  return {name,brand:String(p.brands||'').split(',')[0].trim(),kcal:per(kcal,950),p:per(n.proteins_100g,100),c:per(n.carbohydrates_100g,100),f:per(n.fat_100g,100),vz:per(n.fiber_100g,100),por,code:/^\d{6,14}$/.test(code)?String(code):'',src:'off',cat:offCat(ct),tags};
}
/* wat al op je toestel staat, gaat altijd voor: zo blijft je eigen verbetering staan, ook als je opnieuw scant.
   Nullen vooraan tellen niet mee (de ene scanner leest 12 cijfers, de andere 13). Staat de code er twee keer in, dan wint de laatst gewijzigde. */
const codeK=c=>String(c||'').replace(/\D/g,'').replace(/^0+/,'');
const vindCode=c=>{const k=codeK(c);return k?prods().filter(x=>x.code&&codeK(x.code)===k).sort((a,b)=>((M.products||{})[b.id]||0)-((M.products||{})[a.id]||0))[0]||null:null};
function saveOff(p){const al=p.code&&vindCode(p.code);if(al)return al.id;const id=p.code?'off'+p.code:'u'+uid();if(!S.products[id])put('products',id,p);return id}
function lastAmount(pid){const u=usage().last['p:'+pid];return u&&u.u!=null?{u:u.u,q:u.q}:u&&u.g?{u:'g',q:u.g}:null}

function openReview(){
  const rows=[...addCtx.sel.keys()].map(k=>{if(k[0]==='m'){const m=S.meals[k.slice(2)];return m?{k,type:'m',m,q:1}:null}
    const p=prod(k.slice(2));if(!p)return null;const la=lastAmount(p.id);let u=la?la.u:0,q=la?la.q:1;if(u!=='g'&&!p.por[+u]){u=0;q=1}return {k,type:'p',p,u,q}}).filter(Boolean);
  const grams=r=>r.type==='p'?(r.u==='g'?num(r.q):num(r.q)*r.p.por[+r.u].g):0;
  const mac=r=>r.type==='p'?forG(r.p,grams(r)):(t=>({kcal:t.kcal*num(r.q),p:t.p*num(r.q),c:t.c*num(r.q),f:t.f*num(r.q),vz:t.vz*num(r.q)}))(tot(r.m.items));
  sheet(nItems(rows.length)+' toevoegen',
   '<ul class="list" id="rv">'+rows.map((r,i)=>'<li style="flex-wrap:wrap"><span class="t" style="flex:1 1 100%"><b>'+esc(r.type==='p'?r.p.name:r.m.name)+'</b><small>'+esc(r.type==='p'?brandOf(r.p):'Maaltijd')+' · <span id="rk'+i+'"></span></small></span>'+
     '<div class="frow" style="flex:1;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)"><input type="text" inputmode="decimal" step="any" data-rq="'+i+'" value="'+r.q+'" aria-label="Hoeveelheid">'+
     (r.type==='p'?'<select data-ru="'+i+'" aria-label="Eenheid"><option value="g">gram</option>'+r.p.por.map((x,j)=>'<option value="'+j+'">'+esc(x.n)+' ('+n0(x.g)+' g)</option>').join('')+'</select>':'<span class="note" style="align-self:center">portie(s)</span>')+'</div></li>').join('')+'</ul>'+
   momentSel('rvslot',addCtx.slot)+
   '<div class="preview" id="rvtot"></div><div class="actions"><button class="btn pri" id="rvok">Alles toevoegen</button><button class="btn" id="rvback">Terug</button></div>',nice(addCtx.date));
  rows.forEach((r,i)=>{if(r.type==='p')$('[data-ru="'+i+'"]').value=String(r.u)});
  const upd=()=>{rows.forEach((r,i)=>{const m=mac(r);$('#rk'+i).textContent=n0(m.kcal)+' kcal'+(r.type==='p'?' · '+n0(grams(r))+' g':'')});$('#rvtot').innerHTML=pvHTML(tot(rows.map(mac)))};upd();
  $('#rv').addEventListener('input',e=>{const i=e.target.dataset.rq;if(i!=null){rows[+i].q=e.target.value;upd()}});
  $('#rv').addEventListener('change',e=>{const i=e.target.dataset.ru;if(i!=null){const r=rows[+i],g=grams(r);r.u=e.target.value==='g'?'g':+e.target.value;r.q=r.u==='g'?Math.round(g):Math.round(g/r.p.por[r.u].g*2)/2||1;$('[data-rq="'+i+'"]').value=r.q;upd()}});
  $('#rvback').onclick=()=>{const c=addCtx;openAdd(c.slot);addCtx.sel=c.sel;addCtx.tab=c.tab;addCtx.multi=true;fillRes()};
  $('#rvok').onclick=()=>{const slot=$('#rvslot').value,date=addCtx.date;
    const add=rows.filter(r=>num(r.q)>0).map(r=>r.type==='p'?entryP(r.p,grams(r),r.u,num(r.q),slot):entryM(r.m,r.k.slice(2),num(r.q),slot));
    if(!add.length)return;setDay(date,[...dayItems(date),...add]);buzz();closeSheet();toast(nItems(add.length)+' toegevoegd')};
}
function entryP(p,g,u,q,slot,id){
  let amt;if(u!=='g'&&/^\d+(,\d+)? ?g$/.test(p.por[+u].n))u='g';if(u==='g')amt=amtText(p,g);else if(+u===0&&p.un)amt=amtText(p,g);else amt=(q===1?p.por[+u].n:n1(q)+' × '+p.por[+u].n.replace(/^1 /,''))+' ('+n0(g)+' g)';
  return {id:id||uid(),name:p.name,brand:p.brand||'',amt,g,u,q,pid:p.id,slot,t:Date.now(),...forG(p,g)};
}
function entryM(m,mid,x,slot,id){const t=tot(m.items);return {id:id||uid(),name:m.name,amt:x===1?'1 portie':n1(x)+' porties',x,mid,parts:m.items,slot,t:Date.now(),kcal:t.kcal*x,p:t.p*x,c:t.c*x,f:t.f*x,vz:t.vz*x}}

function openAmount(pid,entry){
  const p0=prod(pid);if(!p0)return;
  const p={...p0,por:p0.por.map(x=>({...x}))};
  const ctx=entry?{slot:entry.slot,date:st.date}:{slot:addCtx?addCtx.slot:defSlot(),date:addCtx?addCtx.date:st.date};
  let editVals=false,detOpen=false,recV=(recOf(entry)||{}).days||'';
  const cur=entry?{u:entry.u!=null?entry.u:'g',q:entry.u!=null?entry.q:entry.g}:(()=>{const a=defAmt(p);return {u:a.u,q:a.q}})();
  const grams=()=>{const q=num(cur.q);return cur.u==='g'?q:q*(p.por[+cur.u]?p.por[+cur.u].g:0)};
  const saveProd=()=>{const d={name:p.name,brand:p.brand||'',kcal:p.kcal,p:p.p,c:p.c,f:p.f,vz:p.vz,por:p.por,code:p.code||'',cat:p.cat||'overig'};if(p.side)d.side=true;if(p.src)d.src=p.src;if(p.tags)d.tags=p.tags;put('products',p.id,d)};
  const unitIx=p.un&&p.uw?p.por.findIndex(x=>Math.abs(x.g-p.uw)<.01):-1;
  const isUnit=()=>cur.u!=='g'&&+cur.u===unitIx;
  const choices=()=>{const out=[];
    if(unitIx>=0)(p.st<1?[.5,1,1.5,2]:[1,2,3,4]).forEach(n=>out.push({u:unitIx,q:n,l:frac(n)+' '+(n<=1?p.un[0]:p.un[1])}));
    else{p.por.slice(0,3).forEach((x,i)=>out.push({u:i,q:1,l:x.n}));if(p.por[0].g!==100)out.push({u:0,q:2,l:'2 × '+p.por[0].n.replace(/^1 /,'')})}
    if(!p.por.some(x=>x.g===100))out.push({u:'g',q:100,l:'100 g'});
    return out.slice(0,5)};
  const step=()=>cur.u==='g'?(grams()<50?5:10):isUnit()?(p.st||1):.5;
  const upd=()=>{const g=grams(),m=forG(p,g),it=entryP(p,g,cur.u,num(cur.q),'o');
    $('#ak').innerHTML=n0(m.kcal)+'<small>kcal</small>';$('#ag').textContent=g>0?it.amt:'Kies een hoeveelheid';$('#am').innerHTML=macDots(m);
    $('#qc').querySelectorAll('button').forEach(b=>{const c=JSON.parse(b.dataset.c);b.classList.toggle('sel',String(c.u)===String(cur.u)&&num(c.q)===num(cur.q))});
    if($('#perrow')){$('#perrow').innerHTML='<td>Per 100 g</td><td>'+n0(p.kcal)+'</td><td>'+n1(p.p)+'</td><td>'+n1(p.c)+'</td><td>'+n1(p.f)+'</td><td>'+n1(p.vz)+'</td>';
      $('#pvrow').innerHTML='<td><b>Jouw portie</b><br><small class="note">'+n0(g)+' g</small></td><td><b>'+n0(m.kcal)+'</b></td><td><b>'+n1(m.p)+'</b></td><td><b>'+n1(m.c)+'</b></td><td><b>'+n1(m.f)+'</b></td><td><b>'+n1(m.vz)+'</b></td>'}};
  const draw=()=>{
    const slot=$('#slotSel')?$('#slotSel').value:ctx.slot;
    sheet(p.name,
     '<div class="amt"><strong id="ak"></strong><div class="g" id="ag"></div><div class="mac" id="am"></div></div>'+
     (!entry&&!editVals&&p.src==='off'&&!lastAmount(p.id)?'<div class="offchk"><span>Klopt dit met het etiket? <b>'+n0(p.kcal)+' kcal</b> en <b>'+n1(p.p)+' g eiwit</b> per 100 g</span><button class="fr" id="offfix">Verbeteren</button></div>':'')+
     '<div class="atools"><button class="pillb'+(isFav('p:'+p.id)?' on':'')+'" id="favb" aria-pressed="'+isFav('p:'+p.id)+'">'+(isFav('p:'+p.id)?I.starF+'Favoriet':I.star+'Favoriet maken')+'</button>'+recSel(recV)+'<button class="pillb" id="pedit">'+I.pen+'Naam of categorie</button></div>'+
     '<div class="qchips" id="qc">'+choices().map(c=>'<button data-c=\''+JSON.stringify({u:c.u,q:c.q})+'\'>'+esc(c.l)+'</button>').join('')+'</div>'+
     '<div class="qty"><button id="qm" aria-label="Minder">−</button><input type="text" id="qty" inputmode="decimal" min="0" step="any" aria-label="Hoeveelheid"><button id="qp" aria-label="Meer">+</button></div>'+
     '<select id="unit" class="unitsel" aria-label="Eenheid"><option value="g">gram</option>'+p.por.map((x,i)=>'<option value="'+i+'">'+esc(x.n)+' ('+n0(x.g)+' g)</option>').join('')+'</select>'+
     '<div class="actions"><button class="btn pri big" id="ok">'+(entry?'Opslaan':'Toevoegen aan '+slotName(slot).toLowerCase())+'</button></div>'+
     (entry?'<div class="actions" style="padding-top:0"><button class="btn" id="cpy">'+I.copy+'Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button></div>':'')+
     momentSel('slotSel',slot)+
     '<details class="more" id="det"'+(detOpen?' open':'')+'><summary><span>Meer details</span><small>per 100 g, waarden, eigen portie</small><i class="chev">'+I.down+'</i></summary>'+
     '<table class="per"><thead><tr><th></th><th>kcal</th><th>Eiwit</th><th>Koolh.</th><th>Vet</th><th>Vezels</th></tr></thead><tbody><tr id="perrow"></tr><tr id="pvrow"></tr></tbody></table>'+
     (editVals?'<div class="frow" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,96px),1fr))">'+[['kcal','Calorieën'],['p','Eiwit (g)'],['c','Koolh. (g)'],['f','Vet (g)'],['vz','Vezels (g)']].map(([k,l])=>'<div><label class="f" for="v_'+k+'">'+l+' /100 g</label><input type="text" inputmode="decimal" id="v_'+k+'" value="'+esc(p[k])+'"></div>').join('')+'</div><label style="display:flex;gap:8px;align-items:center;font-size:var(--t-m);min-height:40px"><input type="checkbox" id="keepv" checked style="width:20px;height:20px"> Deze waarden opslaan voor dit product</label>':'<button class="linkb" id="editv">Calorieën en macro\'s aanpassen</button>')+
     '<p class="f" style="font-weight:700;margin:12px 0 0">Eigen portie (bijv. 1 eetlepel = 15 g)</p>'+
     '<div class="frow" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) auto;align-items:end"><div><label class="f" for="pn2">Naam</label><input type="text" id="pn2" placeholder="1 eetlepel"></div><div><label class="f" for="pg2">Gram</label><input type="text" id="pg2" inputmode="decimal"></div><button class="btn" id="addpor">Portie opslaan</button></div>'+
     (p.por.length>1?'<p class="note">Je porties: '+p.por.map((x,i)=>esc(x.n)+' = '+n0(x.g)+' g'+(i?' <button class="fr" data-delpor="'+i+'" style="min-height:32px;margin:2px" aria-label="Portie '+esc(x.n)+' weghalen">Weghalen</button>':'')).join(' · ')+'</p>':'')+'</details>',p.brand||'');
    $('#unit').value=String(cur.u);$('#qty').value=cur.q;upd();
    $('#det').addEventListener('toggle',e=>{detOpen=e.target.open});
    $('#recsel').onchange=e=>{recV=e.target.value;e.target.parentNode.classList.toggle('on',!!recV)};
    $('#pedit').onclick=()=>openProductForm(p.id,()=>{const e2=entry&&dayItems(ctx.date).find(x=>x.id===entry.id);openAmount(pid,e2||entry)});
    $('#favb').onclick=()=>{const on=togFav('p:'+p.id);toast(on?p.name+' staat bij je favorieten':p.name+' uit je favorieten');draw()};
    $('#slotSel').addEventListener('change',e=>{if(!entry)$('#ok').textContent='Toevoegen aan '+slotName(e.target.value).toLowerCase()});
    $('#qc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=JSON.parse(b.dataset.c);cur.u=c.u;cur.q=c.q;$('#unit').value=String(cur.u);$('#qty').value=cur.q;upd()};
    const bump=d=>{const s=step();cur.q=Math.max(0,Math.round((num(cur.q)+d*s)/s)*s);cur.q=Math.round(cur.q*100)/100;$('#qty').value=cur.q;upd()};
    $('#qm').onclick=()=>bump(-1);$('#qp').onclick=()=>bump(1);
    $('#qty').addEventListener('input',()=>{cur.q=$('#qty').value;upd()});
    $('#unit').addEventListener('change',()=>{const nu=$('#unit').value,g=grams();cur.u=nu==='g'?'g':+nu;cur.q=cur.u==='g'?Math.round(g):(Math.round(g/p.por[cur.u].g*2)/2||1);$('#qty').value=cur.q;upd()});
    if(editVals)['kcal','p','c','f','vz'].forEach(k=>$('#v_'+k).addEventListener('input',e=>{p[k]=num(e.target.value);upd()}));
    else{const verbeter=()=>{editVals=true;detOpen=true;draw();$('#v_kcal').scrollIntoView({block:'center'});$('#v_kcal').select()};$('#editv').onclick=verbeter;if($('#offfix'))$('#offfix').onclick=verbeter}
    $('#addpor').onclick=()=>{const n=$('#pn2').value.trim(),g=num($('#pg2').value);if(!n||!(g>0)){toast('Vul een naam en het gewicht in gram in');return}
      p.por.push({n,g});saveProd();cur.u=p.por.length-1;cur.q=1;draw();toast('Portie "'+n+'" opgeslagen')};
    $('#sh').querySelectorAll('[data-delpor]').forEach(b=>b.onclick=()=>{const ix=+b.dataset.delpor,oud=p.por[ix];cur.q=Math.round(grams())||100;cur.u='g';p.por.splice(ix,1);saveProd();draw();toast('Portie "'+oud.n+'" verwijderd','Ongedaan maken',()=>{p.por.splice(ix,0,oud);saveProd();if(dlg.open&&$('#unit')&&$('#sh').textContent.includes(p.name)){cur.q=Math.round(grams())||100;cur.u='g';draw()}})});
    $('#ok').onclick=()=>{const g=grams();if(!(g>0)){toast('Vul een hoeveelheid in');return}
      if(editVals&&$('#keepv').checked)saveProd();
      let it=entryP(p,g,cur.u,num(cur.q),$('#slotSel').value,entry&&entry.id);if(entry&&entry.rec)it.rec=entry.rec;
      if(recV||it.rec)it=saveRecur(it,recV,ctx.date);
      upsertEntry(ctx.date,it);buzz();closeSheet();if(!entry)toast(p.name+' toegevoegd'+recMsg(recV))};
    if(entry){$('#rm').onclick=()=>removeEntry(entry.id);$('#cpy').onclick=()=>openCopyTo([entry],p.name,false)}
  };
  draw();
}
/* maaltijd of suggestie op je dag: porties, en elk ingrediënt aanpassen, weglaten of erbij doen */
function partStep(p,P){const g=+p.g||0;if(P&&P.uw)return P.uw/2;return g<=20?5:g<=100?10:g<=300?25:50}
function scalePart(p,g){const P=p.pid&&prod(p.pid);g=Math.max(0,Math.round(g*10)/10);if(P)return {...p,g,u:'g',q:g,amt:amtText(P,g),...forG(P,g)};
  const f=g/(+p.g||g||1),o={...p,g};['kcal','p','c','f','vz'].forEach(k=>{o[k]=(+p[k]||0)*f});o.amt=n0(g)+' g';return o}
const gTxt=g=>String(Math.round((+g||0)*100)/100).replace('.',',');
const porTxt=x=>gTxt(x)+(x<=1?' portie':' porties');
/* de grammen staan al in het vakje; toon ze hier enkel als er ook een maat bij hoort (2 stuks) */
const partInfo=x=>{const a=String(x.amt||'');return (a&&(!(+x.g)||!/^[\d.,]+ (g|ml)$/.test(a))?esc(a)+' · ':'')+n0(x.kcal)+' kcal · '+n0(x.p)+' g eiwit'};
function openMealAmount(mid,entry,pre,D0){
  const m=S.meals[mid]||(entry&&{name:entry.name,items:entry.parts||[]})||(pre&&{name:pre.name,items:pre.items});if(!m)return;
  const ctx=entry?{slot:entry.slot,date:st.date}:pre?{slot:pre.slot||defSlot(),date:pre.date||st.date}:{slot:addCtx?addCtx.slot:defSlot(),date:addCtx?addCtx.date:st.date};
  const D=D0||{parts:m.items.map(x=>({...x})),x:entry?entry.x||1:1,slot:ctx.slot,ch:!!pre&&!mid,rec:(recOf(entry)||{}).days||''};
  const t=tot(D.parts);
  sheet(m.name,'<p class="lead" style="margin:0 0 8px">Pas aan wat je echt eet: tik op een getal om het precies in te vullen, laat iets weg of voeg iets toe.</p>'+
   '<ul class="medit">'+D.parts.map((x,i)=>{const P=x.pid&&prod(x.pid),can=!!(+x.g);return '<li><span class="t"><b>'+esc(x.name)+'</b><small data-mpi="'+i+'">'+partInfo(x)+'</small></span>'+(can?'<span class="stepper"><button data-mpm="'+i+'" data-d="-1" aria-label="Minder '+esc(x.name)+'">−</button><label class="mpg"><input type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" data-mpg="'+i+'" value="'+gTxt(x.g)+'" aria-label="'+esc(x.name)+' in gram"><span>g</span></label><button data-mpm="'+i+'" data-d="1" aria-label="Meer '+esc(x.name)+'">+</button></span>':'')+'<button class="icon-btn mrm" data-mprm="'+i+'" aria-label="'+esc(x.name)+' weglaten">'+I.x+'</button></li>'}).join('')+'</ul>'+
   (D.parts.length?'':'<p class="note">Er staat niets meer in. Voeg iets toe of verwijder deze maaltijd.</p>')+
   '<button class="btn sm" id="padd" style="margin:4px 0 8px">'+I.plus+'Iets toevoegen</button>'+
   '<label class="f">Aantal porties</label><div class="rpor" style="margin:0"><span><b id="mxt">'+porTxt(D.x)+'</b><small id="mxk">'+n0(t.kcal*D.x)+' kcal</small></span><span class="stepper"><button data-mx="-1" aria-label="Halve portie minder">−</button><input type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" id="mxq" class="mxq" value="'+gTxt(D.x)+'" aria-label="Aantal porties"><button data-mx="1" aria-label="Halve portie meer">+</button></span></div>'+
   '<div class="atools">'+(S.meals[mid]&&!D.ch?'<button class="pillb'+(isFav('m:'+mid)?' on':'')+'" id="favb">'+(isFav('m:'+mid)?I.starF+'Favoriet':I.star+'Favoriet maken')+'</button>':'')+recSel(D.rec)+'</div>'+
   momentSel('slotSel',D.slot)+
   '<div class="preview" id="pv">'+pvHTML({kcal:t.kcal*D.x,p:t.p*D.x,c:t.c*D.x,f:t.f*D.x,vz:t.vz*D.x})+'</div><div class="actions"><button class="btn pri" id="ok"'+(D.parts.length?'':' disabled')+'>'+(entry?'Opslaan':'Toevoegen')+'</button>'+(!pre?'<button class="btn'+(D.ch?'':' hid')+'" id="asmeal2">Opslaan als nieuwe maaltijd</button>':'')+(entry?'<button class="btn" id="cpy">Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>','Maaltijd');
  const keep=()=>{D.slot=$('#slotSel').value;D.rec=$('#recsel').value},redraw=()=>{const y=$('#sh').scrollTop;keep();openMealAmount(mid,entry,pre,D);$('#sh').scrollTop=y};
  /* precies intikken: alles rekent mee zonder het venster te hertekenen, zodat het toetsenbord open blijft */
  const live=()=>{const t=tot(D.parts);$('#mxt').textContent=porTxt(D.x);$('#mxk').textContent=n0(t.kcal*D.x)+' kcal';$('#pv').innerHTML=pvHTML({kcal:t.kcal*D.x,p:t.p*D.x,c:t.c*D.x,f:t.f*D.x,vz:t.vz*D.x})};
  $('#sh').querySelectorAll('[data-mpg],#mxq').forEach(inp=>{const i=inp.dataset.mpg;
    inp.onfocus=()=>inp.select();inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();inp.blur()}};
    inp.oninput=()=>{const v=num(inp.value);if(!(v>0))return;
      if(i==null)D.x=Math.min(20,v);
      else{D.parts[i]=scalePart(D.parts[i],Math.max(.1,Math.min(5000,v)));D.ch=true;$('[data-mpi="'+i+'"]').innerHTML=partInfo(D.parts[i]);if($('#asmeal2'))$('#asmeal2').classList.remove('hid');if($('#favb'))$('#favb').classList.add('hid')}
      live()};
    inp.onblur=()=>{inp.value=gTxt(i==null?D.x:D.parts[i].g)}});
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.dataset;
    if(q.mpm!=null){const i=+q.mpm,x=D.parts[i],P=x.pid&&prod(x.pid),st2=partStep(x,P),g=Math.max(st2,(+x.g)+(+q.d)*st2);D.parts[i]=scalePart(x,g);D.ch=true;buzz();redraw();return}
    if(q.mprm!=null){D.parts.splice(+q.mprm,1);D.ch=true;buzz();redraw();return}
    if(q.mx){D.x=Math.max(Math.min(.5,D.x),Math.min(20,D.x+(+q.mx)*.5));redraw();return}};
  $('#padd').onclick=()=>{keep();openPicker('Wat doe je erbij?',pid=>{const P=prod(pid);if(!P)return;const a=defAmt(P);const g=a.g||100;D.parts.push({name:P.name,brand:P.brand||'',pid,g,u:'g',q:g,amt:amtText(P,g),...forG(P,g)});D.ch=true;setTimeout(()=>openMealAmount(mid,entry,pre,D),0)})};
  const build=()=>{keep();const nm=m.name;let it;if(D.ch){it=entryM({name:nm,items:D.parts},null,D.x,D.slot,entry&&entry.id);if(entry&&entry.rid)it.rid=entry.rid;else if(pre&&pre.rid)it.rid=pre.rid}else{it=entryM(m,mid,D.x,D.slot,entry&&entry.id);if(entry&&entry.rid)it.rid=entry.rid}
    if(entry&&entry.rec)it.rec=entry.rec;if(D.rec||it.rec)it=saveRecur(it,D.rec,ctx.date);return it};
  $('#ok').onclick=()=>{if(!D.parts.length)return;const it=build();upsertEntry(ctx.date,it);buzz();closeSheet();if(!entry)toast(m.name+' toegevoegd'+recMsg(D.rec))};
  if($('#asmeal2'))$('#asmeal2').onclick=()=>{const mid2='m'+uid();put('meals',mid2,{name:m.name,items:D.parts.map(({tags,...y})=>y)});const it=build();it.mid=mid2;upsertEntry(ctx.date,it);closeSheet();toast('Opgeslagen bij Mijn maaltijden')};
  $('#recsel').onchange=e=>e.target.parentNode.classList.toggle('on',!!e.target.value);
  if($('#favb'))$('#favb').onclick=()=>{const on=togFav('m:'+mid);$('#favb').classList.toggle('on',on);$('#favb').innerHTML=on?I.starF+'Favoriet':I.star+'Favoriet maken';toast(on?m.name+' staat bij je favorieten':m.name+' uit je favorieten')};
  if(entry){$('#rm').onclick=()=>removeEntry(entry.id);$('#cpy').onclick=()=>openCopyTo([entry],m.name,false)}
}
function openQuick(entry){
  const e=entry&&entry.quick?entry:null;
  sheet(e?'Snel invullen':'Snel calorieën invullen','<p class="note" style="margin-top:0">Voor als je niet precies weet wat erin zit, bijvoorbeeld op restaurant.</p>'+
   '<label class="f" for="qn">Omschrijving</label><input type="text" id="qn" value="'+esc(e?e.name:'')+'" placeholder="bijv. Pasta op restaurant">'+
   '<div class="frow"><div><label class="f" for="qk">Calorieën</label><input type="text" id="qk" inputmode="numeric" value="'+(e?Math.round(e.kcal):'')+'"></div><div><label class="f" for="qp">Eiwit (g)</label><input type="text" id="qp" inputmode="decimal" value="'+(e?r1(e.p):'')+'"></div><div><label class="f" for="qc">Koolh. (g)</label><input type="text" id="qc" inputmode="decimal" value="'+(e?r1(e.c):'')+'"></div><div><label class="f" for="qf">Vet (g)</label><input type="text" id="qf" inputmode="decimal" value="'+(e?r1(e.f):'')+'"></div><div><label class="f" for="qv">Vezels (g)</label><input type="text" id="qv" inputmode="decimal" value="'+(e?r1(e.vz):'')+'"></div></div>'+
   momentSel('slotSel',e?e.slot:(addCtx?addCtx.slot:defSlot()))+
   '<div class="actions"><button class="btn pri" id="ok">'+(e?'Opslaan':'Toevoegen')+'</button>'+(e?'<button class="btn" id="cpy">Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>');
  const date=e?st.date:(addCtx?addCtx.date:st.date);
  $('#ok').onclick=()=>{const k=num($('#qk').value);if(!(k>0)){toast('Vul de calorieën in');return}if(k>20000||['#qp','#qc','#qf','#qv'].some(s=>num($(s).value)<0||num($(s).value)>2000)){toast('Kijk de getallen even na: er staat iets onmogelijks bij');return}
    const it={id:e?e.id:uid(),t:e&&e.t||Date.now(),quick:true,name:$('#qn').value.trim()||'Snel ingevuld',amt:'snel ingevuld',slot:$('#slotSel').value,kcal:k,p:num($('#qp').value),c:num($('#qc').value),f:num($('#qf').value),vz:num($('#qv').value)};
    upsertEntry(date,it);buzz();closeSheet();if(!e)toast(it.name+' toegevoegd')};
  if(e){$('#rm').onclick=()=>removeEntry(e.id);$('#cpy').onclick=()=>openCopyTo([e],e.name,false)}
}
const weekBudget=mon=>Array.from({length:7},(_,i)=>gDay(addD(mon,i)).kcal).reduce((a,b)=>a+b,0);
function upsertEntry(date,it){const items=dayItems(date).slice(),ix=items.findIndex(x=>x.id===it.id);if(ix>=0)items[ix]=it;else items.push(it);setDay(date,items)}
function removeEntry(id){closeSheet();delEntry(id)}
function delEntry(id){
  const date=st.date,items=dayItems(date),old=items.find(i=>i.id===id);if(!old)return;
  setDay(date,items.filter(i=>i.id!==id));toast(old.name+' verwijderd','Ongedaan maken',()=>setDay(date,[...dayItems(date),old]));
}
/* hoort dit item bij een gerecht met een stappenplan? eigen recept via rid, een idee uit de app via zijn vaste naam */
const IDEEOP=new Map(RECIPES.map(x=>[x.name,x])),ideeOp=n=>IDEEOP.get(n);
const recVanItem=e=>e.rid&&S.recipes[e.rid]?'boek':!e.quick&&!e.rid&&!e.mid&&(e.parts||[]).length&&ideeOp(e.name)?'idee':'';
function openEntry(id){
  const e=dayItems(st.date).find(i=>i.id===id);if(!e)return;const w=recVanItem(e);
  if(w==='boek'){openRecipe(e.rid,0,id);return}
  if(w==='idee'){IDEE={...ideeRec({...ideeOp(e.name),parts:e.parts}),cat:e.slot};openRecipe('idee',0,id);return}
  if(e.quick)openQuick(e);else if(e.pid&&prod(e.pid))openAmount(e.pid,e);else if(e.mid||e.parts)openMealAmount(e.mid,e);else openQuick({...e,quick:true});
}

/* ---------- Barcode ---------- */
const FORMATS=['ean_13','ean_8','upc_a','upc_e','code_128'];
async function zxing(){await loadScript('vendor/zxing.min.js');const Z=window.ZXing,h=new Map();h.set(Z.DecodeHintType.TRY_HARDER,true);h.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E,Z.BarcodeFormat.CODE_128]);return {Z,h}}
/* onFound(pid): wat er moet gebeuren met het gevonden product (standaard: toevoegen aan de dag) */
function openScan(onFound){
  onFound=onFound||(pid=>openAmount(pid));
  sheet('Barcode scannen',
   '<div class="cam"><video id="vid" playsinline muted autoplay></video><div class="frame"></div><div class="ln"></div></div>'+
   '<p class="note" id="scanMsg">Camera starten… Richt op de barcode, die wordt vanzelf gelezen.</p>'+
   '<label class="f" for="code">Of typ de cijfers onder de barcode</label><div style="display:flex;gap:8px"><input type="text" id="code" inputmode="numeric" autocomplete="off"><button class="btn" id="find">Zoeken</button></div>'+
   '<div class="actions"><label class="btn filebtn">'+I.cam+'Foto van barcode<input type="file" id="shot" accept="image/*"></label></div>'+
   '<p class="note">Onbekende producten worden opgezocht in Open Food Facts. Om te testen: '+CAT.filter(p=>p.code).slice(0,3).map(p=>'<button class="fr" data-code="'+p.code+'" style="margin:2px">'+p.code+'</button>').join('')+'</p>');
  let stop=()=>{},done=false;
  const found=c=>{if(done)return;done=true;stop();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}lookCode(c,onFound)};
  onClose=()=>{done=true;stop()};
  (async()=>{
    const vid=$('#vid');
    try{
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('geen camera');
      let native=false;
      if('BarcodeDetector' in window){try{native=(await BarcodeDetector.getSupportedFormats()).includes('ean_13')}catch(e){}}
      if(native){
        const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
        if(done){stream.getTracks().forEach(t=>t.stop());return}
        vid.srcObject=stream;await vid.play();
        const det=new BarcodeDetector({formats:FORMATS});let alive=true;
        stop=()=>{alive=false;stream.getTracks().forEach(t=>t.stop())};
        const loop=async()=>{if(!alive)return;try{const r=await det.detect(vid);if(r.length){found(r[0].rawValue);return}}catch(e){}setTimeout(loop,120)};loop();
      }else{
        const {Z}=await zxing();if(done)return;
        const reader=new Z.BrowserMultiFormatReader(undefined,200);
        stop=()=>{try{reader.reset()}catch(e){}};
        await reader.decodeFromConstraints({video:{facingMode:{ideal:'environment'}}},vid,res=>{if(res)found(res.getText())});
      }
      if($('#scanMsg'))$('#scanMsg').textContent='Richt op de barcode. Houd hem stil en goed belicht.';
    }catch(e){if($('#scanMsg'))$('#scanMsg').textContent='De camera kon niet starten. Geef de app toestemming voor de camera, of maak een foto of typ de cijfers.'}
  })();
  $('#find').onclick=()=>{const c=$('#code').value.trim();if(c)found(c)};
  $('#sh').querySelectorAll('[data-code]').forEach(b=>b.onclick=()=>found(b.dataset.code));
  $('#shot').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;$('#scanMsg').textContent='Barcode lezen…';$('#scanMsg').classList.add('laadt');
    try{const c=await decodeFile(f);if(c)found(c);else $('#scanMsg').textContent='Geen barcode gevonden op de foto. Probeer dichterbij en scherper, of typ de cijfers.'}
    catch(err){if($('#scanMsg'))$('#scanMsg').textContent='Lezen lukte niet. Typ de cijfers onder de barcode.'}
    if($('#scanMsg'))$('#scanMsg').classList.remove('laadt')};
}
async function decodeFile(file){
  const {Z,h}=await zxing(),img=await loadImg(file),reader=new Z.BrowserMultiFormatReader(h);
  for(const max of [1400,900,2000]){const cv=toCanvas(img,max);try{const r=await reader.decodeFromImageUrl(cv.toDataURL('image/png'));if(r)return r.getText()}catch(e){}}
  return null;
}
const loadImg=file=>new Promise((res,rej)=>{const i=new Image(),u=URL.createObjectURL(file);i.onload=()=>{URL.revokeObjectURL(u);res(i)};i.onerror=e=>{URL.revokeObjectURL(u);rej(e)};i.src=u});
function toCanvas(img,max){const sc=Math.min(1,max/Math.max(img.width,img.height)),cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);return cv}
async function lookCode(c,onFound){
  c=String(c||'').trim();if(!c)return;if(!/^\d{6,14}$/.test(c)){toast('Dit is geen barcode van een product. Vul het product zelf in.');openProductForm(null,onFound);return}
  const p=vindCode(c);
  if(p){toast('Gevonden: '+p.name);onFound(p.id);return}
  if(navigator.onLine===false){openProductForm(null,onFound,{code:c,fout:'offline'});return}
  sheet('Product opzoeken','<p role="status">Barcode <b>'+esc(c)+'</b> wordt opgezocht in Open Food Facts…</p><ul class="skelcard" aria-hidden="true">'+[1,2,3].map(i=>'<li class="skel" style="--i:'+i+'"><i></i><i></i></li>').join('')+'</ul><div class="actions"><button class="btn" id="offzelf">Niet wachten, zelf invullen</button></div>');
  /* sluit je het venster of vul je zelf in, dan springt er later niets meer open */
  let weg=false;onClose=()=>{weg=true};$('#offzelf').onclick=()=>openProductForm(null,onFound,{code:c,fout:'zelf'});
  let fout='weg',naam='',id='';
  try{
    const j=await haal('https://world.openfoodfacts.org/api/v2/product/'+encodeURIComponent(c)+'.json?lc=nl&fields='+OFF_FIELDS,straks(WACHT),null,r=>{if(!r.ok&&r.status!==404)throw new Error('off '+r.status);return r.ok?r.json():null});
    if(weg)return;const np=j&&j.status===1?offToProd(j.product,c):null;
    if(np){id=saveOff(np);toast('Gevonden en opgeslagen: '+np.name+(np.brand?' ('+np.brand+')':''))}
    else if(j&&j.status===1&&j.product){naam=String(j.product.product_name_nl||j.product.product_name_fr||j.product.product_name||'').trim().slice(0,200);if(naam)fout='leeg'}
  }catch(e){fout='traag'}
  if(weg)return;if(id)onFound(id);else openProductForm(null,onFound,{code:c,fout,name:naam});
}

/* ---------- Foto van het etiket: tekst lezen en waarden invullen ---------- */
let ocrWorker=null;
async function ocrText(file,prog){
  await loadScript('vendor/ocr/tesseract.min.js');
  if(!ocrWorker){const base=new URL('vendor/ocr/',location.href).href;
    ocrWorker=await Tesseract.createWorker('nld',1,{workerPath:base+'worker.min.js',corePath:base,langPath:base+'lang',workerBlobURL:false,gzip:true,logger:m=>{if(m.status==='recognizing text'&&prog)prog(m.progress)}})}
  const img=await loadImg(file),big=Math.max(img.width,img.height),cv=toCanvas(img,big<1200?big:1800),ctx=cv.getContext('2d'),d=ctx.getImageData(0,0,cv.width,cv.height),a=d.data;
  for(let i=0;i<a.length;i+=4){let y=.299*a[i]+.587*a[i+1]+.114*a[i+2];a[i]=a[i+1]=a[i+2]=Math.max(0,Math.min(255,y))}
  ctx.putImageData(d,0,0);
  const r=await ocrWorker.recognize(cv);return r.data.text||'';
}
function parseLabel(text){
  const lines=text.split(/\n/).map(l=>l.replace(/[|]/g,' ').trim()).filter(Boolean),out={};
  const flat=text.replace(/\s+/g,' ');
  const kc=flat.match(/(\d+(?:[.,]\d+)?)\s*k\s*ca[l1I]/i);if(kc)out.kcal=num(kc[1]);
  if(out.kcal==null){const kj=flat.match(/(\d{2,4}(?:[.,]\d+)?)\s*k\s*[jJ]/);if(kj)out.kcal=Math.round(num(kj[1])/4.184)}
  /* mogelijke lezingen per waarde: OCR mist vaak de komma (6,5 → 65) of leest "g" als 9 (12g → 129) */
  const cands=(re,bad)=>{for(const l of lines){const low=l.toLowerCase();const i=low.search(re);if(i<0||(bad&&bad.test(low)))continue;
    const rest=l.slice(i).replace(re,'').replace(/(\d)\s+[,.]\s*(\d)/g,'$1,$2');const m=rest.match(/<?\s*(\d+)(?:[.,](\d+))?\s*([a-zA-Z]?)/);if(!m)continue;
    const whole=m[1],dec=m[2],unit=m[3];const c=[];
    if(dec!=null){c.push([num(whole+','+dec),0])}
    else{const n=+whole,hasG=/^g$/i.test(unit);
      c.push([n,0]);if(whole.length>1)c.push([n/10,hasG?1:2]);
      if(!hasG&&whole.length>1&&whole.endsWith('9')){const s2=whole.slice(0,-1);c.push([+s2,1]);if(s2.length>1)c.push([+s2/10,2])}}
    const ok=c.filter(([v])=>v<=100);if(ok.length)return ok}return null};
  const C={f:cands(/\b(vetten|vet|matières grasses|lipides|fat)\b/,/verzadig|satur|waarvan|dont/),c:cands(/(koolhydraten|glucides|carbohydrate)/,/suiker|sucre|sugar|waarvan|dont/),
    vz:cands(/(vezels|voedingsvezel|fibres|fibre|fiber)/),p:cands(/(eiwitten|eiwit|protéines|protein)/)};
  const keys=Object.keys(C).filter(k=>C[k]);let best=null;
  const walk=(i,pick,pen)=>{if(i===keys.length){let sc=pen*8;
      if(out.kcal){const E=4*(pick.p??0)+4*(pick.c??0)+9*(pick.f??0)+2*(pick.vz??0);if(pick.p!=null&&pick.c!=null&&pick.f!=null)sc+=Math.abs(E-out.kcal);else if(E>out.kcal*1.1)sc+=E-out.kcal}
      if(pick.vz!=null&&pick.vz>40)sc+=40;if(!best||sc<best.sc)best={sc,pick:{...pick}};return}
    const k=keys[i];for(const [v,pn] of C[k]){pick[k]=v;walk(i+1,pick,pen+pn)}delete pick[k]};
  walk(0,{},0);if(best)Object.assign(out,best.pick);
  for(const k of ['p','c','f','vz'])if(out[k]!=null)out[k]=r1(out[k]);
  return out;
}
function openLabel(onDone,terug){
  sheet('Foto van het etiket','<p style="margin-top:0">Maak een foto van de tabel met voedingswaarden (per 100 g). De app leest de calorieën en macro\'s en vult ze voor je in. Je kunt alles daarna nog aanpassen.</p>'+
   '<label class="btn acc filebtn wide" style="min-height:56px">'+I.cam+'Foto maken of kiezen<input type="file" id="lbl" accept="image/*" capture="environment"></label>'+
   '<p class="note" id="lmsg">Tip: houd de telefoon recht boven het etiket, met goed licht en zonder schittering.</p><div class="prog hid" id="lprog"><i></i></div>'+(terug?'<div class="actions"><button class="btn" id="lterug">'+I.l+'Terug naar mijn product</button></div>':''));
  if(terug)$('#lterug').onclick=()=>openProductForm(null,onDone);
  $('#lbl').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
    $('#lmsg').textContent='Etiket lezen… De eerste keer duurt dit wat langer (de tekstlezer wordt geladen).';$('#lprog').classList.remove('hid');
    try{const txt=await ocrText(f,p=>{const b=$('#lprog i');if(b)b.style.setProperty('--fill',Math.round(p*100))});const v=parseLabel(txt);
      const n=['kcal','p','c','f','vz'].filter(k=>v[k]!=null).length;
      if(!n){$('#lmsg').textContent='Ik kon geen voedingswaarden lezen. Probeer een scherpere foto, of vul ze zelf in.';$('#lprog').classList.add('hid');
        if(!terug&&!$('#lman')){$('#sh').insertAdjacentHTML('beforeend','<div class="actions"><button class="btn" id="lman">Zelf invullen</button></div>');$('#lman').onclick=()=>openProductForm(null,onDone)}return}
      openProductForm(null,onDone,{...v,fromLabel:n});
    }catch(err){$('#lmsg').textContent=(!ocrWorker&&navigator.onLine===false?'Zonder internet kan de etiketlezer de eerste keer niet laden. ':'Lezen lukte niet. ')+'Probeer een scherpere foto, of vul de waarden zelf in.';$('#lprog').classList.add('hid')}};
}

/* ---------- Kopiëren en verplaatsen ---------- */
function openCopy(){
  const k=st.date;
  sheet('Kopieer naar '+nice(k),'<label class="f" for="cd">Van welke dag?</label><input type="date" id="cd" value="'+addD(k,-1)+'">'+
   '<label class="f" for="cw">Wat?</label><select id="cw"><option value="all">De hele dag</option>'+SLOTS.map(([s,n])=>'<option value="'+s+'">Alleen '+n.toLowerCase()+'</option>').join('')+'</select>'+
   '<p class="note" id="cinfo"></p><div class="actions"><button class="btn pri" id="ok">Kopiëren</button></div>');
  const info=()=>{const w=$('#cw').value,its=dayItems($('#cd').value).filter(i=>w==='all'||i.slot===w);$('#cinfo').textContent=its.length?nItems(its.length)+', '+n0(tot(its).kcal)+' kcal':'Op die dag staat (bij dit moment) nog niets.'};
  info();$('#cd').addEventListener('input',info);$('#cw').addEventListener('change',info);
  $('#ok').onclick=()=>{const src=$('#cd').value;if(!src)return;const w=$('#cw').value;
    const its=dayItems(src).filter(i=>w==='all'||i.slot===w).map(i=>({...i,id:uid()}));
    if(!its.length){toast('Op die dag staat niets om te kopiëren');return}
    setDay(k,[...dayItems(k),...its]);closeSheet();toast(nItems(its.length)+' gekopieerd naar '+nice(k))};
}
function openCopyTo(items,label,move){
  const from=st.date,cp={sel:new Set([move?from:addD(from,1)]),mon:monday(from),slot:'same'};
  const draw=()=>{
    const td=today();let h='';
    for(let i=0;i<14;i++){const d=addD(cp.mon,i);h+='<button data-cpd="'+d+'" class="'+(cp.sel.has(d)?'on ':'')+(d===td?'td':'')+'" aria-pressed="'+cp.sel.has(d)+'">'+DAYS[pk(d).getDay()]+'<b>'+pk(d).getDate()+'</b>'+MON[pk(d).getMonth()]+'</button>'}
    sheet((move?'Verplaats ':'Kopieer ')+label,
     '<p class="note" style="margin-top:0">'+nItems(items.length)+' · '+n0(tot(items).kcal)+' kcal. '+(move?'Kies één dag (ook dezelfde dag) en het moment.':'Tik één of meer dagen aan, ook dezelfde dag kan.')+'</p>'+
     '<div class="weeknav"><button class="icon-btn" id="cpPrev" aria-label="Eerdere weken">'+I.l+'</button><b style="flex:1;text-align:center">'+esc(nice(cp.mon))+' – '+esc(nice(addD(cp.mon,13)))+'</b><button class="icon-btn" id="cpNext" aria-label="Latere weken">'+I.r+'</button></div>'+
     '<div class="pick">'+h+'</div><label class="f" for="cps">Bij welk moment?</label><select id="cps"><option value="same">Zelfde moment als nu</option>'+SLOTS.map(([s,n])=>'<option value="'+s+'">'+n+'</option>').join('')+'</select>'+
     '<div class="actions"><button class="btn pri" id="ok">'+(move?'Verplaatsen':'Kopieer naar '+cp.sel.size+(cp.sel.size===1?' dag':' dagen'))+'</button></div>');
    $('#cps').value=cp.slot;$('#cps').onchange=e=>cp.slot=e.target.value;
    $('#cpPrev').onclick=()=>{cp.mon=addD(cp.mon,-7);draw()};$('#cpNext').onclick=()=>{cp.mon=addD(cp.mon,7);draw()};
    $('#sh').querySelectorAll('[data-cpd]').forEach(b=>b.onclick=()=>{const d=b.dataset.cpd;if(move)cp.sel=new Set([d]);else cp.sel.has(d)?cp.sel.delete(d):cp.sel.add(d);draw()});
    $('#ok').onclick=()=>{if(!cp.sel.size){toast('Kies minstens één dag');return}
      const ds=[...cp.sel].sort(),ns=i=>cp.slot==='same'?i.slot:cp.slot;
      if(move){const d=ds[0],ids=new Set(items.map(i=>i.id)),moved=items.map(i=>({...i,slot:ns(i)}));
        if(d===from)setDay(from,dayItems(from).map(i=>ids.has(i.id)?{...i,slot:ns(i)}:i));
        else{setDay(from,dayItems(from).filter(i=>!ids.has(i.id)));setDay(d,[...dayItems(d),...moved])}
        st.sel=null;closeSheet();render();toast('Verplaatst naar '+nice(d),d!==from?'Bekijk':'',()=>{st.date=d;render()});return}
      for(const d of ds)setDay(d,[...dayItems(d),...items.map(i=>({...i,id:uid(),slot:ns(i)}))]);
      st.sel=null;closeSheet();render();toast('Gekopieerd naar '+(ds.length===1?nice(ds[0]):ds.length+' dagen'),ds.length===1&&ds[0]!==from?'Bekijk':'',()=>{st.date=ds[0];st.tab='dag';render()})};
  };
  draw();
}

/* ---------- Kalender: per dag zie je welke doelen gehaald zijn ---------- */
const CALI={k:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6.400.6c.4 2 3.600 3.300 3.600 6.500a4 4 0 0 1-8 0c0-1.600.8-2.700 1.700-3.500.2 1 .7 1.500 1.200 1.600C4.600 3.500 5.200 1.700 6.400.6z"/></svg>',p:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.400 2.500h1.800a.7.7 0 0 1 .7.7v1.700h4.200V3.200a.7.7 0 0 1 .7-.7h1.800a.7.7 0 0 1 .7.7v5.600a.7.7 0 0 1-.7.7H8.800a.7.7 0 0 1-.7-.7V7.100H3.900v1.700a.7.7 0 0 1-.7.7H1.400a.7.7 0 0 1-.7-.7V3.200a.7.7 0 0 1 .7-.7z"/></svg>',w:'<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 .8c2 2.500 3.700 4.300 3.700 6.500a3.700 3.700 0 0 1-7.400 0C2.300 5.100 4 3.300 6 .8z"/></svg>'};
/* per doel: 1 gehaald, 0 niet, -1 calorieën erboven */
function dagDoelen(k){const its=dayItems(k),w=wSum(k),wg=wGoal();if(!its.length&&!w)return null;const t=tot(its),g=gDay(k);
  const o={k:!its.length?0:kcalOk(t.kcal,g.kcal)?1:t.kcal>g.kcal?-1:0,p:its.length&&hitG('p',t.p,goals().p)?1:0,w:w>0&&w>=wg?1:0};o.alles=o.k===1&&o.p===1&&o.w===1;return o}
function openCal(m0){
  const m=m0||st.date.slice(0,8)+'01',td=today();
  const first=pk(m),off=(first.getDay()+6)%7,days=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),n={k:0,p:0,w:0,alles:0,over:0};
  let h=['ma','di','wo','do','vr','za','zo'].map(x=>'<span class="wd">'+x+'</span>').join('')+'<span></span>'.repeat(off),plan=false;
  for(let i=1;i<=days;i++){const d=key(new Date(first.getFullYear(),first.getMonth(),i)),ci=cycInfo(d),D=d<=td?dagDoelen(d):null;let mk='',lab='niets ingevuld';
    if(D){['k','p','w'].forEach(x=>{if(D[x]===1)n[x]++});if(D.k<0)n.over++;if(D.alles)n.alles++;
      lab=D.alles?'alle doelen gehaald':'calorieën '+(D.k===1?'gehaald':D.k<0?'erboven':'niet gehaald')+', eiwit '+(D.p?'gehaald':'niet gehaald')+', water '+(D.w?'gehaald':'niet gehaald');
      mk='<span class="cg">'+['k','p','w'].map(x=>'<i class="g'+x+(D[x]===1?' aan':D[x]<0?' over':'')+'">'+CALI[x]+'</i>').join('')+'</span>'}
    else if(dayItems(d).length){plan=true;lab='gepland';mk='<i class="pl"></i>'}
    const cyc=ci?'<u class="'+(ci.pred||d>td?'pred':'')+'" style="background:'+(ci.ph==='men'?'var(--men)':ci.ph==='ov'?'var(--ov)':'transparent')+'"></u>':'';
    h+='<button data-cald="'+d+'" class="'+(d===td?'td ':'')+(D&&D.alles?'vol ':'')+(d===st.date?'sel':'')+'" aria-label="'+nice(d)+': '+lab+(ci?', '+ci.P.n:'')+'">'+i+(mk||'<span class="cg"></span>')+cyc+'</button>'}
  sheet('Kalender','<div class="weeknav"><button class="icon-btn" id="calP" aria-label="Vorige maand">'+I.l+'</button><h3 style="flex:1;text-align:center;margin:0;font-size:var(--t-l)">'+MONL[first.getMonth()]+' '+first.getFullYear()+'</h3><button class="icon-btn" id="calN" aria-label="Volgende maand">'+I.r+'</button></div>'+
   '<div class="calsum">'+[['k','Calorieën'],['p','Eiwit'],['w','Water']].map(([x,l])=>'<span><i class="g'+x+' aan">'+CALI[x]+'</i><b>'+n[x]+'×</b>'+l+'</span>').join('')+'</div>'+
   '<div class="cal">'+h+'</div><p class="note callg"><span><i class="vk"></i>Alle drie gehaald ('+n.alles+')</span>'+(n.over?'<span class="cg"><i class="gk over">'+CALI.k+'</i>Calorieën erboven ('+n.over+')</span>':'')+(plan?'<span><i class="pl"></i>Gepland</span>':'')+(goals().cyc.on?'<span><span class="dot" style="background:var(--men)"></span>Menstruatie</span><span><span class="dot" style="background:var(--ov)"></span>Eisprong (lichter = verwacht)</span>':'')+'</p>');
  const mv=n=>openCal(key(new Date(first.getFullYear(),first.getMonth()+n,1)));
  $('#calP').onclick=()=>mv(-1);$('#calN').onclick=()=>mv(1);
  $('#sh').querySelectorAll('[data-cald]').forEach(b=>b.onclick=()=>{st.date=b.dataset.cald;st.tab='dag';st.sel=null;closeSheet();render();scrollTo(0,0)});
}

/* ---------- Producten ---------- */
/* kladje: wat je intikte blijft staan als er iets misloopt (geen internet, foto mislukt, venster dicht) */
const LPK='mijnvoeding:productklad',PKV=['pn','pb','pcat','pk','pp','pc','pf','pvz','ppl','ppg','pcode'];
const kladLees=()=>{try{const k=JSON.parse(localStorage.getItem(LPK));return k&&k.v&&Date.now()-k.t<7*864e5?k.v:null}catch(e){return null}};
const kladWis=()=>{try{localStorage.removeItem(LPK)}catch(e){}};
/* nieuwe naam ook tonen op de dagen en in de maaltijden waar het product al stond */
function hernoem(id,oud,np){if(oud.name===np.name&&(oud.brand||'')===(np.brand||''))return;const f=i=>i.pid===id&&(i.name===oud.name)?{...i,name:np.name,brand:np.brand}:i.parts&&i.parts.some(x=>x.pid===id&&x.name===oud.name)?{...i,parts:i.parts.map(f)}:i;
  Object.keys(S.days).forEach(k=>{const its=dayItems(k),n=its.map(f);if(n.some((x,j)=>x!==its[j]))put('days',k,{...S.days[k],items:n})});
  Object.keys(S.meals).forEach(k=>{const m=S.meals[k],n=(m.items||[]).map(f);if(n.some((x,j)=>x!==m.items[j]))put('meals',k,{...m,items:n})})}
function openProductForm(id,onSaved,pre){
  pre=pre||{};let klad=id?null:kladLees();if(klad&&pre.code&&klad.pcode&&klad.pcode!==pre.code)klad=null;
  const p=id?prod(id):{name:pre.name||'',brand:'',kcal:pre.kcal??'',p:pre.p??'',c:pre.c??'',f:pre.f??'',vz:pre.vz??'',por:[{n:'1 portie',g:100}],code:pre.code||'',cat:'overig'};
  const cat=id&&p.isCat;
  sheet(id?'Product bewerken':'Nieuw product',
   (klad?'<div class="okbox kladb" style="margin-top:0"><span>Wat je eerder invulde, staat er nog.</span><button class="fr" id="kladx">Leeg beginnen</button></div>':'')+
   (pre.code&&!id&&!pre.fromLabel?'<div class="calc" style="margin-top:0" role="status">'+({offline:'Je hebt nu geen internet, dus ik kan barcode <b>'+esc(pre.code)+'</b> niet opzoeken.',traag:'Open Food Facts antwoordt nu niet, dus ik kan barcode <b>'+esc(pre.code)+'</b> niet opzoeken.',leeg:'Dit product staat in Open Food Facts, maar zonder voedingswaarden.',zelf:'Barcode <b>'+esc(pre.code)+'</b> staat al ingevuld.'}[pre.fout]||'Barcode <b>'+esc(pre.code)+'</b> is niet gevonden.')+' Vul de waarden één keer in, of maak een foto van het etiket. Daarna herkent de app het product meteen, ook zonder internet.'+(['traag','offline','zelf'].includes(pre.fout)?'<div><button class="linkb" id="pweer">Opnieuw opzoeken</button></div>':'')+'</div>':'')+
   (pre.fromLabel?'<p class="okbox" style="margin-top:0">'+pre.fromLabel+' van de 5 waarden gelezen van je foto. Controleer ze even met het etiket en vul aan wat ontbreekt.</p>':'')+
   '<label class="f" for="pn">Wat is het?</label><input type="text" id="pn" value="'+esc(p.name)+'" placeholder="bijv. Griekse yoghurt">'+
   '<div class="frow"><div><label class="f" for="pb">Merk</label><input type="text" id="pb" value="'+esc(p.brand||'')+'" placeholder="mag leeg"></div><div><label class="f" for="pcat">Categorie</label>'+catSel('pcat',p.cat)+'</div></div>'+
   '<div style="display:flex;align-items:center;gap:8px;margin-top:16px"><p class="note" style="margin:0;flex:1">Voedingswaarden per 100 gram</p>'+(id?'':'<button class="btn" id="plbl" style="min-height:40px">'+I.cam+'Lees etiket</button>')+'</div>'+
   '<div class="frow"><div><label class="f" for="pk">Calorieën</label><input type="text" id="pk" inputmode="decimal" value="'+esc(p.kcal)+'"></div><div><label class="f" for="pp">Eiwit (g)</label><input type="text" id="pp" inputmode="decimal" value="'+esc(p.p)+'"></div><div><label class="f" for="pc">Koolh. (g)</label><input type="text" id="pc" inputmode="decimal" value="'+esc(p.c)+'"></div><div><label class="f" for="pf">Vet (g)</label><input type="text" id="pf" inputmode="decimal" value="'+esc(p.f)+'"></div><div><label class="f" for="pvz">Vezels (g)</label><input type="text" id="pvz" inputmode="decimal" value="'+esc(p.vz)+'"></div></div>'+
   '<div class="frow"><div><label class="f" for="ppl">Standaardportie heet</label><input type="text" id="ppl" value="'+esc(p.por[0].n)+'"></div><div><label class="f" for="ppg">Die weegt (gram)</label><input type="text" id="ppg" inputmode="decimal" value="'+esc(p.por[0].g)+'"></div></div>'+
   '<label class="f" for="pcode">Barcode (mag leeg)</label><input type="text" id="pcode" inputmode="numeric" value="'+esc(p.code||'')+'">'+
   '<div class="actions"><button class="btn pri" id="ok">Opslaan</button>'+(id&&!cat?'<button class="btn danger" id="rm">Verwijderen</button>':'')+(cat&&p.edited?'<button class="btn" id="reset">Standaardwaarden terug</button>':'')+'</div>');
  if(!id){
    /* volgorde: verse gegevens (gescand of van de foto) winnen, de rest komt uit het kladje */
    if(klad){const vers={pn:pre.name,pk:pre.kcal,pp:pre.p,pc:pre.c,pf:pre.f,pvz:pre.vz,pcode:pre.code};PKV.forEach(k=>{if(klad[k]&&(vers[k]==null||vers[k]===''))$('#'+k).value=klad[k]});
      $('#kladx').onclick=()=>{kladWis();openProductForm(null,onSaved,pre)}}
    const bewaar=()=>{const v={};PKV.forEach(k=>v[k]=$('#'+k).value);if(['pn','pb','pk','pp','pc','pf','pvz','pcode'].some(k=>v[k].trim()))try{localStorage.setItem(LPK,JSON.stringify({t:Date.now(),v}))}catch(e){}else kladWis()};
    $('#sh').querySelectorAll('input,select').forEach(x=>{x.addEventListener('input',bewaar);x.addEventListener('change',bewaar)});if(pre.code||pre.fromLabel||pre.name)bewaar();
    if($('#pweer'))$('#pweer').onclick=()=>{bewaar();lookCode(pre.code,onSaved)};
    $('#plbl').onclick=()=>{bewaar();openLabel(onSaved,true)}}
  $('#ok').onclick=()=>{const v=s=>num($(s).value),name=$('#pn').value.trim();if(!name){toast('Geef het product een naam');$('#pn').focus();return}
    if(!v('#pk')&&!$('#ok').dataset.zero){$('#ok').dataset.zero=1;$('#ok').textContent='Toch opslaan zonder calorieën';toast('Je vulde geen calorieën in. Klopt dat?');$('#pk').focus();return}
    const dup=!id&&!$('#ok').dataset.dup&&prods().find(x=>norm(x.name)===norm(name)&&norm(x.brand||'')===norm($('#pb').value));
    if(dup){$('#ok').dataset.dup=1;$('#ok').textContent='Toch nieuw product opslaan';toast('"'+dup.name+'" bestaat al in je lijst.','Gebruik bestaande',()=>{kladWis();if(onSaved)onSaved(dup.id);else closeSheet()});return}
    const mis=[['#pk',950,'Calorieën'],['#pp',100,'Eiwit'],['#pc',100,'Koolhydraten'],['#pf',100,'Vet'],['#pvz',100,'Vezels']].find(([s,m])=>v(s)<0||v(s)>m);
    if(mis){toast(mis[2]+' per 100 gram kan niet '+(v(mis[0])<0?'onder 0':'boven '+mis[1])+' liggen');$(mis[0]).focus();return}
    if($('#pcode').value.trim()&&!/^\d{6,14}$/.test($('#pcode').value.replace(/\s/g,''))){toast('Een barcode bestaat uit 6 tot 14 cijfers');$('#pcode').focus();return}
    if(v('#ppg')<0||v('#ppg')>5000){toast('Een portie weegt tussen 1 en 5.000 gram');$('#ppg').focus();return}
    const por=p.por.slice();por[0]={n:$('#ppl').value.trim()||'1 portie',g:v('#ppg')||100};
    const np={name,brand:$('#pb').value.trim(),cat:$('#pcat').value,kcal:v('#pk'),p:v('#pp'),c:v('#pc'),f:v('#pf'),vz:v('#pvz'),por,code:$('#pcode').value.replace(/\s/g,'')};if(p.side)np.side=true;if(p.tags&&p.tags.length)np.tags=p.tags;
    const nid=id||'u'+uid();if(id)hernoem(id,p,np);if(id&&S.products[id]&&S.products[id].src)np.src=S.products[id].src;put('products',nid,np);if(!id)kladWis();toast(name+' opgeslagen');if(onSaved)onSaved(nid);else closeSheet()};
  if(id&&!cat)$('#rm').onclick=()=>{const old=S.products[id];del('products',id);closeSheet();toast(old.name+' verwijderd','Ongedaan maken',()=>put('products',id,old))};
  if(cat&&p.edited)$('#reset').onclick=()=>{const old=S.products[id];del('products',id);closeSheet();toast('Standaardwaarden hersteld','Ongedaan maken',()=>put('products',id,old))};
}
/* Product kiezen (koelkast, boodschappen): zoeken, categorieën, barcode, etiket */
/* beste treffer bovenaan in plaats van per categorie, zodra je zoekt */
function zoekProd(q,filter){const n=norm(q);return prods().filter(p=>!filter||filter(p)).map(p=>[p,Math.max(mScore(n,norm(p.name)),mScore(n,norm(p.name+' '+(p.brand||'')))-.2)+(norm(p.name)===n?1:0)]).filter(x=>x[1]>.5).sort((a,b)=>b[1]-a[1]||a[0].name.length-b[0].name.length||a[0].name.localeCompare(b[0].name)).map(x=>x[0])}
/* opt: {q: alvast ingevulde zoekterm, neg: actie voor "Telt niet mee", terug: actie voor Terug, eens: na één keuze klaar} */
function openPicker(title,onPick,isOn,opt){
  opt=opt||{};
  sheet(title,(opt.terug&&!opt.neg?'<button class="btn sm" id="pkBack" style="margin:0 0 12px">'+I.l+'Terug</button>':'')+(opt.neg?'<div class="tools pkt"><button class="btn" id="pkNeg">'+I.x+'Telt niet mee</button><button class="btn" id="pkBack">'+I.l+'Terug</button></div><p class="note" style="margin:8px 0 12px">Handig voor kruiden, zout of water. Of kies hieronder welk product het is.</p>':'')+
   '<input type="search" id="fq" placeholder="Zoek product of merk…" aria-label="Zoek product" value="'+esc(opt.q||'')+'"><div class="tools"><button class="btn acc" id="pkScan">'+I.scan+'Barcode</button><button class="btn" id="pkLbl">'+I.cam+'Foto etiket</button><button class="btn breed" id="pkNew">'+I.plus+'<span>Nieuw product</span></button></div><ul class="list" id="fl" style="margin-top:8px"></ul>');
  const rij=p=>{const on=isOn&&isOn(p.id);return '<li><span class="t">'+esc(p.name)+'<small>'+esc(brandOf(p))+'</small></span><button class="fr'+(on?' on':'')+'" data-tf="'+esc(p.id)+'">'+(on?'Toegevoegd':opt.neg?'Kiezen':'Toevoegen')+'</button></li>'};
  const fill=()=>{const q=$('#fq').value.trim(),L=q?zoekProd(q):prods();$('#pkNew span').textContent=q?'Nieuw product: '+q:'Nieuw product';$('#fl').innerHTML=!q?byCat(L,rij):L.length?L.slice(0,60).map(rij).join(''):'<li class="leeg"><span class="t">Niets gevonden voor "'+esc(q)+'"<small>Maak het aan met Nieuw product, of zoek op een korter woord.</small></span></li>'};
  if(opt.q&&!zoekProd(opt.q).length)$('#fq').value='';
  fill();$('#fq').addEventListener('input',fill);
  const back=pid=>{onPick(pid);if(!opt.eens)openPicker(title,onPick,isOn,opt)};
  $('#pkScan').onclick=()=>openScan(back);$('#pkLbl').onclick=()=>openLabel(back);$('#pkNew').onclick=()=>openProductForm(null,back,{name:$('#fq').value.trim()});
  if(opt.neg)$('#pkNeg').onclick=opt.neg;if(opt.terug)$('#pkBack').onclick=opt.terug;
  $('#fl').onclick=e=>{const b=e.target.closest('[data-tf]');if(!b)return;onPick(b.dataset.tf);if(opt.eens)return;const on=isOn&&isOn(b.dataset.tf);b.classList.toggle('on',!!on);b.textContent=on?'Toegevoegd':'Toevoegen'};
}

/* ---------- Eigen maaltijd ---------- */
let mealDraft=null;
function openMealForm(id){mealDraft=id?{id,name:S.meals[id].name,items:S.meals[id].items.map(x=>({...x}))}:{id:null,name:'',items:[]};drawMealForm()}
function drawMealForm(){
  const m=mealDraft,t=tot(m.items);
  sheet(m.id?'Maaltijd bewerken':'Nieuwe maaltijd',
   '<label class="f" for="mn">Naam van de maaltijd</label><input type="text" id="mn" value="'+esc(m.name)+'" placeholder="bijv. Mijn vaste ontbijt">'+
   '<ul class="list" style="margin-top:8px">'+m.items.map((i,ix)=>'<li><span class="t">'+esc(i.name)+'<small>'+(i.brand?esc(i.brand)+' · ':'')+esc(i.amt)+' · '+n0(i.kcal)+' kcal</small></span><button class="icon-btn" data-rmi="'+ix+'" aria-label="Haal weg">'+I.x+'</button></li>').join('')+'</ul>'+
   '<div class="frow" style="margin-top:8px;grid-template-columns:minmax(0,2fr) minmax(0,1fr)"><div><label class="f" for="mp">Product</label><select id="mp">'+prods().slice().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+(p.brand?' – '+esc(p.brand):'')+'</option>').join('')+'</select></div><div><label class="f" for="mg">Gram</label><input type="text" id="mg" inputmode="decimal" placeholder="portie"></div></div>'+
   '<div class="actions" style="padding-top:8px"><button class="btn" id="addi">'+I.plus+'Product erbij</button></div>'+
   '<div class="preview">'+pvHTML(t)+'</div><div class="actions"><button class="btn pri" id="ok">Maaltijd opslaan</button>'+(m.id?'<button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>');
  $('#mn').addEventListener('input',e=>m.name=e.target.value);
  $('#addi').onclick=()=>{const p=prod($('#mp').value);if(!p)return;const g=num($('#mg').value)||p.por[0].g;m.items.push({name:p.name,brand:p.brand||'',pid:p.id,g,amt:amtText(p,g),...forG(p,g)});drawMealForm()};
  $('#sh').querySelectorAll('[data-rmi]').forEach(b=>b.onclick=()=>{m.items.splice(+b.dataset.rmi,1);drawMealForm()});
  $('#ok').onclick=()=>{if(!m.name.trim()){toast('Geef de maaltijd een naam');return}if(!m.items.length){toast('Voeg minstens één product toe');return}
    put('meals',m.id||'m'+uid(),{name:m.name.trim(),items:m.items});closeSheet();if(st.sel){st.sel=null;render()}toast('Maaltijd opgeslagen')};
  if(m.id)$('#rm').onclick=()=>{const id=m.id,old=S.meals[id];del('meals',id);closeSheet();toast(old.name+' verwijderd','Ongedaan maken',()=>put('meals',id,old))};
}

/* ---------- Doelen ---------- */
function calcGoals(x){
  const bmr=10*x.w+6.25*x.h-5*x.age+(x.sex==='m'?5:-161),tdee=bmr*x.act;
  const adj={afvallen:-500,recomp:-200,houden:0,aankomen:300}[x.doel]||0;
  const kcal=Math.max(x.sex==='m'?1500:1200,Math.round((tdee+adj)/10)*10);
  const pG=x.w*({houden:1.4,afvallen:1.8,recomp:2.0,aankomen:1.8}[x.doel]||1.6);
  const pp=Math.min(40,Math.max(15,Math.round(pG*4/kcal*100))),pf=x.doel==='aankomen'?25:30,pc=100-pp-pf;
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),adj,kcal,pp,pc,pf,vz:Math.max(25,Math.round(kcal/1000*14))};
}
function openGoals(){
  const g=goals();let doel=g.doel;
  sheet('Mijn doelen',
  '<label class="f">Wat wil je?</label><div class="qz" id="gdseg" style="grid-template-columns:1fr 1fr">'+DOELEN.map(([v,n])=>'<button data-gd="'+v+'" class="'+(g.doel===v?'on':'')+'">'+n+'</button>').join('')+'</div>'+
  '<p class="note" id="gdtxt"></p>'+
  '<div class="frow"><div><label class="f" for="gsex">Geslacht</label><select id="gsex"><option value="v">Vrouw</option><option value="m">Man</option></select></div><div><label class="f" for="gage">Leeftijd</label><input type="text" id="gage" inputmode="numeric" value="'+esc(g.age)+'"></div><div><label class="f" for="gh">Lengte (cm)</label><input type="text" id="gh" inputmode="numeric" value="'+esc(g.h)+'"></div><div><label class="f" for="gw">Gewicht (kg)</label><input type="text" id="gw" inputmode="decimal" value="'+esc(g.w)+'"></div><div><label class="f" for="gst">Streefgewicht (kg)</label><input type="text" id="gst" inputmode="decimal" value="'+esc(g.streef)+'" placeholder="mag leeg"></div></div>'+
  '<label class="f" for="gact">Hoe actief ben je?</label><select id="gact">'+ACTS.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select>'+
  '<div class="calc" id="calcbox"></div><button class="btn" id="take">Advies overnemen</button>'+
  '<h3 style="margin:24px 0 4px">Dagdoel</h3>'+
  '<div class="frow"><div><label class="f" for="gk">Calorieën per dag</label><input type="text" id="gk" inputmode="numeric" value="'+esc(g.kcal)+'"></div><div><label class="f" for="gvz">Vezels (g)</label><input type="text" id="gvz" inputmode="numeric" value="'+esc(g.vz)+'"></div><div><label class="f" for="gwat">Water (liter)</label><input type="text" id="gwat" inputmode="decimal" step="0.1" value="'+(g.wGoal?String(g.wGoal/1000):'')+'" placeholder="'+Lt(wSug())+'"></div></div>'+
  '<p class="note" style="margin-top:4px">Water: laat het vak leeg om het voorstel te volgen ('+Lt(wSug())+' L, ongeveer 33 ml per kilo).</p>'+
  '<label class="f" for="gmarg">Een dag telt als geslaagd als je binnen</label><select id="gmarg">'+[5,10,15].map(x=>'<option value="'+x+'"'+((+g.streakM||10)===x?' selected':'')+'>'+x+'% van je caloriedoel blijft</option>').join('')+'</select>'+
  '<label class="f">Verdeling van je calorieën (samen 100%)</label><div class="seg" id="pres" style="margin:4px 0 8px">'+PRESETS.map((p,i)=>'<button data-pre="'+i+'">'+p[0]+'</button>').join('')+'</div>'+
  [['pp','Eiwit',g.pp],['pc','Koolhydraten',g.pc],['pf','Vet',g.pf]].map(([k,l,v])=>'<div class="pctrow"><span><b>'+l+'</b><br><small class="note" id="'+k+'g"></small></span><input type="range" id="'+k+'r" min="5" max="70" step="1" value="'+v+'" aria-label="'+l+' procent"><span class="num"><input type="text" id="'+k+'" inputmode="numeric" value="'+v+'" aria-label="'+l+' procent">%</span></div>').join('')+
  '<h3 style="margin:24px 0 4px">Training</h3><label class="swl"><input type="checkbox" id="trOn"'+(g.train.on?' checked':'')+'><span>Ik heb vaste trainingsdagen<small>Op die dagen krijg je eetadvies rond je training. Je calorieën veranderen niet vanzelf.</small></span></label>'+
  '<div id="trBox"'+(g.train.on?'':' class="hid"')+'><label class="f">Mijn vaste trainingsdagen</label><div class="wdays" id="trDays">'+[1,2,3,4,5,6,0].map(d=>'<button data-trd="'+d+'" class="'+(g.train.days.includes(d)?'on':'')+'" aria-pressed="'+g.train.days.includes(d)+'">'+DAYS[d]+'</button>').join('')+'</div></div>'+
  '<label class="f" for="trEx">Extra calorieën, als jij ze op een dag aanzet</label><select id="trEx">'+[150,250,350,500].map(x=>'<option value="'+x+'"'+(x===(+g.train.extra||250)?' selected':'')+'>+'+x+' kcal</option>').join('')+'</select>'+
  '<p class="note">Het extra gaat naar koolhydraten: die geven energie voor je training. Je eiwitdoel blijft gelijk. Per dag kan je het bedrag nog aanpassen.</p>'+
  '<div id="pctinfo"></div><div class="actions"><button class="btn pri" id="ok">Opslaan</button></div>'+
  '<p class="note">Berekend met de formule van Mifflin-St Jeor, een veelgebruikte schatting. Afvallen: −500 kcal (ongeveer ½ kg per week). Body recompositie: −200 kcal met veel eiwit (2 g per kg), samen met krachttraining. Aankomen: +300 kcal. De app controleert gezonde grenzen: eiwit 0,8–2,5 g per kg, vet 20–40%, koolhydraten minstens 20%.</p>');
  $('#gsex').value=g.sex;$('#gact').value=String(g.act);
  const DT={afvallen:'Vet verliezen in een rustig tempo.',recomp:'Tegelijk vet verliezen en spieren opbouwen. Je gewicht blijft ongeveer gelijk; je taille en vetpercentage zeggen meer. Werkt het best met krachttraining.',houden:'Je huidige gewicht behouden.',aankomen:'Spieren opbouwen met een klein overschot.'};
  const prof=()=>({doel,sex:$('#gsex').value,age:num($('#gage').value)||35,h:num($('#gh').value)||168,w:num($('#gw').value)||70,act:+$('#gact').value,streef:$('#gst').value?num($('#gst').value):''});
  const show=()=>{const c=calcGoals(prof());$('#gdtxt').textContent=DT[doel];$('#calcbox').innerHTML='Je lichaam verbruikt in rust ongeveer <b>'+n0(c.bmr)+' kcal</b>, met je beweging erbij ongeveer <b>'+n0(c.tdee)+' kcal</b> per dag.<br>Advies: <b>'+n0(c.kcal)+' kcal</b> · eiwit '+c.pp+'% · koolhydraten '+c.pc+'% · vet '+c.pf+'% · vezels '+c.vz+' g.';return c};
  const setP=(pp,pc,pf)=>{[['pp',pp],['pc',pc],['pf',pf]].forEach(([k,v])=>{$('#'+k).value=v;$('#'+k+'r').value=v});check()};
  const check=()=>{const k=num($('#gk').value),pp=num($('#pp').value),pc=num($('#pc').value),pf=num($('#pf').value),sum=pp+pc+pf,w=prof().w;
    const gp=k*pp/400,gc=k*pc/400,gf=k*pf/900;
    $('#ppg').textContent=n0(gp)+' g · '+n1(gp/w)+' g/kg';$('#pcg').textContent=n0(gc)+' g';$('#pfg').textContent=n0(gf)+' g';
    const warn=[];
    if(sum!==100)warn.push('Samen is dit <b>'+sum+'%</b>. Dat moet precies 100% zijn: '+(sum>100?'haal '+(sum-100)+'% weg':'voeg '+(100-sum)+'% toe')+'.');
    if(gp/w<0.8)warn.push('Eiwit is erg laag ('+n1(gp/w)+' g per kg). Minimaal 0,8 g per kg, bij afvallen of recompositie liefst 1,6–2,2.');
    if(gp/w>2.5)warn.push('Eiwit is erg hoog ('+n1(gp/w)+' g per kg). Meer dan 2,5 g per kg heeft geen extra nut.');
    if(pf<20)warn.push('Vet onder 20% is te weinig voor je hormonen en vitamines.');
    if(pf>40)warn.push('Vet boven 40% laat weinig ruimte voor koolhydraten en vezels.');
    if(pc<20)warn.push('Minder dan 20% koolhydraten is moeilijk vol te houden en geeft weinig vezels.');
    if(k<1200)warn.push('Minder dan 1.200 kcal per dag is te weinig om gezond vol te houden.');
    $('#pctinfo').innerHTML=warn.length?'<div class="warn">'+warn.join('<br>')+'</div>':'<div class="okbox">Samen 100%: dit is haalbaar binnen '+n0(k)+' kcal.</div>';
    $('#ok').disabled=sum!==100||k<500};
  ['pp','pc','pf'].forEach(k=>{$('#'+k+'r').addEventListener('input',e=>{$('#'+k).value=e.target.value;check()});$('#'+k).addEventListener('input',e=>{$('#'+k+'r').value=e.target.value;check()})});
  $('#gk').addEventListener('input',check);
  $('#pres').onclick=e=>{const b=e.target.closest('[data-pre]');if(b){const p=PRESETS[+b.dataset.pre];setP(p[1],p[2],p[3])}};
  ['#gsex','#gage','#gh','#gw','#gact'].forEach(s=>$(s).addEventListener('change',()=>{show();check()}));
  $('#gdseg').onclick=e=>{const b=e.target.closest('[data-gd]');if(!b)return;doel=b.dataset.gd;$('#gdseg').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));show()};
  $('#take').onclick=()=>{const c=show();$('#gk').value=c.kcal;$('#gvz').value=c.vz;setP(c.pp,c.pc,c.pf);toast('Advies ingevuld: tik op Opslaan')};
  const trD=g.train.days.slice();
  $('#trOn').onchange=e=>$('#trBox').classList.toggle('hid',!e.target.checked);
  $('#trDays').onclick=e=>{const b=e.target.closest('[data-trd]');if(!b)return;const d=+b.dataset.trd,i=trD.indexOf(d);if(i>=0)trD.splice(i,1);else trD.push(d);b.classList.toggle('on',i<0);b.setAttribute('aria-pressed',i<0)};
  show();check();
  $('#ok').onclick=()=>{saveSet({...prof(),train:{...g.train,on:$('#trOn').checked,days:trD,extra:+$('#trEx').value,van:g.train.van||'2000-01-01'},kcal:num($('#gk').value),pp:num($('#pp').value),pc:num($('#pc').value),pf:num($('#pf').value),vz:num($('#gvz').value)||30,wGoal:$('#gwat').value.trim()&&num($('#gwat').value)>=.5?Math.round(num($('#gwat').value)*1000):null,streakM:+$('#gmarg').value});closeSheet();toast('Doelen opgeslagen')};
}

/* ---------- Quiz ---------- */
function openQuiz(i,ans){
  i=i||0;ans=ans||{...(quiz())};
  if(i>=QUIZ.length){saveSet({quiz:ans});showQuizResult(ans);return}
  const Q=QUIZ[i],cur=ans[Q.k];
  sheet('Mijn eetgewoontes','<div class="prog"><i style="--fill:'+Math.round(i/QUIZ.length*100)+'"></i></div><p class="note">Vraag '+(i+1)+' van '+QUIZ.length+'</p><h3 style="font-size:var(--t-l);margin:8px 0 12px">'+esc(Q.q)+'</h3>'+
   '<div class="qz">'+Q.o.map(([v,n])=>{const on=Q.multi?(cur||[]).includes(v):cur===v;return '<button data-qv="'+v+'" class="'+(on?'on':'')+'">'+ck(on)+esc(n)+'</button>'}).join('')+'</div>'+
   '<div class="actions">'+(i?'<button class="btn" id="qb">Vorige</button>':'')+(Q.multi?'<button class="btn pri" id="qn">Volgende</button>':'')+'</div>');
  $('#sh').querySelector('.qz').onclick=e=>{const b=e.target.closest('[data-qv]');if(!b)return;const v=b.dataset.qv;
    if(Q.multi){let a=ans[Q.k]||[];if(v==='geen'||v==='nooit')a=[v];else{a=a.filter(x=>x!=='geen'&&x!=='nooit');a=a.includes(v)?a.filter(x=>x!==v):[...a,v]}ans[Q.k]=a;openQuiz(i,ans)}
    else{ans[Q.k]=v;openQuiz(i+1,ans)}};
  const qb=$('#qb');if(qb)qb.onclick=()=>openQuiz(i-1,ans);
  const qn=$('#qn');if(qn)qn.onclick=()=>openQuiz(i+1,ans);
}
function quizSummary(a){
  const L=(k,v)=>{const Q=QUIZ.find(x=>x.k===k);const o=Q&&Q.o.find(x=>x[0]===v);return o?o[1].toLowerCase():''};
  const out=[];
  if(a.dieet&&a.dieet!=='alles')out.push('Je eet '+L('dieet',a.dieet)+': suggesties houden daar rekening mee.');
  const niet=(a.niet||[]).filter(x=>x!=='geen');if(niet.length)out.push('Je eet of verdraagt geen '+niet.map(x=>L('niet',x)).join(', ')+': die producten laat de app weg uit suggesties.');
  if(a.trek)out.push('Je meeste trek komt '+L('trek',a.trek)+'. De app herinnert je eraan om daar ruimte voor over te houden.');
  if(a.smaak&&a.smaak!=='beide')out.push('Je bent eerder '+a.smaak+': die suggesties komen eerst.');
  if(a.tijd==='15')out.push('Je hebt weinig tijd om te koken: de app kiest vaker snelle gerechten.');
  if((a.meer||[]).length&&!(a.meer||[]).includes('nooit'))out.push('Je eet soms meer bij '+(a.meer||[]).map(x=>L('meer',x)).join(', ')+'. Vooruit plannen helpt dan het meest.');
  if((a.moeilijk||[]).length)out.push('Waar de app je extra bij helpt: '+(a.moeilijk||[]).map(x=>L('moeilijk',x)).join(', ')+'.');
  return out;
}
function showQuizResult(a){
  sheet('Dank je!','<p style="margin-top:0">Dit heeft de app over jou geleerd:</p><ul>'+quizSummary(a).map(x=>'<li style="margin:8px 0">'+esc(x)+'</li>').join('')+'</ul><div class="actions"><button class="btn pri" data-close>Klaar</button><button class="btn" id="qagain">Opnieuw invullen</button></div>');
  $('#qagain').onclick=()=>openQuiz(0,{});
}

/* ---------- Cyclus ---------- */
function openCycle(){
  const g=goals(),c=g.cyc,s=cycStarts().slice().reverse(),ci=cycInfo(today()),np=nextPeriod(today());
  sheet('Mijn cyclus','<label style="display:flex;gap:8px;align-items:center;min-height:48px;font-weight:700"><input type="checkbox" id="con" '+(c.on?'checked':'')+' style="width:22px;height:22px"> Cyclus bijhouden en gebruiken in tips</label>'+
   '<div class="frow"><div><label class="f" for="clen">Gemiddelde cyclus (dagen)</label><input type="text" id="clen" inputmode="numeric" value="'+esc(c.len)+'"></div><div><label class="f" for="cpl">Menstruatie duurt (dagen)</label><input type="text" id="cpl" inputmode="numeric" value="'+esc(c.plen)+'"></div></div>'+
   '<label class="f" for="cst">Eerste dag van je menstruatie</label><div style="display:flex;gap:8px"><input type="date" id="cst" style="min-width:0;flex:1" value="'+today()+'"><button class="btn pri" id="cadd" style="flex:none">Toevoegen</button></div>'+
   (ci?'<p class="calc">Vandaag: dag '+ci.day+', '+ci.P.n.toLowerCase()+(np?'. Volgende menstruatie verwacht rond '+nice(np):'')+'. Op basis van '+(s.length>1?'je laatste '+Math.min(6,s.length-1)+' cycli: gemiddeld '+cycLen()+' dagen.':'je ingestelde lengte.')+'</p>':'')+
   (s.length?'<h3 style="margin:16px 0 4px;font-size:var(--t-l)">Vorige startdagen</h3><ul class="list">'+s.slice(0,12).map(d=>'<li><span class="t">'+nice(d)+' '+pk(d).getFullYear()+'</span><button class="icon-btn" data-cdel="'+esc(d)+'" aria-label="Startdag '+nice(d)+' verwijderen">'+I.x+'</button></li>').join('')+'</ul>':'')+
   '<div class="actions"><button class="btn pri" id="cok">Opslaan</button></div><p class="note">De fases zijn een schatting op basis van je cyclus. Tips zijn algemene voedingsinformatie, geen medisch advies.</p>');
  const save=()=>saveSet({cyc:{on:$('#con').checked,len:num($('#clen').value)||28,plen:num($('#cpl').value)||5}});
  $('#cadd').onclick=()=>{const d=$('#cst').value;if(!d)return;save();put('cycle',d,{start:d});toast('Startdag toegevoegd');openCycle()};
  $('#sh').querySelectorAll('[data-cdel]').forEach(b=>b.onclick=()=>{const d=b.dataset.cdel,old=S.cycle[d];del('cycle',d);openCycle();toast('Startdag '+nice(d)+' verwijderd','Ongedaan maken',()=>{put('cycle',d,old);if(dlg.open&&$('#cadd'))openCycle()})});
  $('#cok').onclick=()=>{save();closeSheet();toast('Instellingen opgeslagen')};
}
function openPhase(){
  const ci=cycInfo(st.date);if(!ci)return openCycle();const P=ci.P;
  sheet(P.n,'<div class="phase" style="background:color-mix(in srgb,'+P.kleur+' 28%,var(--surf))"><h3>Dag '+ci.day+' van ongeveer '+ci.L+'</h3><p style="margin:0">'+esc(P.tip)+(ci.late?' Je menstruatie komt eraan: veel vrouwen hebben nu meer trek en houden meer vocht vast.':'')+'</p></div>'+
   '<h3 style="margin:16px 0 4px">Waar je lichaam nu baat bij heeft</h3><ul>'+P.need.map(x=>'<li style="margin:8px 0">'+esc(x)+'</li>').join('')+'</ul>'+
   '<h3 style="margin:16px 0 4px">Probeer te beperken</h3><ul>'+P.avoid.map(x=>'<li style="margin:8px 0">'+esc(x)+'</li>').join('')+'</ul>'+
   '<div class="actions"><button class="btn pri" id="ph1">Ideeën voor deze fase</button><button class="btn" id="ph2">Menstruatie begon vandaag</button><button class="btn" id="ph3">Instellingen</button></div><p class="note">Algemene voedingsinformatie, geen medisch advies.</p>');
  $('#ph1').onclick=()=>{closeSheet();st.tab='ideeen';render();scrollTo(0,0)};
  $('#ph2').onclick=()=>{put('cycle',today(),{start:today()});closeSheet();toast('Genoteerd: dag 1')};
  $('#ph3').onclick=openCycle;
}

/* ---------- WEEK ---------- */
function weekData(mon){const td=today();return Array.from({length:7},(_,i)=>{const d=addD(mon,i);return {d,t:dayTot(d),n:dayItems(d).length,fut:d>td,items:dayItems(d)}})}
function viewWeek(){
  ensureReviews();
  const g=goals(),mon=st.week,wd=weekData(mon),wbud=weekBudget(mon),done=wd.filter(x=>!x.fut&&x.n),sum=wd.reduce((a,x)=>a+x.t.kcal,0),cur=mon===monday(today());
  const avg=done.length?tot(done.map(x=>x.t)):null;if(avg)for(const k in avg)avg[k]/=done.length;
  const bars=vbarsHTML(wd.map(x=>({d:x.d,k:x.t.kcal,fut:x.fut,g:gDay(x.d).kcal,tr:dayType(x.d)==='train'})),g.kcal,{nav:true});
  const mb=avg?[['Eiwit','p'],['Koolhydraten','c'],['Vet','f'],['Vezels','vz']].map(([n,k])=>'<div class="wb" style="grid-template-columns:7.5em minmax(0,1fr) 7em"><span>'+n+'</span><div class="tr"><i style="width:'+Math.min(100,avg[k]/g[k]/1.3*100)+'%;background:'+MC[k]+'"></i><u style="left:'+(100/1.3)+'%"></u></div><span class="v">'+n0(avg[k])+' / '+n0(g[k])+' g</span></div>').join(''):'';
  const rv=S.reviews[mon];
  return '<section class="hero"><div class="wrap"><div class="datebar"><button class="icon-btn" data-wnav="-7" aria-label="Vorige week">'+I.l+'</button><h2>'+(cur?'Deze week':'Week van '+esc(nice(mon)))+'<small>'+esc(nice(mon))+' – '+esc(nice(addD(mon,6)))+'</small></h2><button class="icon-btn" data-wnav="7" aria-label="Volgende week">'+I.r+'</button></div>'+
   '<div class="kpis"><div class="kpi"><b>'+(avg?n0(avg.kcal):'–')+'</b><span>kcal per dag</span></div><div class="kpi"><b>'+n0(sum)+'</b><span>van '+n0(wbud)+'</span></div><div class="kpi"><b>'+done.length+' / 7</b><span>ingevuld</span></div></div>'+
   '<div class="budget"><div class="bbar'+(sum>wbud?' over':'')+'" style="margin:2px 0"><i class="eat" style="width:'+Math.min(100,sum/wbud*100)+'%"></i></div></div>'+
  '</div></section><main class="wrap">'+
  '<button class="banner soft" '+(rv?'data-review="'+mon+'"':'data-gopv')+'>'+I.spark+'<span>'+(rv?'Je weekoverzicht van deze week bekijken':cur?'Je weekoverzicht verschijnt zondagavond':'Nog geen weekoverzicht voor deze week')+'</span>'+I.r+'</button>'+
  '<h2 class="sec" style="margin-top:8px">Calorieën per dag</h2><p class="lead">De bietenrode streep is je dagdoel. Gestreept = gepland. Tik op een dag om hem te openen.</p>'+bars+
  (done.length?'<h2 class="sec">Doelen per dag</h2><p class="lead">Groen = gehaald, bietenrood = niet gehaald. Bij calorieën: grijsgroen = ruim onder je doel.</p><div class="card dgrid"><div class="drow hd"><span></span><span class="dd">'+wd.map(x=>'<em>'+DAYS[pk(x.d).getDay()]+'</em>').join('')+'</span><b></b></div>'+
    [['Calorieën','kcal'],['Eiwit','p'],['Vezels','vz'],['Koolhydraten','c'],['Vet','f']].map(([n,k])=>{let c=0,m=0;const ds=wd.map(x=>{if(x.fut||!x.n)return '<i></i>';m++;const gd=gDay(x.d),h=hitG(k,x.t[k],gd[k]);if(h)c++;return '<i class="'+(h?'ok':k==='kcal'&&x.t.kcal<gd.kcal?'lo':'ov')+'"></i>'}).join('');
      return '<div class="drow"><span>'+n+'</span><span class="dd">'+ds+'</span><b>'+(m?c+'/'+m:'–')+'</b></div>'}).join('')+'</div>':'')+
  (avg?'<h2 class="sec">Macro\'s gemiddeld</h2><div class="wbars">'+mb+'</div><p class="note">Eiwit '+n0(avg.p*4/avg.kcal*100)+'% · koolhydraten '+n0(avg.c*4/avg.kcal*100)+'% · vet '+n0(avg.f*9/avg.kcal*100)+'% van je calorieën (doel '+g.pp+' / '+g.pc+' / '+g.pf+'%).</p>':'')+
  trWeekHTML(mon)+
  '<div class="lnk"><button data-pick="week">'+I.cal+'<span>Weekmenu vullen<small>Een avondeten voor elke dag</small></span>'+I.r+'</button><button data-goals>'+I.chart+'<span>Mijn doelen<small>Calorieën en macro\'s aanpassen</small></span>'+I.r+'</button><button data-copyweek>'+I.copy+'<span>Kopieer deze week<small>Naar volgende week, als planning</small></span>'+I.r+'</button></div></main>';
}
function copyWeek(){const mon=st.week;let c=0;
  for(let i=0;i<7;i++){const src=addD(mon,i),dst=addD(mon,i+7),its=dayItems(src);if(its.length){c+=its.length;setDay(dst,[...dayItems(dst),...its.map(x=>({...x,id:uid()}))])}}
  toast(c?nItems(c)+' gekopieerd naar volgende week':'Deze week is nog leeg',c?'Bekijk':'',()=>{st.week=addD(mon,7);render()})}

/* ---------- Weekoverzicht (elke zondagavond) ---------- */
function bodyAvg(m,from,to){const v=Object.keys(S.body).filter(d=>d>=from&&d<=to&&S.body[d][m]!=null).map(d=>+S.body[d][m]);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
function buildReview(mon){
  const wd=weekData(mon).map(x=>({...x,fut:false})),done=wd.filter(x=>x.n);if(!done.length)return null;
  const g={...goals(),kcal:mean(done.map(x=>gDay(x.d).kcal))};
  const n=done.length,avg={kcal:0,p:0,c:0,f:0,vz:0};done.forEach(x=>{for(const k in avg)avg[k]+=x.t[k]/n});
  const W=new Map(),w=(k,t)=>{W.set(t,k);return t},good=[],bad=[],notice=[],dev=avg.kcal/g.kcal-1,onT=done.filter(x=>x.t.kcal<=g.kcal).length,overD=done.filter(x=>x.t.kcal>g.kcal*1.1),fatSh=avg.kcal?avg.f*9/avg.kcal:0,q=g.quiz||{};
  const cut=g.doel==='afvallen'||g.doel==='recomp';
  /* trainingen van de hele week, ook op dagen zonder eten in je dagboek */
  const kg=+g.w||70,D7=Array.from({length:7},(_,i)=>addD(mon,i)),TR=D7.flatMap(d=>trVan(d)),kr=D7.filter(d=>trVan(d).some(x=>x.type==='kracht')),minT=TR.reduce((a,x)=>a+x.min,0),
    matig=TR.filter(x=>x.type!=='kracht'&&x.type!=='yoga'&&x.int>=2).reduce((a,x)=>a+x.min*(x.int===3?2:1),0),exD=D7.filter(d=>!trOud(d)&&extraVan(d));
  const laagst=k=>{const L=done.slice().sort((a,b)=>a.t[k]-b.t[k]);return n>=3?'Het laagst op '+DAYL[pk(L[0].d).getDay()]+' ('+n0(L[0].t[k])+' g). ':''};
  const zwak=n>=3?['o','l','d'].map(s=>{const L=done.map(x=>tot(x.items.filter(i=>i.slot===s))).filter(t=>t.kcal>0);return L.length>=3?[s,mean(L.map(t=>t.p))]:null}).filter(Boolean).sort((a,b)=>a[1]-b[1])[0]:null;
  if(TR.length){
    notice.push('Je trainde '+TR.length+' keer, samen '+n0(minT)+' minuten.'+(exD.length?' Op '+exD.length+(exD.length===1?' dag':' dagen')+' zette je extra calorieën aan (samen '+n0(exD.reduce((a,d)=>a+extraVan(d),0))+' kcal). Die zitten al in je doel van deze week.':''));
    if(kr.length>=2)good.push(w('bewegen','Je deed op '+kr.length+' dagen krachttraining. Daarmee haal je de richtlijn van minstens 2 dagen.'));
    if(matig>=150)good.push(w('bewegen','Je bewoog genoeg: samen goed voor '+n0(matig)+' minuten matige inspanning (zware minuten tellen dubbel).'));
    const E=done.filter(x=>kr.includes(x.d));
    if(kr.length&&avg.p/kg<1.4)notice.push(w('eiwit','Je at gemiddeld '+n1(avg.p/kg)+' g eiwit per kilo. Met krachttraining erbij is ongeveer 1,6 g per kilo een goed streefdoel: voor jou '+n0(kg*1.6)+' g per dag.'));
    if(E.length&&E.length<n){const a=mean(E.map(x=>x.t.p)),c=mean(done.filter(x=>!kr.includes(x.d)).map(x=>x.t.p));if(c-a>15)notice.push(w('timing','Op je krachtdagen at je '+n0(c-a)+' g minder eiwit dan op andere dagen. Leg op zo\'n dag je eiwitbron vooraf vast.'))}}
  if(n>=6)good.push(w('meten','Je hebt '+n+' van de 7 dagen bijgehouden. Daardoor kloppen de cijfers: sterk volgehouden.'));
  if(Math.abs(dev)<=.07)good.push('Je gemiddelde van '+n0(avg.kcal)+' kcal lag dicht bij je doel van '+n0(g.kcal)+' kcal.');
  else if(cut&&dev<0&&dev>-.2)good.push('Je bleef gemiddeld '+n0(-dev*g.kcal)+' kcal per dag onder je doel.');
  else if(g.doel==='aankomen'&&dev>0&&dev<.15)good.push('Je at gemiddeld iets boven je doel, passend bij aankomen.');
  if(onT>0&&onT>=Math.ceil(n/2))good.push(onT+' van de '+n+' dagen bleef je op of onder je calorieën.');
  if(avg.p>=g.p*.9)good.push(w('eiwit','Eiwit zat op niveau: gemiddeld '+n0(avg.p)+' g per dag, of '+n1(avg.p/kg)+' g per kilo.'));
  else bad.push(w('eiwit','Eiwit was gemiddeld '+n0(avg.p)+' g, je doel is '+n0(g.p)+' g. '+laagst('p')+(zwak?'Je '+SLOTL[zwak[0]]+' leverde het minst: gemiddeld '+n0(zwak[1])+' g. Zet daar deze week iets eiwitrijks bij, zoals skyr, eieren of bonen.':'Zet bij elke maaltijd iets eiwitrijks, zoals skyr, eieren of bonen.')));
  if(avg.vz>=g.vz*.9)good.push(w('vezel','Je at genoeg vezels: gemiddeld '+n0(avg.vz)+' g per dag.'));
  else bad.push(w('vezel','Vezels waren gemiddeld '+n0(avg.vz)+' g van '+n0(g.vz)+' g. '+laagst('vz')+'Kies volkoren brood of havermout, eet groente bij elke maaltijd en een paar keer per week peulvruchten.'));
  if(dev>.05&&g.doel!=='aankomen')bad.push('Je zat gemiddeld '+n0(dev*g.kcal)+' kcal per dag boven je doel.'+(overD.length?' Uitschieters: '+overD.map(x=>DAYL[pk(x.d).getDay()]).join(', ')+'. Plan die dagen volgende week vooruit.':''));
  else if(overD.length&&g.doel!=='aankomen')bad.push('Op '+overD.map(x=>DAYL[pk(x.d).getDay()]).join(', ')+' ging je ruim over je doel. Plan zulke dagen vooruit.');
  if(dev<-.2&&g.doel!=='aankomen')bad.push(w(kr.length?'tekort':'','Je at gemiddeld '+n0(-dev*g.kcal)+' kcal minder dan je doel. '+(kr.length?'Terwijl je aan krachttraining doet, bouw je zo moeilijker spieren op. Zet er een vaste, eiwitrijke snack bij.':'Heb je alles ingevuld? Zo ja, zet er dan een vaste, eiwitrijke snack bij.')));
  if(g.doel==='aankomen'&&dev<0)bad.push('Voor aankomen at je te weinig: gemiddeld '+n0(-dev*g.kcal)+' kcal onder je doel.');
  if(fatSh>.38)bad.push(w('volume','Vet leverde '+n0(fatSh*100)+'% van je calorieën. Vet levert per gram de meeste calorieën. Kies vaker magere varianten en meet olie en sauzen af.'));
  if(n<5)bad.push('Je hebt '+n+' van de 7 dagen ingevuld. Probeer elke dag iets in te vullen, ook op mindere dagen.');
  // wat valt op
  const sl={};done.forEach(x=>x.items.forEach(i=>{sl[i.slot]=(sl[i.slot]||0)+(+i.kcal||0)}));const totK=done.reduce((a,x)=>a+x.t.kcal,0);
  const topS=Object.entries(sl).sort((a,b)=>b[1]-a[1])[0];if(topS&&totK)notice.push(SLOTS.find(s=>s[0]===topS[0])[1]+' leverde de meeste calorieën ('+n0(topS[1]/totK*100)+'%).');
  if(sl.t&&totK&&sl.t/totK>.25)notice.push('Tussendoortjes waren goed voor '+n0(sl.t/totK*100)+'% van je calorieën. Plan ze vooraf in.');
  const we=done.filter(x=>[0,6].includes(pk(x.d).getDay())),wk=done.filter(x=>![0,6].includes(pk(x.d).getDay()));
  if(we.length&&wk.length){const a=we.reduce((s,x)=>s+x.t.kcal,0)/we.length,b=wk.reduce((s,x)=>s+x.t.kcal,0)/wk.length;if(Math.abs(a-b)>250)notice.push('In het weekend at je gemiddeld '+n0(Math.abs(a-b))+' kcal '+(a>b?'meer':'minder')+' dan op weekdagen.')}
  const ob=done.map(x=>tot(x.items.filter(i=>i.slot==='o'))).filter(t=>t.kcal>0);if(ob.length>=3){const p=ob.reduce((s,t)=>s+t.p,0)/ob.length;if(p<15)notice.push(w('verzadig','Je ontbijt bevatte gemiddeld maar '+n0(p)+' g eiwit. Met meer eiwit heb je in de voormiddag minder snel honger.'))}
  const cnt={};done.forEach(x=>x.items.forEach(i=>{cnt[i.name]=(cnt[i.name]||0)+1}));const fav=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(fav&&fav[1]>=3)notice.push('Je at het vaakst: '+fav[0]+' ('+fav[1]+'×).');
  // lichaam
  const body=[];const prevMon=addD(mon,-7),end=addD(mon,6);
  MEASURES.forEach(([m,nm,u])=>{const a=bodyAvg(m,mon,end),b=bodyAvg(m,prevMon,addD(mon,-1));if(a!=null){body.push({m,nm,u,a,b});}});
  const bw=body.find(x=>x.m==='w');
  if(bw&&bw.b!=null){const ch=r1v(bw.a,bw.b);const nW=(a,b)=>Object.keys(S.body).filter(d=>d>=a&&d<=b&&S.body[d].w!=null).length,dun=Math.min(nW(mon,end),nW(prevMon,addD(mon,-1)))<2;
    notice.unshift(w('weeggem',r1(ch)===0?'Je gemiddelde gewicht bleef gelijk: '+n1(bw.a)+' kg.':'Je gemiddelde gewicht ging van '+n1(bw.b)+' naar '+n1(bw.a)+' kg ('+kgT(ch)+', '+pctT(ch/bw.b*100)+').'+(dun?' In een van die weken woog je je maar één keer, dus toeval speelt mee.':'')));
    if(g.doel==='afvallen'&&r1(ch)<0)good.push('Je weekgemiddelde daalde met '+n1(-ch)+' kg.');
    if(g.doel==='recomp'&&Math.abs(ch)<.4)good.push('Je gewicht bleef stabiel, zoals bedoeld bij recompositie.')}
  const tw=body.find(x=>x.m==='taille');if(tw&&tw.b!=null&&Math.abs(tw.a-tw.b)>=.5){notice.push('Je taille ging van '+n1(tw.b)+' naar '+n1(tw.a)+' cm.');if(tw.a<tw.b&&(g.doel==='recomp'||g.doel==='afvallen'))good.push('Je taille werd '+n1(tw.b-tw.a)+' cm kleiner.')}
  ['armL','armR','dijL','dijR','heup','buik','vet'].forEach(m=>{const x=body.find(y=>y.m===m);if(x&&x.b!=null&&Math.abs(x.a-x.b)>=.5)notice.push(x.nm+': '+(x.a>x.b?'+':'')+n1(x.a-x.b)+' '+x.u+'.')});
  // cyclus
  const cy=done.map(x=>({x,c:cycInfo(x.d)})).filter(y=>y.c);
  if(cy.length){const ph=[...new Set(cy.map(y=>y.c.P.n.toLowerCase()))];notice.push('Deze week zat je in je '+ph.join(' en ')+'.');
    const lut=cy.filter(y=>y.c.ph==='lut'),oth=cy.filter(y=>y.c.ph!=='lut');if(lut.length&&oth.length){const a=lut.reduce((s,y)=>s+y.x.t.kcal,0)/lut.length,b=oth.reduce((s,y)=>s+y.x.t.kcal,0)/oth.length;if(a-b>150)notice.push(w('cyclus','In je luteale fase at je gemiddeld '+n0(a-b)+' kcal meer. Dat komt vaak voor: plan volgende keer een extra snack in.'))}}
  if((q.moeilijk||[]).includes('groente')&&avg.vz<g.vz)bad.push(w('groente','Je gaf aan dat groente lastig is: probeer bij lunch én diner een handje groente (rauwkost telt ook).'));
  const ph=done.filter(x=>hitG('p',x.t.p,g.p)).length,older=Object.values(S.reviews).filter(r=>r.mon<mon),pBest=Math.max(0,...older.map(r=>r.ph||0));
  if(older.length&&ph>=3&&ph>pBest)good.unshift('Eiwit '+ph+' van de '+n+' dagen gehaald: je beste week tot nu toe.');
  const wdd=done.filter(x=>wSum(x.d)>0),wh=wdd.filter(x=>wSum(x.d)>=wGoal()).length;
  if(wdd.length>=3)(wh>=Math.ceil(wdd.length*.7)?good:notice).push(w('water','Waterdoel '+wh+' van de '+wdd.length+' dagen gehaald (gemiddeld '+Lt(mean(wdd.map(x=>wSum(x.d))))+' L).'));
  if(TR.length&&kr.length===1)bad.push(w('bewegen','Je deed op 1 dag krachttraining. Een tweede dag erbij brengt je op de richtlijn van 2 dagen per week. Kort mag ook.'));
  if(!good.length)good.push('Je bent begonnen met bijhouden: dat is de belangrijkste eerste stap.');
  if(!bad.length)bad.push('Weinig te verbeteren. Houd dit ritme vast en kopieer je beste dagen naar volgende week.');
  const ZB=bad.slice(0,3),ZN=notice.slice(0,6),uitleg=L=>L.map(t=>W.get(t)||'');
  return {mon,made:new Date().toISOString(),n,avg,goal:{kcal:g.kcal,p:g.p,c:g.c,f:g.f,vz:g.vz},kcalDays:wd.map(x=>Math.round(x.t.kcal)),good,bad:ZB,notice:ZN,goodW:uitleg(good),badW:uitleg(ZB),noticeW:uitleg(ZN),ph,wh,body:body.map(x=>({m:x.m,nm:x.nm,u:x.u,a:r1(x.a),b:x.b==null?null:r1(x.b)})),seen:false};
}
let ensuring=false;
let ensK='';
function ensureReviews(){
  const ek=today()+'|'+new Date().getHours()+'|'+Object.keys(S.days).length+'|'+Object.keys(S.reviews).length;if(ensuring||ek===ensK)return;ensuring=true;ensK=ek;
  try{const cm=monday(today()),now=new Date();
    for(let i=12;i>=0;i--){const m=addD(cm,-7*i);if(S.reviews[m])continue;
      const ready=m<cm||(now.getDay()===0&&now.getHours()>=18);if(!ready)continue;
      const r=buildReview(m);if(r){if(m<addD(cm,-7))r.seen=true;put('reviews',m,r)}}}
  finally{ensuring=false}
}
function latestUnseen(){const ks=Object.keys(S.reviews).sort().reverse();return ks.find(k=>!S.reviews[k].seen)}
function reviewHTML(r){
  const days=r.kcalDays||[];
  return '<div class="kpis flat" style="margin:0 0 4px"><div class="kpi"><b>'+n0(r.avg.kcal)+'</b><span>kcal per dag</span></div><div class="kpi"><b>'+n0(r.avg.p)+' g</b><span>eiwit per dag</span></div><div class="kpi"><b>'+n0(r.n)+' / 7</b><span>ingevuld</span></div></div>'+
   vbarsHTML(days.map((k,i)=>({d:addD(r.mon,i),k})),r.goal.kcal,{flat:true})+
   (r.notice.length?'<div class="card eval" style="margin-top:12px"><h3>Wat mij opvalt</h3><ul>'+r.notice.map((x,i)=>'<li>'+esc(x)+whyHTML((r.noticeW||[])[i])+'</li>').join('')+'</ul></div>':'')+
   '<div class="card eval"><h3>Wat ging goed</h3><ul>'+r.good.map((x,i)=>'<li>'+esc(x)+whyHTML((r.goodW||[])[i])+'</li>').join('')+'</ul></div>'+
   '<div class="card eval"><h3>Verbeterpunten voor volgende week</h3><ul>'+r.bad.map((x,i)=>'<li>'+esc(x)+whyHTML((r.badW||[])[i])+'</li>').join('')+'</ul></div>'+
   (r.body&&r.body.length?'<div class="card eval"><h3>Lichaam deze week</h3>'+r.body.map(x=>'<div class="wk"><span>'+esc(x.nm)+'</span><b>'+n1(x.a)+' '+esc(x.u)+'</b><span class="'+(x.b==null?'':'note')+'">'+(x.b==null?'':(x.a-x.b>0?'+':'')+n1(x.a-x.b))+'</span></div>').join('')+'</div>':'');
}
function openReviewSheet(mon){const r=S.reviews[mon];if(!r)return;if(!r.seen)put('reviews',mon,{...r,seen:true});sheet('Weekoverzicht',reviewHTML(r),'Week van '+nice(mon)+' – '+nice(addD(mon,6)))}

/* ---------- VOORTGANG ---------- */
function bodyRows(m){return Object.keys(S.body).sort().map(d=>({d,v:S.body[d][m]})).filter(x=>x.v!=null&&x.v!=='')}
/* Weekgemiddelden: open = de week die nog loopt (zondag telt mee zodra je je die dag woog). */
function weekAvgs(){const by={},td=today();bodyRows('w').forEach(x=>{const w=monday(x.d);(by[w]=by[w]||[]).push(+x.v)});
  return Object.keys(by).sort().map(w=>({w,avg:mean(by[w]),n:by[w].length,open:addD(w,6)>td||(addD(w,6)===td&&(S.body[td]||{}).w==null)}))}
const gewWeken=()=>weekAvgs().filter(x=>!x.open);
/* verschil met de week ervoor; null als die week geen metingen heeft */
function weekCh(x,L){const p=L.find(y=>y.w===addD(x.w,-7));return p?x.avg-p.avg:null}
/* Gemiddelde verandering per week over de laatste volle weken (hooguit 4 stappen, ongeveer één cyclus).
   Eindstand min beginstand, gedeeld door het echte aantal weken: een week zonder metingen telt dus gewoon mee in de tijd. */
function gewTempo(){const L=gewWeken();if(L.length<2)return null;const b=L[L.length-1],a=L.find(x=>x.w>=addD(b.w,-28)),wk=diffD(b.w,a.w)/7;if(!wk)return null;
  const R=L.filter(x=>x.w>=a.w),kg=(b.avg-a.avg)/wk;return {a,b,wk,kg,pct:kg/a.avg*100,dun:R.some(x=>x.n<2),oud:diffD(monday(today()),b.w)>21}}
/* Tempo sinds de start: de rechte lijn die het best door ALLE weekgemiddelden past, ook door de lopende week.
   Zo bepaalt één uitschieter het tempo niet. Een week met maar één of twee metingen weegt minder door. kg = verandering per week. */
function gewLijn(){const L=weekAvgs();if(L.length<2)return null;const P=L.map(x=>({x:diffD(x.w,L[0].w)/7,y:x.avg,g:Math.min(x.n,3)})),G=P.reduce((s,p)=>s+p.g,0),mx=P.reduce((s,p)=>s+p.g*p.x,0)/G,my=P.reduce((s,p)=>s+p.g*p.y,0)/G;
  return {kg:P.reduce((s,p)=>s+p.g*(p.x-mx)*(p.y-my),0)/P.reduce((s,p)=>s+p.g*(p.x-mx)**2,0),n:L.length,oud:diffD(monday(today()),L[L.length-1].w)>21}}
/* hoelang nog tot je streefgewicht, in woorden */
function gewEta(rest){
  if(Math.abs(rest)<.3)return 'Je zit op je streefgewicht!';
  const g=goals(),T=gewLijn(),kg=x=>nf2.format(Math.abs(x))+' kg',duur=r=>{const w=Math.ceil(Math.abs(rest)/r-1e-9),d=addD(today(),w*7);return w>104?'<b>meer dan twee jaar</b>':'ongeveer <b>'+w+(w===1?' week':' weken')+'</b>, rond '+esc(nice(d))+(d.slice(0,4)!==today().slice(0,4)?' '+d.slice(0,4):'')};
  const plan=g.doel==='afvallen'?.5:g.doel==='aankomen'?.25:g.doel==='recomp'?.2:0,gepland=plan?'Met het geplande tempo ('+kg(plan)+' per week) ben je er over '+duur(plan)+'.':'';
  if(!T)return gepland+(gepland?' ':'')+'Vanaf je tweede week met metingen reken ik met je eigen tempo.';
  if(T.oud)return 'Je woog je al even niet, dus je eigen tempo ken ik nu niet. '+gepland;
  const r=Math.round(T.kg*100)/100;
  if(Math.abs(r)>=.05&&Math.sign(r)===Math.sign(rest))return 'Je '+(r<0?'verliest':'komt')+' gemiddeld <b>'+kg(r)+' per week</b>'+(r<0?'':' bij')+', berekend uit al je '+T.n+' weekgemiddelden. Zo ben je er over '+duur(Math.abs(r))+'.'+(T.n<4?' Dit is nog een vroege schatting: met elke week wordt ze juister.':'');
  return (Math.abs(r)<.05?'Volgens al je '+T.n+' weekgemiddelden blijft je gewicht ongeveer gelijk.':'Volgens al je '+T.n+' weekgemiddelden '+(r>0?'kom je '+kg(r)+' per week bij':'verlies je '+kg(r)+' per week')+', dus weg van je doel.')+' Daarmee kan ik nog geen aantal weken geven. '+gepland}
const kgT=v=>{const r=Math.sign(v)*r1(Math.abs(v)+1e-9);return (r>0?'+':r<0?'−':'')+n1(Math.abs(r))+' kg'},pctT=v=>kgT(v).replace(' kg','%'),r1v=(a,b)=>r1(r1(a)-r1(b));
function weightAdvice(){
  const g=goals(),t=gewTempo(),L=gewWeken();
  if(!t)return {txt:L.length?'Nog één volle week met metingen en ik kan twee weekgemiddelden vergelijken.':'Weeg je een paar keer per week, liefst \'s ochtends na het toilet en voor het ontbijt. Na twee volle weken vergelijk ik je weekgemiddelden.',delta:0};
  if(t.oud)return {txt:'Je laatste volle week met metingen is die van '+nice(t.b.w)+'. Weeg je weer een paar keer, dan krijg je opnieuw advies.',delta:0};
  const p=t.pct;let txt='',delta=0,why='weeggem';
  if(g.doel==='afvallen'){why='gewtempo';
    if(p>-0.2){txt='Je valt nog nauwelijks af.';delta=-150}
    else if(p<-1){txt='Je valt sneller af dan 1% per week. Dat maakt het moeilijker om je spieren te behouden. Iets meer eten mag, en let op je eiwit.';delta=150}
    else txt='Mooi, rustig tempo. Ga zo door.';
  }else if(g.doel==='recomp'){
    const tw=bodyRows('taille').filter(x=>x.d>=t.a.w),td=tw.length>=2?tw[tw.length-1].v-tw[0].v:null;
    if(Math.abs(p)<=0.4)txt='Je gewicht blijft stabiel, zoals bedoeld bij recompositie.'+(td!=null?' Je taille veranderde in die tijd '+(td>0?'+':'')+n1(td)+' cm.':' Meet ook je taille: die zegt hier meer dan de weegschaal.');
    else if(p>0){txt='Je komt aan, terwijl je gewicht bij recompositie ongeveer gelijk blijft.';delta=-100}
    else{txt='Je valt vrij snel af voor recompositie. Met iets meer eten bouw je makkelijker spieren op.';delta=100}
  }else if(g.doel==='aankomen'){why='aankomen';
    if(p<0.1){txt='Je komt nog nauwelijks aan.';delta=150}
    else if(p>0.6){txt='Je komt vrij snel aan. Trager gaat meestal met minder extra vet.';delta=-100}
    else txt='Goed tempo om aan te komen. Combineer het met krachttraining.';
  }else{
    if(p>0.3){txt='Je komt wat aan.';delta=-100}
    else if(p<-0.3){txt='Je valt wat af.';delta=100}
    else txt='Je gewicht is stabiel: precies wat je wilt.';
  }
  /* een aanpassing pas voorstellen als de cijfers dat dragen */
  if(delta){
    const D=[];for(let d=t.a.w;d<=addD(t.b.w,6);d=addD(d,1)){const k=dayTot(d).kcal;if(k>0)D.push({k,g:gDay(d).kcal})}
    const eet=D.length?mean(D.map(x=>x.k)):0,doel=D.length?mean(D.map(x=>x.g)):0,vloer=g.sex==='m'?1500:1200;
    if(t.wk<2){txt+=' Dit is nog maar één verschil tussen twee weken. Ik wacht op een week extra voor ik iets aan je dagdoel verander.';delta=0}
    else if(t.dun){txt+=' In minstens één week woog je je maar één keer. Weeg je wat vaker, dan is een aanpassing beter onderbouwd.';delta=0}
    else if(D.length<(t.wk+1)*7*.6){txt+=' Je dagboek is voor deze weken niet volledig genoeg. Vul eerst een paar weken bijna alles in, dan weet je of je dagdoel moet veranderen.';delta=0}
    else if(delta<0&&eet>doel*1.05){txt+=' Je at gemiddeld '+n0(eet-doel)+' kcal per dag boven je doel. Je dagdoel verlagen helpt dan niet: probeer eerst dichter bij je huidige doel te komen.';delta=0}
    else if(delta>0&&eet<doel*.95){txt+=' Je at gemiddeld '+n0(doel-eet)+' kcal per dag onder je doel. Eet eerst tot aan je huidige doel.';delta=0}
    else if(delta<0&&g.kcal+delta<vloer){txt+=' Je dagdoel is al laag, dus lager raad ik niet aan. Beweeg liever wat meer.';delta=0}
    else txt+=' Je dagdoel '+(delta>0?'verhogen':'verlagen')+' met '+Math.abs(delta)+' kcal is een kleine, haalbare stap.'}
  return {txt,delta,why};
}
/* Kaart "Je gewicht per week": tempo, laatste volle week tegenover de week ervoor, advies en uitleg. */
function gewichtHTML(){
  const L=gewWeken(),W=weekAvgs();if(!W.length)return '';
  const g=goals(),t=gewTempo(),adv=weightAdvice(),b=L[L.length-1],p=b&&L.find(x=>x.w===addD(b.w,-7)),ch=p?r1v(b.avg,p.avg):null,lopend=W.find(x=>x.open),stil=t&&r1(t.kg)===0;
  const vak=(x,naam)=>'<div><span>'+naam+'</span><b>'+n1(x.avg)+' kg</b><small>'+nice(x.w).split(' ').slice(1).join(' ')+' – '+nice(addD(x.w,6)).split(' ').slice(1).join(' ')+'<br>'+x.n+(x.n===1?' meting':' metingen')+'</small></div>';
  const cyc=[...new Set(L.slice(-2).flatMap(x=>Array.from({length:7},(_,i)=>cycInfo(addD(x.w,i))).filter(Boolean).map(c=>c.ph)))].includes('men');
  return '<h2 class="sec" style="margin-top:0">Je gewicht per week</h2><div class="card gew">'+
    (t?'<p class="gewk"><b>'+(stil?'Stabiel':kgT(t.kg))+'</b><span>'+(stil?'je gewicht verandert nauwelijks per week':'gemiddeld per week, de laatste tijd ('+pctT(t.pct)+')')+'</span></p><p class="note gewo">'+(t.wk>1?'Over '+t.wk+' weken: van '+n1(t.a.avg)+' naar '+n1(t.b.avg)+' kg.':'Gebaseerd op je laatste twee volle weken.')+'</p>':'')+
    (p?'<div class="gewv">'+vak(p,'De week ervoor')+vak(b,'Laatste volle week')+'</div><p class="gewd">Verschil: <b>'+(r1(ch)===0?'geen':kgT(ch))+'</b></p>':b&&t?'<p class="note">In de week voor '+nice(b.w)+' woog je je niet. Daarom vergelijk ik met een vroegere week en verdeel ik het verschil over '+t.wk+' weken.</p>':'')+
    (p&&(p.n<2||b.n<2)?'<p class="note">Met één meting per week speelt toeval sterk mee. Drie of meer is beter.</p>':'')+
    (lopend?'<p class="note">Deze week loopt nog: '+n1(lopend.avg)+' kg na '+lopend.n+(lopend.n===1?' meting':' metingen')+'. Die telt mee zodra de week voorbij is.</p>':'')+
    '<p class="gewa">'+esc(adv.txt)+'</p>'+
    (cyc&&p?'<p class="note">Je menstruatie viel in deze weken. Je houdt dan vaak wat vocht vast.</p>':'')+
    (adv.delta?'<div class="actions" style="padding-bottom:0"><button class="btn pri" data-adjust="'+adv.delta+'">Pas mijn dagdoel aan ('+(adv.delta>0?'+':'−')+Math.abs(adv.delta)+' kcal → '+n0(g.kcal+adv.delta)+')</button></div>':'')+
    whyHTML(cyc?'cyclusvocht':adv.why||'weeggem')+'</div>';
}
/* gemiddeld gewicht van twee keer zeven dagen, voor de inzichten van de laatste twee weken */
function gewTwee(dd){const S2=[dd.slice(0,7),dd.slice(7)].map(x=>x.map((y,i)=>({...y,i})).filter(y=>y.wt!=null)),[a,b]=S2;
  return {a:a.length?mean(a.map(x=>x.wt)):null,b:b.length?mean(b.map(x=>x.wt)):null,na:a.length,nb:b.length}}
const pvEff=()=>st.pv==='lichaam'?st.pm:st.pv;
function viewProgress(){
  const v=pvEff(),head='<section class="hero"><div class="wrap"><div class="datebar"><h2>Voortgang<small>Inzichten, gewicht en afmetingen</small></h2><button class="btn sm pri" data-bodyadd>'+I.plus+'Meting</button></div><div class="seg">'+[['inzicht','Inzichten'],['lichaam','Lichaam'],['overzicht','Weken']].map(([k,n])=>'<button data-pv="'+k+'" class="'+(st.pv===k?'sel':'')+'">'+n+'</button>').join('')+'</div>'+(Object.keys(S.days).filter(k=>(S.days[k].items||[]).length).length>=3?'<button class="aibtn" data-coachrep>'+I.spark+'<span>Genereer coach-rapport voor AI<small>Je laatste 14 of 30 dagen, anoniem, meteen gekopieerd</small></span>'+I.copy+'</button>':'')+
   (st.pv==='lichaam'?(()=>{const cy=goals().cyc.on,main=[['w','Gewicht'],['taille','Taille'],...(cy?[['cyclus','Cyclus']]:[])],rest=VIEWS.filter(([k])=>!['overzicht','w','taille','cyclus'].includes(k)),showRest=st.pmore||rest.some(([k])=>k===st.pm);
     return '<div class="chips">'+main.concat(showRest?rest:[]).map(([k,n])=>'<button data-pm="'+k+'" class="'+(st.pm===k?'sel':'')+'">'+n+'</button>').join('')+(showRest&&!rest.some(([k])=>k===st.pm)?'<button data-pmore class="ghost">Minder</button>':showRest?'':'<button data-pmore class="ghost">Alle maten ▾</button>')+'</div>'})():'');
  if(v==='inzicht')return head+'</div></section><main class="wrap">'+viewInsights()+bloomHTML()+'</main>';
  if(v==='overzicht'){ensureReviews();const ks=Object.keys(S.reviews).sort().reverse(),last=ks[0];
    if(last&&!S.reviews[last].seen)setTimeout(()=>put('reviews',last,{...S.reviews[last],seen:true}),1500);
    return head+'</div></section><main class="wrap">'+(last?'<h2 class="sec" style="margin-top:0">Week van '+esc(nice(last))+'</h2><p class="lead">Je weekoverzicht verschijnt elke zondagavond.</p>'+reviewHTML(S.reviews[last])+
      (ks.length>1?'<h2 class="sec">Eerdere overzichten</h2><div class="revlist">'+ks.slice(1).map(k=>{const r=S.reviews[k];return '<button data-review="'+k+'"><span>Week van '+esc(nice(k))+'<small>'+n0(r.avg.kcal)+' kcal gemiddeld · '+n0(r.n)+' dagen ingevuld</small></span>'+I.r+'</button>'}).join('')+'</div>':''):
      '<div class="card empty">'+ILL.chart+'<b>Je eerste weekoverzicht verschijnt zondagavond</b><p>Daarin: je gemiddelden, wat mij opvalt, wat goed ging en verbeterpunten. Al je overzichten blijven hier bewaard.</p></div>')+'</main>'}
  if(v==='cyclus'){const ci=cycInfo(today()),g=goals();
    return head+(ci?'<p style="margin:0">Vandaag: dag '+ci.day+' · '+ci.P.n+'</p>':'')+'</div></section><main class="wrap">'+
      (g.cyc.on&&ci?'<div class="phase" style="background:color-mix(in srgb,'+ci.P.kleur+' 28%,var(--surf))"><h3>'+ci.P.n+' · '+ci.P.kort+'</h3><p style="margin:0">'+esc(ci.P.tip)+'</p></div><div class="actions"><button class="btn pri" data-cycinfo>Wat heeft mijn lichaam nu nodig?</button><button class="btn" data-cycset>Instellingen en startdagen</button></div>'+
      '<h2 class="sec">De vier fases</h2><div class="grid2">'+Object.values(PHASES).map(P=>'<div class="card"><h3 style="margin:0 0 4px"><span class="dot" style="background:'+P.kleur+'"></span>'+P.n+'</h3><p class="note" style="margin:0">'+esc(P.tip)+'</p></div>').join('')+'</div>':
      '<div class="card"><b>Cyclus bijhouden</b><p style="margin:8px 0 0">Vul de eerste dag van je menstruatie in. De app toont dan je fase op het eerste scherm en in de kalender, en stemt tips en suggesties af op wat je lichaam in die fase kan gebruiken.</p><div class="actions"><button class="btn pri" data-cycset>Cyclus instellen</button></div></div>')+'</main>'}
  const g=goals(),pair=pairOf(v),M=pair.map(m=>MEASURES.find(x=>x[0]===m)),rows=bodyRows(pair[0]);
  let top='';
  if(v==='w'){const wa=weekAvgs(),vol=gewWeken(),cur=wa.length?(vol[vol.length-1]||wa[wa.length-1]).avg:null,start=rows.length?{v:+rows[0].v,d:rows[0].d}:null;
    if(start&&cur!=null){const goal=g.streef?+g.streef:null,ch=r1v(cur,start.v);
      let bar='';if(goal!=null&&goal!==+start.v){const prog=Math.max(0,Math.min(100,(start.v-cur)/(start.v-goal)*100));bar='<div class="goalbar"><div class="tr"><i style="width:'+prog+'%"></i><b style="left:'+prog+'%"></b></div><div class="lbl"><span>Start '+n1(start.v)+' kg</span><span>Nu '+n1(cur)+' kg</span><span>Doel '+n1(goal)+' kg</span></div></div>'}
      const eta=goal!=null?gewEta(goal-cur):'';
      top='<div class="kpis"><div class="kpi"><b>'+n1(cur)+' kg</b><span>gemiddeld</span></div><div class="kpi"><b>'+(r1(ch)===0?'0 kg':kgT(ch))+'</b><span>sinds '+pk(start.d).getDate()+' '+MON[pk(start.d).getMonth()]+'</span></div><div class="kpi"><b>'+(goal!=null?n1(Math.abs(goal-cur))+' kg':'–')+'</b><span>'+(goal!=null?'tot je doel':'geen doel')+'</span></div></div>'+bar+'<button class="linkb startb" data-startw>Startgewicht aanpassen</button>'+(eta?'<p style="margin:4px 0 0;opacity:.9">'+eta+'</p>':'')}}
  else if(rows.length){top='<div class="kpis">'+M.map(([m,n,u])=>{const r=bodyRows(m);if(!r.length)return '';const l=r[r.length-1],f=r[0];return '<div class="kpi"><b>'+n1(l.v)+' '+u+'</b><span>'+(pair.length>1?esc(n.split(' ').pop())+' · ':'')+(r.length>1?(l.v-f.v>0?'+':'')+n1(l.v-f.v)+' sinds start':'eerste meting')+'</span></div>'}).join('')+'</div>'}
  return head+top+'</div></section><main class="wrap">'+(v==='w'?gewichtHTML()+(rows.length?'<h2 class="sec">Verloop</h2>':''):'')+
   (rows.length?'<div class="chips scroll" style="margin-top:0">'+[['14','2 weken'],['30','1 maand'],['90','3 maanden'],['180','6 maanden'],['365','1 jaar'],['all','Vanaf start']].filter(([k])=>st.perOpen||st.per===k).map(([k,n])=>'<button data-per="'+k+'" class="'+(st.per===k?'sel':'')+'">'+n+'</button>').join('')+(st.perOpen?'':'<button data-peropen class="ghost">Andere periode ▾</button>')+'</div><div class="card" style="padding:12px 8px 4px"><svg class="chart" id="chart" role="img" aria-label="Grafiek"></svg></div><p class="note">'+(v==='w'?'Grijze punten = metingen, bietenrode lijn = gemiddelde van volle weken'+(g.streef?', stippellijn = streefgewicht':'')+'.':pair.length>1?'Bosgroen = links, bietenrood = rechts.':'')+'</p>':'<div class="card empty">'+(v==='w'?ILL.chart:ILL.tape)+'<b>Nog geen metingen van '+esc(M.map(x=>x[1].toLowerCase()).join(' en '))+'</b><p>Meet altijd op hetzelfde moment van de dag, dan zie je hier mooi je verloop.</p><div class="actions"><button class="btn pri" data-bodyadd>'+I.plus+'Eerste meting</button></div></div>')+
   (v==='w'&&weekAvgs().length?'<h2 class="sec">Weekgemiddelden</h2><div class="card" style="padding:4px 16px">'+weekAvgs().slice(-10).reverse().map((x,_,arr)=>{const v0=x.open?null:arr.find(y=>y.w===addD(x.w,-7)),d=v0?r1v(x.avg,v0.avg):null,good=d==null||Math.abs(d)<.1?'':g.doel==='aankomen'?(d>0?'good':'badc'):g.doel==='afvallen'?(d<0?'good':'badc'):'';return '<div class="wk"><span>Week van '+nice(x.w)+' <small class="note">('+x.n+'×'+(x.open?', loopt nog':'')+')</small></span><b>'+n1(x.avg)+' kg</b><span class="'+good+'">'+(d==null?'':r1(d)===0?'=':kgT(d).replace(' kg',''))+'</span></div>'}).join('')+'</div>':'')+
   (rows.length?'<h2 class="sec">Metingen</h2><div class="card" style="padding:4px 12px"><ul class="list">'+bodyRows(pair[0]).concat(pair[1]?bodyRows(pair[1]).filter(x=>!bodyRows(pair[0]).some(y=>y.d===x.d)):[]).sort((a,b)=>b.d.localeCompare(a.d)).slice(0,30).map(x=>'<li><button class="row" data-bodyedit="'+x.d+'">'+nice(x.d)+' '+pk(x.d).getFullYear()+'<small>'+M.map(([m,n,u])=>S.body[x.d][m]!=null?n+' '+n1(S.body[x.d][m])+' '+u:'').filter(Boolean).join(' · ')+'</small></button></li>').join('')+'</ul></div>':'')+
   (v==='w'&&bodyRows('w').length&&Math.abs(bodyRows('w').slice(-1)[0].v-g.w)>=1?'<div class="calc">Je laatste gewicht ('+n1(bodyRows('w').slice(-1)[0].v)+' kg) wijkt af van het gewicht in je doelen ('+n1(g.w)+' kg). <button class="linkb" data-syncw="'+bodyRows('w').slice(-1)[0].v+'">Gewicht in mijn doelen bijwerken</button></div>':'')+
  '</main>';
}
function openBody(d0,focus){
  const d=d0||today(),cur={...(S.body[d]||{})};if(cur.arm!=null&&cur.armL==null)cur.armL=cur.arm;if(cur.dij!=null&&cur.dijL==null)cur.dijL=cur.dij;
  const F=focus&&focus.length?focus:['w','taille'],show=MEASURES.filter(([k])=>F.includes(k)||(d0&&cur[k]!=null)),rest=MEASURES.filter(x=>!show.includes(x));
  const fld=([k,n,u])=>'<div><label class="f" for="b_'+k+'">'+n+' ('+u+')</label><input type="text" inputmode="decimal" step="0.1" id="b_'+k+'" value="'+esc(cur[k]??'')+'"></div>';
  sheet(d0?'Meting bewerken':'Meting toevoegen','<label class="f" for="bd">Datum</label><input type="date" id="bd" value="'+d+'">'+
   '<div class="frow">'+show.map(fld).join('')+'</div>'+
   (rest.length?'<details class="more"><summary><span>Alle maten</span><small>nog '+rest.length+'</small><i class="chev">'+I.down+'</i></summary><div class="frow">'+rest.map(fld).join('')+'</div></details>':'')+
   '<p class="note">Vul alleen in wat je wilt. Meet altijd op dezelfde plek en hetzelfde moment van de dag, bijvoorbeeld de taille ter hoogte van je navel.</p>'+
   '<div class="actions"><button class="btn pri" id="ok">Opslaan</button>'+(d0?'<button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>');
  $('#ok').onclick=()=>{const date=$('#bd').value;if(!date)return;const o={};MEASURES.forEach(([k])=>{const v=$('#b_'+k).value;if(v!=='')o[k]=num(v)});
    if(Object.values(o).some(v=>!(v>0&&v<400))){toast('Kijk de getallen even na: een maat ligt tussen 0 en 400');return}if(date>today()){toast('Kies een datum die al geweest is');return}
    if(!Object.keys(o).length){toast('Vul minstens één waarde in');return}
    if(d0&&date!==d0)del('body',d0);put('body',date,{...(date!==d0?S.body[date]||{}:{}),...o});closeSheet();toast('Meting opgeslagen')};
  if(d0)$('#rm').onclick=()=>{const old=S.body[d0];del('body',d0);closeSheet();toast('Meting verwijderd','Ongedaan maken',()=>put('body',d0,old))};
}
/* Het startgewicht is altijd de allereerste meting. Aanpassen = een vroegere meting toevoegen, of de eerste verbeteren. */
function openStart(){
  const f=bodyRows('w')[0];if(!f)return;const mn=S.settings.main||{},dw=+mn.w,hint=dw>25&&Math.abs(dw-f.v)>=.1?dw:null;
  sheet('Startgewicht','<p class="lead">Nu is je start '+n1(f.v)+' kg op '+nice(f.d)+', je eerste meting in de app.</p>'+
   '<label class="f" for="sw">Met welk gewicht begon je? (kg)</label><input type="text" inputmode="decimal" id="sw" placeholder="'+n1(hint||f.v)+'">'+
   (hint?'<button class="btn sm" id="swh" style="margin-top:8px">Neem '+n1(hint)+' kg uit mijn doelen</button>':'')+
   '<label class="f" for="sd">Op welke dag was dat?</label><input type="date" id="sd" max="'+f.d+'" value="'+addD(f.d,-1)+'">'+
   '<p class="note">Weet je de dag niet precies? Een schatting is goed genoeg, maar ze telt mee voor je tempo. Kies '+nice(f.d)+' als je die eerste meting wilt verbeteren.</p>'+
   '<div class="actions"><button class="btn pri" id="ok">Opslaan</button></div>');
  if(hint)$('#swh').onclick=()=>{$('#sw').value=n1(hint)};
  $('#ok').onclick=()=>{const w=num($('#sw').value),d=$('#sd').value;
    if(!(w>25&&w<350)){toast('Vul je gewicht in kilo in, bijvoorbeeld 80,4');return}
    if(!d||d>f.d){toast('Kies '+nice(f.d)+' of een dag ervoor');return}
    const old=S.body[d];put('body',d,{...(old||{}),w:r1(w)});closeSheet();toast('Startgewicht '+n1(w)+' kg opgeslagen','Ongedaan maken',()=>old?put('body',d,old):del('body',d))};
}
let chartRO=null;
/* vloeiende lijn door alle punten (zonder over- of onderschieten) */
function smoothD(p){if(!p.length)return '';if(p.length<3)return 'M'+p.map(q=>q.join(',')).join(' L');
  const n=p.length,dx=[],dy=[],m=[],t=[];for(let i=0;i<n-1;i++){dx[i]=p[i+1][0]-p[i][0]||1e-6;dy[i]=p[i+1][1]-p[i][1];m[i]=dy[i]/dx[i]}
  t[0]=m[0];t[n-1]=m[n-2];for(let i=1;i<n-1;i++)t[i]=m[i-1]*m[i]<=0?0:3*(dx[i-1]+dx[i])/((2*dx[i]+dx[i-1])/m[i-1]+(dx[i]+2*dx[i-1])/m[i]);
  let d='M'+p[0][0].toFixed(1)+','+p[0][1].toFixed(1);for(let i=0;i<n-1;i++){const h=dx[i]/3;d+=' C'+(p[i][0]+h).toFixed(1)+','+(p[i][1]+t[i]*h).toFixed(1)+' '+(p[i+1][0]-h).toFixed(1)+','+(p[i+1][1]-t[i+1]*h).toFixed(1)+' '+p[i+1][0].toFixed(1)+','+p[i+1][1].toFixed(1)}return d}
function drawChart(){
  const svg=document.getElementById('chart');if(chartRO)chartRO.disconnect();if(!svg)return;
  const v=pvEff(),pair=pairOf(v),g=goals();
  const draw=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;
    const fromK=st.per==='all'?'0000':addD(today(),-+st.per);
    const series=pair.map(m=>bodyRows(m).filter(x=>x.d>=fromK).map(x=>({t:pk(x.d).getTime(),v:+x.v})));
    const pts=series.flat();if(!pts.length){svg.innerHTML='<text x="10" y="30">Geen metingen in deze periode</text>';return}
    const avg=v==='w'?(gewWeken().length?gewWeken():weekAvgs()).filter(x=>addD(x.w,6)>=fromK).map(x=>({t:pk(x.w).getTime()+3*864e5,v:x.avg})):[];
    const all=[...pts,...avg];if(v==='w'&&g.streef)all.push({t:pts[0].t,v:+g.streef});
    let t0=Math.min(...all.map(x=>x.t)),t1=Math.max(...all.map(x=>x.t),pts[pts.length-1].t);if(t1-t0<6*864e5){t0-=3*864e5;t1+=3*864e5}
    let v0=Math.min(...all.map(x=>x.v)),v1=Math.max(...all.map(x=>x.v));const pad=Math.max(.5,(v1-v0)*.15);v0-=pad;v1+=pad;
    const L=42,R=12,Tp=12,B=26,X=t=>L+(t-t0)/(t1-t0)*(W-L-R),Y=y=>Tp+(1-(y-v0)/(v1-v0))*(H-Tp-B);
    let s='';for(let i=0;i<=4;i++){const y=v0+(v1-v0)*i/4;s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(y)+'" y2="'+Y(y)+'" stroke="var(--line)"/><text x="'+(L-6)+'" y="'+(Y(y)+4)+'" text-anchor="end">'+n1(y)+'</text>'}
    const ticks=Math.min(5,Math.max(2,Math.floor((W-L)/90)));for(let i=0;i<=ticks;i++){const t=t0+(t1-t0)*i/ticks,d=new Date(t);s+='<text x="'+X(t)+'" y="'+(H-6)+'" text-anchor="'+(i===0?'start':i===ticks?'end':'middle')+'">'+d.getDate()+' '+MON[d.getMonth()]+'</text>'}
    if(v==='w'&&g.streef)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(g.streef)+'" y2="'+Y(g.streef)+'" stroke="var(--acc)" stroke-dasharray="5 5"/><text x="'+(W-R)+'" y="'+(Y(g.streef)-6)+'" text-anchor="end" style="fill:var(--acct)">streef</text>';
    const main=avg.length?avg:pair.length===1?series[0]:null,Hb=H-B;
    s='<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c5569" stop-opacity=".28"/><stop offset=".7" stop-color="#9c5569" stop-opacity=".06"/><stop offset="1" stop-color="#9c5569" stop-opacity="0"/></linearGradient><linearGradient id="cl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c5569"/><stop offset="1" stop-color="#9c5569"/></linearGradient></defs>'+s;
    const P2=a=>a.map(r=>[X(r.t),Y(r.v)]);
    if(main&&main.length>1){const pp=P2(main);s+='<path class="area" fill="url(#cg)" d="'+smoothD(pp)+' L'+pp[pp.length-1][0]+','+Hb+' L'+pp[0][0]+','+Hb+'Z"/>'}
    const cols=v==='w'?['var(--mut)']:pair.length>1?['var(--plum2)','var(--acc)']:['var(--acc)'];
    series.forEach((ser,i)=>{if(!ser.length)return;const c=pair.length===1&&v!=='w'?'url(#cl)':cols[i];s+='<path fill="none" stroke="'+c+'" stroke-opacity="'+(v==='w'?.4:1)+'" stroke-width="'+(v==='w'?1.5:3)+'" stroke-linecap="round" d="'+smoothD(P2(ser))+'"/>'+ser.map(r=>'<circle cx="'+X(r.t)+'" cy="'+Y(r.v)+'" r="'+(v==='w'?3:3.5)+'" fill="var(--surf)" stroke="'+(c==='url(#cl)'?'var(--acc)':c)+'" stroke-width="2"/>').join('')});
    if(avg.length)s+='<path fill="none" stroke="url(#cl)" stroke-width="3.5" stroke-linecap="round" d="'+smoothD(P2(avg))+'"/>'+avg.map(r=>'<circle cx="'+X(r.t)+'" cy="'+Y(r.v)+'" r="4" fill="var(--surf)" stroke="var(--acc)" stroke-width="2.5"/>').join('');
    const u0=(MEASURES.find(x=>x[0]===pair[0])||['','',''])[2];
    svg._tip={L,R,W,H:Hb,Tp,u:u0,pts:[...(avg.length?avg.map(r=>({...r,lbl:'weekgemiddelde'})):[]),...series.flatMap((ser,i)=>ser.map(r=>({...r,lbl:pair.length>1?(i?'rechts':'links'):'meting'})))].map(r=>({...r,x:X(r.t),y:Y(r.v)}))};
    const lp=(main||series.find(x=>x.length)||[]).slice(-1)[0];
    if(lp){const u=(MEASURES.find(x=>x[0]===pair[0])||['','',''])[2],tx=n1(lp.v)+' '+u,w=tx.length*7+16,cx=Math.min(Math.max(X(lp.t),L+w/2),W-R-w/2),cy=Math.max(4,Y(lp.v)-34);
      s+='<g class="lbl"><rect x="'+(cx-w/2)+'" y="'+cy+'" width="'+w+'" height="24" rx="12" fill="var(--plum)"/><text x="'+cx+'" y="'+(cy+16)+'" text-anchor="middle">'+tx+'</text></g>'}
    svg.innerHTML=s};
  chartRO=new ResizeObserver(draw);chartRO.observe(svg);draw();
  svg.onclick=e=>{const T=svg._tip;if(!T||!T.pts.length)return;const b=svg.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
    const p=T.pts.reduce((a,q)=>Math.hypot(q.x-x,(q.y-y)*.5)<Math.hypot(a.x-x,(a.y-y)*.5)?q:a);const old=svg.querySelector('.tip');if(old){const same=old.dataset.k==p.t+'|'+p.v;old.remove();if(same)return}
    const d=new Date(p.t),l1=n1(p.v)+' '+T.u,l2=(p.lbl==='weekgemiddelde'?'week van ':'')+d.getDate()+' '+MON[d.getMonth()]+(p.lbl==='weekgemiddelde'?' (gem.)':''),w=Math.max(l1.length*7.6,l2.length*6.2)+24,cx=Math.min(Math.max(p.x,T.L+w/2),T.W-T.R-w/2),above=p.y-58>2,cy=above?p.y-56:p.y+14;
    svg.insertAdjacentHTML('beforeend','<g class="tip" data-k="'+p.t+'|'+p.v+'"><line x1="'+p.x+'" x2="'+p.x+'" y1="'+T.Tp+'" y2="'+T.H+'" stroke="var(--acc)" stroke-opacity=".35" stroke-dasharray="3 4"/><circle cx="'+p.x+'" cy="'+p.y+'" r="9" fill="var(--acc)" fill-opacity=".18"/><circle cx="'+p.x+'" cy="'+p.y+'" r="4.5" fill="var(--acc)"/><rect x="'+(cx-w/2)+'" y="'+cy+'" width="'+w+'" height="42" rx="21"/><text x="'+cx+'" y="'+(cy+18)+'" text-anchor="middle" class="t1">'+l1+'</text><text x="'+cx+'" y="'+(cy+33)+'" text-anchor="middle" class="t2">'+l2+'</text></g>')};
}

/* ---------- KOELKAST: ideeën ---------- */
function remaining(k){const g=gDay(k),t=dayTot(k);return {kcal:g.kcal-t.kcal,p:g.p-t.p,c:g.c-t.c,f:g.f-t.f,vz:g.vz-t.vz}}
function target(rem,want){
  if(want==='snack')return Math.max(120,Math.min(300,rem.kcal>0?rem.kcal:150));
  if(want==='maaltijd')return Math.max(350,Math.min(650,rem.kcal>0?rem.kcal:400));
  return rem.kcal>900?600:rem.kcal>450?Math.round(rem.kcal*.7/10)*10:Math.max(120,rem.kcal);
}
function wantShares(rem){let a=Math.max(rem.p,0)*4,b=Math.max(rem.c,0)*4,c=Math.max(rem.f,0)*9,s=a+b+c;if(s<50){a=.3;b=.4;c=.3;s=1}return [a/s,b/s,c/s]}
function scoreM(m,T,w,rem){const k=m.kcal||1,sh=[m.p*4/k,m.c*4/k,m.f*9/k];return Math.abs(m.kcal-T)/T*1.4+Math.abs(sh[0]-w[0])*1.6+Math.abs(sh[1]-w[1])+Math.abs(sh[2]-w[2])-(rem.vz>3?Math.min(m.vz,rem.vz)/rem.vz*.3:0)}
/* ingrediënten schalen naar het doel, met realistische hoeveelheden */
function scaleParts(list,T){
  const base=list.map(([id,g,b])=>({p:prod(id),g,v:FIXED.includes(b||id)})).filter(x=>x.p);
  const fixedK=base.filter(x=>x.v).reduce((a,x)=>a+x.p.kcal*x.g/100,0),flexK=base.filter(x=>!x.v).reduce((a,x)=>a+x.p.kcal*x.g/100,0);
  const s=flexK>0?Math.min(1.6,Math.max(.6,(T-fixedK)/flexK)):1;
  const parts=base.map(x=>{const g=x.v?x.g:roundReal(x.p,x.g*s);return {name:x.p.name,brand:x.p.brand||'',pid:x.p.id,g,amt:amtText(x.p,g),tags:x.p.tags||[],...forG(x.p,g)}});
  return {parts,m:tot(parts)};
}
function cycBonus(parts,ci){if(!ci)return 0;const hit=parts.filter(x=>(x.tags||[]).some(t=>ci.P.tags.includes(t))).length;return hit>=2?Math.min(.25,hit*.08):0}
function moodOk(moods,type){const want=st.want,mood=st.mood;if(want&&type!==want)return false;if(mood&&!['huis','15','kliek'].includes(mood)&&!moods.includes(mood))return false;return true}
function tasteBonus(moods){const q=quiz();return q.smaak==='zoet'&&moods.includes('zoet')?.1:q.smaak==='hartig'&&moods.includes('hartig')?.1:0}
/* wat er in huis is, vertaald naar de basisproducten van de gerechten: ook je eigen gescande kipfilet telt als kip.
   Uitkomst: {kip:'off5400…', paprika:'paprika'} */
const RUIL=[['pastawit','pasta'],['rijstwit','rijst'],['kookroom','room'],['passata','tomblok'],['mozza','mozzvol','burrata'],['gehakt','gehakthoh'],['kip','kalkoen'],['brood','stokbrood'],['yoghurt','griekse'],['olie','boter'],['ui','sjalot'],['aardappel','krieltjes']];
let hisC=null;
function inHuis(){
  const ks=Object.keys(S.fridge),key=ks.map(k=>k+(S.products[k]?S.products[k].name+S.products[k].cat:'')).join('|')+JSON.stringify(quiz().niet||'')+quiz().dieet;if(hisC&&hisC.key===key)return hisC.m;
  const m={},eigen=[];ks.forEach(id=>{const p=prod(id);if(!p||!allowed(p))return;if(p.isCat)m[id]=id;else eigen.push(p)});
  const NM=CAT.map(c=>[c.id,c.cat,norm(kort(c.id)),norm(c.name.replace(/\s*\(.*?\)/g,''))]);
  eigen.forEach(p=>{const n=' '+norm(p.name)+' ',h=NM.filter(([,c,a,b])=>c===p.cat&&(n.includes(' '+a+' ')||n.includes(' '+b+' '))).sort((x,y)=>y[3].length-x[3].length)[0];if(h&&!m[h[0]])m[h[0]]=p.id});
  hisC={key,m};return m;
}
const huisId=(H,id)=>H[id]||(g=>g&&H[g.find(x=>H[x])])(RUIL.find(g=>g.includes(id)))||null;
/* afwisseling: elke dag een andere volgorde, en wat je pas at zakt naar onder */
const hsh=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>13;h=Math.imul(h,1540483477);return ((h^(h>>>15))>>>0)/4294967296};
let sugN=0;
let sugGezien=[];   // wat je net zag, komt bij "Andere" achteraan
const wissel=n=>hsh(n+st.date+'|'+sugN)*.5+(sugGezien.includes(n)?.9:0);
function pasGegeten(n){const l=norm(n);for(let i=0;i<4;i++)if(dayItems(addD(st.date,-i)).some(x=>norm(x.name)===l))return .8;return 0}
function momentPas(mom,type){if(st.date!==today()||type==='snack')return 0;const s=defSlot();return mom.includes(s==='t'?'d':s)?0:.45}
/* niet drie keer pasta na elkaar: per hoofdproduct en per soort gerecht telt een volgende minder */
function spreid(L,n){const uit=[],tel={},rest=L.slice();while(uit.length<n&&rest.length){let b=0,bs=1e9;rest.forEach((x,i)=>{const v=x.sc+(x.groep||[]).reduce((a,g)=>a+(tel[g]||0)*.35,0);if(v<bs){bs=v;b=i}});const x=rest.splice(b,1)[0];(x.groep||[]).forEach(g=>tel[g]=(tel[g]||0)+1);uit.push(x)}return uit}
const HOOFD=new Set('kip kipdij kalkoen gehakt gehakthoh zalm gerzalm tonijn garnaal kabeljauw mosselen biefstuk stoofvl varkhaas worst vissticks falafel tofu tempeh kikker linzen rodelinzen ei ham spek halloumi pasta pastawit gnocchi rijst rijstwit noedels frieten krieltjes aardappel wrap pita brood stokbrood couscous havermout kwark skyr griekse cottage rijstwafel'.split(' '));
const groepVan=ids=>ids.filter(x=>HOOFD.has(x)).slice(0,3);
const GMAX={sla:50,rucola:25,tomblok:200,passata:150,cremefr:20,kookroom:50,room:50,pesto:20,gerzalm:60,ham:60,spek:30,kaas:35,feta:50,geitenk:50,mozza:60,mosterd:10,mayo:10,balsamico:10,frieten:140,krieltjes:220,aardappel:230,zoeteaard:220,gnocchi:180,ei:110,falafel:90,pinda:15,honing:10,speculoos:15,chia:10,lijnzaad:10,halloumi:60,appelmoes:100,kruidenkaas:30,avocado:60,olijven:20,ui:60,ketchup:15};
const HETW=new Set(['ei','brood','stokbrood','gehakt','gehakthoh','pita','varkhaas','boter']);
function vulIn(t,ids){const nm=i=>ids[i]?kort(ids[i]):'';return t.replace(/\b([Dd])e \{(\d)\}/g,(_,d,i)=>(HETW.has(ids[+i])?(d==='D'?'Het ':'het '):d+'e ')+nm(+i)).replace(/\{(\d)\}/g,(_,i)=>nm(+i)).replace(/^./,x=>x.toUpperCase())}
function fridgeIdeas(rem,ci){
  const T=target(rem,st.want),w=wantShares(rem),H=inHuis(),F=trFocus(st.date),out=[];
  for(const tp of TEMPLATES){const moods=tp.moods.split(' ');if(!moodOk(moods,tp.type)||(st.mood==='15'&&tp.min>15))continue;
    const T1=tp.type==='snack'?Math.min(T,280):T,V=tp.vak.map(([o,g,s])=>({o:o.split(' '),g,s})),kies1=V.map((v,i)=>v.s===1?v.o.filter(id=>H[id]):null);
    if(kies1.some((o,i)=>V[i].s===1&&!o.length))continue;
    let C=[V.map(()=>null)];
    V.forEach((v,i)=>{if(v.s!==1)return;const nx=[];C.forEach(c=>kies1[i].forEach(id=>{if(c.includes(id)||c.some(y=>y&&NOGO.some(([a,b])=>(a===id&&b===y)||(a===y&&b===id))))return;
      if(tp.pas&&tp.bij&&i===tp.bij[1]&&!(tp.pas[c[tp.bij[0]]]||'').split(' ').includes(id))return;const d=c.slice();d[i]=id;nx.push(d)}));
      C=nx.length>160?nx.map(c=>[hsh(c.join()+st.date+sugN),c]).sort((a,b)=>a[0]-b[0]).slice(0,160).map(x=>x[1]):nx});
    const G=[];
    for(const c0 of C){const c=c0.slice(),miss=[];let goed=true;
      V.forEach((v,i)=>{if(v.s===1||!goed)return;let o=tp.pas&&tp.bij&&i===tp.bij[1]?(tp.pas[c[tp.bij[0]]]||'').split(' ').filter(Boolean):v.o;o=o.filter(id=>allowed(prod(id))&&!c.includes(id)&&!c.some(y=>y&&NOGO.some(([a,b])=>(a===id&&b===y)||(a===y&&b===id))));
        const hier=o.filter(id=>H[id]);if(hier.length)c[i]=hier[Math.floor(hsh(c.join()+i)*hier.length)];
        else if(v.s===2){if(!o.length){goed=false;return}c[i]=o[0];if(!ALWAYS_IN.has(o[0]))miss.push(o[0])}});
      if(!goed)continue;
      const L=c.map((id,i)=>id?[H[id]||id,GMAX[id]&&(!V[i].g||GMAX[id]<V[i].g)?GMAX[id]:V[i].g||prod(id).por[0].g,id]:null).filter(Boolean);
      c.forEach(id=>{const x=tp.erbij&&tp.erbij[id];if(x)L.push([H[x[0]]||x[0],x[1],x[0]])});
      const r=scaleParts(L,T1),name=vulIn(tp.t2||tp.t,c.map(id=>id)).replace(/yy/g,'y'),nn=tp.naam?Object.entries(tp.naam).reduce((a,[id,x])=>c.includes(id)?a.replace(new RegExp(kort(id),'i'),x):a,name):name;
      const naam=nn.charAt(0).toUpperCase()+nn.slice(1);
      G.push({name:naam,parts:r.parts,m:r.m,miss:miss.map(id=>({id,name:prod(id).name})),moods,type:tp.type,min:tp.min,mom:tp.mom,steps:tp.s.map(x=>vulIn(x,c)),extra:tp.extra?tp.extra.split('; '):[],tips:[],groep:[tp.t,...groepVan(c.filter(Boolean))],cyc:cycBonus(r.parts,ci)>0,
        sc:scoreM(r.m,T1,w,rem)-cycBonus(r.parts,ci)-tasteBonus(moods)+miss.length*.12+wissel(naam)+pasGegeten(naam)+momentPas(tp.mom,tp.type)+sterSc(ideeSter(naam))-trFit(r.m,F,tp.type==='snack')})}
    out.push(...spreid(G.sort((a,b)=>a.sc-b.sc).slice(0,40),3))}
  return out.sort((a,b)=>a.sc-b.sc);
}
/* ---------- Wat je vandaag trainde, telt mee in de suggesties ----------
   Kracht vraagt eiwit, lang of stevig bewegen vraagt vooral koolhydraten. Rustig wandelen of yoga verandert niets. */
const KRACHT=['kracht','groep'];
function trFocus(k){
  const L=trVan(k),P=trainPlan(k),z=x=>x.int===3?1.2:x.int===1?.6:1,kr=L.filter(x=>KRACHT.includes(x.type)).sort((a,b)=>z(b)-z(a))[0];
  if(kr)return {soort:'kracht',x:kr,z:z(kr),p:P.post.p,c:P.post.c};
  const du=L.filter(x=>x.type!=='yoga'&&x.int>=2&&x.min>=(x.type==='wandelen'?90:x.int===3?30:45)).sort((a,b)=>b.min-a.min)[0];
  return du?{soort:'duur',x:du,z:z(du),p:P.post.p,c:P.post.c}:null;
}
/* bonus voor de rangschikking: 0 tot ongeveer .6. Een snack hoeft maar half zoveel te leveren */
function trFit(m,F,snack){if(!F)return 0;const h=snack?.5:1,p=Math.min(1,m.p/(F.p*h)),c=Math.min(1,m.c/(F.c*h));return F.z*(F.soort==='kracht'?p*.5:c*.35+p*.15)}
function recipeIdeas(rem,ci){
  const T=target(rem,st.want),w=wantShares(rem),q=quiz(),H=inHuis(),F=trFocus(st.date);
  return RECIPES.filter(r=>moodOk(r.moods,r.type)&&(st.mood!=='15'||r.min<=15)&&r.ing.every(([id])=>allowed(prod(id)))).map(r=>{
    const L=r.ing.map(([id,g])=>[huisId(H,id)||id,g,id]),T1=r.type==='snack'?Math.min(T,280):T,sc0=scaleParts(L,T1),miss=r.ing.filter(([id])=>!huisId(H,id)&&!ALWAYS_IN.has(id)).map(([id])=>({id,name:prod(id).name}));
    let sc=scoreM(sc0.m,T1,w,rem)-cycBonus(sc0.parts,ci)-tasteBonus(r.moods)+(q.tijd==='15'&&r.min>15?.3:0)+(sc0.m.kcal>Math.max(rem.kcal,150)+80?1.5:0)+wissel(r.name)+pasGegeten(r.name)+momentPas(r.mom,r.type)+(r.min>60?.3:0)+sterSc(ideeSter(r.name))-trFit(sc0.m,F,r.type==='snack');
    return {name:r.name,base:r.name,parts:sc0.parts,m:sc0.m,miss,sc,min:r.min,moods:r.moods,mom:r.mom,type:r.type,steps:r.steps,extra:r.extra,tips:r.tips,groep:groepVan(r.ing.map(x=>x[0])),cyc:cycBonus(sc0.parts,ci)>0}}).sort((a,b)=>a.sc-b.sc);
}
/* een idee openen zoals een recept: ingrediënten met hoeveelheid, stappen, tips */
let IDEE=null;
const recB=id=>id==='idee'?IDEE:S.recipes[id];
const NAAMEENH=/^(ei|banaan|appel|paprika|tomaat|avocado|citroen|limoen|kiwi|peer|sinaasappel|ui|rode ui|courgette|wortel|komkommer|lente-ui|sjalot|augurk|wrap|rijstwafel|biet|prei|dadel)$/;
function ideeIng(p){const P=prod(p.pid)||{name:p.name,por:[{n:'',g:100}]},nm=P.brand?P.name:P.name.replace(/\s*\(.*?\)/g,'').replace(/^./,x=>x.toLowerCase());let t;
  const n=P.un&&P.uw?p.g/P.uw:0,h=x=>Math.abs(x*2-Math.round(x*2))<.05&&x>=.5,lp=/^1 (eet|thee)lepel/.exec(P.por[0].n),k=lp?p.g/P.por[0].g:0;
  if(n&&h(n))t=NAAMEENH.test(P.un[0])?frac(n)+' '+(n<=1?P.un[0]:P.un[1]):frac(n)+' '+(n<=1?P.un[0]:P.un[1])+' '+nm;
  else if(k&&h(k)&&k<=3)t=frac(k)+' '+(lp[1]==='eet'?'el':'tl')+' '+nm;else t=n0(p.g)+' g '+nm;
  const i=parseIng(t,{[t]:p.pid});return {...i,g:p.g,pid:p.pid}}
function ideeRec(s){const mom=s.mom||(s.type==='snack'?'t':'d'),ds=defSlot(),cat=st.date===today()&&mom.includes(ds)?ds:mom[mom.length-1],ing=s.parts.map(ideeIng);
  (s.extra||[]).forEach(x=>ing.push({t:x,name:x,q:null,u:'',g:null,pid:'-'}));const map={};ing.forEach(i=>map[i.t]=i.pid);
  return {name:s.name,cat,por:1,time:s.min||'',url:'',tags:[],ing,map,tools:[],steps:(s.steps||[]).slice(),tips:(s.tips||[]).slice(),img:'',photo:false,at:Date.now(),s}}
function openIdee(s){IDEE=ideeRec(s);openRecipe('idee')}
const zoekWeb=q=>'https://www.google.com/search?q='+encodeURIComponent(q);
let sugCache=[],sugCyc=false;
function sugCard(s,i){
  sugCache[i]=s;
  const cy=s.cyc&&!sugCyc;if(cy)sugCyc=true;
  const bd=(s.min?'<span class="badge">'+s.min+' min</span>':'')+(cy?'<span class="badge acc">Past bij je cyclus</span>':'')+(!s.miss.length?'<span class="badge">Alles in huis</span>':'');
  return '<article class="card sug"><button class="sopen" data-sugopen="'+i+'" aria-label="'+esc(s.name)+' bekijken"><span class="sdish">'+dishSVG(s.name,s.moods&&/zoet/.test(s.moods)?'o':st.want==='snack'?'t':'d',s.parts.map(p=>p.name))+'</span><span class="top"><h4>'+esc(s.name)+'</h4><b>'+n0(s.m.kcal)+' kcal</b></span></button>'+
  '<div class="mac">'+macDots(s.m)+'</div>'+fitBars(s.m,st.date)+'<p class="pkf">'+esc(fitLine(s.m,st.date))+'</p>'+(bd?'<div class="bdg">'+bd+'</div>':'')+
  (s.miss.length?'<p class="need">Nog nodig: '+esc(s.miss.map(x=>x.name.toLowerCase()).join(', '))+'</p>':'')+
  '<div class="actions"><button class="btn pri sm" data-sugopen="'+i+'">Zo maak je het</button><button class="btn sm" data-sug="'+i+'">'+I.plus+'Op mijn dag</button>'+(s.miss.length?'<button class="btn sm" data-sugshop="'+i+'">'+I.cart+'Op mijn lijst</button>':'')+'</div></article>';
}
/* ---------- Nu voor jou: training, sterren en koelkast samen ---------- */
let nuL=[];
function nuPicks(k,klaar){
  const C=haveCtx().any,s=defSlot(),moment=x=>x.src!=='boek'||k!==today()||st.want||x.cat===s||(s!=='o'&&s!=='t'&&(x.cat==='l'||x.cat==='d'))||(s==='t'&&x.cat==='d')?0:.45;
  const L=pickPool(k,undefined,true,klaar).filter(x=>!C||(x.miss<=2&&x.miss<=(x.src==='boek'?x.hv.h:x.s.parts.length-x.miss)))
   .map(x=>({...x,sc:x.sc+moment(x)+(x.src==='boek'?pasGegeten(x.name):0),groep:x.src==='boek'?groepVan((x.r.ing||[]).map(i=>i.pid)):x.s.groep})).sort((a,b)=>a.sc-b.sc);
  return spreid(L,3);
}
const nuMis=x=>x.src==='boek'?x.hv.miss.map(i=>({name:i.name,pid:i.pid})):x.s.miss.map(i=>({name:i.name,pid:i.id}));
const enLijst=a=>a.length>1?a.slice(0,-1).join(', ')+' en '+a[a.length-1]:a[0]||'';
function nuWaarom(x,F){
  const uit=[],n=x.src==='boek'?x.r.stars:ideeSter(x.name);
  if(F&&F.soort==='kracht'&&x.m.p>=20)uit.push(n0(x.m.p)+' g eiwit, goed na je '+trNaam(F.x).toLowerCase());
  else if(F&&F.soort==='duur'&&x.m.c>=40)uit.push(n0(x.m.c)+' g koolhydraten om bij te tanken');
  if(n>=4)uit.push('Jij gaf dit '+n1(n)+' sterren');
  if(haveCtx().any)uit.push(x.miss?'Nog nodig: '+enLijst(nuMis(x).map(i=>String(i.name).toLowerCase())):'Alles in huis');
  if(uit.length<2)uit.push(remaining(st.date).kcal>x.m.kcal?fitLine(x.m,st.date):'Klein en voedzaam');
  if(uit.length>1&&uit[uit.length-1]==='Klein en voedzaam'&&x.m.kcal>300)uit.pop();
  return uit;
}
function nuHTML(k,klaar){
  const F=trFocus(k);nuL=nuPicks(k,klaar);if(!nuL.length)return '';
  return '<h2 class="sec" style="margin-top:4px">Nu voor jou</h2><p class="lead">'+(F?'Afgestemd op je training ('+esc(trNaam(F.x).toLowerCase())+', '+n0(F.x.min)+' min)':'Afgestemd op wat je vandaag nog over hebt')+', je sterren en '+(haveCtx().any?'je koelkast.':'je smaak. Vul je koelkast in, dan houd ik daar ook rekening mee.')+(remaining(k).kcal<=0?' Je zit al op je doel: heb je nog honger, kies dan iets lichts.':'')+'</p>'+
   '<ul class="nu">'+nuL.map((x,i)=>'<li class="card"><button class="nuo" data-nu="'+i+'"><span class="nud c-'+esc(x.cat||'d')+'">'+dishSVG(x.name,x.cat,x.ings)+'</span><span class="nut"><b>'+esc(x.name)+'</b><small>'+n0(x.m.kcal)+' kcal · '+n0(x.m.p)+' g eiwit'+(x.min?' · '+esc(x.min)+' min':'')+'</small>'+nuWaarom(x,F).map(t=>'<span class="nuw">'+esc(t)+'</span>').join('')+'</span></button>'+(haveCtx().any&&x.miss?'<button class="btn sm" data-nushop="'+i+'">'+I.cart+'Zet op mijn lijst</button>':'')+'</li>').join('')+'</ul>'+(F?whyHTML(F.soort==='kracht'?'herstel':'koolh'):'');
}
/* ---------- Uitleg met bron (tips.js) ---------- */
const whyHTML=q=>{const w=Object.hasOwn(WAAROM,q)?WAAROM[q]:null;return w?'<details class="why"><summary>Waarom?</summary><p>'+esc(w.t)+'</p><small>Bewijs: '+w.n+'. Bron: '+(w.u?'<a target="_blank" rel="noopener noreferrer" href="'+esc(w.u)+'">'+esc(w.b)+'</a>':esc(w.b))+'</small></details>':''};
/* ---------- Tip van de dag ----------
   d = dag, id = de tip van die dag, seen = alles wat al aan de beurt was, in volgorde.
   Staat bewust niet bij de instellingen: tonen mag nooit je gegevens wijzigen, anders lijkt een leeg nieuw toestel nieuwer dan je online doelen. */
const TIPK='mijnvoeding:tip';let tipS=null;
function tipStaat(){if(!tipS){let x=null;try{x=JSON.parse(localStorage.getItem(TIPK))}catch(e){}tipS=isObj(x)?{d:x.d,id:x.id,seen:strs(x.seen)}:{seen:[]}}return tipS}
function tipSoorten(td){
  const uit=[],g=goals(),gi=addD(td,-1),t=dayTot(gi),vol=dayItems(gi).length,ci=cycInfo(td),F=trFocus(td)||trFocus(gi),dow=pk(td).getDay();
  if(F)uit.push(F.soort);if(!trVan(td).length&&trPlan(td)==='train')uit.push('plan');
  if(vol&&t.p<g.p*.75)uit.push('eiwit');if(vol&&t.vz<g.vz*.6)uit.push('vezel');if(wSum(gi)>0&&wSum(gi)<wGoal()*.6)uit.push('water');
  const ob=[1,2,3,4,5,6,7].map(i=>tot(dayItems(addD(td,-i)).filter(x=>x.slot==='o'))).filter(x=>x.kcal>0);if(ob.length>=3&&mean(ob.map(x=>x.p))<15)uit.push('ontbijt');
  if(dow===5||dow===6)uit.push('weekend');if(ci&&(ci.ph==='lut'||ci.ph==='men'))uit.push(ci.ph);
  return uit;
}
function kiesTip(td,seen){
  const K=tipSoorten(td),kan=TIPS.filter(x=>(!x[1]||K.includes(x[1]))&&(x[4]||[]).every(id=>allowed(prod(id)))),laatst=TIPS.find(x=>x[0]===seen[seen.length-1]);
  const nieuw=kan.filter(x=>!seen.includes(x[0])),beste=nieuw.filter(x=>x[1]&&!(laatst&&laatst[1]===x[1]));
  const L=beste.length?beste:nieuw.filter(x=>!x[1]).length?nieuw.filter(x=>!x[1]):nieuw;
  if(L.length)return L.slice().sort((a,b)=>hsh(a[0]+td)-hsh(b[0]+td))[0];
  return kan.slice().sort((a,b)=>seen.lastIndexOf(a[0])-seen.lastIndexOf(b[0]))[0];   /* alles gezien: de langst geleden getoonde */
}
function dagTip(anders){
  const td=today(),s=tipStaat(),seen=s.seen;let x=s.d===td&&!anders?TIPS.find(y=>y[0]===s.id):null;
  if(!x){x=kiesTip(td,seen);tipS={d:td,id:x[0],seen:[...seen.filter(y=>y!==x[0]),x[0]]};try{localStorage.setItem(TIPK,JSON.stringify(tipS))}catch(e){}}
  return x;
}
const tipHTML=()=>{const x=dagTip();return '<section class="card dtip"><h3>Tip van vandaag</h3><p>'+esc(x[2])+'</p>'+whyHTML(x[3])+'<button class="linkb" data-tipnieuw>Andere tip</button></section>'};
function viewIdeas(){
  const k=st.date,rem=remaining(k),ci=cycInfo(k),fr=Object.keys(S.fridge).filter(id=>prod(id));sugCache=[];sugCyc=false;
  const A=fr.length?fridgeIdeas(rem,ci):[],B=recipeIdeas(rem,ci),inHouse=B.filter(r=>r.miss.length<=1),N=8;
  const Aall=spreid([...A.filter(a=>st.mood!=='huis'||!a.miss.length),...(fr.length?inHouse:[]).filter(r=>(st.mood!=='huis'||!r.miss.length)&&!A.some(a=>a.name===r.name))].map(x=>x.miss.length?x:{...x,sc:x.sc-.2}),N);
  const other=st.mood==='huis'?[]:spreid(B.filter(r=>r.miss.length&&!Aall.some(a=>a.name===r.name)).map(r=>({...r,sc:r.sc+r.miss.length*.05})),N);
  const zk=Object.keys(inHuis()).map(id=>prod(id)).filter(p=>p.cat==='eiwit'||p.cat==='groente').map(p=>kort(p.id)).sort((a,b)=>hsh(a+sugN+k)-hsh(b+sugN+k)).slice(0,2).join(' ')||'snel gezond avondeten';
  let i=0;const q=goals().quiz;
  return '<section class="hero"><div class="wrap">'+isegHTML()+'<div class="dayline"><button class="icon-btn" data-nav="-1" aria-label="Vorige dag">'+I.l+'</button><h2>Waar heb je zin in?<small>'+(rem.kcal>0?'nog '+n0(rem.kcal)+' kcal over':'je zit op je doel')+' · '+esc(nice(k))+'</small></h2><button class="icon-btn" data-nav="1" aria-label="Volgende dag">'+I.r+'</button></div>'+
  '<div class="big2"><button data-want="snack" class="'+(st.want==='snack'?'sel':'')+'">Snack<small>klein tussendoortje</small></button><button data-want="maaltijd" class="'+(st.want==='maaltijd'?'sel':'')+'">Maaltijd<small>ontbijt, lunch of diner</small></button></div>'+
  '<div class="chips scroll">'+[['','Alles'],...(gDay(k).isTrain?[['voor','Voor de training'],['na','Na de training']]:[]),['zoet','Zoet'],['hartig','Hartig'],['licht','Licht en fris'],['warm','Warm'],['snel','Snel klaar'],['huis','Alles in huis'],['15','Klaar in 15 min'],['kliek','Kliekjes']].map(([v,n])=>'<button data-mood="'+v+'" class="'+(st.mood===v?'sel':'')+'">'+n+'</button>').join('')+'</div>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px"><button class="btn sm" data-fridgeopen>Mijn koelkast · '+fr.length+'</button>'+(ci?'<button class="cyc" data-cycinfo><i style="background:'+ci.P.kleur+'"></i>'+ci.P.n+'</button>':'')+'</div></div></section>'+
  '<main class="wrap">'+(q?'':'<button class="banner" data-quiz>'+I.spark+'<span>Doe de korte quiz, dan worden de ideeën persoonlijker</span>'+I.r+'</button>')+
  '<div class="ptiles"><button data-pick="swipe"><span class="pti sw"><i></i><i></i><i></i></span><b>Wat eten we?</b><small>swipe door ideeën</small></button><button data-pick="slot"><span class="pti sl">'+I.spark+'</span><b>Verras me</b><small>drie voorstellen</small></button><button data-pick="finish"><span class="pti fi">'+I.ok+'</span><b>Maak mijn dag af</b><small>precies passend</small></button><button data-pick="week"><span class="pti wk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg></span><b>Weekmenu</b><small>gooi de dobbelsteen</small></button></div>'+
  (st.mood==='kliek'?'<h2 class="sec">Kliekjes van gisteren</h2><p class="lead">Restjes opmaken: lekker en zonde om weg te gooien.</p>'+kliekHTML(k)+'</main>':'')+(st.mood==='kliek'?'':
  nuHTML(k,{A,B})+
  (()=>{const L=canMake();if(!L.length)return '';const nA=L.filter(x=>x.hv.all).length;
    return '<h2 class="sec">Nu te maken uit je receptenboek</h2><p class="lead">'+(nA?nA+(nA===1?' recept kan':' recepten kan')+' je meteen maken, zonder extra boodschappen.':'Hiervoor mis je nog maar één of twee dingen.')+'</p><div class="carousel rcar">'+L.map(x=>recCardHTML(x,x.hv)).join('')+'</div>'})()+
  '<div class="sech"><h2 class="sec">Met wat je in huis hebt</h2>'+(fr.length?'<button class="btn sm" data-sugnew aria-label="Andere ideeën tonen">'+I.spark+'Andere</button>':'')+'</div>'+
  (fr.length?(Aall.length?'<div class="carousel">'+Aall.slice(0,N).map(s=>sugCard(s,i++)).join('')+'</div>':'<div class="card empty">'+ILL.bowl+'<p>Met wat er nu in je koelkast staat, vind ik niets dat past'+(st.want||st.mood?' bij je keuze':'')+'.</p></div>'):'<div class="card empty">'+ILL.fridge+'<b>Je koelkast is nog leeg</b><p>Zet erin wat je in huis hebt, dan stel ik er gerechten mee samen.</p><div class="actions"><button class="btn pri" data-fridgeopen>Koelkast vullen</button></div></div>')+
  '<div class="sech"><h2 class="sec">Om eens te maken</h2><button class="btn sm" data-sugnew aria-label="Andere ideeën tonen">'+I.spark+'Andere</button></div><p class="lead">Wat je mist, zet je met één tik op je boodschappenlijst.</p>'+
  (other.length?'<div class="carousel">'+other.slice(0,N).map(s=>sugCard(s,i++)).join('')+'</div>':'<div class="card">Geen extra ideeën voor deze keuze.</div>')+
  '<h2 class="sec">Zoek op het internet</h2><p class="lead">Zie je iets lekkers? Kopieer de link en plak hem bij Recepten. Dan staat het in jouw boek.</p><div class="weblinks">'+[['Dagelijkse Kost','dagelijksekost.vrt.be'],['Libelle Lekker','libelle-lekker.be'],['Allerhande','ah.be/allerhande'],['Overal','']].map(([n,h])=>'<a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+esc(zoekWeb((h?'site:'+h+' ':'')+'recept '+zk))+'">'+I.link+n+'</a>').join('')+'</div><p class="note">Zoekt nu op: '+esc(zk)+'.</p>'+
  '<p class="note">Hoeveelheden zijn afgerond op hele sneden, stuks of 5 gram. Voedingswaarden zijn gemiddelden.</p></main>');
}
function addSug(ix){
  const s=sugCache[ix];if(!s)return;
  sheet('Toevoegen','<p style="margin-top:0"><b>'+esc(s.name)+'</b></p><ul class="note">'+s.parts.map(p=>'<li>'+esc(p.name)+' – '+esc(p.amt)+'</li>').join('')+'</ul>'+momentSel('slotSel',st.want==='snack'?'t':st.ks)+'<div class="actions"><button class="btn pri" id="ok">Zet op '+esc(nice(st.date))+'</button><button class="btn" id="sedit">Eerst aanpassen</button><button class="btn" id="asmeal">Opslaan als maaltijd</button></div>');
  $('#sedit').onclick=()=>{const slot=$('#slotSel').value;st.ks=slot;openMealAmount(null,null,{name:s.name,items:s.parts.map(({tags,...x})=>x),slot,date:st.date})};
  const go=asMeal=>{const slot=$('#slotSel').value;st.ks=slot;const parts=s.parts.map(({tags,...x})=>x);const it={id:uid(),name:s.name,amt:s.parts.length+' producten',x:1,parts,slot,kcal:s.m.kcal,p:s.m.p,c:s.m.c,f:s.m.f,vz:s.m.vz};
    if(asMeal){const mid='m'+uid();put('meals',mid,{name:s.name,items:parts});it.mid=mid}
    setDay(st.date,[...dayItems(st.date),it]);buzz();closeSheet();toast('Toegevoegd aan '+nice(st.date),'Bekijk dag',()=>{st.tab='dag';render()})};
  $('#ok').onclick=()=>go(false);$('#asmeal').onclick=()=>go(true);
}
function openFridge(q0){
  const n=Object.keys(S.fridge).filter(id=>prod(id)).length;
  sheet('Mijn koelkast','<input type="search" id="kq" placeholder="Zoek in je koelkast, of iets nieuws…" aria-label="Zoek in je koelkast" value="'+esc(q0||'')+'">'+
   '<div class="tools"><button class="btn pri" id="fAdd">'+I.plus+'Toevoegen</button><button class="btn acc" id="fScan">'+I.scan+'Barcode</button><button class="btn breed" data-knew>'+I.plus+'Nieuw product</button></div>'+(n?'':'<div class="actions"><button class="btn" id="fBasic">Vul met basisproducten</button></div>')+'<ul class="list" id="kl"></ul>',n+(n===1?' product':' producten'));
  const uit=p=>'<li><button class="row" data-ked="'+esc(p.id)+'" aria-label="'+esc(p.name)+' wijzigen">'+esc(p.name)+'<small>'+esc([brandOf(p),'tik om te wijzigen'].filter(Boolean).join(' · '))+'</small></button><button class="fr" data-unf="'+esc(p.id)+'" aria-label="'+esc(p.name)+' uit koelkast halen">Eruit</button></li>',
    erin=p=>'<li><span class="t">'+esc(p.name)+'<small>'+esc(brandOf(p))+'</small></span><button class="fr" data-inf="'+esc(p.id)+'" aria-label="'+esc(p.name)+' in koelkast zetten">Erin</button></li>';
  const fill=()=>{const q=$('#kq').value.trim(),fr=Object.keys(S.fridge).map(prod).filter(Boolean),sub=$('#sh .sh-h small');if(sub)sub.textContent=fr.length+(fr.length===1?' product':' producten');
    if(!q){$('#kl').innerHTML=fr.length?byCat(fr,uit):'<li class="leeg"><span class="t">Nog leeg<small>Zoek hierboven wat je in huis hebt.</small></span></li>';return}
    const H=zoekProd(q,p=>S.fridge[p.id]),N=zoekProd(q,p=>!S.fridge[p.id]).slice(0,25);
    $('#kl').innerHTML=(H.length?'<li class="grp">In je koelkast</li>'+H.map(uit).join(''):'')+(N.length?'<li class="grp">Nog niet in je koelkast</li>'+N.map(erin).join(''):'')+(H.length||N.length?'':'<li class="leeg"><span class="t">Niets gevonden voor "'+esc(q)+'"</span><button class="fr" data-knew>Zelf aanmaken</button></li>')};
  fill();$('#kq').addEventListener('input',fill);
  const erbij=pid=>{put('fridge',pid,{at:Date.now()});const p=prod(pid)||{};openFridge();toast(p.name+' in je koelkast','Wijzigen',()=>openProductForm(pid,()=>openFridge()))};
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.unf){const id=d.unf,o=S.fridge[id],p=prod(id);del('fridge',id);fill();toast(p.name+' uit je koelkast','Ongedaan maken',()=>{put('fridge',id,o);if($('#kl'))fill()});return}
    if(d.inf){put('fridge',d.inf,{at:Date.now()});fill();toast((prod(d.inf)||{}).name+' in je koelkast');return}
    if(d.ked){const q=$('#kq').value,y=$('#sh').scrollTop;openProductForm(d.ked,()=>{openFridge(q);$('#sh').scrollTop=y});return}
    if('knew' in d)openProductForm(null,erbij,{name:$('#kq').value.trim()})};
  $('#fAdd').onclick=()=>openPicker('Wat heb je in huis?',pid=>{if(S.fridge[pid])del('fridge',pid);else put('fridge',pid,{at:Date.now()})},pid=>!!S.fridge[pid],{q:$('#kq').value.trim()});
  $('#fScan').onclick=()=>openScan(erbij);
  const fb=$('#fBasic');if(fb)fb.onclick=()=>{['kwark','ei','banaan','appel','framboos','pinda','kip','brood','tomaat','komkommer','kaas','havermout','melk','broccoli','rijst','pastawit','tomblok','kookroom','sojasaus','hummus','paprika','champignon','ui'].forEach(id=>put('fridge',id,{at:Date.now()}));openFridge()};
}

/* ---------- Boodschappenlijst (per week) ---------- */
function shopWeekCheck(){
  const cm=monday(today()),g=goals();if(g.shopWeek===cm)return;
  const its=Object.entries(S.shop);if(its.length){its.forEach(([id,x])=>{if(x.done&&!x.rep)del('shop',id);else if(x.rep&&x.done)put('shop',id,{...x,done:false})})}
  saveSet({shopWeek:cm});
}
const naarLijst=pid=>{const p=prod(pid);shopAdd({text:p.name+(p.brand?' ('+p.brand+')':''),pid});toast(p.name+' op je lijst')};
function shopAdd(o){const text=String(o.text||'').trim();if(!text)return;
  const ex=Object.entries(S.shop).find(([,x])=>!x.done&&x.text.toLowerCase()===text.toLowerCase());
  if(ex){put('shop',ex[0],{...ex[1],q:(ex[1].q||1)+(o.q||1)});return}
  const p=o.pid?prod(o.pid):null;put('shop','s'+uid(),{text,pid:o.pid||'',cat:o.cat||(p?p.cat:'overig'),q:o.q||1,rep:!!o.rep,note:o.note||'',src:o.src||'',done:false,at:Date.now()})}
/* afgevinkt = in huis: komt in je koelkast (tot je het zelf weghaalt) */
function shopToFridge(id,x,done){
  if(!shopFr())return;
  if(done){const p=x.pid?prod(x.pid):findProd(String(x.text).replace(/\(.*?\)/g,'').replace(/^\d+\s*(x|stuks?)?\s*/i,'').toLowerCase());
    if(p&&!S.fridge[p.id])put('fridge',p.id,{at:Date.now(),sid:id})}
  else{const k=Object.keys(S.fridge).find(k=>S.fridge[k].sid===id);if(k)del('fridge',k)}
}
function viewShop(){
  shopWeekCheck();
  const its=Object.entries(S.shop),open=its.filter(([,x])=>!x.done),done=its.filter(([,x])=>x.done);
  const groups={};open.forEach(e=>{(groups[e[1].cat||'overig']=groups[e[1].cat||'overig']||[]).push(e)});
  const row=([id,x])=>'<li class="'+(x.done?'done':'')+'"><button class="ckb" data-shop="'+esc(id)+'" aria-label="'+esc(x.text)+(x.done?' niet afgevinkt':' afvinken')+'">'+ck(x.done)+'</button><span class="t">'+esc(x.text)+(x.note?'<small>'+esc(x.note)+'</small>':'')+'</span>'+
    (x.done?'':'<span class="stepper"><button data-sq="'+esc(id)+'" data-d="-1" aria-label="Minder">−</button><b>'+esc(x.q||1)+'</b><button data-sq="'+esc(id)+'" data-d="1" aria-label="Meer">+</button></span>')+
    '<button class="rep'+(x.rep?' on':'')+'" data-srep="'+esc(id)+'" aria-label="Elke week herhalen" aria-pressed="'+!!x.rep+'">'+I.rep+'</button><button class="icon-btn" data-shopdel="'+esc(id)+'" aria-label="'+esc(x.text)+' verwijderen" style="color:var(--mut);width:36px">'+I.x+'</button></li>';
  return '<section class="hero"><div class="wrap"><div class="datebar"><h2>Boodschappen<small>Week van '+esc(nice(monday(today())))+' · '+(open.length?open.length+' nog te halen':its.length?'alles in je kar':'nog leeg')+'</small></h2></div>'+(its.length&&done.length?'<div class="shprog" role="progressbar" aria-label="In je kar" aria-valuemin="0" aria-valuemax="'+its.length+'" aria-valuenow="'+done.length+'"><i style="--fill:'+Math.round(done.length/its.length*100)+'"></i><span>'+done.length+' van '+its.length+' in je kar</span></div>':'')+
   '<form id="shopf" style="display:flex;gap:8px"><input type="text" id="shopin" placeholder="bv. melk, brood, appels…" aria-label="Nieuw item" autocomplete="off"><button class="btn pri" aria-label="Toevoegen" style="width:52px;padding:0">'+I.plus+'</button></form>'+
   '<div class="chips scroll" style="margin-top:12px"><button data-shoppick>'+I.plus.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-2px"')+' Uit producten</button><button data-shopscan>Barcode</button><button data-shoplbl>Foto etiket</button><button data-shopmeal>Gerecht kiezen</button></div></div></section>'+
  '<main class="wrap">'+(its.length?'<label class="swl shfr"><input type="checkbox" id="shopFr"'+(shopFr()?' checked':'')+'><span>Afgevinkt komt in mijn koelkast<small>Zo toont Ideeën voor nu wat je meteen kan maken.</small></span></label>':'')+(()=>{const g={};its.forEach(([,x])=>{if(!x.src)return;const o=g[x.src]||(g[x.src]={n:0,d:0,pl:''});o.n++;if(x.done)o.d++;if(x.pl)o.pl=x.pl});
    const rows=Object.entries(g).map(([src,o])=>{const inf=srcInfo(src);return inf?'<li><span class="t"><b>'+esc(inf.name)+'</b><small>'+o.d+' van '+o.n+' in je kar'+(o.pl?' · gepland voor '+esc(o.pl===today()?'vandaag':o.pl===addD(today(),1)?'morgen':nice(o.pl)):'')+'</small></span><button class="fr'+(o.pl?' on':'')+'" data-shopday="'+esc(src)+'">'+(o.pl?I.ok+'Gepland':'Op mijn dag')+'</button></li>':''}).join('');
    return rows?'<h2 class="sec" style="margin-top:0">Ingepland</h2><div class="card" style="padding:4px 12px;margin-bottom:16px"><ul class="list plan">'+rows+'</ul></div>':''})()+(its.length?'<p class="note" style="margin-top:0">Tik op '+I.rep.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-3px"')+' om een product elke week automatisch op je lijst te zetten. Op maandag start een nieuwe lijst: afgevinkte items verdwijnen, herhalingen komen terug.</p>'+
   (open.length?'<div class="card" style="padding:4px 12px"><ul class="list">'+CATS.filter(([c])=>groups[c]).map(([c,n])=>'<li class="sub">'+n+'</li>'+groups[c].sort((a,b)=>a[1].text.localeCompare(b[1].text)).map(row).join('')).join('')+'</ul></div>':'<div class="card empty" style="padding:16px">'+ILL.bag+'<b>Alles gehaald!</b><p>Je bent klaar voor de week. Fijn gedaan.</p></div>')+
   (done.length?'<h2 class="sec" style="font-size:var(--t-l);color:var(--mut)">In je kar ('+done.length+')</h2><div class="card" style="padding:4px 12px"><ul class="list">'+done.map(row).join('')+'</ul></div><div class="actions"><button class="btn" data-shopclear>Afgevinkte weghalen</button>'+(!shopFr()&&done.some(([,x])=>x.pid)?'<button class="btn" data-shopfridge>Afgevinkte in koelkast zetten</button>':'')+'</div>':''):
   '<div class="card empty">'+ILL.bag+'<b>Je lijst voor deze week is leeg</b><p>Typ wat je nodig hebt, scan een barcode, of zet een gerecht dat je wilt proberen erop: dan komen alle ingrediënten op je lijst.</p><div class="eacts"><button class="btn pri" data-gotab="ideeen">'+I.book+'Kies een recept</button></div></div>')+'</main>';
}
function openShopMeal(){
  const ms=Object.entries(S.meals);
  const rs=Object.entries(S.recipes).sort((a,b)=>a[1].name.localeCompare(b[1].name));
  sheet('Gerecht op je lijst','<p class="note" style="margin-top:0">Kies een recept of eigen maaltijd. Alle ingrediënten komen op je lijst; wat al in je koelkast staat, laat ik weg.</p>'+
   (rs.length?'<h3 style="margin:12px 0 0;font-size:var(--t-l)">Mijn receptenboek</h3><ul class="list">'+rs.map(([id,r])=>'<li><span class="t">'+esc(r.name)+'<small>'+(+r.por||1)+((+r.por||1)===1?' portie':' porties')+'</small></span><button class="fr" data-shrr="'+esc(id)+'">Op mijn lijst</button></li>').join('')+'</ul>':'')+
   '<h3 style="margin:12px 0 0;font-size:var(--t-l)">Recepten om te proberen</h3><ul class="list">'+RECIPES.filter(r=>r.ing.every(([id])=>allowed(prod(id)))).map(r=>'<li><span class="t">'+esc(r.name)+'<small>'+r.ing.map(([id])=>prod(id).name).join(', ')+'</small></span><button class="fr" data-shr="'+esc(r.name)+'">Op mijn lijst</button></li>').join('')+'</ul>'+
   (ms.length?'<h3 style="margin:16px 0 0;font-size:var(--t-l)">Mijn maaltijden</h3><ul class="list">'+ms.map(([id,m])=>'<li><span class="t">'+esc(m.name)+'<small>'+m.items.map(i=>esc(i.name)).join(', ')+'</small></span><button class="fr" data-shm="'+esc(id)+'">Op mijn lijst</button></li>').join('')+'</ul>':''));
  $('#sh').onclick=e=>{const a=e.target.closest('[data-shr]'),b=e.target.closest('[data-shm]'),c=e.target.closest('[data-shrr]');
    if(c){shopRecipe(c.dataset.shrr,+S.recipes[c.dataset.shrr].por||1);c.textContent='Toegevoegd';c.classList.add('on');return}
    if(a){const r=RECIPES.find(x=>x.name===a.dataset.shr);let n=0;r.ing.forEach(([id])=>{if(!S.fridge[id]){shopAdd({text:prod(id).name,pid:id,note:r.name,src:'b:'+r.name});n++}});a.textContent=n?'Toegevoegd':'Alles in huis';a.classList.add('on')}
    if(b){const m=S.meals[b.dataset.shm];let n=0;m.items.forEach(i=>{if(!(i.pid&&S.fridge[i.pid])){shopAdd({text:i.name+(i.brand?' ('+i.brand+')':''),pid:i.pid,note:m.name,src:'m:'+b.dataset.shm});n++}});b.textContent=n?'Toegevoegd':'Alles in huis';b.classList.add('on')}};
}

/* ---------- MEER ---------- */
const APPV=63;
function viewMore(){
  const seg=st.mseg;let body='';
  if(seg==='maaltijden'){const ms=Object.entries(S.meals).sort((a,b)=>a[1].name.localeCompare(b[1].name));
    body='<p class="lead">Producten die je vaak samen eet, in één keer toevoegen. Tip: houd items op een dag ingedrukt en kies "Opslaan als maaltijd".</p><div class="actions" style="padding-top:0"><button class="btn pri" data-newmeal>'+I.plus+'Nieuwe maaltijd</button></div>'+
    (ms.length?'<div class="card" style="padding:0 12px"><ul class="list">'+ms.map(([id,m])=>{const t=tot(m.items);return '<li><button class="row" data-editmeal="'+esc(id)+'"><b>'+esc(m.name)+'</b><small>'+m.items.map(i=>esc(i.name)).join(', ')+'</small><small>'+n0(t.kcal)+' kcal '+macLine(t)+'</small></button><button class="fr" data-usemeal="'+esc(id)+'">Op mijn dag</button></li>'}).join('')+'</ul></div>':'<div class="card"><b>Nog geen eigen maaltijden.</b><p class="note" style="margin:4px 0 0">Bijvoorbeeld je vaste ontbijt: havermout, melk en frambozen.</p></div>');
  }else if(seg==='producten'){
    const q=(st.pq||'').toLowerCase(),ps=prods().filter(p=>!q||(p.name+' '+(p.brand||'')).toLowerCase().includes(q));
    body='<p class="lead">Tik op een product om de naam, het merk, de categorie, de waarden per 100 g of de portie te wijzigen.</p><div style="display:flex;gap:8px"><input type="search" id="pq" style="min-width:0;flex:1" placeholder="Zoek product of merk…" value="'+esc(st.pq||'')+'" aria-label="Zoek product"><button class="btn pri" data-newprod style="flex:none;padding-inline:16px">'+I.plus+'Nieuw product</button></div>'+
     '<ul class="list'+(scrollY<200?' lang':'')+'" style="margin-top:4px">'+byCat(ps,p=>'<li><button class="row" data-editprod="'+esc(p.id)+'"><b>'+esc(p.name)+'</b><small>'+esc(brandOf(p))+(p.edited?' · aangepast':'')+'</small><small>Per 100 g: '+n0(p.kcal)+' kcal '+macLine(p)+'</small></button><button class="fr'+(S.fridge[p.id]?' on':'')+'" data-tf2="'+esc(p.id)+'">'+(S.fridge[p.id]?'In koelkast':'Naar koelkast')+'</button></li>')+'</ul>';
  }else{
    const c=Sync.cfg,q=goals().quiz;
    body='<div class="revlist setgrp"><button data-goals><span><b>Mijn doelen</b><small>'+esc((DOELEN.find(d=>d[0]===goals().doel)||[])[1])+' · '+n0(goals().kcal)+' kcal · '+goals().pp+'/'+goals().pc+'/'+goals().pf+'%</small></span>'+I.r+'</button>'+
     '<button data-quiz><span><b>Quiz: mijn eetgewoontes</b><small>'+(q?'Ingevuld · tik om te bekijken of opnieuw te doen':'Nog niet ingevuld · 2 minuten')+'</small></span>'+I.r+'</button>'+
     '<button data-haptic><span><b>Zacht trillen</b><small>'+(goals().haptic===false?'Uit':'Aan')+' · een klein tikje bij afvinken en vieringen</small></span>'+I.r+'</button>'+
     '<button data-cycset><span><b>Mijn cyclus</b><small>'+(goals().cyc.on?'Aan':'Uit')+'</small></span>'+I.r+'</button>'+
     '<button data-recurlist><span><b>Vaste items</b><small>'+(recurList().length?nItems(recurList().length)+' komen vanzelf terug':'Nog geen · kies "Elke dag" bij een product')+'</small></span>'+I.r+'</button></div>'+
     '<div class="card" style="margin-top:8px"><h3 style="margin:0 0 4px">Back-up</h3><p class="note" style="margin:0 0 8px">'+bkStatus()+'</p><div class="mlist">'+
     '<button id="bkdown"><span class="ico">'+I.dl+'</span><span class="tx">Back-up maken<small>Alles in één bestand, om later terug te zetten'+(nFotos()?', met de foto\'s van je recepten':'')+'</small></span></button>'+
     (nFotos()?'<button id="bklite"><span class="ico">'+I.dl+'</span><span class="tx">Back-up zonder foto\'s<small>Kleiner bestand. Alles gaat mee, behalve de '+nFotos()+' receptfoto\'s</small></span></button>':'')+
     '<button id="bkxls"><span class="ico">'+I.table+'</span><span class="tx">Exporteren naar Excel<small>Je voedingsdagboek, dagtotalen en metingen</small></span></button>'+
     '<label class="mlb filebtn"><span class="ico">'+I.up+'</span><span class="tx">Back-up terugzetten<small>Eerst zie je wat erin zit</small></span><input type="file" id="bkup" accept="application/json,.json"></label>'+
     (Voor.er?'<button id="bkundo"><span class="ico">'+I.rep+'</span><span class="tx">Toestand van vóór het terugzetten<small>Zet terug wat er stond voor je laatste import</small></span></button>':'')+'</div></div>'+
     '<div class="card"><h3 style="margin:0 0 8px">Synchroniseren tussen telefoon en computer</h3>'+
     (!c?'<p style="margin:0 0 8px">Nu staat alles alleen op dit toestel. Koppel een gratis Supabase-project om overal dezelfde gegevens te zien. Gebruik je de app maar op één toestel? Dan heb je dit niet nodig.</p>'+syncUitleg()+'<label class="f" for="sburl">Project URL</label><input type="url" id="sburl" placeholder="https://xxxx.supabase.co" spellcheck="false" autocapitalize="off" autocomplete="off" inputmode="url" autocomplete="off"><label class="f" for="sbkey">Publieke sleutel (anon / publishable key)</label><input type="text" id="sbkey" autocomplete="off"><div class="actions"><button class="btn pri" id="sbconnect">Koppelen</button></div>'
     :!Sync.user?'<p style="margin:0 0 8px">Gekoppeld aan <b>'+esc(c.url.replace('https://',''))+'</b>. Log in met hetzelfde e-mailadres en wachtwoord op al je toestellen.</p><label class="f" for="sbem">E-mailadres</label><input type="email" id="sbem" autocomplete="email"><label class="f" for="sbpw">Wachtwoord</label><input type="password" id="sbpw" autocomplete="current-password"><div class="actions"><button class="btn pri" id="sbin">Inloggen</button><button class="btn" id="sbup">Account aanmaken</button><button class="btn" id="sbforget">Ontkoppelen</button></div><p class="note" id="sbmsg"></p>'
     :Sync.ander?'<p style="margin:0 0 8px">Je bent ingelogd als <b>'+esc(Sync.user.email||'')+'</b>, maar op dit toestel staan gegevens van een ander account. Ik meng niets zonder dat jij het zegt.</p><div class="mlist"><button id="sbwis"><span class="tx">Dit toestel leegmaken en mijn gegevens ophalen<small>Wat hier staat, verdwijnt van dit toestel</small></span></button><button id="sbmee"><span class="tx">Dit zijn ook mijn gegevens: meenemen<small>Alles van dit toestel gaat naar dit account</small></span></button><button id="sbout"><span class="tx">Uitloggen<small>Er verandert niets</small></span></button></div>'
     :'<p style="margin:0">Ingelogd als <b>'+esc(Sync.user.email||'')+'</b>. '+(Sync.err?esc(Sync.err):Sync.last?'Laatst gesynchroniseerd om '+Sync.last.toLocaleTimeString('nl-BE',{hour:'2-digit',minute:'2-digit'})+'.':'')+'</p><div class="actions"><button class="btn pri" id="sbnow">Nu synchroniseren</button><button class="btn" id="sbout">Uitloggen</button><button class="btn danger" id="sbuitwis">Uitloggen en toestel leegmaken</button></div><p class="note" style="margin:8px 0 0">Na gewoon uitloggen blijven je gegevens op dit toestel staan. Gebruik je een toestel samen met iemand, kies dan leegmaken.</p>')+
     (c?sqlBlok('Code voor de databank','Vraagt de app om de code opnieuw uit te voeren? Kopieer ze hier. Je gegevens blijven staan.'):'')+
     '</div>'+
     '<div class="card"><h3 style="margin:0 0 8px">Installeren als app</h3><p style="margin:0">iPhone: open in Safari, tik op Delen en kies "Zet op beginscherm". Android: tik in Chrome op ⋮ en kies "App installeren".</p></div>'+
     '<p class="note" style="margin-top:16px">Productgegevens van scans komen van Open Food Facts (openfoodfacts.org, België), een open database van vrijwilligers. Controleer de waarden met de verpakking.</p>';
  }
  return '<main class="wrap"><h2 class="sec" style="margin-top:4px">Meer</h2><div class="seg">'+[['instellingen','Instellingen'],['maaltijden','Mijn maaltijden'],['producten','Producten']].map(([v,n])=>'<button data-mseg="'+v+'" class="'+(seg===v?'sel':'')+'">'+n+'</button>').join('')+'</div>'+body+'<p class="note" style="text-align:center;margin:16px 0 0">Versie '+APPV+'</p></main>';
}
/* de databankcode, met kopieerknop */
const sqlBlok=(titel,uitleg)=>'<details class="sqlb"><summary class="linkb">'+titel+'</summary>'+(uitleg?'<p class="note">'+uitleg+'</p>':'')+'<div class="actions"><button class="btn" data-copysql>Kopieer de code</button></div><pre class="sql" tabindex="0" aria-label="SQL-code">'+esc(SQL)+'</pre></details>';
function syncUitleg(){return '<details class="sqlb"><summary class="linkb">Stap voor stap: zo zet je het klaar</summary><ol class="syncst">'+
  ['Maak een gratis account op <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer">supabase.com</a> en kies <b>New project</b>. Neem als regio iets in Europa.',
   'Open links <b>SQL Editor</b>, plak de code hieronder en klik op <b>Run</b>. Onderaan hoort te staan: <i>Klaar. Alles staat goed</i>.'+sqlBlok('Toon de code'),
   'Ga naar <b>Authentication → URL Configuration</b> en zet dit adres bij <b>Site URL</b>:<code>'+esc(location.origin+location.pathname)+'</code>',
   'Klik bovenaan op <b>Connect</b>, of ga naar <b>Settings → API Keys</b>. Kopieer de <b>Project URL</b> en de <b>publishable key</b> (of anon). Neem nooit de secret key.',
   'Plak ze hieronder, tik op <b>Koppelen</b> en maak een account. Bevestig de mail die je krijgt.',
   'Zet daarna in Supabase bij <b>Authentication → Sign In / Providers</b> de schakelaar <b>Allow new users to sign up</b> uit. Zo kan niemand anders een account maken.',
   'Doe stap 5 ook op je andere toestel, maar kies daar <b>Inloggen</b>.'].map(x=>'<li>'+x+'</li>').join('')+'</ol></details>'}
function bindMore(){
  const pq=$('#pq');if(pq)pq.addEventListener('input',e=>{st.pq=e.target.value;const pos=e.target.selectionStart;render();const n=$('#pq');n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}});
  const b=(id,f)=>{const el=$(id);if(el)el.onclick=f};
  b('#sbconnect',async()=>{const u=$('#sburl').value,k=$('#sbkey').value;if(!projectURL(u)){toast('De Project URL klopt niet. Ze begint met https://');return}
    const sf=sleutelFout(k);if(sf){if(sf==='geheim')$('#sbkey').value='';toast(sf==='geheim'?'Dit is een geheime sleutel. Die mag nooit in een app. Neem de publieke sleutel (anon of publishable).':'Deze sleutel klopt niet. Kopieer de publieke sleutel (anon of publishable) helemaal.');return}await Sync.connect(u,k);render()});
  document.querySelectorAll('[data-copysql]').forEach(el=>el.onclick=async()=>{try{await navigator.clipboard.writeText(SQL);toast('Code gekopieerd')}catch(e){toast('Kopiëren lukte niet: selecteer de code zelf')}});
  const msg=t=>{const m=$('#sbmsg');if(m){m.textContent=t;m.classList.toggle('laadt',t.endsWith('…'))}};
  const mailOk=()=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#sbem').value.trim());
  b('#sbin',async()=>{try{msg('Inloggen…');if(!mailOk()||!$('#sbpw').value){msg('Vul je e-mailadres en wachtwoord in.');return}await Sync.signIn($('#sbem').value.trim(),$('#sbpw').value);render()}catch(e){msg('Inloggen lukte niet: '+nlErr(e)+'.')}});
  b('#sbup',async()=>{const pw=$('#sbpw').value;if(!mailOk()){msg('Dat e-mailadres klopt niet.');return}if(pw.length<8){msg('Kies een wachtwoord van minstens 8 tekens.');return}try{msg('Account aanmaken…');const d=await Sync.signUp($('#sbem').value.trim(),pw);msg(d.session?'Account gemaakt en ingelogd.':'Account gemaakt. Open de bevestigingsmail en klik op de link; log daarna hier in.');render()}catch(e){msg('Dat lukte niet: '+nlErr(e)+'.')}});
  b('#sbforget',()=>{Sync.forget();render();toast('Ontkoppeld. Je gegevens blijven op dit toestel.')});
  b('#sbnow',async()=>{await Sync.now();render();toast(Sync.err||'Gesynchroniseerd')});
  b('#sbout',async()=>{await Sync.signOut();render()});
  b('#sbmee',async()=>{await Sync.meenemen();render();toast(Sync.err||'Meegenomen en gesynchroniseerd')});
  const zeker=(knop,f)=>b(knop,async()=>{const el=$(knop);if(!el.dataset.zeker){el.dataset.zeker=1;const t=el.querySelector('small')||el;t.textContent='Zeker? Tik nog eens om te wissen';return}el.disabled=true;await f()});
  zeker('#sbwis',()=>wisToestel(false).catch(()=>toast('Wissen lukte niet. Sluit andere vensters van de app en probeer opnieuw.')));
  zeker('#sbuitwis',async()=>{await Sync.now();if(Sync.err||queue.length){toast('Nog niet alles staat online. Ik wis niets. Probeer opnieuw met internet.');render();return}
    await Sync.signOut();await wisToestel(true).catch(()=>toast('Wissen lukte niet. Sluit andere vensters van de app en probeer opnieuw.'))});
  b('#bkdown',()=>doBackup());b('#bklite',()=>doBackup(true));b('#bkxls',openExport);
  b('#bkundo',async()=>{try{const x=await Voor.get();restoreSnap(x.S);await allesBewaard();await Voor.clear();render()}catch(e){toast('Terugzetten lukte niet. Je gegevens van nu zijn onveranderd.')}});
  const up=$('#bkup');if(up)up.onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{openImport(await wacht('Back-up nakijken…',readBackup(f)))}catch(x){toast('Dit is geen back-up van Mijn voeding. Er is niets veranderd.')}};
}

/* alles van dit toestel wissen (bv. een gedeelde computer). metKoppeling: ook je login en koppeling weg */
async function wisToestel(metKoppeling){
  geladen=false;clearTimeout(saveT);saveT=null;vuil.clear();clearTimeout(Sync.t);try{await bezig}catch(e){}
  if(opslag==='idb')await dbTx(['docs','meta'],'readwrite',t=>{t.objectStore('docs').clear();t.objectStore('meta').clear()});
  await fotoTx('readwrite',s=>s.clear()).catch(()=>{});
  const cfg=metKoppeling?null:Sync.cfg;Object.keys(localStorage).filter(k=>k.startsWith('mijnvoeding:')&&(metKoppeling||k!=='mijnvoeding:auth')).forEach(k=>localStorage.removeItem(k));
  localStorage.setItem(LM,String(Date.now()));if(cfg)localStorage.setItem(LC,JSON.stringify({...cfg,seq:null,pulled:null}));
  if(kanaal)kanaal.postMessage('gewist');location.reload();
}

/* ---------- Back-up en export ---------- */
const LBK='mijnvoeding:lastbk';
const lastBk=()=>+(localStorage.getItem(LBK)||0);
const agoTxt=ms=>{const d=Math.floor((Date.now()-ms)/864e5);return d<=0?'vandaag':d===1?'gisteren':d+' dagen geleden'};
function bkDue(){
  if(Sync.user)return false;const ks=Object.keys(S.days).filter(k=>dayItems(k).length).sort();if(!ks.length)return false;
  const lb=lastBk();return lb?Date.now()-lb>14*864e5:diffD(today(),ks[0])>=14;
}
function bkStatus(){
  const lb=lastBk();
  return (Sync.user?'Je gegevens worden ook online bewaard via synchronisatie. Een back-up is extra zekerheid. ':'Je gegevens staan alleen op dit toestel. ')+(lb?'Laatste back-up: <b>'+agoTxt(lb)+'</b>.':'<b>Je hebt nog geen back-up gemaakt.</b>');
}
/* delen (Android: naar Drive, Gmail…) als dat kan, anders downloaden */
async function shareOrDownload(files,title){
  const fs=files.map(f=>new File([f.text],f.name,{type:f.type}));
  if(files[0].type!=='application/json'&&navigator.canShare&&navigator.canShare({files:fs})){
    try{await navigator.share({files:fs,title});return 'shared'}catch(e){if(e&&e.name==='AbortError')return false}}
  fs.forEach((f,i)=>setTimeout(()=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},i*400));
  return 'download';
}
const nFotos=()=>Object.values(S.recipes).filter(r=>r&&r.photo).length;
async function backupJSON(noFotos){
  const j={app:'mijn-voeding',versie:4,datum:new Date().toISOString(),S,M};
  if(!noFotos)try{const keys=(await fotoTx('readonly',x=>x.getAllKeys()))||[],live=keys.filter(k=>S.recipes[k]&&S.recipes[k].photo);if(live.length){j.fotos={};for(const k of live){const b=await fotoGet(k);if(b)j.fotos[k]=await blobToData(b)}}}catch(e){}
  return JSON.stringify(j);
}
async function doBackup(noFotos){noFotos=noFotos===true;
  const r=await shareOrDownload([{name:'mijn-voeding-backup-'+today()+(noFotos?'-zonder-fotos':'')+'.json',text:await wacht('Back-up maken…',backupJSON(noFotos)),type:'application/json'}],'Back-up Mijn voeding');
  if(!r)return;try{localStorage.setItem(LBK,String(Date.now()))}catch(e){}
  toast('Back-up gemaakt. Kijk even of het bestand bij Downloads staat.');render();
}
/* CSV voor Excel: puntkomma's en een decimale komma, zoals Excel in België verwacht */
const cnum=x=>String(Math.round((+x||0)*10)/10).replace('.',',');
/* tekst die met = + - of @ begint, zou Excel als formule uitvoeren */
const cq=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v)&&!/^-?[\d.,]+$/.test(v))v="'"+v;return /[;"\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const csv=rows=>'\ufeff'+rows.map(r=>r.map(cq).join(';')).join('\r\n');
function exportFiles(from,parts){
  const g=goals(),tag=today(),ks=Object.keys(S.days).filter(k=>k>=from&&(dayItems(k).length||wSum(k)||trVan(k).length)).sort(),so=s=>SLOTS.findIndex(x=>x[0]===s),files=[];
  if(parts.items)files.push({name:'voeding-per-product-'+tag+'.csv',type:'text/csv',text:csv([['Datum','Dag','Moment','Product','Merk','Hoeveelheid','Gram','kcal','Eiwit (g)','Koolhydraten (g)','Vet (g)','Vezels (g)'],
    ...ks.flatMap(k=>dayItems(k).slice().sort((a,b)=>so(a.slot)-so(b.slot)).map(i=>[k,DAYL[pk(k).getDay()],slotName(i.slot),i.name,i.brand||'',i.amt||'',i.g?cnum(i.g):'',cnum(i.kcal),cnum(i.p),cnum(i.c),cnum(i.f),cnum(i.vz)]))])});
  if(parts.days)files.push({name:'voeding-dagtotalen-'+tag+'.csv',type:'text/csv',text:csv([['Datum','Dag','kcal','Doel kcal','Verschil','Eiwit (g)','Koolhydraten (g)','Vet (g)','Vezels (g)','Water (ml)','Binnen doel','Eiwit gehaald','Training','Training (min)','Extra kcal'],
    ...ks.map(k=>{const t=dayTot(k);const gk=gDay(k).kcal;return [k,DAYL[pk(k).getDay()],cnum(t.kcal),gk,cnum(t.kcal-gk),cnum(t.p),cnum(t.c),cnum(t.f),cnum(t.vz),wSum(k)||'',hitG('kcal',t.kcal,gk)?'ja':'nee',hitG('p',t.p,g.p)?'ja':'nee',trVan(k).map(x=>trNaam(x)+' ('+trInt(x)+(x.kcal?', '+n0(x.kcal)+' kcal':'')+')'+(x.note?': '+x.note:'')).join(' + '),trMin(k)||'',extraVan(k)||'']})])});
  if(parts.body){const bk=Object.keys(S.body).filter(d=>d>=from).sort();if(bk.length)files.push({name:'metingen-'+tag+'.csv',type:'text/csv',text:csv([['Datum',...MEASURES.map(m=>m[1]+' ('+m[2]+')')],...bk.map(d=>[d,...MEASURES.map(([m])=>S.body[d][m]!=null&&S.body[d][m]!==''?cnum(S.body[d][m]):'')])])})}
  return files;
}
function openExport(){
  const ex={per:'30',items:true,days:true,body:true};
  const draw=()=>{
    const from=ex.per==='all'?'0000':addD(today(),-(+ex.per)+1),n=Object.keys(S.days).filter(k=>k>=from&&dayItems(k).length).length;
    const opt=(k,t,s)=>'<button data-exo="'+k+'" class="'+(ex[k]?'on':'')+'" aria-pressed="'+ex[k]+'">'+ck(ex[k])+'<span><b>'+t+'</b><small class="note" style="display:block">'+s+'</small></span></button>';
    sheet('Exporteren naar Excel','<p class="note" style="margin-top:0">Je krijgt bestanden die je opent in Excel of Google Spreadsheets. Om alles terug te zetten in de app gebruik je de volledige back-up.</p>'+
     '<label class="f">Periode</label><div class="chips">'+[['7','7 dagen'],['30','30 dagen'],['90','3 maanden'],['all','Alles']].map(([k,t])=>'<button data-exp="'+k+'" class="'+(ex.per===k?'sel':'')+'">'+t+'</button>').join('')+'</div>'+
     '<label class="f">Wat wil je?</label><div class="qz">'+opt('items','Per product','Eén regel per product dat je at, met kcal en macro\'s')+opt('days','Dagtotalen','Eén regel per dag, met je doel en of je het haalde')+opt('body','Gewicht en metingen','Al je metingen in die periode')+'</div>'+
     '<div class="actions"><button class="btn pri big" id="exgo"'+(n||ex.body?'':' disabled')+'>'+I.dl+'Exporteren · '+n+(n===1?' dag':' dagen')+'</button></div>');
    $('#sh').onclick=async e=>{const b=e.target.closest('button');if(!b)return;
      if(b.dataset.exp){ex.per=b.dataset.exp;draw()}else if(b.dataset.exo){ex[b.dataset.exo]=!ex[b.dataset.exo];draw()}
      else if(b.id==='exgo'){const fs=exportFiles(from,ex);if(!fs.length){toast('In deze periode staat niets. Kies een andere periode.');return}
        const r=await shareOrDownload(fs,'Mijn voeding');if(!r)return;closeSheet();toast(r==='shared'?'Gedeeld':nItems(fs.length).replace('items','bestanden').replace('item','bestand')+' gemaakt. Kijk even bij Downloads.')}};
  };
  draw();
}
/* terugzetten: eerst tonen wat erin zit, dan samenvoegen of vervangen */
async function readBackup(f){
  if(f.size>3e8)throw new Error('te groot');
  const j=JSON.parse(await f.text());
  if(!j||typeof j.S!=='object'||!KINDS.some(k=>j.S[k]&&typeof j.S[k]==='object')||(j.app&&j.app!=='mijn-voeding'))throw new Error('geen back-up');
  /* alles nakijken voor er iets in de app komt; wat niet klopt, blijft weg */
  const S2={};let weg=0;KINDS.forEach(k=>{S2[k]={};if(isObj(j.S[k]))Object.keys(j.S[k]).forEach(id=>{const v=schoon(k,id,j.S[k][id]);if(v)S2[k][id]=v;else weg++})});
  const M2={};KINDS.forEach(k=>{M2[k]={};if(isObj(j.M)&&isObj(j.M[k]))Object.keys(S2[k]).forEach(id=>{const t=getalOf(j.M[k][id],0);if(t>0)M2[k][id]=t})});
  const fotos={};if(isObj(j.fotos))Object.keys(j.fotos).forEach(k=>{const v=j.fotos[k];if(S2.recipes[k]&&typeof v==='string'&&v.length<2e7&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v))fotos[k]=v});
  return {app:'mijn-voeding',datum:Number.isFinite(Date.parse(j.datum))?j.datum:'',S:S2,M:M2,fotos,weg};
}
function openImport(j){
  const c=k=>Object.keys(j.S[k]||{}).length,ds=Object.keys(j.S.days||{}).sort(),fd=k=>pk(k).getDate()+' '+MON[pk(k).getMonth()]+' '+k.slice(0,4);
  sheet('Back-up terugzetten','<div class="calc"><b>In dit bestand</b><br>'+c('days')+' dagen'+(ds.length?' (van '+fd(ds[0])+' tot '+fd(ds[ds.length-1])+')':'')+'<br>'+c('products')+' eigen producten · '+c('meals')+' maaltijden · '+c('recipes')+' recepten · '+c('body')+' metingen'+
   (j.datum?'<br><span class="note">Gemaakt op '+esc(new Date(j.datum).toLocaleDateString('nl-BE',{day:'numeric',month:'long',year:'numeric'}))+'</span>':'')+'</div>'+
   '<div class="mlist"><button data-imp="merge"><span class="ico">'+I.plus+'</span><span class="tx">Samenvoegen<small>De back-up komt erbij. Wat je hier nieuwer hebt, blijft.</small></span></button>'+
   '<button data-imp="replace" class="dng"><span class="ico">'+I.rep+'</span><span class="tx">Vervangen<small>Alles op dit toestel wordt de back-up.</small></span></button></div>'+
   (j.weg?'<p class="warn">'+(j.weg===1?'1 onderdeel is':j.weg+' onderdelen zijn')+' beschadigd of ongeldig. Die sla ik over.</p>':'')+
   '<p class="note">Voor het terugzetten bewaar ik eerst een kopie van wat er nu staat. Zo kun je het altijd ongedaan maken.</p>');
  $('#sh').onclick=e=>{const b=e.target.closest('[data-imp]');if(b)applyImport(j,b.dataset.imp)};
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let impBezig=false;
async function applyImport(j,mode){
  if(impBezig)return;impBezig=true;const snap=JSON.parse(JSON.stringify(S));
  /* zonder kopie van nu zetten we niets terug */
  try{await Voor.save(snap)}catch(e){toast('Er is geen plaats voor een kopie van wat er nu staat. Er is niets veranderd.');return}finally{impBezig=false}
  let n=0;
  KINDS.forEach(k=>{const src=j.S[k]||{},bm=(j.M&&j.M[k])||{};
    if(mode==='replace')Object.keys(S[k]).forEach(id=>{if(!(id in src)){del(k,id);n++}});
    Object.entries(src).forEach(([id,v])=>{if(!v||typeof v!=='object'||same(S[k][id],v))return;
      if(mode==='merge'&&(id in S[k])){const lm=M[k][id]||0,rm=bm[id]||0;if(!rm||lm>=rm)return}
      put(k,id,v);n++})});
  if(j.fotos)Object.entries(j.fotos).forEach(([k,v])=>fetch(v).then(r=>r.blob()).then(b=>fotoPut(k,b)).catch(()=>{}));
  leegCaches();closeSheet();try{render()}catch(e){restoreSnap(snap);toast('Deze back-up werkt niet in de app. Ik heb alles teruggezet zoals het was.');return}
  toast(mode==='replace'?'Back-up teruggezet':n?n+' onderdelen toegevoegd of bijgewerkt':'Alles stond er al','Ongedaan maken',()=>restoreSnap(snap));
}
function restoreSnap(snap){
  KINDS.forEach(k=>{const src=snap[k]||{};Object.keys(S[k]).forEach(id=>{if(!(id in src))del(k,id)});Object.entries(src).forEach(([id,v])=>{if(!same(S[k][id],v))put(k,id,v)})});
  leegCaches();render();toast('Vorige toestand teruggezet');
}

/* ---------- Water ---------- */
const WPRE=[[250,'glas'],[330,'blikje'],[500,'flesje'],[750,'fles']];
const waterOf=k=>(S.days[k]&&S.days[k].water)||[];
const wSum=k=>waterOf(k).reduce((a,x)=>a+(+x.ml||0),0);
const wSug=()=>Math.max(1500,Math.min(3500,Math.round(goals().w*33/100)*100));
const wGoal=()=>+goals().wGoal||wSug();
const Lt=ml=>nf1.format(Math.round(ml/100)/10);
function setWater(k,list){
  const cur=S.days[k]||{};
  if(!list.length&&!(cur.items||[]).length&&!keepDay({...cur,water:[]}))return del('days',k);
  return put('days',k,{...cur,items:cur.items||[],water:list});
}
/* je eigen hoeveelheden: wat je vaak invult, en wat je het vaakst kiest */
function wUsage(){
  const c={};Object.keys(S.days).forEach(d=>waterOf(d).forEach(x=>{c[x.ml]=(c[x.ml]||0)+1}));
  const top=Object.keys(c).map(Number).filter(x=>x>0).sort((a,b)=>c[b]-c[a]||a-b);
  return {own:top.filter(ml=>c[ml]>=2&&!WPRE.some(p=>p[0]===ml)).slice(0,3),fav:top[0]||250};
}
function addWater(k,ml,quiet){
  ml=Math.round(ml);if(!(ml>0))return;const it={id:uid(),ml,t:Date.now()};setWater(k,[...waterOf(k),it]);buzz();
  if(!quiet)toast(ml+' ml water · '+Lt(wSum(k))+' L '+(k===today()?'vandaag':'op deze dag'),'Ongedaan maken',()=>setWater(k,waterOf(k).filter(x=>x.id!==it.id)));
  return it;
}
/* één glaasje per 250 ml van je doel; nieuw water golft omhoog */
function glassesHTML(s,gl,prev){
  const n=Math.max(4,Math.min(12,Math.round(gl/250))),per=gl/n,lvl=x=>Math.max(0,Math.min(1,x/per));
  return '<div class="glasses" role="img" aria-label="'+Lt(s)+' van '+Lt(gl)+' liter">'+Array.from({length:n},(_,i)=>{const a=lvl(s-i*per),b=lvl((prev==null?s:prev)-i*per);
    return '<span class="gls'+(a>=1?' full':'')+(a>b?' new':'')+'" style="--l:'+a.toFixed(2)+';--l0:'+b.toFixed(2)+';--dl:'+((i-Math.floor((prev||0)/per))*.07).toFixed(2)+'s"><svg viewBox="0 0 20 26" aria-hidden="true"><defs><clipPath id="gc'+i+'"><path d="M2 2h16l-2 22H4z"/></clipPath></defs><g clip-path="url(#gc'+i+')"><g class="lv"><path class="wv" d="M-20 0q5-2.4 10 0t10 0 10 0 10 0 10 0V30H-20z"/></g></g><path class="gl" d="M2 2h16l-2 22H4z"/></svg></span>'}).join('')+'</div>';
}
function openWater(){
  const k=st.date>today()?today():st.date;let cust=null,goalOpen=false,prevS=wSum(k);
  const draw=()=>{
    const s=wSum(k),gl=wGoal(),u=wUsage(),list=waterOf(k).slice().sort((a,b)=>b.t-a.t),pct=Math.min(100,s/gl*100);if(cust==null)cust=u.own[0]||200;
    sheet('Water','<div class="wtop"><strong>'+Lt(s)+'<small> / '+Lt(gl)+' L</small></strong><span>'+(s>=gl?'Doel gehaald ✓':'nog '+n0(Math.ceil((gl-s)/50)*50)+' ml')+'</span>'+glassesHTML(s,gl,prevS)+'</div>'+
     '<div class="wgrid">'+WPRE.map(([ml,n])=>'<button data-wadd="'+ml+'"><b>'+ml+' ml</b><small>'+n+'</small></button>').join('')+'</div>'+
     (u.own.length?'<p class="qlbl">Jouw hoeveelheden</p><div class="favs">'+u.own.map(ml=>'<button data-wadd="'+ml+'">'+I.plus+'<span>'+ml+' ml</span></button>').join('')+'</div>':'')+
     '<p class="qlbl">Andere hoeveelheid</p><div class="wcust"><div class="qty"><button data-wst="-1" aria-label="50 ml minder">−</button><input type="text" id="wml" inputmode="numeric" step="50" min="0" value="'+cust+'" aria-label="Hoeveelheid in ml"><button data-wst="1" aria-label="50 ml meer">+</button></div><button class="btn pri" data-wadd="c">Toevoegen</button></div>'+
     (list.length?'<p class="qlbl">'+(k===today()?'Vandaag':esc(nice(k)))+'</p><ul class="list wlist">'+list.map(x=>{const d=new Date(x.t);return '<li><span class="t"><b>'+esc(x.ml)+' ml</b><small>'+(key(d)===k?String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'):'')+'</small></span><button class="fr" data-wdel="'+esc(x.id)+'" aria-label="'+esc(x.ml)+' ml verwijderen">'+I.x+'</button></li>'}).join('')+'</ul>':'')+
     '<details class="more"'+(goalOpen?' open':'')+' id="wgd"><summary><span>Je doel: <b>'+Lt(gl)+' L</b> per dag</span><small>wijzigen</small><i class="chev">'+I.down+'</i></summary>'+
     '<div class="frow" style="grid-template-columns:minmax(0,1fr) auto;align-items:end"><div><label class="f" for="wg">Waterdoel (liter)</label><input type="text" id="wg" inputmode="decimal" step="0.1" value="'+(goals().wGoal?nf1.format(goals().wGoal/1000).replace(',','.'):'')+'" placeholder="'+Lt(wSug())+'"></div><button class="btn" id="wgok">Opslaan</button></div>'+
     '<p class="note">Voorstel: '+Lt(wSug())+' L, ongeveer 33 ml per kilo lichaamsgewicht ('+n1(goals().w)+' kg). Drink wat meer op warme dagen of als je sport. Ook thee, koffie en soep tellen mee. Laat het vak leeg om het voorstel te volgen.</p></details>',nice(k));
    prevS=s;$('#wgd').addEventListener('toggle',e=>{goalOpen=e.target.open});
    $('#wml').addEventListener('input',e=>{cust=num(e.target.value)});
    $('#wgok').onclick=()=>{const v=$('#wg').value.trim();if(v===''){saveSet({wGoal:null});toast('Je volgt het voorstel: '+Lt(wSug())+' L')}else{const l=num(v);if(!(l>=.5&&l<=6)){toast('Vul een doel tussen 0,5 en 6 liter in');return}saveSet({wGoal:Math.round(l*1000)});toast('Waterdoel: '+Lt(l*1000)+' L')}goalOpen=false;setTimeout(draw,40)};
    $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
      if(d.wst){cust=Math.max(50,Math.round((num($('#wml').value)+ +d.wst*50)/50)*50);$('#wml').value=cust;return}
      if(d.wadd){const ml=d.wadd==='c'?num($('#wml').value):+d.wadd;if(!(ml>0&&ml<=3000)){toast('Vul een hoeveelheid in ml in, bijvoorbeeld 400');return}
        const before=wSum(k)>=wGoal(),it=addWater(k,ml,true);setTimeout(draw,40);
        toast(ml+' ml toegevoegd'+(!before&&wSum(k)>=wGoal()?' · waterdoel gehaald!':''),'Ongedaan maken',()=>{setWater(k,waterOf(k).filter(x=>x.id!==it.id));if(dlg.open&&$('#wml'))setTimeout(draw,40)});return}
      if(d.wdel){const old=waterOf(k),x=old.find(y=>y.id===d.wdel);setWater(k,old.filter(y=>y.id!==d.wdel));setTimeout(draw,40);toast((x?x.ml:'')+' ml verwijderd','Ongedaan maken',()=>{setWater(k,old);if(dlg.open&&$('#wml'))setTimeout(draw,40)});return}};
  };
  draw();
}

/* ---------- Eerlijke reeks: marge en één vrije dag per week ---------- */
const marg=()=>(+goals().streakM||10)/100;
const kcalOk=(v,g)=>v>0&&Math.abs(v-g)<=g*marg();
let stC=null;
function streakInfo(){
  const td=today(),g=goals(),ck=td+'|'+g.kcal+'|'+marg()+'|'+JSON.stringify(g.train);if(stC&&stC.ck===ck)return stC;
  const ks=Object.keys(S.days).filter(k=>k<td&&dayItems(k).length).sort();let best=0,cur=0,free={},freeDays=[];
  if(ks.length)for(let d=ks[0];d<td;d=addD(d,1)){
    if(kcalOk(dayTot(d).kcal,gDay(d).kcal)){cur++;best=Math.max(best,cur);continue}
    const w=monday(d);if(cur>0&&!free[w]){free[w]=1;freeDays.push(d);continue}
    cur=0;free={};freeDays=[]}
  return stC={ck,cur,best,free:freeDays.filter(d=>monday(d)===monday(td)||d===addD(td,-1))};
}

/* ---------- Weekbudget ---------- */
function openBudget(){
  const g=goals(),td=today(),mon=monday(st.date),end=addD(mon,6),wb=weekBudget(mon);
  const past=[],left=[];for(let i=0;i<7;i++){const d=addD(mon,i);(d<td?past:left).push(d)}
  const used=past.reduce((a,d)=>a+dayTot(d).kcal,0),plan=left.reduce((a,d)=>a+dayTot(d).kcal,0),rest=wb-used,n=left.length;
  let ev={d:left.find(d=>[5,6].includes(pk(d).getDay())&&d>td)||left[left.length-1],k:1200};
  const draw=()=>{
    const evTxt=()=>{const dinner=Math.round(g.kcal*.35/10)*10,extra=Math.max(0,ev.k-dinner),others=n-1,cut=others>0?Math.round(extra/others/10)*10:0;
      return extra<=0?'Dat past binnen een gewoon avondmaal: je hoeft niets op te vangen.':others>0?'Dat is ongeveer <b>'+n0(extra)+' kcal meer</b> dan een gewoon avondmaal. Eet de andere '+others+(others===1?' dag':' dagen')+' elk ongeveer <b>'+n0(cut)+' kcal minder</b>, dan klopt je week.':'Dat is ongeveer '+n0(extra)+' kcal meer dan een gewoon avondmaal. Deze week kan je het niet meer spreiden. Geen ramp: één dag maakt het verschil niet.'};
    sheet('Weekbudget',
     '<div class="kpis flat" style="margin:0 0 8px"><div class="kpi"><b>'+n0(used)+'</b><span>gegeten</span></div><div class="kpi"><b>'+n0(Math.max(0,rest))+'</b><span>'+(rest<0?n0(-rest)+' te veel':'over')+'</span></div><div class="kpi"><b>'+n0(wb)+'</b><span>weekbudget</span></div></div>'+
     (n?'<div class="bgline"><b>Nog '+n0(rest)+' kcal voor '+n+(n===1?' dag':' dagen')+'</b><span>Dat is gemiddeld <b>'+n0(rest/n)+' kcal</b> per dag'+(left[0]===td?' (vandaag inbegrepen)':'')+'. Je gewone dagdoel is '+n0(g.kcal)+(wb>g.kcal*7?', en deze week telt er '+n0(wb-g.kcal*7)+' kcal extra mee':'')+'.</span>'+(plan?'<small>Al gepland op de komende dagen: '+n0(plan)+' kcal.</small>':'')+'</div>':
      '<div class="bgline"><b>Deze week is voorbij</b><span>Je at '+n0(used)+' van '+n0(wb)+' kcal ('+(used>wb?n0(used-wb)+' te veel':n0(wb-used)+' over')+').</span></div>')+
     (n?'<h3 style="margin:16px 0 4px">Etentje of feestje inplannen</h3><p class="note" style="margin-top:0">Kies de dag en schat hoeveel het etentje is. De app rekent uit hoe je het opvangt.</p>'+
      '<div class="chips">'+left.map(d=>'<button data-evd="'+d+'" class="'+(ev.d===d?'sel':'')+'">'+(d===td?'vandaag':DAYS[pk(d).getDay()]+' '+pk(d).getDate())+'</button>').join('')+'</div>'+
      '<label class="f" for="evk">Geschat etentje (kcal)</label><div class="qty"><button data-evs="-1" aria-label="100 kcal minder">−</button><input type="text" id="evk" inputmode="numeric" step="100" value="'+ev.k+'"><button data-evs="1" aria-label="100 kcal meer">+</button></div>'+
      '<div class="calc" id="evtxt">'+evTxt()+'</div>'+
      '<div class="actions"><button class="btn pri" id="evok">'+I.plus+'Zet het etentje op '+(ev.d===td?'vandaag':DAYL[pk(ev.d).getDay()])+'</button></div><p class="note">Het komt als geschat item bij diner. Achteraf tik je erop om het aan te passen.</p>':'')+
     '<div class="actions"><button class="btn" data-gotab="week" id="bgweek">Bekijk de hele week</button></div>',nice(mon)+' – '+nice(end));
    const ek=$('#evk');if(ek)ek.addEventListener('input',e=>{ev.k=num(e.target.value);$('#evtxt').innerHTML=evTxt()});
    $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
      if(d.evd){ev.d=d.evd;draw();return}
      if(d.evs){ev.k=Math.max(100,Math.round((num($('#evk').value)+ +d.evs*100)/100)*100);draw();return}
      if(b.id==='bgweek'){closeSheet();st.tab='week';st.week=mon;render();scrollTo(0,0);return}
      if(b.id==='evok'){const k=Math.round(num($('#evk').value));if(!(k>0))return;
        const it={id:uid(),quick:true,est:true,name:'Etentje (geschat)',amt:'geschat · tik om aan te passen',slot:'d',kcal:k,p:r1(k*.16/4),c:r1(k*.42/4),f:r1(k*.42/9),vz:r1(k/1000*7),t:Date.now()};
        addWithUndo(ev.d,[it],'Etentje gezet op '+nice(ev.d));closeSheet()}};
  };
  draw();
}

/* ---------- Inzichten ---------- */
/* waar komen je calorieën en je eiwit vandaan: maaltijden worden opgesplitst in hun producten */
function sources(from,to){
  const m={};
  for(let d=from;d<=to;d=addD(d,1))dayItems(d).forEach(e=>{
    const parts=e.parts&&!e.pid?e.parts.map(p=>({...p,x:e.x||1})):[{...e,x:1}];
    parts.forEach(p=>{const k=p.pid?'p'+p.pid:'n'+norm(p.name);const o=m[k]||(m[k]={name:p.name,kcal:0,p:0,n:0,g:0,gn:0,days:new Set()});
      o.kcal+=(+p.kcal||0)*p.x;o.p+=(+p.p||0)*p.x;o.n++;o.days.add(d);if(p.g){o.g+=p.g*p.x;o.gn++}})});
  return Object.values(m);
}
function insData(){
  const td=today(),to=addD(td,-1),from7=addD(td,-7),from14=addD(td,-14),g={...goals()},dd=[];
  for(let d=from14;d<=to;d=addD(d,1)){const t=dayTot(d),n=dayItems(d).length;dd.push({d,t,n,gk:gDay(d).kcal,w:wSum(d),wt:S.body[d]&&S.body[d].w!=null?+S.body[d].w:null})}
  const wk=dd.filter(x=>x.d>=from7),f7=wk.filter(x=>x.n),f14=dd.filter(x=>x.n);
  const avg=f7.length?{kcal:f7.reduce((a,x)=>a+x.t.kcal,0)/f7.length,p:f7.reduce((a,x)=>a+x.t.p,0)/f7.length}:null;
  if(f7.length)g.kcal=Math.round(mean(f7.map(x=>x.gk)));
  return {td,to,from7,from14,g,dd,wk,f7,f14,avg};
}
function insSentence(D){
  const {g,f7,avg}=D;if(!avg)return '';
  const dev=avg.kcal/g.kcal-1,m=marg(),big=f7.filter(x=>x.t.kcal>x.gk*(1+m)).sort((a,b)=>b.t.kcal-a.t.kcal)[0];
  let s;
  if(f7.length<3)s='Je hebt '+f7.length+(f7.length===1?' dag':' dagen')+' ingevuld. Vul er nog een paar in, dan wordt dit beeld betrouwbaar.';
  else if(Math.abs(dev)<=m)s='Je week klopt: gemiddeld '+n0(avg.kcal)+' kcal per dag, je doel is '+n0(g.kcal)+'.'+(big?' '+cap(DAYL[pk(big.d).getDay()])+' ('+n0(big.t.kcal)+') werd opgevangen door lichtere dagen.':'');
  else if(dev>0)s='Gemiddeld zat je '+n0(avg.kcal-g.kcal)+' kcal per dag boven je doel.'+(big?' Vooral '+DAYL[pk(big.d).getDay()]+' ('+n0(big.t.kcal)+') telde zwaar door.':'')+' Met een paar lichtere dagen trek je het weer recht.';
  else s='Gemiddeld at je '+n0(g.kcal-avg.kcal)+' kcal per dag minder dan je doel.'+(dev<-.2?' Dat is veel: zo houd je het slecht vol. Een vaste eiwitrijke snack helpt.':' Dat is prima zolang je je goed voelt.');
  const pr=avg.p/g.p;
  s+=' '+(f7.length<3?'':pr>=.95?'Je eiwit zit goed ('+n0(avg.p)+' g per dag).':pr>=.8?'Je eiwit zit er dicht bij: '+n0(avg.p)+' van '+n0(g.p)+' g.':'Eiwit blijft achter: gemiddeld '+n0(avg.p)+' van '+n0(g.p)+' g per dag.');
  return s.trim();
}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
function insConclusions(D){
  const {g,dd,f14}=D,out=[];if(f14.length<7)return out;
  // water en calorieën
  const wg=wGoal(),wd=f14.filter(x=>x.w>0);
  if(wd.length>=6){const hi=f14.filter(x=>x.w>=wg*.85),lo=f14.filter(x=>x.w<wg*.85);
    if(hi.length>=3&&lo.length>=3){const df=mean(lo.map(x=>x.t.kcal))-mean(hi.map(x=>x.t.kcal));
      if(Math.abs(df)>=100)out.push('Op dagen met minstens '+Lt(wg*.85)+' L water at je gemiddeld '+n0(Math.abs(df))+' kcal '+(df>0?'minder':'meer')+' dan op de andere dagen.')}}
  // gewicht en inname
  const ws=gewTwee(dd);
  if(ws.na>=2&&ws.nb>=2){
    const rate=ws.b-ws.a,tdee=calcGoals(g).tdee,bal=mean(f14.map(x=>x.t.kcal))-tdee,exp=bal*7/7700;
    const dir=Math.abs(rate)<.1?'bleef ongeveer gelijk':(rate<0?'daalde':'steeg')+' met '+n1(Math.abs(rate))+' kg';
    const fit=Math.abs(rate-exp)<=.3;
    out.push('Je gemiddelde gewicht '+dir+' tegenover de zeven dagen ervoor. Je at gemiddeld '+n0(Math.abs(bal))+' kcal per dag '+(bal<0?'onder':'boven')+' je geschatte verbruik, '+(fit?'en dat past daarbij.':'goed voor ongeveer '+(exp>0?'+':'−')+n1(Math.abs(exp))+' kg per week. Vocht, zout en je cyclus spelen mee: kijk over meerdere weken.'))}
  // weekend tegenover weekdagen
  if(out.length<2){const we=f14.filter(x=>[0,6].includes(pk(x.d).getDay())),wk=f14.filter(x=>![0,6].includes(pk(x.d).getDay()));
    if(we.length>=2&&wk.length>=4){const df=mean(we.map(x=>x.t.kcal))-mean(wk.map(x=>x.t.kcal));if(Math.abs(df)>=200)out.push('In het weekend at je gemiddeld '+n0(Math.abs(df))+' kcal '+(df>0?'meer':'minder')+' dan op weekdagen.'+(df>0?' Met het weekbudget plan je dat vooruit.':''))}}
  return out.slice(0,2);
}
function viewInsights(){
  const D=insData(),{g,wk,f7,avg,dd}=D;
  if(!D.f14.length)return '<div class="card empty">'+ILL.chart+'<b>Nog niets om te tonen</b><p>Vul een paar dagen in. Dan zie je hier je weekgemiddelde, waar je calorieën vandaan komen en hoe eten, water en gewicht samenhangen.</p><div class="eacts"><button class="btn pri" data-gotab="dag">'+I.plus+'Vul vandaag in</button></div></div>';
  const m=marg(),cls=x=>!x.n?'':kcalOk(x.t.kcal,x.gk)?'ok':x.t.kcal>x.gk?'hi':'lo';
  let h='<h2 class="sec" style="margin-top:0">Je week in één zin</h2><p class="lead">De laatste 7 dagen, tot en met gisteren.</p>';
  h+='<div class="card ins1">'+(avg?'<div class="kpis flat k2" style="margin:0 0 12px"><div class="kpi"><b>'+n0(avg.kcal)+' kcal</b><span>per dag · doel '+n0(g.kcal)+'</span></div><div class="kpi"><b>'+n0(avg.p)+' g eiwit</b><span>per dag · doel '+n0(g.p)+' g</span></div></div>':'')+
    '<p style="margin:0">'+esc(insSentence(D)||'Deze week is nog niets ingevuld.')+'</p>'+
    '<div class="d7">'+wk.map(x=>'<span><i class="'+cls(x)+'"></i><em>'+DAYS[pk(x.d).getDay()]+'</em></span>').join('')+'</div>'+
    '<p class="note" style="margin:8px 0 0">Groen = binnen '+Math.round(m*100)+'% van je doel · bietenrood = erboven · grijsgroen = eronder.</p></div>';
  const mode=st.insm||'kcal',src=sources(D.from7,D.to).filter(x=>x[mode]>0),sum=src.reduce((a,x)=>a+x[mode],0),top=src.sort((a,b)=>b[mode]-a[mode]).slice(0,5),u=mode==='kcal'?' kcal':' g';
  h+='<h2 class="sec">Waar komt het vandaan?</h2><div class="seg" style="max-width:320px"><button data-insm="kcal" class="'+(mode==='kcal'?'sel':'')+'">Calorieën</button><button data-insm="p" class="'+(mode==='p'?'sel':'')+'">Eiwit</button></div>'+
    (top.length?'<div class="card bron">'+top.map(x=>{const pc=x[mode]/sum*100;return '<details><summary><span class="bnm">'+esc(x.name)+'</span><b>'+n0(pc)+'%</b><span class="bbar"><i style="width:'+Math.max(2,pc/(top[0][mode]/sum*100)*100).toFixed(0)+'%"></i></span><small>'+n0(x[mode])+u+' deze week · '+x.n+'× gegeten</small></summary><p>'+x.n+'× gegeten op '+x.days.size+(x.days.size===1?' dag':' dagen')+(x.gn?' · gemiddeld '+n0(x.g/x.gn)+' g per keer':'')+' · '+n0(x.kcal/x.n)+' kcal en '+n1(x.p/x.n)+' g eiwit per keer.</p></details>'}).join('')+
      (src.length>5?'<p class="note" style="margin:8px 0 0">Samen '+n0(top.reduce((a,x)=>a+x[mode],0)/sum*100)+'% van al je '+(mode==='kcal'?'calorieën':'eiwit')+' deze week. Tik op een product voor meer.</p>':'<p class="note" style="margin:8px 0 0">Tik op een product voor meer.</p>')+'</div>':'<div class="card"><p class="note" style="margin:0">Nog niets ingevuld deze week.</p></div>');
  const wg=wGoal(),W2=gewTwee(dd);
  h+='<h2 class="sec">Twee weken in één oogopslag</h2><p class="lead">Eén vakje per dag, van '+esc(nice(D.from14))+' tot gisteren.</p><div class="card d14">'+
    '<div class="r14"><span>Calorieën</span><div class="c14">'+dd.map(x=>'<i class="'+cls(x)+'" title="'+esc(nice(x.d))+(x.n?': '+n0(x.t.kcal)+' kcal':'')+'"></i>').join('')+'</div></div>'+
    '<div class="r14"><span>Water</span><div class="c14 wt">'+dd.map(x=>'<i'+(x.w?' style="--a:'+Math.max(.18,Math.min(1,x.w/wg)).toFixed(2)+'"':'')+' class="'+(x.w?'on':'')+'" title="'+esc(nice(x.d))+(x.w?': '+Lt(x.w)+' L':'')+'"></i>').join('')+'</div></div>'+
    '<div class="r14"><span>Gewicht</span><div class="wt14">'+(W2.a!=null&&W2.b!=null?'<b>'+n1(W2.a)+' → '+n1(W2.b)+' kg</b> <em class="'+(r1(W2.b-W2.a)<0?'dn':r1(W2.b-W2.a)>0?'up':'')+'">('+(r1(W2.b-W2.a)===0?'±0':kgT(W2.b-W2.a).replace(' kg',''))+')</em> <small>gemiddeld per zeven dagen</small>':W2.a!=null||W2.b!=null?'<b>'+n1(W2.b??W2.a)+' kg</b> <small>gemiddeld</small>':'<small>geen metingen</small>')+'</div></div>'+
    '<div class="lg14"><span>'+DAYS[pk(D.from14).getDay()]+' '+pk(D.from14).getDate()+'</span><span>'+DAYS[pk(D.to).getDay()]+' '+pk(D.to).getDate()+'</span></div>';
  const con=insConclusions(D);
  h+=(con.length?'<div class="concl">'+con.map(x=>'<p>'+I.spark+'<span>'+esc(x)+'</span></p>').join('')+'<small class="note">Dit toont wat samen voorkomt, niet wat de oorzaak is.</small></div>':'<p class="note" style="margin:12px 0 0">Vanaf 7 ingevulde dagen'+(D.f14.length<7?' (nu '+D.f14.length+')':'')+' verschijnen hier vaststellingen over eten, water en gewicht.</p>')+'</div>';
  return h;
}
/* één regel op Vandaag die naar Inzichten leidt */
function insTeaser(){
  const D=insData();if(D.f7.length<3)return '';
  return '<button class="mrow2" data-goins><span class="ico">'+I.chart+'</span><span class="tx">Je week: gemiddeld '+n0(D.avg.kcal)+' kcal · '+n0(D.avg.p)+' g eiwit<small>Doel '+n0(D.g.kcal)+' kcal · tik voor je inzichten</small></span><span class="chev">'+I.r+'</span></button>';
}

/* ---------- Zoeken: tikfouten en accenten maken niet uit ---------- */
const nmC=new Map();
const norm=s=>{s=String(s||'');let v=nmC.get(s);if(v===undefined){if(nmC.size>5000)nmC.clear();v=normaal(s);if(s.length<200)nmC.set(s,v)}return v};
const normaal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9%]+/g,' ').trim();
function lev1(a,b){
  if(a===b)return true;const la=a.length,lb=b.length;if(Math.abs(la-lb)>1)return false;let i=0,j=0,e=0;
  while(i<la&&j<lb){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(la===lb&&a[i]===b[j+1]&&a[i+1]===b[j]){i+=2;j+=2;continue}if(la>lb)i++;else if(lb>la)j++;else{i++;j++}}
  return e+(la-i)+(lb-j)<=1;
}
function mScore(q,name){
  if(!q)return 0;if(name.startsWith(q))return 3;const ws=name.split(' ');if(ws.some(w=>w.startsWith(q)))return 2.5;if(name.includes(q))return 2;
  const qs=q.split(' ');
  return qs.every(x=>ws.some(w=>w.startsWith(x)||(x.length>=4&&(lev1(x,w)||lev1(x,w.slice(0,x.length))||lev1(x,w.slice(0,x.length+1))))))?1:0;
}
/* rond deze tijd: wat je op dit uur (en op dit soort dag) het vaakst eet */
const SLOTH={o:8,l:12.5,t:15.5,d:18.5};
function timeSugs(slot,date){
  const now=new Date(),useNow=date===today()&&defSlot()===slot,h=useNow?now.getHours()+now.getMinutes()/60:SLOTH[slot],we=[0,6].includes(pk(date).getDay()),sc={},td=today();
  for(let i=0;i<90;i++){const d=addD(td,-i);const its=dayItems(d);if(!its.length)continue;const dwe=[0,6].includes(pk(d).getDay()),rec=1-i/180;
    its.forEach(e=>{const k=e.pid?'p:'+e.pid:e.mid&&S.meals[e.mid]?'m:'+e.mid:null;if(!k)return;
      const eh=e.t&&key(new Date(e.t))===d?new Date(e.t).getHours()+new Date(e.t).getMinutes()/60:SLOTH[e.slot]||12;
      const w=Math.exp(-((eh-h)**2)/(2*1.6*1.6))*(dwe===we?1:.45)*rec*(e.slot===slot?1:.5);sc[k]=(sc[k]||0)+w})}
  return Object.keys(sc).filter(k=>okKey(k)&&sc[k]>=.9).sort((a,b)=>sc[b]-sc[a]).slice(0,5);
}
/* wat je ooit snel invulde (zoals een etentje), om opnieuw te kiezen */
function quickHist(){
  const m={};Object.keys(S.days).sort().forEach(d=>dayItems(d).forEach(e=>{if(e.quick&&!e.est)m[norm(e.name)]=e}));return m;
}

/* ---------- Foto's (op dit toestel, in IndexedDB) ---------- */
let idbP=null;
const idb=()=>idbP||(idbP=new Promise((res,rej)=>{const r=indexedDB.open('mijnvoeding',1);r.onupgradeneeded=()=>r.result.createObjectStore('fotos');r.onsuccess=()=>res(r.result);r.onerror=()=>{idbP=null;rej(r.error)}}));
const fotoTx=(mode,fn)=>idb().then(db=>new Promise((res,rej)=>{const tx=db.transaction('fotos',mode),rq=fn(tx.objectStore('fotos'));tx.oncomplete=()=>res(rq&&rq.result);tx.onerror=()=>rej(tx.error)}));
const fotoPut=(id,b)=>{for(const k of [id,id+'~t'])if(FU[k]){URL.revokeObjectURL(FU[k]);delete FU[k]}
  return fotoTx('readwrite',s=>s.put(b,id)).then(r=>{if(!String(id).includes('~'))shrinkPhoto(b,420).then(t=>t&&fotoTx('readwrite',s=>s.put(t,id+'~t'))).catch(()=>{});return r})};
const fotoGet=id=>fotoTx('readonly',s=>s.get(id));
const fotoDel=id=>{for(const k of [id,id+'~t'])if(FU[k]){URL.revokeObjectURL(FU[k]);delete FU[k]}return fotoTx('readwrite',s=>{s.delete(id+'~t');return s.delete(id)}).catch(()=>{})};
const FU={};
async function fotoURL(id){if(FU[id])return FU[id];const b=await fotoGet(id).catch(()=>null);return b?(FU[id]=URL.createObjectURL(b)):null}
function fillFotos(root){(root||document).querySelectorAll('[data-img]').forEach(el=>{if(!webURL(el.dataset.img))return;const i=new Image();i.onload=()=>{if(el.isConnected&&!el.classList.contains('has')){el.style.backgroundImage='url("'+el.dataset.img.replace(/"/g,'%22')+'")';el.classList.add('has')}};i.src=el.dataset.img});
  (root||document).querySelectorAll('[data-foto]').forEach(async el=>{const u=el.dataset.th?await thumbURL(el.dataset.foto):await fotoURL(el.dataset.foto);if(u&&el.isConnected){el.style.backgroundImage='url("'+u+'")';el.classList.add('has')}})}
/* Foto's lichter maken: WebP (of JPEG als het toestel geen WebP kan), max. 1000 px; kaartjes krijgen een klein voorbeeld van 420 px */
let webpC=null;const canWebp=()=>webpC??(webpC=(()=>{try{return document.createElement('canvas').toDataURL('image/webp').startsWith('data:image/webp')}catch(e){return false}})());
async function shrinkPhoto(blob,max){const img=await loadImg(blob),cv=toCanvas(img,max||1000);return new Promise(r=>cv.toBlob(r,canWebp()?'image/webp':'image/jpeg',canWebp()?.78:.8))}
async function thumbURL(id){const k=id+'~t';if(FU[k])return FU[k];let b=await fotoGet(k).catch(()=>null);
  if(!b){const f=await fotoGet(id).catch(()=>null);if(!f)return null;b=await shrinkPhoto(f,420).catch(()=>null);if(!b)return fotoURL(id);fotoTx('readwrite',x=>x.put(b,k)).catch(()=>{})}
  return FU[k]=URL.createObjectURL(b)}
const blobToData=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});

/* ---------- Recepten: ingrediënten lezen ---------- */
const RU={g:['g',1],gr:['g',1],gram:['g',1],grams:['g',1],kg:['g',1000],kilo:['g',1000],kilogram:['g',1000],ml:['ml',1],milliliter:['ml',1],cl:['ml',10],centiliter:['ml',10],dl:['ml',100],deciliter:['ml',100],l:['ml',1000],liter:['ml',1000],
 el:['el',15],eetlepel:['el',15],eetlepels:['el',15],eetl:['el',15],sl:['el',15],soeplepel:['el',15],soeplepels:['el',15],
 tl:['tl',5],theelepel:['tl',5],theelepels:['tl',5],theel:['tl',5],kl:['tl',5],koffielepel:['tl',5],koffielepels:['tl',5],koffielepeltje:['tl',5],
 kopje:['kopje',150],kopjes:['kopje',150],kop:['kopje',200],tas:['kopje',200],tassen:['kopje',200],beker:['kopje',250],glas:['glas',200],glazen:['glas',200],
 snufje:['snufje',0],snufjes:['snufje',0],snuifje:['snufje',0],snuif:['snufje',0],snuf:['snufje',0],mespunt:['snufje',0],mespuntje:['snufje',0],
 scheutje:['scheutje',10],scheutjes:['scheutje',10],scheut:['scheutje',10],druppel:['scheutje',1],druppels:['scheutje',1],drupje:['scheutje',1],drupjes:['scheutje',1],
 teen:['teentje',5],teentje:['teentje',5],teentjes:['teentje',5],tenen:['teentje',5],
 blik:['blik',400],blikken:['blik',400],blikje:['blikje',200],blikjes:['blikje',200],
 pak:['pak',500],pakken:['pak',500],pakje:['pakje',250],pakjes:['pakje',250],zak:['zak',500],zakken:['zak',500],zakje:['zakje',100],zakjes:['zakje',100],
 pot:['pot',0],potten:['pot',0],potje:['potje',0],potjes:['potje',0],bakje:['bakje',0],bakjes:['bakje',0],doos:['doos',0],doosje:['doosje',0],doosjes:['doosje',0],
 fles:['fles',750],flessen:['fles',750],flesje:['flesje',330],flesjes:['flesje',330],
 bos:['bos',0],bossen:['bos',0],bosje:['bosje',25],bosjes:['bosje',25],handje:['handje',25],handjes:['handje',25],handvol:['handje',25],
 takje:['takje',1],takjes:['takje',1],tak:['takje',1],takken:['takje',1],blaadje:['blaadje',.5],blaadjes:['blaadje',.5],blad:['blaadje',.5],
 stengel:['stengel',0],stengels:['stengel',0],stengeltje:['stengel',0],stengeltjes:['stengel',0],
 bol:['bol',0],bollen:['bol',0],bolletje:['bol',0],bolletjes:['bol',0],krop:['krop',0],kroppen:['krop',0],kropje:['krop',0],kropjes:['krop',0],
 stronk:['stronk',0],stronken:['stronk',0],struik:['stronk',0],struiken:['stronk',0],knol:['knol',0],knollen:['knol',0],tros:['tros',0],trosje:['tros',0],trossen:['tros',0],
 plak:['plak',20],plakken:['plak',20],plakje:['plak',20],plakjes:['plak',20],snee:['snee',35],sneden:['snee',35],sneetje:['snee',35],sneetjes:['snee',35],
 schijf:['schijf',0],schijven:['schijf',0],schijfje:['schijf',0],schijfjes:['schijf',0],reep:['reep',0],repen:['reep',0],reepje:['reep',0],reepjes:['reep',0],
 klont:['klontje',10],klontje:['klontje',10],klontjes:['klontje',10],
 moot:['moot',0],moten:['moot',0],stuk:['stuk',0],stuks:['stuk',0],st:['stuk',0],stukje:['stuk',0],stukjes:['stuk',0]};
const UPL={teentje:'teentjes',blik:'blikken',blikje:'blikjes',kopje:'kopjes',plak:'plakken',snee:'sneden',zakje:'zakjes',zak:'zakken',bosje:'bosjes',bos:'bossen',handje:'handjes',scheutje:'scheutjes',moot:'moten',stuk:'stuks',pak:'pakken',pakje:'pakjes',snufje:'snufjes',
 takje:'takjes',blaadje:'blaadjes',stengel:'stengels',bol:'bollen',krop:'kroppen',stronk:'stronken',knol:'knollen',tros:'trossen',schijf:'schijven',reep:'repen',klontje:'klontjes',fles:'flessen',flesje:'flesjes',pot:'potten',potje:'potjes',bakje:'bakjes',doos:'dozen',doosje:'doosjes',glas:'glazen'};
const QW={een:1,'één':1,twee:2,drie:3,vier:4,vijf:5,zes:6,zeven:7,acht:8,negen:9,tien:10,twaalf:12,half:.5,halve:.5,anderhalve:1.5,anderhalf:1.5};
const FRC={'½':.5,'¼':.25,'¾':.75,'⅓':1/3,'⅔':2/3,'⅛':.125};
const NOUNIT=/^(snufje|snufjes|snuifje|snuif|snuf|mespunt|mespuntje|scheutje|scheut|takje|takjes|blaadje|blaadjes|handje|handvol|bosje|klontje|klont|teentje|teentjes)$/i;
const NEGL=/^(peper,? zout|zout,? peper|[a-zé]+ poeder|kurkuma|geelwortel|italiaanse kruiden|cajun|zout|grof zout|zeezout|fleur de sel|peper|zwarte peper|witte peper|peper en zout|zout en peper|peper & zout|peper uit de molen|versgemalen peper|zout en versgemalen peper|water|lauw water|koud water|kokend water|heet water|ijsblokjes|ijs|kruiden|verse kruiden|gedroogde kruiden|specerijen|[a-zé]*poeder|[a-zé]*kruiden|kaneel|nootmuskaat|oregano|basilicum|peterselie|krulpeterselie|bieslook|koriander|korianderzaad|komijn|komijnzaad|tijm|rozemarijn|dille|dragon|kervel|salie|munt|muntblaadjes|tuinkers|waterkers|kiemgroenten|laurier|laurierblad|laurierblaadjes|kruidnagel|kruidnagels|steranijs|kardemom|saffraan|venkelzaad|mosterdzaad|sesamzaadjes|chilivlokken|chilipeper|rode peper|groene peper|rode chilipeper|chili|peperoni|jalapeño|jalapeno|cayennepeper|piment d'espelette|kerrie|garam masala|ras el hanout|za'atar|sumak|vanille[a-z]*|vanillestokje|bakpoeder|baking soda|zuiveringszout|gist|droge gist|gelatine|agar agar|[a-zé]*\s?azijn|citroensap|limoensap|citroenrasp|limoenrasp|sinaasappelrasp|limoenblad|limoenblaadjes|kaffirlimoenblaadjes|citroengras|kappertjes|worcestershiresaus|tabasco|sriracha|sambal|harissa|bakpapier|olie om in te vetten|boter om in te vetten|bloem om te bestuiven|kookspray|bakspray|tandenstokers)$/;
const SYN=[[/^(look|lookteentjes?|knoflookteentjes?)$/,'knoflook'],[/^rode (ajuin|ajuinen|uien)$/,'rodeui'],[/^(ajuin|ajuinen|uitjes?|zilveruitjes|gele uien?|witte uien?)$/,'ui'],
 [/^(patatten|krieltjes|krielaardappel(tje)?s|kriel(tje)?s|(vastkokende|bloemige) aardappel(en|s)?|aardappel(en|s)?)$/,'aardappel'],[/^(kippenwit|kippenfilets?|kipfilets?|kippenborst(en)?|kipreepjes|kipblokjes|kipstukjes|kip(filet)?haasjes|kippenhaasjes|kiphaas|kipfilet haasjes)$/,'kip'],
 [/^(kippendij(en|filet|filets)?|kippenbouten|kipdij(en|filet|filets)?)$/,'kipdij'],[/^(boontjes|prinsessenbonen|princessenbonen|sperziebonen|groene bonen)$/,'sperzie'],[/^(spruiten|spruitjes)$/,'spruitjes'],
 [/^(selder|selderij|bleekselderij|selderstengels?|stengel selder)$/,'selder'],[/^((kastanje|bruine|witte)?\s?champignons?|paddenstoelen|cantharellen|oesterzwammen|shiitakes?|boschampignons)$/,'champignon'],
 [/^(spaghetti|spaghettini|penne|tagliatelle|macaroni|fusilli|farfalle|lasagne|lasagnebladen|lasagnevellen|linguine|orzo|rigatoni|conchiglie|pasta|pastaschelpjes)$/,'pastawit'],
 [/^(basmatirijst|jasmijnrijst|witte rijst|risottorijst|arboriorijst|sushirijst|rijst|langgraanrijst|pandanrijst)$/,'rijstwit'],[/^(volkoren rijst|bruine rijst|zilvervliesrijst)$/,'rijst'],[/^volkoren (pasta|penne|spaghetti|fusilli|macaroni|tagliatelle)$/,'pasta'],
 [/^(havervlokken|havermout)$/,'havermout'],[/^(tortilla's?|tortillawraps?|wraps?)$/,'wrap'],[/^(scampi'?s?|gamba'?s|garnalen|grijze garnalen|noordzeegarnalen)$/,'garnaal'],
 [/^(pancetta|bacon|spekreepjes|ontbijtspek|lardons|spekjes|spekblokjes)$/,'spek'],[/^(koolvis|pangasius|tilapia|witvis|schelvis|wijting|heek|kabeljauwfilets?|vis)$/,'kabeljauw'],
 [/^(gemalen kaas|geraspte kaas|gouda|jonge kaas|kaas)$/,'kaas'],[/^(emmentaler|gruy[eè]re|comt[eé]|cheddar|belegen kaas|oude kaas|raclettekaas)$/,'gruyere'],
 [/^(room|kookroom|vloeibare room|room 20%|volle room)$/,'kookroom'],[/^(slagroom|room 35%|room 40%|opklopbare room)$/,'slagroom'],[/^(zure room|crème fraîche|creme fraiche|crème fraiche)$/,'cremefr'],
 [/^(gepelde tomaten|tomatenblokjes|tomaten uit blik|tomaten in blik)$/,'tomblok'],[/^(tomatensaus|tomatenpassata|passata)$/,'passata'],[/^(cherrytomaten|cherrytomaatjes|kerstomaten|kerstomaatjes|trostomaten|tomaten|tomaatjes|snoeptomaatjes|romatomaten)$/,'tomaat'],
 [/(^|[^f])olie$/,'olie'],[/^(bruine suiker|basterdsuiker|rietsuiker|kristalsuiker|poedersuiker|fijne suiker|suiker)$/,'suiker'],[/^(rode wijn|witte wijn|droge witte wijn|droge wijn|wijn|porto|madeira)$/,'wijn'],[/bier$/,'bier'],
 [/^(fond|[a-z]*fond|[a-z]*bouillon|bouillonblokjes?|bouillontabletje)$/,'bouillon'],[/^(pinda'?s|pindanoten|nootjes|borrelnootjes|apenootjes)$/,'pindas'],[/^(eieren|eidooiers?|eigeel|eiwitten|eiwit|eitjes?)$/,'ei'],
 [/^(volle melk|melk|magere melk|halfvolle melk)$/,'melk'],[/^(griekse yoghurt|turkse yoghurt)$/,'griekse'],[/^(volle yoghurt|yoghurt naturel|natuuryoghurt|yoghurt)$/,'yoghurt'],
 [/^(boter|roomboter|margarine|bakboter|bak- en braadboter)$/,'boter'],[/^(lente-?ui(tjes?|en)?|bosui(tjes)?)$/,'lenteui'],[/^(kikkererwten)$/,'kikker'],[/^(rode kidneybonen|kidneybonen|rode bonen)$/,'bonen'],
 [/^(ma[iï]s|ma[iï]skorrels)$/,'mais'],[/^(diepvrieserwten|doperwten|doperwtjes|erwtjes|erwten)$/,'erwten'],[/^(sjalot(ten|jes?)?|banaansjalot(ten)?)$/,'sjalot'],[/^(granaatappel(pitjes|pitten)?)$/,'granaat'],
 [/^(limoen(en|tje)?)$/,'limoen'],[/^(gember|gemberwortel)$/,'gember'],[/^(parmezaanse kaas|parmigiano( reggiano)?|grana padano|parmezaan|pecorino)$/,'parmezaan'],
 [/^(mozzarella|buffelmozzarella)$/,'mozzvol'],[/^(geitenkaas|verse geitenkaas|zachte geitenkaas)$/,'geitenk'],[/^(rode bieten?|bietjes|bieten)$/,'biet'],[/^(spitskool|witte kool|savooiekool)$/,'witkool'],
 [/^(wortels|wortelen|wortel|worteltjes|winterpeen|winterwortel|peen)$/,'wortel'],[/^(courgettes?)$/,'courgette'],[/^(paprika'?s|rode paprika|gele paprika|groene paprika)$/,'paprika'],
 [/^(walnoten|walnootjes)$/,'walnoot'],[/^(cashewnoten|cashews)$/,'cashew'],[/^(hazelnoten)$/,'hazelnoot'],[/^(pistache(noten|nootjes)?)$/,'pistache'],[/^(pijnboompitten|pijnboompitjes)$/,'pijnboom'],
 [/^(rundergehakt|gemengd gehakt|gehakt|varkensgehakt|kalfsgehakt|half-om-half gehakt)$/,'gehakthoh'],[/^(mager rundergehakt|mager gehakt)$/,'gehakt'],
 [/^(stoofvlees|runderstoofvlees|rundsstoofvlees|stoofvlees van het rund|runderlappen|sukadelappen|klapstuk)$/,'stoofvl'],[/^(biefstuk|steak|entrecote|rib-?eye|ossenhaas|rundvlees)$/,'biefstuk'],
 [/^(varkenshaas|varkensfilet|varkenshaasje)$/,'varkhaas'],[/^(tomatenpuree|tomatenconcentraat)$/,'tompuree'],[/^(rode currypasta|groene currypasta|gele currypasta|currypasta)$/,'currypasta'],
 [/^(ahornsiroop|maple ?syrup|agavesiroop|agavesiroop)$/,'ahorn'],[/^(kokosmelk|light kokosmelk)$/,'kokosmelk'],[/^(gerookte zalm|zalmsnippers)$/,'gerzalm'],[/^(zalmfilets?|zalm)$/,'zalm'],
 [/^(sojasaus|soja saus|soyasaus|soya saus|ketjap( manis)?|tamari|oestersaus|vissaus|teriyakisaus)$/,'sojasaus'],[/^(honing)$/,'honing'],[/^(karnemelk|buttermilk)$/,'karnemelk'],[/^(zoete )?chili ?saus$/,'chilisaus'],[/^(frieten|friet|frites|kreukelfriet|patat|ovenfrieten)$/,'frieten'],[/^(brioche|briochebrood(jes)?|briochebroodjes|brioche ?broodjes?|brioche brood)$/,'brioche'],[/^(kwark|magere kwark)$/,'kwark'],[/^wit(te)? ?brood$/,'witbrood']];
const TOOLRE=/(folie|bakpapier|ovenschaal|kookring|handmixer|staafmixer|mixer|blender|keukenmachine|springvorm|bakvorm|cakevorm|muffinvorm|taartvorm|quichevorm|ovenrooster|bakplaat|spuitzak|spuitfles|prikkers|stokjes|mandoline|\brasp\b|\bgarde\b|deegroller|\bwok\b|koekenpan|grillpan|braadpan|kookpot|vergiet|\bzeef\b|airfryer|slowcooker|vijzel|thermometer|ijsjesvorm|ramekin|weckpot|bakblik|keukentouw|snijplank|wafelijzer|dunschiller)/i;
const isToolLine=x=>{const l=String(x).toLowerCase();return TOOLRE.test(l)&&!/^\d+\s*(g|gr|gram|ml|cl|dl|el|tl)\b/.test(l)&&l.length<70};
function ingBase(n){
  let b=n.toLowerCase().replace(/[’`]/g,"'").split(/,|;| - | – | voor | om te | bv\.? | bijv\.? | of | zoals /)[0];
  b=b.replace(/^((verse|vers|grote|groot|kleine|klein|middelgrote|middelgroot|flinke|rijpe|biologische|bio|gehakte|fijngehakte|grofgehakte|gesneden|fijngesneden|geraspte|bevroren|diepvries|ongezouten|gezouten|gepelde|gepeld|halve|hele|heel|dunne|dikke|zachte|koude|warme|lauwe|gekookte|gebakken|gemalen|gedroogde|extra vierge|extra|lichte|magere|platte|krokante|stevige|kleingesneden|uitgelekte|ontpitte|geschilde|ongeschilde|gewassen|ongebrande|geroosterde|gebrande|zoute|ijskoude|lauwwarme|zelfgemaakte|kant-en-klare)\s+)+/,'')
   .replace(/\s+(in (blokjes|reepjes|stukjes|stukken|plakjes|plakken|ringen|ringetjes|partjes|schijfjes|schijven|kleine stukjes|de lengte)|gesneden|fijngesneden|gehakt|fijngehakt|geraspt|uitgelekt|gespoeld|gewassen|geschild|gepeld|ontpit|naar keuze|naar smaak)\b.*$/,'').replace(/\s+/g,' ').trim();
  return b;
}
function parseIng(line,map){
  const t=String(line||'').replace(/^[\s\-–—•*▢□☐✓✔·>◦▪]+/,'').replace(/\s+/g,' ').trim();if(!t)return null;
  if(/[:：]$/.test(t)&&t.length<45&&!/^\d/.test(t))return {t,head:true,name:t.replace(/[:：]$/,'')};
  let s=t,q=null,m,opt=false;
  if((m=s.match(/^(optioneel|eventueel|evt\.?|facultatief)\s*[:\-–]?\s*(.+)$/i))){opt=true;s=m[2]}
  if(/\((optioneel|eventueel|naar keuze|facultatief)\)/i.test(s))opt=true;
  if((m=s.match(/^(?:een\s+)?(paar|enkele)\s+(.*)$/i))){q=m[1].toLowerCase()==='paar'?2:3;s=m[2]}
  else if((m=s.match(/^(\d+)\s+(\d)\/(\d)\s*(.*)$/))){q=+m[1]+m[2]/m[3];s=m[4]}
  else if((m=s.match(/^(\d)\/(\d)\s*(.*)$/))){q=m[1]/m[2];s=m[3]}
  else if((m=s.match(/^(\d*)\s*([½¼¾⅓⅔⅛])\s*(.*)$/))){q=(+m[1]||0)+FRC[m[2]];s=m[3]}
  else if((m=s.match(/^(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|à|a|tot)\s*\d+(?:[.,]\d+)?(?=\s|[a-z]))?\s*(.*)$/i))){q=num(m[1]);s=m[2]}
  else if((m=s.match(/^(\S+)\s+(.*)$/))&&QW[m[1].toLowerCase()]!=null){q=QW[m[1].toLowerCase()];s=m[2]}
  let u=null;
  if((m=s.match(/^([a-zA-Zé]+)\.?(?:\s+|$)(.*)$/))&&RU[m[1].toLowerCase()]&&(q!=null||NOUNIT.test(m[1]))){u=RU[m[1].toLowerCase()];s=m[2]}
  s=s.replace(/^(van de|van het|van|de|het)\s+/i,'');
  if(q==null&&!u){
    if((m=s.match(/^(.+?)\s*(?:[:(]|\s[-–]\s|,)\s*(\d+(?:[.,]\d+)?|½|¼|¾)\s*([a-zA-Zé]+)?\.?\s*\)?\s*$/))&&(!m[3]||RU[m[3].toLowerCase()])){s=m[1];q=FRC[m[2]]!=null?FRC[m[2]]:num(m[2]);if(m[3])u=RU[m[3].toLowerCase()]}
    else if((m=s.match(/^(.+?)\s+(\d+(?:[.,]\d+)?)\s*([a-zA-Zé]+)\.?$/))&&RU[m[3].toLowerCase()]&&RU[m[3].toLowerCase()][1]>=1){s=m[1];q=num(m[2]);u=RU[m[3].toLowerCase()]}}
  let pw=null;const pm=s.match(/\([^)]*?(\d+(?:[.,]\d+)?)\s*(g|gr|gram|ml|cl|dl)\b[^)]*\)/i);if(pm)pw=num(pm[1])*RU[pm[2].toLowerCase()][1];
  const name=(s.replace(/\s*\([^)]*\)/g,' ').replace(/\s+/g,' ').trim())||t;
  const base=ingBase(name),low=t.toLowerCase();
  let pid=map&&map[t]!=null?map[t]:'';
  if(!pid){
    if(opt||NEGL.test(base)||NEGL.test(name.toLowerCase())||/naar smaak|ter garnering|om af te werken/.test(low)||/^(het )?(sap|rasp|zeste|schil) (van|uit)\b/.test(base)||(u&&u[0]==='snufje'))pid='-';
    else{const sy=SYN.find(([re])=>re.test(base));const p=(sy&&prod(sy[1]))||findProd(base)||(base!==name.toLowerCase()&&findProd(name.toLowerCase()));pid=p?p.id:''}}
  const p=pid&&pid!=='-'?prod(pid):null;let g=null;
  if(q!=null||u){const qq=q==null?1:q;
    if(u&&(u[0]==='g'||u[0]==='ml')){g=qq*u[1];q=g}
    else if(pw&&(!u||u[1]===0||/blik|pak|zak|fles|pot|bakje|doos/.test(u[0])))g=qq*pw;
    else if(u&&u[0]==='snufje')g=0;
    else if(u&&u[1]>0)g=qq*u[1];
    else if(p)g=nlAmount(p,qq,['stuk',0]).g}
  return {t,name:opt&&!/optioneel/i.test(name)?name+' (optioneel)':name,q,u:u?u[0]:'',g:g==null?null:Math.round(g*10)/10,pid};
}
const fmtQ=q=>{if(q==null)return '';const w=Math.floor(q+1e-9),r=q-w;for(const [v,c] of [[.25,'¼'],[1/3,'⅓'],[.5,'½'],[2/3,'⅔'],[.75,'¾']])if(Math.abs(r-v)<.04)return (w||'')+c;if(r<.04)return String(w);if(r>.96)return String(w+1);return nf1.format(Math.round(q*10)/10)};
function ingQty(i,f){if(i.q==null)return i.u&&i.u!=='g'&&i.u!=='ml'?i.u:'';let q=i.q*f;const u=i.u;
  if(u==='g'||u==='ml'){q=q>=100?Math.round(q/5)*5:q>=10?Math.round(q):Math.round(q*10)/10;return n1(q)+' '+u}
  if(u==='el'||u==='tl')return fmtQ(Math.round(q*4)/4)+' '+u;
  const qs=fmtQ(Math.round(q*4)/4||q);return qs+(u&&u!=='stuk'?' '+(q>1&&UPL[u]?UPL[u]:u):'')}
const ingPlain=(i,f)=>{const a=ingQty(i,f);return (a?a+' ':'')+i.name};
function recNut(r){
  const sum={kcal:0,p:0,c:0,f:0,vz:0};let known=0,cnt=0;
  (r.ing||[]).forEach(i=>{if(i.head||i.pid==='-')return;cnt++;const p=i.pid&&prod(i.pid);if(p&&i.g!=null){known++;const m=forG(p,i.g);for(const k in sum)sum[k]+=m[k]}});
  const n=Math.max(1,+r.por||1),per={};for(const k in sum)per[k]=sum[k]/n;return {per,tot:sum,known,cnt};
}
const RTAGS=['Eiwitrijk','Vezelrijk','Caloriearm','Koolhydraatarm','Vegetarisch','Vegan','Snel','Meal prep','Glutenvrij','Lactosevrij','Ovenschotel','Feestelijk'];
const MEAT=/kip|vlees|ham\b|hesp|spek|vis\b|zalm|tonijn|garna|scampi|gehakt|worst|kalkoen|rund|varken|ansjovis|kabeljauw|lam\b|chorizo|salami|bacon/i;
function recAuto(r,N){
  N=N||recNut(r);const p=N.per,out=[];
  if(N.known){if(p.p>=20||(p.kcal&&p.p*4/p.kcal>=.25))out.push('Eiwitrijk');if(p.vz>=6)out.push('Vezelrijk');if(p.kcal&&p.kcal<=(r.cat==='t'?150:450))out.push('Caloriearm');if(p.kcal>120&&p.c<=15)out.push('Koolhydraatarm')}
  const ings=(r.ing||[]).filter(i=>!i.head),ps=ings.filter(i=>i.pid&&i.pid!=='-').map(i=>prod(i.pid)).filter(Boolean);
  if(ings.length&&!ps.some(x=>(x.tags||[]).some(t=>t==='vlees'||t==='vis'))&&!ings.some(i=>MEAT.test(i.name)))out.push('Vegetarisch');
  if(+r.time&&+r.time<=20)out.push('Snel');
  return out;
}
const recTags=(r,N)=>[...new Set([...recAuto(r,N),...(r.tags||[])])];
function recParts(r){const n=Math.max(1,+r.por||1);return (r.ing||[]).filter(i=>!i.head&&i.pid&&i.pid!=='-'&&i.g).map(i=>{const p=prod(i.pid);if(!p)return null;const g=i.g/n;return {name:p.name,brand:p.brand||'',pid:p.id,g:Math.round(g*10)/10,amt:amtText(p,g),...forG(p,g)}}).filter(Boolean)}
const hostOf=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}};

/* ---------- Recepten: inlezen van tekst of een link ---------- */
const blankDraft=()=>({id:'r'+uid(),name:'',cat:'d',por:2,time:'',url:'',tags:[],ingT:'',toolsT:'',stepsT:'',tipsT:'',img:'',map:{},photo:false,isNew:true});
const cleanSteps=a=>a.map(x=>x.replace(/^(stap\s*\d+\s*[:.)\-–]?|\d{1,2}\s*[.)]\s*|[-•*]\s*)/i,'').trim()).filter(x=>x&&!/^stap\s*\d*$/i.test(x));
const TOOLW=[['ovenschaal','Ovenschaal'],['oven','Oven'],['bakplaat','Bakplaat'],['bakpapier','Bakpapier'],['aluminiumfolie','Aluminiumfolie'],['vershoudfolie','Vershoudfolie'],['koekenpan','Koekenpan'],['grillpan','Grillpan'],['wok','Wok'],
 ['braadpan','Braadpan'],['stoofpot','Stoofpot'],['kookpot','Kookpot'],['kookpan','Kookpot'],['pot','Kookpot'],['steelpan','Steelpan'],['sauspan','Steelpan'],['pan','Pan'],['staafmixer','Staafmixer'],['blender','Blender'],['keukenmachine','Keukenmachine'],
 ['foodprocessor','Keukenmachine'],['handmixer','Handmixer'],['mixer','Mixer'],['garde','Garde'],['mengkom','Mengkom'],['kom','Kom'],['rasp','Rasp'],['mandoline','Mandoline'],['vergiet','Vergiet'],['zeef','Zeef'],['airfryer','Airfryer'],
 ['springvorm','Springvorm'],['cakevorm','Cakevorm'],['taartvorm','Taartvorm'],['muffinvorm','Muffinvorm'],['quichevorm','Quichevorm'],['bakvorm','Bakvorm'],['deegroller','Deegroller'],['spuitzak','Spuitzak'],['barbecue','Barbecue'],
 ['slowcooker','Slowcooker'],['vijzel','Vijzel'],['snijplank','Snijplank'],['ovenrooster','Ovenrooster'],['kookring','Kookring'],['wafelijzer','Wafelijzer'],['microgolfoven','Microgolfoven'],['magnetron','Magnetron'],['dunschiller','Dunschiller']];
const uniqTools=a=>{const o=[];a.map(x=>capF(String(x).trim())).filter(Boolean).forEach(x=>{const l=x.toLowerCase(),i=o.findIndex(y=>y.toLowerCase().includes(l)||l.includes(y.toLowerCase()));if(i<0)o.push(x);else if(l.length>o[i].length&&!/^(oven|pan|kom|pot)$/i.test(o[i]))o[i]=x});return o};
const splitTips=(steps,tips)=>steps.filter((x,i)=>{if(/^(tip|let op|weetje)\s*[:!]/i.test(x)||(i>0&&/^[^.!?]{3,35}\?\s+\S/.test(x))){tips.push(x.replace(/^(tip|weetje)\s*[:!]\s*/i,''));return false}return true});
function toolsFrom(steps,have){
  const T=' '+steps.join(' ').toLowerCase()+' ',out=[],H=have.map(x=>x.toLowerCase());
  for(const [w,n] of TOOLW){if(out.includes(n)||H.some(h=>h.includes(n.toLowerCase())))continue;if(new RegExp('[^a-zà-ÿ]'+w+'(en|s|nen|pen)?[^a-zà-ÿ]').test(T))out.push(n)}
  const rm=(a,b)=>{if(out.includes(a)&&out.some(x=>b.includes(x)))out.splice(out.indexOf(a),1)};
  rm('Pan',['Koekenpan','Grillpan','Wok','Braadpan','Steelpan','Kookpot','Stoofpot']);rm('Kom',['Mengkom']);rm('Mixer',['Handmixer','Staafmixer']);rm('Oven',['Microgolfoven']);
  return out;
}
/* soort en kenmerken */
const CATW=[['o',/\b(ontbijt|ontbijtje|breakfast|brunch)\b/],['t',/\b(tussendoor(tje)?s?|snacks?|desserts?|nagerecht(en)?|gebak|koek(je)?s|cake|taart(en|je)?|smoothies?|hapjes?|aperitief|borrel|versnapering(en)?|zoetigheid|traktatie)\b/],
 ['l',/\b(lunch|soep(en)?|broodjes?|sandwich(es)?|tosti'?s?|lunchgerecht)\b/],['d',/\b(hoofdgerecht(en)?|diner|avondeten|avondmaal|main|voorgerecht(en)?|bijgerecht(en)?|ovenschotel|stamppot)\b/]];
const catOf=s=>{s=String(s||'').toLowerCase();for(const [c,re] of CATW)if(re.test(s))return c;return null};
const catTitle=s=>{s=String(s||'').toLowerCase();return /(overnight|oats|porridge|havermout|granola|muesli|ontbijt|wentelteefjes|smoothie ?bowl|omelet|roerei)/.test(s)?'o':/(muffins?|cookies?|brownies?|bananenbrood|energy ?balls?|bliss ?balls?|\brepen\b|taart|cake|\bijs(je)?\b|mousse|tiramisu|pudding|crumble|koekjes|smoothie)/.test(s)?'t':/(soep|broodje|sandwich|tosti|wrap)/.test(s)?'l':null};
const TAGW=[['Vegetarisch',/\b(vegetarisch(e)?|veggie)\b/],['Vegan',/\b(vegan|veganistisch(e)?|plantaardig(e)?)\b/],['Glutenvrij',/\bglutenvrij(e)?\b/],['Lactosevrij',/\b(lactosevrij(e)?|zuivelvrij(e)?)\b/],
 ['Ovenschotel',/\bovenschotel\b/],['Feestelijk',/\b(kerst|kerstmis|kerstrecepten|feest|feestelijk(e)?|feestdagen|oudjaar|pasen)\b/],['Meal prep',/\bmeal ?prep\b/],['Eiwitrijk',/\b(eiwitrijk(e)?|high protein)\b/],['Koolhydraatarm',/\b(koolhydraatarm(e)?|low ?carb)\b/],['Snel',/\b(snel(le)?|quick)\b/]];
const tagsOf=s=>{s=String(s||'').toLowerCase();return TAGW.filter(([,re])=>re.test(s)).map(([t])=>t)};
/* tijden */
function durOf(s){
  s=String(s||'').toLowerCase();let m;
  if(/\+/.test(s)&&/\d\s*(m|min|u|uur|h)\b/.test(s))return s.split('+').reduce((a,x)=>a+durOf(x),0);
  if((m=s.match(/(\d+)\s*(?:u|uur|h|hr|hrs|hours?)\.?\s*(?:en\s*)?(\d+)?\s*(?:m|min|minuten|minutes|')?/)))return (+m[1])*60+(+m[2]||0);
  if((m=s.match(/(\d+)\s*(?:m|min\.?|minuten|minutes|mins|')(?![a-z])/)))return +m[1];
  return 0;
}
/* regels herkennen */
const RSEC={
 ing:/^(ingredi[eë]nten|ingredients|ingr[ée]dients|zutaten|ingredientes|ingredienti|wat heb je nodig|wat je nodig hebt|je hebt nodig|nodig|benodigde ingredi[eë]nten|boodschappenlijst(je)?|boodschappen)(?=$|\s*[:(\-–]|\s+(voor|om)\b)(.*)$/i,
 tools:/^(benodigdheden|ustensiles|utensilios|utensili|keukengerei|keukenmateriaal|materiaal|materialen|gereedschap|wat heb je verder nodig|tools|equipment)(?=$|\s*[:(\-–]|\s+voor\b)(.*)$/i,
 steps:/^(bereiding(swijze)?|steps|how to make( it| them)?|zubereitung|anleitung|pr[ée]paration|preparaci[óo]n|elaboraci[óo]n|preparazione|procedimento|modo de preparo|werkwijze|instructies|stappenplan|stappen|zo maak je (het|dit|ze)|aan de slag|bereiden|method|directions|instructions|preparation)(?=$|\s*[:(\-–]|\s+(voor|van)\b)(.*)$/i,
 nut:/^(voedingswaarden?|voedingsinformatie|nutrition|nutritional|calorie[eë]n per|per portie\s*:?$)/i,
 tips:/^(tips?|recipe notes|astuces?|conseils?|consejos?|consigli|tipps?|hinweise?|tip van .{2,25}|onze tips?|extra tips?|variatie(s|tip)?|bewaartips?|bewaren|serveertips?|goed om te weten|let op|weetje|opmerking(en)?|notes?)(?=$|\s*[:!(])/i,
 stop:/^(reacties?|\d+ reacties|beoordeling(en)?|beoordeel|waardeer|wat vond je|wat anderen vonden|fout gezien|meer zoals dit|vind je dit ook lekker|ook lekker\s*$|gerelateerde|meer recepten|bekijk ook|bekijk alle|andere recepten|lees ook|kookboek|achtergrond|nieuwsbrief|deel dit|deel je|sla recept|over (de|het|deze) (auteur|recept)|populaire|recent bekeken|misschien ook|probeer ook|dit vind je misschien|you may also|related|comments?|leave a (comment|reply)|reviews?|heb jij dit recept)/i};
const secOf=l=>{if(l.length>90)return null;for(const k of ['ing','tools','steps','tips','nut','stop']){const m=l.match(RSEC[k]);if(m&&!/kopi|aanpassen|toevoegen/i.test(l))return k}return null};
const RJUNK=/^(spring naar|ga naar|naar (de )?inhoud|home|menu|zoeken|zoek|login|log in|inloggen|aanmelden|registreer|registreren|account|profiel|mijn favoriete|favorieten|contact|cookies?|privacy|delen|deel( via| op| dit| deze)?|print( recept)?|printen|afdrukken|bewaar( recept| in)?|opslaan|notitie|start met koken|kookmodus|kookstand|scherm aan|kies producten|ingredi[eë]nten kopi|kopieer|kopi[eë]ren|minder porties|meer porties|porties aanpassen|voor stuks|alle|toon (alle|meer|minder)|bekijk|lees meer|meer lezen|ontdek|advertentie|gesponsord|sponsored|whatsapp|facebook|pinterest|instagram|twitter|e-?mail|verzend|reageer|reageren|vorige|volgende|terug|sluiten|jump to|naar recept|video|play|winkelmand|bestel|toevoegen aan|zet op|op boodschappenlijst|merknamen|klik|tik|download|abonneer|volg ons|deze website|met een account|maak een (gratis )?account|log in of|heb je een vraag)\b/i;
const RMETA=/(\bstemmen\b|\bkcal\b|\brecepten\s*:?$|^recepten in |\bscore\b|beoordeling|bijgewerkt|bewerkt op|gepubliceerd|geplaatst op|^door\s|^een recept van|^recept van|^auteur|^\d+\s*recepten$|^\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|sterren|^\(\d+\)$|^[-–—]$|^type gerecht|^te zien in|^seizoen\s\d|^ingredi[eë]nten\s?\d+$|^moeilijkheid|^niveau)/i;
const RTAGLN=/^(vegetarisch|vegan|veganistisch|glutenvrij|lactosevrij|makkelijk|eenvoudig|gemiddeld|moeilijk|snel|gezond|kerst|pasen|zomer|winter|lente|herfst|hoofdgerecht(en)?|voorgerecht(en)?|bijgerecht(en)?|nagerecht(en)?|dessert|lunch|ontbijt|diner|snack|fruit|vlees|vis|gevogelte|budget|budgetvriendelijk|comfortfood|feest|kids|aziatisch|italiaans|frans|belgisch|hollands|nederlands|mexicaans|grieks|indiaas|spaans|thais|japans|marokkaans|oosters|mediterraan|[a-zé]+ keuken)$/i;
const BRANDS=/^(lekker en simpel|dagelijkse kost|leuke recepten|24kitchen|jumbo|albert heijn|allerhande|ah|colruyt|delhaize|libelle lekker|okokorecepten|smulweb|eefkooktzo|uit pauline'?s keuken|15gram|njam!?|lidl|aldi|plus|hellofresh|carrefour|spar|vtm koken|kookmutsjes|culy|foodies|miljuschka)$/i;
const glued=l=>/^[A-Z][a-z]+(?:[A-Z][a-z]+){2,}$/.test(l);
const isQtyStart=l=>/^(\d|½|¼|¾|⅓|⅔|een\s|één\s|twee\s|drie\s|vier\s|vijf\s|zes\s|half\s|halve\s|anderhalve?\s|paar\s|enkele\s|snufje|snuifje|snuf\b|scheutje|scheut\b|takje|teentje|handje|handvol|klontje|bosje)/i.test(l);
const qtyOnly=l=>{const m=l.match(/^((?:\d+\s+\d\/\d|\d\/\d|\d*\s*[½¼¾⅓⅔]|\d+(?:[.,]\d+)?(?:\s*(?:-|–|à|tot)\s*\d+(?:[.,]\d+)?)?))?\s*([a-zA-Zé]+)?\.?$/);if(!m||(!m[1]&&!m[2]))return false;return !m[2]||!!RU[m[2].toLowerCase()]};
const VERB=/^(preheat|heat|add|stir|cook|bake|place|combine|whisk|serve|season|pour|remove|chop|slice|transfer|sprinkle|spread|toss|simmer|fry|roast|drain|cover|line|grease|blend|beat|fold|verwarm|snijd|snij|hak|kook|bak|meng|voeg|doe|giet|schep|roer|breng|laat|zet|leg|verdeel|klop|smelt|rasp|pel|schil|was|spoel|week|dep|serveer|werk|haal|draai|vouw|rol|vul|strooi|bestrooi|besprenkel|bestrijk|kruid|proef|pureer|mix|fruit|stoof|grill|gril|rooster|blancheer|marineer|wrijf|zeef|plaats|neem|maak|garneer|halveer|kneed|dek|controleer|keer|stort|schenk|pers|hussel|wok|frituur|prik|pocheer|reduceer|blus|snipper|spatel|verhit|verwijder|warm|bind|klaar|verdun|vet|bekleed|beboter|maal|kneus|trek|weeg|pak|scheur|smeer|knip|dresseer|verkruimel|ontpit|schud|duw|druk|steek|zout|peper|begin|herhaal|stamp|bedek|wikkel|spuit|bewaar|koel|ontdooi|portioneer|gebruik|combineer|vermeng|meng)\b/i;
const isSent=l=>l.length>=70||(/[.!?]$/.test(l)&&l.split(' ').length>=5)||(VERB.test(l)&&l.split(' ').length>=4);
const SUBH=/^(voor (de|het|een) [^\d]{2,30}|afwerking|garnering|garnituur|saus|dressing|topping|marinade|deeg|vulling|beslag|crumble|glazuur|bodem|optioneel|om te serveren|om af te werken|erbij|extra|basis|serveren|toppings)$/i;
const isSubhead=l=>l.length<=40&&!/[.!?]$/.test(l)&&!isQtyStart(l)&&(/[:：]$/.test(l)||SUBH.test(l)||/^[A-ZÀ-ÝË][A-ZÀ-ÝË &]{2,24}$/.test(l));
const PORL=[/^(?:serves|servings|yield|makes|portions?|personnes|pour|porciones|raciones|porzioni|portionen|f[üu]r|por[cç][õo]es|rende)\s*:?\s*(\d+)/i,/^(?:voor\s+)?(\d+)\s*(?:(?:-|à|tot)\s*\d+\s*)?(?:personen|persoon|pers\b\.?|porties?|servings?|people)\b/i,/^(?:aantal\s+)?(?:personen|porties|servings|yield|opbrengst|aantal)\s*:?\s*(\d+)/i,
 /\b(?:voor|recept voor)\s+(\d+)\s+(?:personen|porties|pers\b)/i,/\((?:voor\s+)?(\d+)\s*(?:personen|porties|pers\.?|stuks)\)/i];
const porOf=l=>{if(l.length>70)return 0;for(const re of PORL){const m=l.match(re);if(m&&+m[1]>0&&+m[1]<100)return +m[1]}return 0};
const unglue=l=>{const m=l.match(/^([A-ZÀ-Ý][a-zà-ÿ]{2,}?)(van|of|gespoeld|gewassen|geschild|uitgelekt|ontpit|gepeld)(\s.*|$)/);return m&&!findProd(m[1]+m[2])?m[1]+' ('+(m[2]+m[3]).trim()+')':l};
const capF=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
function mdClean(t){return String(t).replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/^#{1,6}\s*/gm,'').replace(/\*\*|__/g,'').replace(/^\s*>\s?/gm,'')}
const cleanLine=l=>l.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').replace(/(\d)\uFE0F?\u20E3\s*/g,'$1. ').replace(/[\p{Extended_Pictographic}\uFE0F]/gu,'').replace(/[\u2800\u3000\u2000-\u200A\u202F\u205F]/g,' ').replace(/^[\s\-–—•*▢□☐✓✔·>◦▪▫■○●\u2190-\u21FF\u27A1-\u27BF\u25B6\u25BA\u2794\u2192]+/,'').replace(/(\s#[\wÀ-ÿ]+)+\s*$/,'').replace(/\s+/g,' ').replace(/\s+([,.;:!?)])/g,'$1').replace(/\(\s+/g,'(').trim();

function parseRecipeText(txt,opt){
  opt=opt||{};const d=blankDraft();const raw=mdClean(String(txt||'')).split(/\r?\n/).map(cleanLine);
  const L=[];for(const l of raw){if(!l||/^[.\-–—_•·,;:!?…~*=\s]+$/.test(l)||/^(#[\wÀ-ÿ]+\s*)+$/.test(l)||/^!?\[?image/i.test(l))continue;
    const u=l.match(/^https?:\/\/\S+$/);if(u){if(!d.url)d.url=u[0];continue}
    if(/^(title|url source|markdown content|published time)\s*:/i.test(l)){const t=l.match(/^title\s*:\s*(.+)$/i);if(t&&!opt.title)opt.title=t[1];continue}
    L.push(l)}
  const sec=L.map(secOf),N=L.length;let titleHint='';const cnt={};L.forEach(l=>{const k=l.toLowerCase();cnt[k]=(cnt[k]||0)+1});
  const hintFrom=(i,k)=>{const m=L[i].match(RSEC[k]),rest=(m&&m[m.length-1]||'').replace(/^[\s:\-–]+/,'').replace(/^(voor|van)\s+/i,'').replace(/[:]$/,'').trim();
    if(rest.length>=3&&!porOf(L[i])&&!/^\(?\d/.test(rest)&&/[a-z]/i.test(rest)&&!titleHint)titleHint=capF(rest.replace(/^\(|\)$/g,''))};
  sec.forEach((s,i)=>{if(s==='ing')hintFrom(i,'ing');else if(s==='steps')hintFrom(i,'steps');else if(s==='tools')hintFrom(i,'tools')});
  /* ingrediënten: kies het beste blok */
  function ingBlock(i0){const items=[];let j=i0,junk=0,pend=null,bare=-1,por=0,score=0,nq=0,mm;
    for(;j<N;j++){const l=L[j],s=sec[j];
      if(j>i0&&s&&!(s==='ing'&&!items.length))break;
      if(j===i0)continue;
      if(RJUNK.test(l)||RMETA.test(l)||glued(l)||RTAGLN.test(l)||BRANDS.test(l)){if(items.length>=2)break;continue}
      if(/^\+/.test(l))continue;
      if(!isQtyStart(l)&&!isSubhead(l)&&((cnt[l.toLowerCase()]||0)>=3||(titleHint&&l.toLowerCase()===titleHint.toLowerCase())))continue;
      if(!items.length&&!por&&(mm=l.match(/^(\d+)\s+([a-zà-ÿ]{4,})$/i))&&!findProd(mm[2].toLowerCase())&&!RU[mm[2].toLowerCase()]&&L.slice(Math.max(0,i0-30),i0).some(x=>x.toLowerCase().includes(mm[2].toLowerCase().slice(0,6)))){por=+mm[1];continue}
      const pp=porOf(l);if(pp&&l.length<40){por=por||pp;continue}
      if(/^\d+$/.test(l)&&/^(personen|porties|pers\.?|persoon|stuks)$/i.test(L[j+1]||'')){por=por||+l;j++;continue}
      if(/^(personen|porties)$/i.test(l))continue;
      if(isSent(l)&&!isQtyStart(l)){if(items.length){const n1=L[j+1]||'';if(l.length<70&&!sec[j+1]&&(isQtyStart(n1)||isSubhead(n1)&&isQtyStart(L[j+2]||'')||!/[.!?]$/.test(l)&&l.length<45&&n1&&!isSent(n1)&&n1.length<60)){items.push(l.replace(/\.$/,''));score+=.4;continue}break}continue}
      if(l.length>110){if(items.length)break;continue}
      if(qtyOnly(l)){if(bare===j-1&&items.length){items[items.length-1]=l+' '+items[items.length-1];score+=1.4;nq++;bare=-1}else pend=l;continue}
      if(isSubhead(l)){items.push(l.replace(/[:：]?$/,':'));continue}
      let x=unglue(l);
      if(pend){items.push(pend+' '+x);pend=null;score+=2;nq++;continue}
      items.push(x);if(isQtyStart(x)){score+=2;nq++}else{score+=.6;bare=j}
    }
    while(items.length&&/:$/.test(items[items.length-1]))items.pop();
    return {items,score:score*(/^ingredi[eë]nt$/i.test(L[i0])?.4:1)*(nq<2?.2:1),end:j,por,i0};
  }
  let ib=null;sec.forEach((s,i)=>{if(s==='ing'){const b=ingBlock(i);if(b.items.length&&(!ib||b.score>ib.score))ib=b}});
  /* stappen */
  const ingNames=()=>(ib?ib.items:[]).map(x=>ingBase((parseIng(x)||{}).name||'')).filter(x=>x.length>=3);
  const isIngSum=(l,names)=>!/[.!?]$/.test(l)&&l.length<180&&l.split(/,\s*/).every(p=>isQtyStart(p)||names.some(n=>p.toLowerCase().includes(n)));
  function stepBlock(i0,names){const st=[],tips=[];let mode='s',junk=0,j=i0;const seen=new Set();
    for(j=i0;j<N;j++){let l=L[j];const s=sec[j];
      if(j===i0&&s==='steps')continue;
      if(s){if(s==='tips'){mode='t';continue}if(s==='steps'&&!st.length)continue;break}
      if(RJUNK.test(l)||RMETA.test(l)||glued(l)){if(st.length&&++junk>=3)break;continue}
      if(/^\d{1,2}[.)]?$/.test(l)||/^stap\s*\d+\s*[:.]?$/i.test(l)||/^zet in \d+ stappen/i.test(l))continue;
      l=l.replace(/^(stap\s*\d+\s*[:.)\-–]?\s*|\d{1,2}\s*[.)]\s+|\d{1,2}\s+(?=[A-Z]))/i,'').trim();if(!l)continue;
      const key=l.toLowerCase();if(seen.has(key)){if(st.length>=2)break;continue}seen.add(key);
      if(mode==='s'&&isIngSum(l,names))continue;
      if(isSubhead(l)){if(mode==='s')st.push(l.replace(/[:：]?$/,':'));continue}
      if(mode==='t'&&/\?$/.test(l))break;
      if(isSent(l)){junk=0;(mode==='t'?tips:st).push(l);continue}
      if(mode==='t'){if(tips.length)break;continue}
      if(RTAGLN.test(l)||porOf(l)||durOf(l)&&l.length<20)continue;
      if(st.length&&++junk>=2)break;
    }
    while(st.length&&/:$/.test(st[st.length-1]))st.pop();
    return {st,tips,end:j};
  }
  let sb=null;const names=ingNames();
  sec.forEach((s,i)=>{if(s==='steps'){const b=stepBlock(i,names);if(b.st.length&&(!sb||b.st.length>sb.st.length))sb=b}});
  if(!sb&&ib){const b=stepBlock(ib.end,names);if(b.st.length)sb=b}
  /* losse tips en benodigdheden */
  let tips=sb?sb.tips.slice():[],tools=[];
  sec.forEach((s,i)=>{
    const rA=ib?ib.i0:sb?Math.max(0,sb.end-sb.st.length-3):0,rB=(sb?sb.end:ib?ib.end:N)+15;
    if(s==='tips'&&i>=rA&&i<=rB&&(!sb||i>=sb.end||i<(ib?ib.i0:0))){for(let j=i+1;j<N&&!sec[j];j++){const l=L[j];if(RJUNK.test(l)||RMETA.test(l)||/\?$/.test(l))break;if(isSent(l))tips.push(l);else if(tips.length)break}}
    if(s==='tools'){for(let j=i+1;j<N&&!sec[j];j++){const l=L[j];if(RJUNK.test(l)||RMETA.test(l)||glued(l)){if(tools.length)break;continue}if(isSent(l)||l.length>70)break;tools.push(l)}}
  });
  let ing=ib?ib.items:[],steps=sb?sb.st:[];
  steps=steps.filter(x=>{if(/^(tip|let op|weetje)\s*[:!]/i.test(x)||(/^[^.!?]{3,35}\?\s+\S/.test(x)&&steps.indexOf(x)>0)){tips.unshift(x.replace(/^(tip|weetje)\s*[:!]\s*/i,''));return false}return true});
  L.forEach((l,i)=>{const m=l.match(/^(tip|onze tip|extra tip)\s*[:!]\s*(.{8,})$/i);const rA=ib?ib.i0:0,rB=(sb?sb.end:ib?ib.end:N)+3;if(m&&i>=rA&&i<=rB&&(!ib||i>=ib.end))tips.push(m[2])});
  {const sT=new Set();tips=tips.map(x=>x.trim()).filter(x=>{const k=x.toLowerCase();if(sT.has(k)||steps.some(y=>y.toLowerCase()===k))return false;sT.add(k);return true}).slice(0,6)}
  /* geen kopjes gevonden: regel per regel inschatten */
  let title='';
  if(!ing.length&&!steps.length){
    const rest=[];let t0=-1;
    for(let i=0;i<N;i++){const l=L[i];if(RJUNK.test(l)||RMETA.test(l)||glued(l))continue;if(porOf(l)&&l.length<40)continue;if(durOf(l)&&l.length<25&&!isQtyStart(l))continue;
      if(t0<0&&!isQtyStart(l)&&!isSent(l)&&l.length<90){t0=i;continue}rest.push(l)}
    if(t0>=0)title=L[t0];
    let pend=null;for(const l of rest){if(qtyOnly(l)){pend=l;continue}const x=pend?pend+' '+l:l;pend=null;
      if(isSubhead(l))ing.push(l.replace(/[:：]?$/,':'));else if(isQtyStart(x)||(!isSent(x)&&x.split(' ').length<=5&&!/[.!?]$/.test(x)))ing.push(x);else steps.push(x.replace(/^\d{1,2}[.)]\s*/,''))}
  }
  /* ingrediënten opschonen: dubbels weg, gereedschap apart */
  const seenI=new Set();let subI='';ing=ing.filter(x=>{const k0=x.toLowerCase().replace(/\s+/g,' ');if(/:$/.test(x))subI=k0;const k=/:$/.test(x)?k0:subI+'|'+k0;if(seenI.has(k))return false;seenI.add(k);if(!/:$/.test(x)&&isToolLine(x)&&!(parseIng(x)||{}).pid){tools.push(x);return false}return true});
  /* één lange lap tekst: splitsen op nummers of zinnen */
  if(steps.length===1&&steps[0].length>220){const s=steps[0];const parts=/\s\d{1,2}[.)]\s/.test(s)?s.split(/\s(?=\d{1,2}[.)]\s)/):s.match(/[^.!?]+[.!?]+(\s|$)/g)||[s];
    const out=[];let cur='';for(const p of parts){cur=(cur+' '+p).trim();if(cur.length>=60||/\d[.)]\s/.test(p)){out.push(cur);cur=''}}if(cur)out.push(cur);steps=out}
  const A=ib?ib.i0:sb?Math.max(0,sb.end-sb.st.length-3):0,W0=Math.max(0,A-40),W1=sb?sb.end:Math.min(N,A+80);
  /* titel */
  if(!title){
    const ok=l=>l.length>=3&&l.length<=90&&!/^(serves|servings|yield|makes|portions?|personnes|pour\s+\d|porciones|raciones|porzioni|portionen|f[üu]r\s+\d|por[cç][õo]es|rende|voor\s+\d|\d+\s*(personen|porties|personnes|personas|persone|personen))/i.test(l)&&!RJUNK.test(l)&&!RMETA.test(l)&&!BRANDS.test(l)&&!glued(l)&&!RTAGLN.test(l)&&!secOf(l)&&!isQtyStart(l)&&!(porOf(l)&&l.replace(/\(?(voor\s+)?\d+\s*(personen|porties|pers\.?)\)?/i,'').trim().split(' ').length<2)&&!(durOf(l)&&l.length<30)&&!/^(totale tijd|totaal|bereidingstijd|voorbereiding|kooktijd|oventijd|baktijd|wachttijd|tijd|klaar in)\b/i.test(l)&&!/[.!?]$/.test(l)&&!/^\d/.test(l)&&l.split(' ').length<=14&&!SUBH.test(l);
    if(titleHint)title=titleHint;
    else{let best=null,bs=-1;for(let i=W0;i<A;i++){const l=L[i];if(!ok(l))continue;const c=cnt[l.toLowerCase()]||0,w=l.split(' ').length;
        if(ing.some(x=>x.toLowerCase()===l.toLowerCase()))continue;const sc=(c>=2&&w>=2?c*3:0)+(w>=2?2:0)+(l.length>=12?1:0)+(1-(A-i)/41);if(sc>bs){bs=sc;best=l}}
      if(best)title=best}
    if(!title&&opt.title)title=opt.title;
  }
  if(opt.title&&(!title||title.length<4))title=opt.title;
  title=String(title||'').replace(/\s*\(?(voor\s+)?\d+\s*(personen|porties|pers\.?)\)?\s*/i,' ').trim().replace(/\s*[-|–]\s*(recept|recepten|dagelijkse kost|leuke recepten|lekker en simpel|24kitchen|jumbo|albert heijn|allerhande|colruyt|delhaize|libelle lekker|okokorecepten)\b.*$/i,'').replace(/\s+recept$/i,'').replace(/^recept\s*:?\s*/i,'').trim();
  /* porties, tijd, soort, kenmerken */
  let por=ib&&ib.por||0;if(!por)for(const l of L){const p=porOf(l);if(p){por=p;break}}
  const inSteps=i=>sb&&i>=0&&i<sb.end&&L.indexOf(sb.st[0])>=0&&i>=L.indexOf(sb.st[0]);
  let tot=0,prep=0,cook=0,loose=0,ld=1e9;const setL=(v,i)=>{const dd=Math.abs(i-A);if(v&&dd<ld){loose=v;ld=dd}};
  L.forEach((l,i)=>{if(l.length>60||inSteps(i)||i<W0||i>W1+5)return;const m=l.match(/^(totale tijd|totaal|totale bereidingstijd|total time|total|bereidingstijd|bereiding|voorbereiding(stijd)?|prep(aration)?( time)?|kooktijd|oventijd|baktijd|cook( time)?|wachttijd|rusttijd|tijd)\s*:?\s*(.*)$/i);
    if(m){const v=durOf(m[m.length-1]);if(!v)return;const k=m[1].toLowerCase();if(/^tota/.test(k))tot=tot||v;else if(/^(voorbereiding|prep|bereiding)/.test(k))prep=prep||v;else if(/^(kook|oven|bak|cook)/.test(k))cook=cook||v;else if(!/wacht|rust/.test(k))loose=loose||v;return}
    if(l.length<=40&&/^\d+\s*(m|min|minuten|u|uur)\.?\s*(\+.*)?(bereiden|bereidingstijd|totaal|koken|oventijd|kooktijd)$/i.test(l)){prep=prep||durOf(l);return}
    if(l.length<=40&&/^\d+\s*(m|min|minuten|u|uur)\.?\s*\+/i.test(l)){setL(durOf(l),i);return}
    if(l.length<=22&&/^(\d+\s*(u|uur|h)\.?\s*(\d+\s*(m|min|minuten)?)?|\d+\s*(m|min\.?|minuten|minutes|mins))$/i.test(l))setL(durOf(l),i);
    if(/\d+\s*(min|minuten)\b/i.test(l)&&l.length<70&&(porOf(l)||/^(klaar in|in\s+\d+)/i.test(l)))setL(durOf(l),i)});
  const time=tot||(prep&&cook?prep+cook:0)||prep||loose||cook;
  let cat=null;
  for(const l of L){if(l.length>45)continue;const m=l.match(/^(type gerecht|soort gerecht|gerecht|gang|categorie|soort|course)\s*:?\s*(.+)$/i);if(m){cat=catOf(m[2]);if(cat)break}}
  if(!cat)for(let i=Math.max(0,A-12);i<=Math.min(N-1,W1+5);i++){const l=L[i];if(l.length<=30&&(RTAGLN.test(l)||/^[a-zé]+$/i.test(l))){cat=catOf(l);if(cat)break}}
  cat=cat||catTitle(title)||catOf(title)||null;
  const tags=[...new Set(L.slice(A,W1+10).filter(l=>l.length<=40&&(RTAGLN.test(l)||/^(kenmerken|tags|dieet)\s*:/i.test(l))).flatMap(tagsOf).concat(tagsOf(title)))];
  if(ing.some(x=>MEAT.test(x)||(()=>{const r=parseIng(x),p=r&&r.pid&&r.pid!=='-'&&prod(r.pid);return p&&(p.tags||[]).some(t=>t==='vlees'||t==='vis')})()))for(const t of ['Vegetarisch','Vegan']){const k=tags.indexOf(t);if(k>=0)tags.splice(k,1)}
  /* benodigdheden ook uit de stappen halen */
  const tl=[...new Set(tools.map(x=>capF(x.replace(/^[\s\-–•*]+/,'').trim())).filter(Boolean))];
  d._tools=tl.filter(x=>x.length<45&&!/(gmbh|ltd|b\.v\.|\binc\b|cookie|privacy|partner|©)/i.test(x));
  d.name=capF(title);d.ingT=ing.join('\n');d.stepsT=cleanSteps(steps).join('\n');d.toolsT=uniqTools(tl.concat(toolsFrom(steps,tl))).join('\n');d.tipsT=tips.join('\n');
  if(por)d.por=por;if(time)d.time=time;d.cat=cat||'d';d.tags=tags.filter(t=>RTAGS.includes(t));d._cat=!!cat;
  return d;
}
const isoMin=s=>{const m=String(s||'').match(/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?/i);return m?(+m[1]||0)*1440+(+m[2]||0)*60+(+m[3]||0):0};
const deHTML=v=>{if(v==null)return '';const ta=document.createElement('textarea');ta.innerHTML=String(v).replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,' ');return ta.value.replace(/[ \t]+/g,' ').trim()};
function ldToDraft(r,url){
  const d=blankDraft();d.name=deHTML(r.name).replace(/\s+recept$/i,'');d.url=url||'';
  const ys=[].concat(r.recipeYield||r.yield||[]).map(x=>String(x));const yy=ys.find(y=>/^\s*\d+\s*$/.test(y))||ys[0]||'',ym=yy.match(/\d+/);if(ym&&+ym[0]>0&&+ym[0]<100)d.por=+ym[0];
  d.time=isoMin(r.totalTime)||(isoMin(r.prepTime)+isoMin(r.cookTime))||'';
  const tools=[].concat(r.tool||[]).map(t=>deHTML(typeof t==='string'?t:t&&(t.name||t.text))).filter(Boolean);
  const seenI=new Set(),ing=[];[].concat(r.recipeIngredient||r.ingredients||[]).forEach(x=>{const s=deHTML(typeof x==='string'?x:x&&(x.text||x.name)).replace(/\s+/g,' ').trim();if(!s)return;const k=s.toLowerCase();if(seenI.has(k))return;seenI.add(k);if(isToolLine(s)&&!(parseIng(s)||{}).pid)tools.push(s);else ing.push(s)});
  d.ingT=ing.join('\n');
  const st=[],GEN=/^(bereiding(swijze)?|instructies|stappen|werkwijze|method|instructions|directions|recept|stap \d+)$/i,walk=x=>{if(!x)return;
    if(typeof x==='string'){deHTML(x.replace(/<\/p>|<\/li>/gi,'\n')).split(/\n+|(?<=[.!?])\s+(?=\d{1,2}[.)]\s)/).forEach(s=>{s=s.trim();if(s)st.push(s)});return}
    if(Array.isArray(x)){x.forEach(walk);return}
    if(x.itemListElement){const n=deHTML(x.name);if(n&&!GEN.test(n))st.push(n.replace(/:?$/,':'));walk(x.itemListElement);return}
    const t=deHTML(x.text||'')||deHTML(x.name||'');if(t)t.split(/\n+/).forEach(s=>s.trim()&&st.push(s.trim()))};
  walk(r.recipeInstructions);const tips=[],steps=splitTips(cleanSteps(st),tips);d.stepsT=steps.join('\n');d.tipsT=tips.join('\n');
  const tl=uniqTools(tools);d._tools=tl;d.toolsT=uniqTools(tl.concat(toolsFrom(steps,tl))).join('\n');
  const kw=[].concat(r.recipeCategory||[]).concat(r.keywords||[]).concat(r.suitableForDiet||[]).join(', ').replace(/https?:\/\/schema\.org\/|Diet\b/g,' ');
  const c=catOf([].concat(r.recipeCategory||[]).join(' '))||catTitle(d.name)||catOf(kw);d.cat=c||'d';d._cat=!!c;
  d.tags=tagsOf(kw).filter(t=>RTAGS.includes(t));
  let img=r.image;if(Array.isArray(img))img=img[0];if(img&&typeof img==='object')img=img.url||img.contentUrl;d._img=typeof img==='string'?img:null;
  return d;
}
/* websites laten zich meestal niet rechtstreeks lezen: dan via een gratis leesdienst (alleen de link van het recept gaat mee) */
async function getText(u,eind,hd){try{const h=await haal(u,eind,{headers:hd||{}},r=>r.ok?r.text():null);
  if(!h||h.length<400)return null;if(/Target URL returned error|You don't have permission to access|Access Denied|Just a moment\.\.\.|Attention Required|verify you are human|Please wait while your request is being verified|captcha/i.test(h.slice(0,3000)))return 'BLOCKED';return h}catch(e){return null}}
/* eind = één tijdslimiet voor alle pogingen samen */
async function fetchPage(url,eind){
  let h=await getText(url,Math.min(eind,straks(1500)));if(h&&h!=='BLOCKED')return {html:h};
  const j=await getText('https://r.jina.ai/'+url,eind,{'X-Return-Format':'html'});if(j&&j!=='BLOCKED'&&/<(html|body|div|script)/i.test(j))return {html:j};
  if(j!=='BLOCKED'&&performance.now()<eind-500){h=await getText('https://r.jina.ai/'+url,eind);if(h&&h!=='BLOCKED')return {md:h}}
  return null;
}
function parseJSONsafe(s){try{return JSON.parse(s)}catch(e){try{return JSON.parse(s.replace(/[\u0000-\u001f]+/g,' '))}catch(e2){return null}}}
function htmlText(doc){
  const body=doc.body;if(!body)return '';
  body.querySelectorAll('script,style,noscript,svg,iframe,nav,header,footer,aside,form,button,select').forEach(x=>x.remove());
  const h=body.innerHTML.replace(/<br\s*\/?>/gi,'\n').replace(/<li\b[^>]*>/gi,'\n- ').replace(/<(p|h\d|div|tr|section|article|ul|ol|dt|dd|figcaption|label|table|header|main)\b[^>]*>/gi,'\n').replace(/<\/(p|li|h\d|div|tr|section|article|ul|ol|dt|dd|figcaption|label|table)>/gi,'\n').replace(/<[^>]+>/g,' ');
  const ta=document.createElement('textarea');ta.innerHTML=h;return ta.value.split('\n').map(x=>x.replace(/[ \t\u00a0]+/g,' ').trim()).filter(Boolean).join('\n');
}
async function fromURL(url,eind){
  const pg=await fetchPage(url,eind);if(!pg)return null;
  if(pg.md){const d=parseRecipeText(pg.md);d.url=url;return d.ingT?d:null}
  const doc=new DOMParser().parseFromString(pg.html,'text/html');
  const find=o=>{if(!o||typeof o!=='object')return null;if(Array.isArray(o)){for(const x of o){const r=find(x);if(r)return r}return null}
    const t=o['@type'];if(t==='Recipe'||(Array.isArray(t)&&t.includes('Recipe')))return o;return find(o['@graph'])||(o.mainEntity&&find(o.mainEntity))||(o.mainEntityOfPage&&typeof o.mainEntityOfPage==='object'&&find(o.mainEntityOfPage))};
  let ld=null;for(const s of doc.querySelectorAll('script[type="application/ld+json"]')){const j=parseJSONsafe(s.textContent);const r=j&&find(j);if(r){ld=ldToDraft(r,url);break}}
  const mt=p=>{const e=doc.querySelector('meta[property="'+p+'"],meta[name="'+p+'"]');return e&&e.content?deHTML(e.content):''};
  const ogT=mt('og:title').replace(/\s*[|–-]\s*[^|–-]{2,40}$/,''),ogI=mt('og:image');
  const tx=parseRecipeText(htmlText(doc),{title:ogT});
  const d=ld||tx;if(!d.ingT&&!d.stepsT)return null;
  if(ld){
    const cntL=t=>t.split('\n').filter(x=>x.trim()&&!/:$/.test(x.trim())).length;
    if(cntL(d.stepsT)<=2&&cntL(tx.stepsT)>cntL(d.stepsT)||cntL(tx.stepsT)>=cntL(d.stepsT)+3)d.stepsT=tx.stepsT;
    const ldB=d.ingT.split('\n').filter(Boolean).map(x=>ingBase((parseIng(x)||{}).name||'')).filter(x=>x.length>=3),txL=tx.ingT.toLowerCase();
    if(!d.ingT||(cntL(tx.ingT)>=cntL(d.ingT)&&ldB.filter(b=>txL.includes(b)).length>=ldB.length*.7&&/:\n|:$/.test(tx.ingT)))d.ingT=tx.ingT;
    const tp=(d.tipsT?d.tipsT.split('\n'):[]).concat(tx.tipsT?tx.tipsT.split('\n'):[]);d.tipsT=[...new Set(tp.filter(Boolean))].slice(0,6).join('\n');
    if(!d.name)d.name=tx.name||ogT;
    d.toolsT=uniqTools(d._tools.concat(tx._tools,d.toolsT.split('\n'))).join('\n');
    if(!d.time&&tx.time)d.time=tx.time;if(!d._cat&&tx._cat)d.cat=tx.cat;d.tags=[...new Set([...d.tags,...tx.tags])];
  }
  d.url=url;if(!d._img&&ogI)d._img=ogI;if(!d.name&&ogT)d.name=ogT;
  return d;
}
const isTT=u=>/(^|\.)tiktok\.com$/i.test((()=>{try{return new URL(u).hostname}catch(e){return ''}})());
function ttTitle(t){let l=(t.split('\n').map(cleanLine).find(x=>x&&!/^#/.test(x))||'');
  l=l.replace(/(\s#[\wÀ-ÿ]+)+/g,'').replace(/\b(recept|recipe|ingredi[eë]nten)\b\s*[:!.]*\s*$/i,'').replace(/[(\[]?(⬇|👇|↓)[)\]]?/g,'').trim();
  l=l.replace(/^(recept|recipe)\s*[:\-–]?\s+/i,'');const m=l.match(/^(.{8,80}?)[.!?]+\s+\S/);if(m)l=m[1];l=l.replace(/[\s:!.,\-–]+$/,'').replace(/!+/g,'');return l.length>=3&&!RSEC.ing.test(l)?capF(l.slice(0,90)):''}
async function fromTikTok(url,eind){
  const h=await getText('https://r.jina.ai/'+url,eind,{'X-Return-Format':'html'});
  let cap='',img='',who='',m;
  if(h&&h!=='BLOCKED'&&(m=h.match(/<script[^>]*id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/))){
    const j=parseJSONsafe(m[1]);const it=j&&j.__DEFAULT_SCOPE__&&j.__DEFAULT_SCOPE__['webapp.video-detail'];const s=it&&it.itemInfo&&it.itemInfo.itemStruct;
    if(s){cap=Array.isArray(s.contents)&&s.contents.length?s.contents.map(c=>c&&c.desc||'').join('\n'):(s.desc||'');
      if(!/\n/.test(cap))cap=cap.replace(/\s{2,}/g,'\n');
      const v=s.video||{};img=v.originCover||v.cover||(s.imagePost&&s.imagePost.cover&&s.imagePost.cover.imageURL&&s.imagePost.cover.imageURL.urlList&&s.imagePost.cover.imageURL.urlList[0])||'';who=s.author&&(s.author.nickname||s.author.uniqueId)||''}}
  if(!cap&&performance.now()<eind-500){const md=await getText('https://r.jina.ai/'+url,eind);const a=md&&md!=='BLOCKED'&&md.match(/!\[Image \d+:\s*([^\]]{40,})\]/);if(a)cap=a[1].replace(/\s{2,}/g,'\n')}
  if(!cap)return null;
  cap=cap.replace(/(^|\s)#[\wÀ-ÿ]+/g,'$1');
  cap=cap.split('\n').map(l=>{const ps=l.replace(/[.\s]+$/,'').split(/\s*[,;]\s+/);return ps.length>=3&&ps.filter(x=>isQtyStart(cleanLine(x))).length>=ps.length*.6?ps.join('\n'):l}).join('\n');
  const d=parseRecipeText(cap);let nm=ttTitle(cap);
  if(nm.length>55){const q=cap.match(/[‘"“']([^’"”'\n]{8,60})[’"”']/);nm=q?capF(q[1]):d.name&&d.name.length<=55?d.name:nm.slice(0,60).replace(/\s+\S*$/,'')+'…'}
  if(nm)d.name=nm;
  {const pm=cap.match(/\b(?:voor|recept voor)\s+(\d{1,2})\s*(?:personen|porties|pers\b)/i);if(d.por===2&&pm&&+pm[1]>0)d.por=+pm[1]}
  d.url=url;if(img)d._img=img;d._tt=true;d._who=who;d._hasRec=!!(d.ingT&&d.ingT.split('\n').filter(x=>x&&!/:$/.test(x)).length>=2);
  return d}
async function grabImg(u,id){
  if(!webURL(u))return false;
  for(const src of ['https://wsrv.nl/?url='+encodeURIComponent(u)+'&w=1100&output=jpg',u]){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);const r=await fetch(src,{signal:c.signal});clearTimeout(t);if(!r.ok)continue;const b=await r.blob();if(b.size>2000&&/^image\//.test(b.type||'image/')){await fotoPut(id,await shrinkPhoto(b));return true}}catch(e){}}
  return false;
}
/* ---------- Recepten: vertalen naar het Nederlands ---------- */
const LANGN={en:'het Engels',fr:'het Frans',de:'het Duits',es:'het Spaans',it:'het Italiaans',pt:'het Portugees'};
const LANGW={
 nl:/(?:^|[^\p{L}])(de|het|een|en|van|met|voor|je|tot|minuten|snijd|voeg|laat|ui|uien|zout|peper|eetlepels?|theelepels?|gram|ongeveer|tot|daarna|toe|bak|kook|meng|olie)(?=[^\p{L}]|$)/gu,
 en:/(?:^|[^\p{L}])(the|and|with|of|to|for|minutes|until|add|stir|cups?|tbsp|tsp|tablespoons?|teaspoons?|chopped|into|over|heat|oven|salt|pepper|large|sliced|minced|then|about|serve|bake|cook|onion|garlic)(?=[^\p{L}]|$)/gu,
 fr:/(?:^|[^\p{L}])(le|la|les|et|avec|pour|des|du|une|dans|ajouter|ajoutez|cuillères?|sel|poivre|faire|jusqu|puis|cuire|four|oignon|ail|beurre)(?=[^\p{L}]|$)/gu,
 de:/(?:^|[^\p{L}])(der|die|das|und|mit|für|eine?|hinzufügen|geben|esslöffel|teelöffel|salz|pfeffer|zwiebeln?|bis|den|auf|dann|backofen|knoblauch|minuten)(?=[^\p{L}]|$)/gu,
 es:/(?:^|[^\p{L}])(el|los|las|y|con|para|minutos|añadir|agregar|cucharadas?|sal|pimienta|hasta|una|cebolla|ajo|horno|luego|aceite)(?=[^\p{L}]|$)/gu,
 it:/(?:^|[^\p{L}])(il|lo|gli|con|per|di|minuti|aggiungere|aggiungete|cucchiai[on]?|sale|pepe|fino|cipolla|aglio|forno|poi|olio|della|del)(?=[^\p{L}]|$)/gu,
 pt:/(?:^|[^\p{L}])(os|com|para|minutos|adicione|acrescente|colheres?|pimenta|até|uma|um|cebola|alho|forno|depois|azeite|do|da)(?=[^\p{L}]|$)/gu};
function langOf(t){t=String(t||'').toLowerCase().slice(0,6000);const sc={};for(const k in LANGW)sc[k]=(t.match(LANGW[k])||[]).length;
  let best='nl';for(const k in sc)if(sc[k]>sc[best])best=k;return best!=='nl'&&sc[best]>=5&&sc[best]>=sc.nl*1.6?best:'nl'}
/* hoeveelheden en eenheden omzetten vóór het vertalen */
const QRE=/^((?:\d+\s+)?\d+(?:[.,\/]\d+)?\s*[½¼¾⅓⅔⅛]?|[½¼¾⅓⅔⅛])(?:\s*(?:-|–|to|à|a|bis|o|ou)\s*((?:\d+\s+)?\d+(?:[.,\/]\d+)?|[½¼¾⅓⅔⅛]))?\s*/i;
const qNum=q=>{q=String(q||'').trim();let v=0;const fr=q.match(/[½¼¾⅓⅔⅛]/);if(fr){v+=FRC[fr[0]];q=q.replace(fr[0],'').trim()}
  for(const p of q.split(/\s+/).filter(Boolean)){if(/\//.test(p)){const [a,b]=p.split('/');v+=(+a)/(+b||1)}else v+=parseFloat(p.replace(',','.'))||0}return v};
const rnd=v=>v>=50?Math.round(v/5)*5:v>=10?Math.round(v):Math.round(v*10)/10;
const LIQ=/\b(milk|water|broth|stock|cream|juice|oil|wine|vinegar|syrup|buttermilk|lait|eau|bouillon|crème|jus|huile|vin|vinaigre|milch|wasser|brühe|sahne|saft|öl|wein|leche|agua|caldo|nata|zumo|jugo|aceite|vino|latte|acqua|brodo|panna|succo|olio|leite|água|creme|suco|azeite)\b/i;
const FUNIT=[
 [/^(fl\.?\s*oz\.?|fluid ounces?)\b/i,v=>[rnd(v*29.6),'ml']],
 [/^(tablespoons?|tbsps?\.?|tbs\.?|tbl\.?|esslöffel|el|c\.?\s?à\.?\s?s(oupe)?\.?|cuill(è|e)res? à soupe|cucharadas?|cda\.?|cucchiai[o]?|colher(es)? de sopa)(?=\s|$|\.)/i,v=>[v,'el']],
 [/^(teaspoons?|tsps?\.?|teelöffel|tl|c\.?\s?à\.?\s?c(afé)?\.?|cuill(è|e)res? à café|cucharaditas?|cdta\.?|cucchiain[oi]|colher(es)? de chá)(?=\s|$|\.)/i,v=>[v,'tl']],
 [/^(cups?)(?=\s|$)/i,(v,r)=>LIQ.test(r)?[rnd(v*240),'ml']:[rnd(v),v>1?'kopjes':'kopje']],
 [/^(ounces?|oz\.?)(?=\s|$)/i,v=>[rnd(v*28.35),'g']],
 [/^(pounds?|lbs?\.?)(?=\s|$)/i,v=>[rnd(v*453.6),'g']],
 [/^(sticks? (of )?butter)/i,v=>[rnd(v*113),'g boter'],1],
 [/^(sticks?)(?=\s|$)/i,v=>[rnd(v*113),'g']],
 [/^(quarts?|qt\.?)(?=\s|$)/i,v=>[rnd(v*946),'ml']],
 [/^(pints?|pt\.?)(?=\s|$)/i,v=>[rnd(v*473),'ml']],
 [/^(inch(es)?|in\.)(?=\s|$)/i,v=>[rnd(v*2.5),'cm']],
 [/^(cloves?|gousses?|zehen?|dientes?|spicchi[o]?|dentes?)(?=\s|$)/i,v=>[v,v>1?'teentjes':'teentje']],
 [/^(pinch(es)?|pincées?|prisen?|pizcas?|pizzichi|pizzico|pitadas?)(?=\s|$)/i,v=>[v,'snufje']],
 [/^(dash(es)?|splash(es)?)(?=\s|$)/i,v=>[v,'scheutje']],
 [/^(cans?|tins?|boîtes?|dosen?|latas?|lattin[ae])(?=\s|$)/i,v=>[v,v>1?'blikken':'blik']],
 [/^(slices?|tranches?|scheiben?|rebanadas?|fette|fatias?)(?=\s|$)/i,v=>[v,v>1?'plakjes':'plakje']],
 [/^(handfuls?|poignées?)(?=\s|$)/i,v=>[v,'handje']],
 [/^(sprigs?|brins?|zweige?|ramitas?|rametti)(?=\s|$)/i,v=>[v,'takjes']],
 [/^(bunch(es)?|bouquets?|bund|manojos?|mazzi?)(?=\s|$)/i,v=>[v,'bosje']],
 [/^(packages?|packs?|packets?|paquets?|packungen?|paquetes?|confezion[ei])(?=\s|$)/i,v=>[v,'pak']],
 [/^(g|gr|grams?|grammes?|gramm|gramos|grammi|gramas)(?=\s|$|\.)/i,v=>[v,'g']],
 [/^(kg|kilos?|kilograms?)(?=\s|$|\.)/i,v=>[v,'kg']],
 [/^(ml|millilit(er|re)s?)(?=\s|$|\.)/i,v=>[v,'ml']],
 [/^(cl)(?=\s|$|\.)/i,v=>[v,'cl']],[/^(dl)(?=\s|$|\.)/i,v=>[v,'dl']],
 [/^(l|lit(er|re)s?|litros?|litri)(?=\s|$|\.)/i,v=>[v,'l']]];
const fmtN=v=>String(v).replace('.',',');
function splitForeignIng(l){
  const m=l.match(QRE);if(!m||!m[1].trim())return {pre:'',name:l};
  let rest=l.slice(m[0].length).trim(),v=qNum(m[1]),v2=m[2]?qNum(m[2]):0;
  for(const [re,fn] of FUNIT){const u=rest.match(re);if(u){const r2=rest.slice(u[0].length).trim().replace(/^(of|de|di|del|della|von|do|da)\s+/i,'').replace(/^(d['’]|dell['’])/i,'').trim();
    const [a,unit]=fn(v,r2),b=v2?fn(v2,r2)[0]:0;return {pre:fmtN(a)+(b?'-'+fmtN(b):'')+' '+unit,name:r2}}}
  const w=(rest.split(/\s+/)[0]||'').toLowerCase();if(w.length>1&&RU[w])return {pre:m[0].trim()+' '+w,name:rest.slice(w.length).trim()};
  return {pre:m[0].trim(),name:rest};
}
function convTemps(s){return s.replace(/(\d{3})\s*(?:°|º|degrees?)\s*F(ahrenheit)?\b/gi,(x,f)=>Math.round(((+f)-32)*5/9/5)*5+' °C').replace(/(\d{3})\s*F\b/g,(x,f)=>+f>=250&&+f<=550?Math.round(((+f)-32)*5/9/5)*5+' °C':x)
  .replace(/(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)[\s-]?(?:inch(?:es)?|in\.)/gi,(x,a,b)=>fmtN(rnd(parseFloat(a.replace(',','.'))*2.5))+'x'+fmtN(rnd(parseFloat(b.replace(',','.'))*2.5))+' cm')
  .replace(/(\d+(?:[.,]\d+)?)[\s-]?(?:inch(?:es)?|inches)\b/gi,(x,n)=>fmtN(rnd(parseFloat(n.replace(',','.'))*2.5))+' cm')}
/* vertalen: eerst op het toestel zelf (Chrome), anders via MyMemory */
const TRC=new Map();let trDev=null;
async function trMyMemory(seg,src){
  const k=src+'|'+seg;if(TRC.has(k))return TRC.get(k);
  const j=await haal('https://api.mymemory.translated.net/get?q='+encodeURIComponent(seg)+'&langpair='+src+'|nl',straks(WACHT),null,r=>{if(!r.ok)throw new Error(r.status===429?'quota':'net');return r.json()});
  const tx=j&&j.responseData&&j.responseData.translatedText;
  if(!tx||j.quotaFinished||/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(tx)||+j.responseStatus>=400)throw new Error(/USED ALL|quota/i.test(tx||'')||j.quotaFinished||+j.responseStatus===429?'quota':'net');
  const out=deHTML(tx);TRC.set(k,out);return out}
function segs(l){if(new TextEncoder().encode(l).length<=450)return [l];const out=[];let cur='';for(const s of l.split(/(?<=[.!?;])\s+/)){if(cur&&new TextEncoder().encode(cur+' '+s).length>450){out.push(cur);cur=s}else cur=cur?cur+' '+s:s}if(cur)out.push(cur);
  return out.flatMap(x=>new TextEncoder().encode(x).length<=450?[x]:x.match(/.{1,150}(\s|$)/g)||[x])}
const within=(pr,ms)=>Promise.race([pr,new Promise((_,rej)=>setTimeout(()=>rej(new Error('traag')),ms))]);
async function trLines(lines,src){
  const need=[...new Set(lines.filter(l=>l&&/\p{L}{2,}/u.test(l)))];const map=new Map();
  let how='';
  try{if(trDev!==false&&self.Translator&&Translator.availability){const av=await within(Translator.availability({sourceLanguage:src,targetLanguage:'nl'}),3000);
    if(av==='available'||av==='downloadable'||av==='downloading'){const t=await within(Translator.create({sourceLanguage:src,targetLanguage:'nl'}),av==='available'?5000:20000);
      for(const l of need){const k=src+'|'+l;if(!TRC.has(k))TRC.set(k,await within(t.translate(l),8000));map.set(l,TRC.get(k))}how='toestel';trDev=true}else trDev=false}}catch(e){map.clear();how='';trDev=false}
  if(!how){how='mymemory';let i=0;const all=need.map(l=>({l,s:segs(l),o:[]}));const jobs=all.flatMap(a=>a.s.map((s,k)=>({a,s,k})));let err=null;
    const run=async()=>{while(i<jobs.length&&!err){const j=jobs[i++];try{j.a.o[j.k]=await trMyMemory(j.s,src)}catch(e){err=e}}};
    await Promise.all([run(),run(),run()]);if(err)throw err;all.forEach(a=>map.set(a.l,a.o.join(' ')))}
  return lines.map(l=>map.has(l)?map.get(l):l)}
/* duurt het langer dan ms, dan tonen we het recept onvertaald. Wat al klaar was, blijft onthouden: een tweede keer gaat sneller. */
async function toDutch(d,ms){
  const src=langOf([d.name,d.ingT,d.stepsT,d.tipsT].join('\n'));if(src==='nl')return null;
  const ing=(d.ingT||'').split('\n').map(l=>{const t=l.trim();if(!t)return {pre:'',name:''};if(/:$/.test(t))return {pre:'',name:t,head:1};return splitForeignIng(t)});
  const steps=(d.stepsT||'').split('\n').map(convTemps),tips=(d.tipsT||'').split('\n').map(convTemps),tools=(d.toolsT||'').split('\n');
  const L=[d.name||''].concat(ing.map(x=>x.name),steps,tips,tools);
  let TR;try{TR=await within(trLines(L,src),ms)}catch(e){d.ingT=ing.map(x=>x.pre?x.pre+' '+x.name:x.name).join('\n');d.stepsT=steps.join('\n');d.tipsT=tips.join('\n');throw e}
  let i=0;
  const nm=TR[i++];const ingN=ing.map(x=>{let t=TR[i++]||'';if(x.head)return t.replace(/[\s:：.]*$/,':');if(!x.pre)return t;return x.pre+' '+(t.charAt(0).toLowerCase()+t.slice(1))});
  const st=steps.map(()=>TR[i++]),tp=tips.map(()=>TR[i++]),to=tools.map(()=>TR[i++]);
  d.name=capF((nm||'').trim());d.ingT=ingN.join('\n');d.stepsT=st.join('\n');d.tipsT=tp.join('\n');d.toolsT=to.map(x=>capF((x||'').trim())).join('\n');
  if(!d._cat){const c=catTitle(d.name)||catOf(d.name);if(c)d.cat=c}
  d.tags=[...new Set([...(d.tags||[]),...tagsOf(d.name)])];d._lang=src;return src}
async function importRecipe(raw,ms,stap){const r=await importRecipe0(raw,straks(ms));
  if(r.how!=='nolink'&&(r.d.ingT||r.d.stepsT)){if(stap&&langOf([r.d.name,r.d.ingT,r.d.stepsT,r.d.tipsT].join('\n'))!=='nl')stap();try{await toDutch(r.d,WACHT)}catch(e){r.d._trFail=e&&e.message==='quota'?'quota':'net';r.d._lang=langOf([r.d.name,r.d.ingT,r.d.stepsT].join('\n'))}}
  return r}
async function importRecipe0(raw,eind){
  const s=String(raw||'').trim(),um=s.match(/https?:\/\/[^\s<>"]+/);
  if(um&&s.replace(um[0],'').trim().length<200){
    const url=um[0].replace(/[).,]+$/,'');
    const net=navigator.onLine!==false;
    if(isTT(url)){const d=net&&await fromTikTok(url,eind);if(d)return {d,how:d._hasRec?'tiktok':'ttnorec'};const x=blankDraft();x.url=url;return {d:x,how:'nolink',tt:true,offline:!net,url}}
    const d=net&&await fromURL(url,eind);if(d)return {d,how:'link'};
    const x=blankDraft();x.url=url;const rest=s.replace(um[0],'').trim();
    if(rest.length>3)x.name=rest.split('\n')[0].slice(0,90);
    else{try{const sl=decodeURIComponent(new URL(url).pathname).split('/').filter(Boolean).pop()||'';const w=sl.replace(/\.(html?|php|aspx?)$/,'').replace(/^r-r?\d+$/i,'').replace(/[-_]+/g,' ').replace(/\s\d{3,}$/,'').replace(/^\d+\s/,'').trim();if(w.split(' ').length>=2)x.name=capF(w.replace(/\s+recept$/,''))}catch(e){}}
    return {d:x,how:'nolink',offline:!net,url};
  }
  const d=parseRecipeText(s);if(um&&!d.url)d.url=um[0];return {d,how:'text'};
}

/* ---------- Recepten: lijst met zoeken en filters ---------- */
const recF=()=>st.rf||(st.rf={inc:'',exc:'',min:'',max:'',tags:[]});
const recFN=()=>{const f=recF();return (f.inc?1:0)+(f.exc?1:0)+(f.min||f.max?1:0)+f.tags.length};
let riC=new WeakMap(),riV=-1;
/* waarden, kenmerken en zoektekst van een bewaard recept */
function recInfo(r){if(riV!==prodV){riC=new WeakMap();riV=prodV}let h=riC.get(r);
  if(!h){const N=recNut(r);h={N,tags:recTags(r,N),naam:norm(r.name),ingN:(r.ing||[]).filter(i=>!i.head).map(i=>norm(i.name)).join(' | ')};riC.set(r,h)}return h}
function recList(){
  const q=norm(st.rq||''),f=recF(),sp=x=>x.split(',').map(norm).filter(Boolean),inc=sp(f.inc),exc=sp(f.exc);
  return Object.entries(S.recipes).map(([id,r])=>({id,r,...recInfo(r)}))
   .filter(x=>!st.rcat||x.r.cat===st.rcat)
   .filter(x=>!st.rcan||recHave(x.r).all)
   .filter(x=>!q||mScore(q,x.naam)||x.ingN.includes(q))
   .filter(x=>inc.every(w=>x.ingN.includes(w)))
   .filter(x=>!exc.some(w=>x.ingN.includes(w)))
   .filter(x=>!f.min||x.N.per.kcal>=num(f.min)).filter(x=>!f.max||x.N.per.kcal<=num(f.max))
   .filter(x=>f.tags.every(t=>x.tags.includes(t)))
   .filter(x=>!st.rster||x.r.stars)
   .sort((a,b)=>(st.rster?b.r.stars-a.r.stars:0)||(b.r.at||0)-(a.r.at||0));
}
const isegHTML=()=>'<div class="seg iseg"><button data-iseg="recepten" class="'+(st.iseg!=='ideeen'?'sel':'')+'">Mijn recepten</button><button data-iseg="ideeen" class="'+(st.iseg==='ideeen'?'sel':'')+'">Ideeën voor nu</button></div>';
function viewRecipes(){
  const f=recF(),nf=recFN(),n=Object.keys(S.recipes).length,T=Object.keys(tasted()).filter(id=>S.recipes[id]).length;
  return '<section class="hero"><div class="wrap">'+isegHTML()+
   '<div class="datebar"><h2>Recepten<small>'+n+(n===1?' recept':' recepten')+(n?(T?' · '+T+' geproefd':''):' in je boek')+'</small></h2>'+(n?'<span class="proef" role="img" title="Proefboekje" aria-label="'+T+' van '+n+' recepten geproefd"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="pt"/><circle cx="18" cy="18" r="15" class="pp" pathLength="100" stroke-dasharray="'+(T/n*100).toFixed(1)+' 100"/></svg></span>':'')+'<button class="btn sm pri" data-rnew>'+I.plus+'Nieuw recept</button></div>'+
   '<div class="sbox rs">'+I.search+'<input type="search" id="rq" enterkeyhint="search" placeholder="Zoek recept of ingrediënt…" value="'+esc(st.rq||'')+'" autocomplete="off" aria-label="Zoek recept of ingrediënt"><button class="sbtn'+(nf||st.rfOpen?' on':'')+'" data-rfopen aria-expanded="'+!!st.rfOpen+'" aria-label="Filters">'+I.filter+(nf?'<i class="nb2">'+nf+'</i>':'')+'</button></div>'+
   '<div class="chips scroll" style="margin-top:12px;margin-bottom:0">'+[['','Alles'],...SLOTS].map(([c,nm])=>'<button data-rcat="'+c+'" class="'+((st.rcat||'')===c?'sel':'')+'">'+nm+'</button>').join('')+(haveCtx().any||st.rcan?'<button data-rcan class="can'+(st.rcan?' sel':'')+'" aria-pressed="'+!!st.rcan+'">'+I.ok+'Kan ik nu maken</button>':'')+(st.rster||Object.values(S.recipes).some(x=>x.stars)?'<button data-rster class="can'+(st.rster?' sel':'')+'" aria-pressed="'+!!st.rster+'">'+I.starF+'Hoogste score</button>':'')+'</div>'+
  '</div></section><main class="wrap">'+
   (st.rfOpen?'<section class="card rfil"><div class="frow"><div><label class="f" for="rfi">Met ingrediënt</label><input type="text" id="rfi" value="'+esc(f.inc)+'" placeholder="bv. kip, spinazie"></div><div><label class="f" for="rfe">Zonder ingrediënt</label><input type="text" id="rfe" value="'+esc(f.exc)+'" placeholder="bv. noten, room"></div></div>'+
    '<label class="f">Calorieën per portie</label><div class="frow" style="grid-template-columns:1fr auto 1fr;align-items:center"><input type="text" inputmode="numeric" id="rfmin" value="'+esc(f.min)+'" placeholder="van"><span class="note">tot</span><input type="text" inputmode="numeric" id="rfmax" value="'+esc(f.max)+'" placeholder="tot"></div>'+
    '<label class="f">Kenmerken</label><div class="chips">'+RTAGS.map(t=>'<button data-rft="'+t+'" class="'+(f.tags.includes(t)?'sel':'')+'">'+t+'</button>').join('')+'</div>'+
    '<div class="actions" style="padding-bottom:0"><button class="btn sm" data-rfclear>Filters wissen</button><button class="btn sm pri" data-rfopen>Toon recepten</button></div></section>':'')+
   '<div id="rlist"></div>'+
   '<p class="note" style="margin-top:16px">Tip: deel een recept vanuit Chrome naar deze app (Delen → Mijn voeding), of plak een link of tekst bij Nieuw recept. Ik maak er een recept van in dezelfde opmaak.</p></main>';
}
function fillRecList(){
  const el=$('#rlist');if(!el)return;const L=recList(),n=Object.keys(S.recipes).length;
  const hvOn=haveCtx().any;
  el.innerHTML=L.length?'<div class="rgrid">'+L.map((x,i)=>recCardHTML(x,hvOn?recHave(x.r):null,i>=8)).join('')+'</div>':
   n?'<div class="card empty">'+ILL.bowl+'<b>Geen recepten gevonden</b><p>Pas je zoekwoord of filters aan.</p><div class="actions"><button class="btn" data-rfclear>Filters wissen</button></div></div>':
   '<div class="card empty">'+ILL.book+'<b>Je receptenboek is nog leeg</b><p>Plak een link (ook van TikTok) of de tekst van een recept, of schrijf je eigen recept. Elk recept krijgt dezelfde overzichtelijke opmaak.</p><div class="actions"><button class="btn pri" data-rnew>'+I.plus+'Eerste recept</button></div></div>';
  fillFotos(el);tekenVerder(el);
}
/* de eerste kaarten staan er meteen met tekening, de rest volgt in kleine stapjes (de kaart heeft al zijn maat) */
function tekenVerder(el){const rij=[...el.querySelectorAll('[data-teken]')];
  const stap=()=>{rij.splice(0,6).forEach(x=>{const r=S.recipes[x.dataset.teken];x.removeAttribute('data-teken');if(r)x.insertAdjacentHTML('afterbegin',recDish(r))});if(rij.length&&el.isConnected)setTimeout(stap,0)};
  if(rij.length)requestAnimationFrame(()=>setTimeout(stap,0))}
function bindRec(){
  const q=$('#rq');if(!q)return;q.addEventListener('input',e=>{st.rq=e.target.value;fillRecList()});
  const f=recF();[['#rfi','inc'],['#rfe','exc'],['#rfmin','min'],['#rfmax','max']].forEach(([s,k])=>{const x=$(s);if(x)x.addEventListener('input',e=>{f[k]=e.target.value;fillRecList();const b=document.querySelector('[data-rfopen] .nb2');if(b)b.textContent=recFN()})});
  fillRecList();
}

/* ---------- Getekende gerechtjes (receptkaarten zonder foto) ----------
   Elk gerecht wordt opgebouwd uit wat er echt in zit, in dezelfde lijnstijl als Mijn Maatje. */
const recDish=r=>dishSVG(r.name,r.cat,(r.ing||[]).filter(i=>i&&!i.head).map(i=>i.name||'').slice(0,14),(r.steps||r.st||[]).map(x=>typeof x==='string'?x:x&&x.t||'').join(' '));

/* ---------- Speelse motivatie: statistiek, mijlpalen, weekuitdaging, plantje ---------- */
let spC=null;
const itNames=i=>[i.name,...(i.parts||[]).map(p=>p.name)].filter(Boolean).join(' ').toLowerCase();
const itPids=i=>i.pid?[i.pid]:(i.parts||[]).map(p=>p.pid||p.id).filter(Boolean);
/* zaadjes: het saldo wordt altijd opnieuw uit je dagen berekend. Dagen voor ZVAN volgen ZA, dagen vanaf ZVAN volgen ZN (rustiger, v57).
   Verlaag ZA en ZN nooit en verschuif ZVAN niet, anders verdwijnt wat iemand al gespaard had. Een nieuw tempo = een nieuwe datum erbij. */
const ZA={mom:2,dag:4,eBijna:2,eiwit:4,slok:1,water:3,groen:1,fruit:1,reeks:3,reeksB:10,week:25,start:25,gf:0};
const ZN={mom:0,dag:2,eBijna:1,eiwit:2,slok:0,water:1,groen:0,fruit:0,reeks:5,reeksB:5,week:10,gf:1},ZVAN='2026-12-29',zTar=k=>k>=ZVAN?ZN:ZA;
/* één dag: enkel opnieuw rekenen als die dag, je doelen of je producten veranderden */
let dgC=new WeakMap(),dgS='',dgG=null;
function dagStat(k,wg){
  const g0=goals(),s=wg+'|'+prodV;if(dgG!==g0||dgS!==s){dgC=new WeakMap();dgG=g0;dgS=s}
  const d=S.days[k];if(!d)return null;const h=dgC.get(d);if(h)return h;
  const its=d.items||[],sl=new Set(its.map(i=>i.slot)),full=sl.size>=2,Z=zTar(k);let x=Math.min(4,sl.size)*Z.mom+(full?Z.dag:0),ph=false;
  if(its.length){const t=dayTot(k),g=gDay(k);ph=hitG('p',t.p,goals().p);if(ph)x+=Z.eiwit;else if(t.p>=goals().p*.75)x+=Z.eBijna;
    const ct=new Set(its.flatMap(itPids).map(p=>(prod(p)||{}).cat));if(ct.has('groente'))x+=Z.groen;if(ct.has('fruit'))x+=Z.fruit;if(ct.has('groente')||ct.has('fruit'))x+=Z.gf}
  const w=wSum(k),wh=w>0&&w>=wg;x+=wh?Z.water:w>0?Z.slok:0;
  const r={x,full,ph,wh,n:its.length,rids:its.filter(i=>i.rid).map(i=>i.rid)};dgC.set(d,r);return r;
}
function dstats(){
  if(spC&&spC.td===today())return spC;
  const td=today(),wg=wGoal(),o={td,full:0,fullN:0,pHits:0,wHits:0,rids:{},per:{},tdE:0,earn:ZA.start};
  Object.keys(S.days).sort().forEach(k=>{if(k>td)return;const r=dagStat(k,wg)||{x:0,full:false,ph:false,wh:false,n:0,rids:[]};
    if(r.full){o.full++;if(k>=ZVAN)o.fullN++}if(r.ph)o.pHits++;if(r.wh)o.wHits++;r.rids.forEach(id=>{if(!o.rids[id])o.rids[id]=k});
    o.per[k]=r;o.earn+=r.x;if(k===td)o.tdE=r.x});
  o.earn+=Math.floor((o.full-o.fullN)/ZA.reeks)*ZA.reeksB+Math.floor(o.fullN/ZN.reeks)*ZN.reeksB;
  Object.entries(goals().wch||{}).forEach(([mon,id])=>{const c=chProg(mon,id,o);if(c&&c.done)o.earn+=zTar(mon).week});
  return spC=o;
}
/* mijlpalen: elk geeft een uniek spulletje voor je kamertje */
const MS=[['d7','7 dagen ingevuld','vaas',o=>o.full>=7],['p10','10 keer je eiwitdoel','kaars',o=>o.pHits>=10],['r5','5 recepten uit je boek geproefd','vlag',o=>Object.keys(o.rids).length>=5],['w25','25 keer je waterdoel','krans',o=>o.wHits>=25],['d30','30 dagen ingevuld','klok',o=>o.full>=30]];
const msReached=()=>{const o=dstats();return MS.filter(m=>m[3](o)).map(m=>m[0])};
function checkMilestones(){
  const r=msReached(),m=goals().maatje||{},seen=m.msSeen;
  if(!seen){mtSave({msSeen:r});return}
  const nw=r.filter(x=>!seen.includes(x));if(!nw.length)return;
  mtSave({msSeen:[...seen,...nw]});
  setTimeout(()=>{const M=MS.find(x=>x[0]===nw[0]),it=mtItem(M[2]);celebrate();buzzP([12,60,18]);
    toast('Mijlpaal: '+M[1]+'! Nieuw in je kamertje: '+it.n.toLowerCase()+'.','Bekijk',()=>{mtUI={tab:'room',try:null};openMaatje()})},450);
}
/* zachte viering: blaadjes, bloesem of sneeuw volgens het seizoen */
function celebrate(){
  if(REDUCED())return;const mo=new Date().getMonth(),kind=mo===11||mo<2?'sn':mo<5?'bl':mo<8?'zo':'hf';
  const box=document.createElement('div');box.className='confe '+kind;box.setAttribute('aria-hidden','true');
  for(let i=0;i<22;i++){const e=document.createElement('i');e.style.cssText='left:'+(Math.random()*100)+'%;animation-delay:'+(Math.random()*.9).toFixed(2)+'s;animation-duration:'+(2.2+Math.random()*1.4).toFixed(2)+'s;--dx:'+((Math.random()-.5)*80).toFixed(0)+'px;--r:'+(Math.random()*360).toFixed(0)+'deg;transform:scale('+(.6+Math.random()*.7).toFixed(2)+')';box.appendChild(e)}
  document.body.appendChild(box);setTimeout(()=>box.remove(),4200);
}
const buzzP=p=>{if(goals().haptic===false)return;try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* weekuitdaging: kies er één uit drie; lukt het niet, dan gebeurt er niets */
const FISH=/zalm|tonijn|kabeljauw|garna|scampi|makreel|forel|pangasius|kibbeling|sardien|haring|koolvis|\bvis\b|vissti|mosselen|heilbot|tilapia|schol|zeebaars|dorade/;
const PEUL=/linzen|kikkererwt|bonen|hummus|edamame|falafel|dahl|dal\b|erwten(?!soep)/;
const CH={
 vis:['Drie keer vis','Vis of zeevruchten op 3 dagen',3,(ds)=>ds.filter(x=>x.its.some(i=>FISH.test(itNames(i)))).length],
 groen:['Vijf soorten groenten','5 verschillende groenten deze week',5,(ds)=>{const s=new Set();ds.forEach(x=>x.its.forEach(i=>itPids(i).forEach(p=>{const P=prod(p);if(P&&P.cat==='groente')s.add(p)})));return s.size}],
 water:['Water, vijf dagen','Je waterdoel op 5 dagen',5,(ds,o)=>ds.filter(x=>o.per[x.k]&&o.per[x.k].wh).length],
 eiwit:['Eiwit, vijf dagen','Je eiwitdoel op 5 dagen',5,(ds,o)=>ds.filter(x=>o.per[x.k]&&o.per[x.k].ph).length],
 nieuw:['Iets nieuws proeven','1 recept uit je boek dat je nog nooit at',1,(ds,o)=>{const s=new Set();ds.forEach(x=>x.its.forEach(i=>{if(i.rid&&o.rids[i.rid]===x.k)s.add(i.rid)}));return s.size}],
 vezel:['Vezels, vier dagen','Je vezeldoel op 4 dagen',4,(ds)=>ds.filter(x=>x.its.length&&hitG('vz',tot(x.its).vz,gDay(x.k).vz)).length],
 ontbijt:['Zes keer ontbijt','Ontbijt ingevuld op 6 dagen',6,(ds)=>ds.filter(x=>x.its.some(i=>i.slot==='o')).length],
 fruit:['Fruit, vijf dagen','Een stuk fruit op 5 dagen',5,(ds)=>ds.filter(x=>x.its.some(i=>itPids(i).some(p=>{const P=prod(p);return P&&P.cat==='fruit'}))).length],
 peul:['Twee keer peulvruchten','Linzen, bonen of kikkererwten op 2 dagen',2,(ds)=>ds.filter(x=>x.its.some(i=>PEUL.test(itNames(i)))).length]
};
function chOpts(mon){const ks=Object.keys(CH);let h=0;for(const c of mon)h=(h*31+c.charCodeAt(0))%9973;const out=[];let i=h;while(out.length<3){const k=ks[i%ks.length];if(!out.includes(k))out.push(k);i+=4}return out}
function chProg(mon,id,o){const c=CH[id];if(!c)return null;const td=(o&&o.td)||today(),ds=Array.from({length:7},(_,i)=>addD(mon,i)).filter(k=>k<=td).map(k=>({k,its:dayItems(k)}));
  const n=c[3](ds,o||dstats());return {n:Math.min(n,c[2]),goal:c[2],done:n>=c[2],t:c[0],sub:c[1]}}
function chCard(k){
  const td=today(),mon=monday(k);if(mon>td||k>td)return '';const ch=(goals().wch||{})[mon];
  if(!ch){if(mon!==monday(td))return '';return '<button class="chrow" data-chopen><span class="chi">'+I.spark+'</span><span><b>Kies je weekuitdaging</b><small>3 ideeën · '+zTar(mon).week+' zaadjes als het lukt</small></span>'+I.r+'</button>'}
  const p=chProg(mon,ch);if(!p)return '';
  return '<button class="chrow'+(p.done?' done':'')+'" data-chopen><span class="chi">'+(p.done?I.ok:I.spark)+'</span><span><b>'+esc(p.t)+'</b><span class="chdots">'+Array.from({length:p.goal},(_,i)=>'<i class="'+(i<p.n?'on':'')+'"></i>').join('')+'</span></span><em>'+(p.done?'+'+zTar(mon).week+' '+I.seed:p.n+'/'+p.goal)+'</em></button>';
}
function openChallenge(){const mon=monday(today()),ch=(goals().wch||{})[mon];
  if(ch){const p=chProg(mon,ch);sheet('Weekuitdaging','<div class="chcard'+(p.done?' done':'')+'"><div class="chh"><span class="chi">'+(p.done?I.ok:I.spark)+'</span><span><b>'+esc(p.t)+'</b><small>'+(p.done?'Gelukt! Je maatje kreeg '+zTar(mon).week+' zaadjes.':esc(p.sub)+' · nog '+(p.goal-p.n)+' te gaan')+'</small></span><em>'+p.n+'/'+p.goal+'</em></div><div class="chbar">'+Array.from({length:p.goal},(_,i)=>'<i class="'+(i<p.n?'on':'')+'"></i>').join('')+'</div></div><p class="note">Lukt het deze week niet, dan is er niets aan de hand. Maandag kies je een nieuwe.</p>');return}
  sheet('Kies je weekuitdaging','<p class="lead" style="margin-top:0">Lukt het, dan krijgt je maatje '+zTar(mon).week+' zaadjes. Lukt het niet, geen probleem.</p><div class="chopts v">'+chOpts(mon).map(id=>'<button data-chpick="'+id+'"><b>'+esc(CH[id][0])+'</b><small>'+esc(CH[id][1])+'</small></button>').join('')+'</div>');
  $('#sh').onclick=e=>{const b=e.target.closest('[data-chpick]');if(!b)return;saveSet({wch:{...(goals().wch||{}),[mon]:b.dataset.chpick}});buzzP(10);closeSheet();toast('Uitdaging gekozen: '+CH[b.dataset.chpick][0].toLowerCase()+'. Veel plezier!')};
}
/* waterplantje: groeit met elk glas, bloeit bij je doel */
function plantSVG(f,cls){const s=Math.max(0,Math.min(1,f)),h=4+s*13,L='#5a4636',bloom=s>=1;
  return '<svg class="wplant'+(cls?' '+cls:'')+'" viewBox="0 0 24 28" aria-hidden="true"><path d="M6 20h12l-1.6 7H7.6z" fill="#c27c55" stroke="'+L+'" stroke-width="1.1"/><path d="M12 20V'+(20-h).toFixed(1)+'" stroke="#6f8a4f" stroke-width="1.5" stroke-linecap="round"/>'+
   (s>.15?'<path d="M12 '+(19-h*.35).toFixed(1)+'c-3 0-5-2-5-4 3 0 5 1.5 5 4z" fill="#9daf84" stroke="'+L+'" stroke-width=".8"/>':'')+(s>.45?'<path d="M12 '+(19-h*.65).toFixed(1)+'c3 0 5-2 5-4-3 0-5 1.5-5 4z" fill="#9daf84" stroke="'+L+'" stroke-width=".8"/>':'')+
   (bloom?'<g transform="translate(12 '+(20-h).toFixed(1)+')"><g fill="#e9b89a" stroke="'+L+'" stroke-width=".7"><circle cy="-3" r="2.4"/><circle cx="3" r="2.4"/><circle cy="3" r="2.4"/><circle cx="-3" r="2.4"/></g><circle r="1.8" fill="#d4a557"/></g>':s>.7?'<circle cx="12" cy="'+(19-h).toFixed(1)+'" r="2" fill="#e9b89a" stroke="'+L+'" stroke-width=".7"/>':'')+'</svg>'}
function bloomHTML(){
  const o=dstats(),td=today(),ks=Array.from({length:14},(_,i)=>addD(td,i-13)),wg=wGoal();
  return '<h2 class="sec">Je bloembak</h2><p class="lead">Elk plantje is een dag. Haal je je waterdoel, dan bloeit het. Al '+o.wHits+(o.wHits===1?' bloem':' bloemen')+' in totaal.</p><div class="bloem card">'+ks.map(k=>'<span title="'+esc(nice(k))+'">'+plantSVG(wSum(k)/wg)+'<small>'+DAYS[pk(k).getDay()].slice(0,2)+'</small></span>').join('')+'</div>';
}
/* proefboekje */
const tasted=()=>dstats().rids;

/* ---------- Wat eten we? swipe-kiezer, verras me, maak mijn dag af, weekmenu ---------- */
const taste=()=>goals().taste||{};
function fitLine(m,k){const g=gDay(k),rem=remaining(k),left=Math.round(rem.kcal-m.kcal),pp=Math.round((g.p-rem.p+m.p)/(g.p||1)*100);
  return 'Vult je eiwit tot '+Math.min(pp,199)+'% · '+(left>=0?'laat nog '+n0(left)+' kcal over':n0(-left)+' kcal boven je doel')}
function fitBars(m,k){const g=gDay(k),rem=remaining(k);return '<span class="fitb">'+[['p','Eiwit'],['kcal','Kcal']].map(([x,n])=>{const a=Math.max(0,(g[x]-rem[x])/(g[x]||1)),b=Math.max(0,m[x]/(g[x]||1));
  return '<span><small>'+n+'</small><i><u style="width:'+Math.min(100,a*100).toFixed(0)+'%"></u><em style="left:'+Math.min(100,a*100).toFixed(0)+'%;width:'+Math.max(0,Math.min(100-a*100,b*100)).toFixed(0)+'%"></em></i></span>'}).join('')+'</span>'}
/* vast = zonder toeval, voor een lijst die bij elke tik dezelfde moet blijven. klaar = al berekende ideeën */
function pickPool(k,want,vast,klaar){
  const w0=st.want;if(want!==undefined)st.want=want;const rem=remaining(k),ci=cycInfo(k),T=taste(),F=trFocus(k);
  const ideas=[...spreid((klaar?klaar.A:fridgeIdeas(rem,ci)).filter(x=>x.miss.length<=(vast?2:1)),10),...spreid((klaar?klaar.B:recipeIdeas(rem,ci)).filter(x=>!vast||!haveCtx().any||x.miss.length<=2),40)].filter((x,i,a)=>a.findIndex(y=>y.name===x.name)===i).map(s=>({src:'idee',s,name:s.name,m:s.m,min:s.min,miss:s.miss.length,cat:s.moods&&s.moods.includes('zoet')?'o':st.want==='snack'?'t':'d',ings:s.parts.map(p=>p.name)}));
  const lim=Math.max(rem.kcal,250)+150,wantS=st.want==='snack';
  const book=Object.entries(S.recipes).map(([id,r])=>{const N=recNut(r);if(!N.known||!(N.per.kcal>0))return null;if(st.want&&(r.cat==='t')!==wantS)return null;if(st.mood==='snel'&&!(r.time<=20))return null;if(st.mood==='15'&&!(r.time<=15))return null;
    const hv=recHave(r);return {src:'boek',rid:id,r,hv,name:r.name,m:N.per,min:r.time,miss:hv.n?hv.n-hv.h:0,cat:r.cat,ings:(r.ing||[]).filter(i=>!i.head).map(i=>i.name)}}).filter(Boolean);
  st.want=w0;
  const tgt=Math.max(200,Math.min(lim,wantS?250:rem.kcal*.6));
  return [...book,...ideas].filter(x=>x.m.kcal<=lim&&(st.mood!=='huis'||!x.miss)).map(x=>({...x,sc:Math.abs(x.m.kcal-tgt)/tgt-Math.min(.6,x.m.p/Math.max(rem.p,20)*.5)-(T[x.name]||0)*.25+(x.miss?.15*x.miss:0)+(x.src==='boek'?-.1+sterSc(x.r.stars):sterSc(ideeSter(x.name)))-trFit(x.m,F,wantS||x.cat==='t')+(vast?wissel(x.name)*.5:Math.random()*.25)})).sort((a,b)=>a.sc-b.sc);
}
function useCard(x,k){const nm=taste();saveSet({taste:{...nm,[x.name]:Math.min(5,(nm[x.name]||0)+1)}});
  if(x.src==='boek'){openToDay('r:'+x.rid);return}
  openIdee(x.s);
}
function pickCardHTML(x,k,cls){return '<article class="pk'+(cls?' '+cls:'')+'"><div class="pkimg c-'+esc(x.cat||'d')+'">'+dishSVG(x.name,x.cat,x.ings)+(x.src==='boek'?'<span class="pkb">Uit je boek</span>':'')+'</div><div class="pkb2"><h4>'+esc(x.name)+'</h4><p class="pkm"><b>'+n0(x.m.kcal)+' kcal</b> · '+n0(x.m.p)+' g eiwit'+(x.min?' · '+esc(x.min)+' min':'')+(x.miss?' · nog '+x.miss+' nodig':' · alles in huis')+'</p>'+fitBars(x.m,k)+'<p class="pkf">'+esc(fitLine(x.m,k))+'</p></div></article>'}
/* C1 swipe-kiezer */
function openSwipe(){
  const k=st.date;let L=pickPool(k).slice(0,24),i=0;
  const draw=()=>{const rest=L.slice(i,i+3);
    sheet('Wat eten we?',rest.length?'<p class="lead" style="margin-top:0">Veeg naar rechts als je er zin in hebt, naar links voor "vandaag niet".</p><div class="pstack">'+rest.map((x,j)=>pickCardHTML(x,k,'d'+j)).reverse().join('')+'<span class="pyes" aria-hidden="true">Lekker</span><span class="pno" aria-hidden="true">Vandaag niet</span></div><div class="pbtns"><button class="pbn no" data-pno aria-label="Vandaag niet">'+I.x+'</button><button class="pbn yes" data-pyes aria-label="Lekker, kiezen">'+I.ok+'</button></div><p class="note" style="text-align:center">'+(L.length-i)+' ideeën over · ik onthoud wat je graag eet</p>':'<div class="card empty">'+ILL.bowl+'<b>Dat waren ze allemaal</b><p>Kies andere filters bij Ideeën, of probeer "Verras me".</p></div>','Op basis van wat je vandaag nog over hebt');
    const top=$('#sh .pk.d0');if(!top)return;let sx=null,dx=0;
    const fly=dir=>{top.style.transition='transform .32s ease-in,opacity .32s';top.style.transform='translateX('+dir*130+'%) rotate('+dir*18+'deg)';top.style.opacity='0';buzzP(8);
      const x=L[i];setTimeout(()=>{if(dir>0){closeSheet();useCard(x,k)}else{const T=taste();saveSet({taste:{...T,[x.name]:Math.max(-3,(T[x.name]||0)-1)}});i++;draw()}},REDUCED()?0:300)};
    top.addEventListener('pointerdown',e=>{sx=e.clientX;dx=0;top.setPointerCapture(e.pointerId);top.style.transition='none'});
    top.addEventListener('pointermove',e=>{if(sx==null)return;dx=e.clientX-sx;top.style.transform='translateX('+dx+'px) rotate('+(dx/18)+'deg)';$('#sh .pstack').style.setProperty('--yes',Math.max(0,Math.min(1,dx/90)));$('#sh .pstack').style.setProperty('--no',Math.max(0,Math.min(1,-dx/90)))});
    const end=()=>{if(sx==null)return;sx=null;$('#sh .pstack').style.setProperty('--yes',0);$('#sh .pstack').style.setProperty('--no',0);if(Math.abs(dx)>90)fly(dx>0?1:-1);else{top.style.transition='transform .3s cubic-bezier(.16,1,.3,1)';top.style.transform=''}};
    top.addEventListener('pointerup',end);top.addEventListener('pointercancel',end);
    $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('pyes' in b.dataset)fly(1);if('pno' in b.dataset)fly(-1)};
  };
  draw();
}
/* C2 verras me: drie rollen die één voor één stoppen */
function openSlot(){
  const k=st.date,P=pickPool(k).slice(0,18);if(P.length<3){toast('Te weinig ideeën voor deze keuze. Kies andere filters.');return}
  const pick=[0,1,2].map(j=>P[(j*5+Math.floor(Math.random()*5))%P.length]).filter((x,j,a)=>a.indexOf(x)===j);while(pick.length<3)pick.push(P[pick.length]);
  const reel=(j)=>{const seq=[];for(let n=0;n<8;n++)seq.push(P[(n*3+j*7)%P.length]);seq.push(pick[j]);return '<div class="reel"><div class="strip2" style="--n:'+(seq.length-1)+';--d:'+(1.1+j*.45)+'s">'+seq.map(x=>'<span>'+dishSVG(x.name,x.cat,x.ings)+'</span>').join('')+'</div></div>'};
  sheet('Verras me','<div class="slot3">'+[0,1,2].map(reel).join('')+'</div><div class="slotpick">'+pick.map((x,j)=>'<button class="slp" data-slp="'+j+'" style="--j:'+j+'"><b>'+esc(x.name)+'</b><small>'+n0(x.m.kcal)+' kcal · '+n0(x.m.p)+' g eiwit</small><small class="pkf">'+esc(fitLine(x.m,k))+'</small></button>').join('')+'</div><div class="actions"><button class="btn" data-slagain>'+I.spark+'Nog eens draaien</button></div>','Drie voorstellen die passen bij je dag');
  buzzP([6,40,6,40,6]);
  requestAnimationFrame(()=>requestAnimationFrame(()=>$('#sh').querySelectorAll('.strip2').forEach(s=>s.classList.add('go'))));
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.slp!=null){closeSheet();useCard(pick[+b.dataset.slp],k)}if('slagain' in b.dataset)openSlot()};
}
/* C5 maak mijn dag af */
function openFinish(){
  const k=st.date,rem=remaining(k),g=gDay(k);
  if(rem.kcal<150){sheet('Maak mijn dag af','<div class="card empty">'+ILL.bowl+'<b>Je dag is al mooi gevuld</b><p>Je hebt nog '+n0(Math.max(0,rem.kcal))+' kcal over'+(rem.p>5?' en nog '+n0(rem.p)+' g eiwit. Een kwark, skyr of glas melk vult dat mooi aan.':'. Geniet ervan!')+'</p></div>');return}
  const S1=pickPool(k,'snack').slice(0,14),M1=pickPool(k,'maaltijd').slice(0,14),sc=(a)=>{const kc=a.reduce((s,x)=>s+x.m.kcal,0),p=a.reduce((s,x)=>s+x.m.p,0);return Math.abs(kc-rem.kcal)/rem.kcal+Math.max(0,rem.p-p)/Math.max(rem.p,10)*1.4+(kc>rem.kcal*1.08?.6:0)+['c','f'].reduce((s,z)=>s+Math.max(0,a.reduce((t,x)=>t+(+x.m[z]||0),0)-rem[z])/Math.max(rem[z],15)*.15,0)};
  let best=null;const tryC=a=>{const v=sc(a);if(!best||v<best.v)best={a,v}};
  M1.forEach(m=>{tryC([m]);S1.forEach(s=>tryC([m,s]))});S1.forEach(s=>{tryC([s]);S1.forEach(t=>{if(t!==s)tryC([s,t])})});
  if(!best){toast('Geen combinatie gevonden. Zet een filter uit en probeer opnieuw.');return}
  const a=best.a,kc=a.reduce((s,x)=>s+x.m.kcal,0),p=a.reduce((s,x)=>s+x.m.p,0),h=new Date().getHours(),its=dayItems(k),mslot=h<11&&!its.some(i=>i.slot==='o')?'o':h<15&&!its.some(i=>i.slot==='l')?'l':'d';
  sheet('Maak mijn dag af','<p class="lead" style="margin-top:0">Je hebt nog <b>'+n0(rem.kcal)+' kcal</b> en <b>'+n0(Math.max(0,rem.p))+' g eiwit</b> over. Zo kom je mooi uit:</p>'+a.map(x=>pickCardHTML(x,k,'flat')).join('<div class="plus">+</div>')+
    '<div class="fsum"><span>Samen</span><b>'+n0(kc)+' kcal · '+n0(p)+' g eiwit</b><small>Daarna: '+(rem.kcal-kc>=0?'nog '+n0(rem.kcal-kc)+' kcal over':n0(kc-rem.kcal)+' kcal erover')+', eiwit '+(p>=rem.p?'gehaald ✓':'nog '+n0(rem.p-p)+' g')+'</small></div>'+
    '<div class="actions"><button class="btn pri big" data-fok>'+I.plus+(a.length>1?'Zet allebei op '+(k===today()?'vandaag':nice(k)):'Zet op '+(k===today()?'vandaag':nice(k)))+'</button><button class="btn" data-fagain>Ander voorstel</button></div>');
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if('fagain' in b.dataset){openFinish();return}
    if('fok' in b.dataset){const add=a.map(x=>{const slot=x.m.kcal<350&&a.length>1&&x===a[a.length-1]?'t':mslot;
        if(x.src==='boek'){const it=entryM({name:x.name,items:recParts(x.r)},null,1,slot);it.amt='1 portie';it.rid=x.rid;return it}
        const parts=x.s.parts.map(({tags,...y})=>y);return {id:uid(),name:x.name,amt:parts.length+' producten',x:1,parts,slot,t:Date.now(),kcal:x.m.kcal,p:x.m.p,c:x.m.c,f:x.m.f,vz:x.m.vz}});
      addWithUndo(k,add,a.length>1?'Allebei op je dag gezet':'Op je dag gezet');buzzP([10,40,14]);closeSheet()}};
}
/* C6 weekmenu met dobbelsteen */
let wkMenu=null;
function openWeekMenu(reroll){
  const td=today(),start=dayItems(td).some(i=>i.slot==='d')?addD(td,1):td,days=Array.from({length:7},(_,i)=>addD(start,i));
  const pool=()=>{const w0=st.want,m0=st.mood;st.want='maaltijd';st.mood='';const R=recipeIdeas({kcal:gDay(td).kcal*.36,p:gDay(td).p*.38,c:gDay(td).c*.35,f:gDay(td).f*.35,vz:gDay(td).vz*.35},null).filter(r=>r.mom.includes('d')&&r.min<=60).sort((a,b)=>a.name<b.name?-1:1).sort(()=>Math.random()-.5).slice(0,40).map(s=>({src:'idee',s,name:s.name,m:s.m,cat:'d',ings:s.parts.map(p=>p.name)}));st.want=w0;st.mood=m0;
    const B=Object.entries(S.recipes).filter(([id,r])=>r.cat==='d'||r.cat==='l').map(([id,r])=>{const N=recNut(r);return N.known?{src:'boek',rid:id,r,name:r.name,m:N.per,cat:r.cat,ings:(r.ing||[]).filter(i=>!i.head).map(i=>i.name)}:null}).filter(Boolean),L=[...B,...B,...B.filter(x=>x.r.stars>=4),...R,...R.filter(x=>ideeSter(x.name)>=4)],goed=L.filter(x=>{const n=x.src==='boek'?x.r.stars:ideeSter(x.name);return !n||n>2});return new Set(goed.map(x=>x.name)).size>=8?goed:L};
  if(!wkMenu||wkMenu.start!==start){const P=pool().sort(()=>Math.random()-.5),used=new Set(),pk2=[];days.forEach(()=>{const x=P.find(y=>!used.has(y.name));if(x){used.add(x.name);pk2.push(x)}});wkMenu={start,days,pick:pk2,P}}
  if(reroll!=null){const used=new Set(wkMenu.pick.map(x=>x&&x.name)),c=wkMenu.P.filter(y=>!used.has(y.name));if(c.length)wkMenu.pick[reroll]=c[Math.floor(Math.random()*c.length)]}
  const has=days.map(d=>dayItems(d).some(i=>i.slot==='d'));
  sheet('Weekmenu','<p class="lead" style="margin-top:0">Een avondeten voor elke dag, met afwisseling. Niet naar je zin? Tik op de dobbelsteen.</p><div class="wkm">'+days.map((d,i)=>{const x=wkMenu.pick[i];return '<div class="wkr'+(has[i]?' has':'')+'"><span class="wkd"><b>'+DAYS[pk(d).getDay()]+'</b>'+pk(d).getDate()+'</span><span class="wkt">'+(x?dishSVG(x.name,x.cat,x.ings):'')+'</span><span class="wkn"><b>'+esc(x?x.name:'-')+'</b><small>'+(has[i]?'Heeft al een avondeten, blijft zo':x?n0(x.m.kcal)+' kcal · '+n0(x.m.p)+' g eiwit'+(x.src==='boek'?' · uit je boek':''):'')+'</small></span>'+(has[i]?'':'<button class="icon-btn dice" data-wmr="'+i+'" aria-label="Ander gerecht voor '+DAYL[pk(d).getDay()]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/></svg></button>')+'</div>'}).join('')+'</div>'+
   '<div class="actions"><button class="btn pri big" data-wmok>'+I.plus+'Zet in mijn week</button><button class="btn" data-wmall>'+I.spark+'Ander weekmenu</button></div>','Vanaf '+nice(start));
  if(reroll!=null&&!REDUCED()){const r=$('#sh').querySelectorAll('.wkr')[reroll];if(r)r.classList.add('roll')}
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.dataset;
    if(q.wmr!=null){buzzP(8);const y=$('#sh').scrollTop;openWeekMenu(+q.wmr);$('#sh').scrollTop=y;return}
    if('wmall' in q){wkMenu=null;openWeekMenu();return}
    if('wmok' in q){let n=0;days.forEach((d,i)=>{const x=wkMenu.pick[i];if(has[i]||!x)return;let it;
        if(x.src==='boek'){it=entryM({name:x.name,items:recParts(x.r)},null,1,'d');it.amt='1 portie';it.rid=x.rid}else{const parts=x.s.parts.map(({tags,...y})=>y);it={id:uid(),name:x.name,amt:parts.length+' producten',x:1,parts,slot:'d',t:Date.now(),kcal:x.m.kcal,p:x.m.p,c:x.m.c,f:x.m.f,vz:x.m.vz}}
        setDay(d,[...dayItems(d),it]);n++});
      wkMenu=null;closeSheet();buzzP([10,40,14]);toast(n+(n===1?' avondeten staat':' avondmalen staan')+' in je week','Bekijk week',()=>{st.tab='week';st.week=monday(start);render()})}};
}
/* C4 kliekjes van gisteren */
function kliekHTML(k){const y=addD(k,-1),its=dayItems(y).filter(i=>i.slot==='d'||i.slot==='l');
  if(!its.length)return '<div class="card empty">'+ILL.bowl+'<b>Geen kliekjes</b><p>Gisteren staat er geen lunch of avondeten in je dagboek.</p></div>';
  return '<div class="carousel">'+its.map(i=>'<article class="card sug"><span class="sdish">'+dishSVG(i.name,i.slot,(i.parts||[]).map(p=>p.name))+'</span><div class="top"><h4>'+esc(i.name)+'</h4><b>'+n0(i.kcal)+' kcal</b></div><p class="ing">Gisteren bij '+SLOTL[i.slot]+' · '+esc(i.amt||'')+'</p><div class="actions"><button class="btn pri sm" data-kliek="'+esc(i.id)+'">'+I.plus+'Restje opeten</button></div></article>').join('')+'</div>'}

/* ---------- Mijn Maatje: keukenhoekje, zaadjes en vrijspelen ---------- */
const MT={
 out:[['trui','Gebreide trui',0],['overall','Tuinoverall',12],['jurk','Linnen jurk',14],['regenjas','Regenjas',16],['winterjas','Winterjas',18],['tshirt','T-shirt',10],['hoodie','Hoodie',20],['sport','Sportpak',24],['vest','Gebreid vest',24],['kimono','Kimono',30],['smoking','Smoking',40],['gala','Galajurk',45]],
 acc:[['sjaal','Sjaal',5],['bril','Ronde bril',5],['strik','Haarstrik',5],['bloem','Bloem in je haar',6],['muts','Wollen muts',6],['schort','Schort',8],['oorbel','Oorbellen',8],['ketting','Kettinkje',10],['zonnebril','Zonnebril',10],['cap','Pet',12],['baret','Baret',12],['koptel','Koptelefoon',14],['kerstmuts','Kerstmuts',6,{mo:[10,11,0]}],['krans','Bloemenkrans',6,{mo:[2,3,4]}],['strohoed','Strohoed',7,{mo:[5,6,7]}]],
 pacc:[['halsband','Halsbandje',4],['bel','Belletje',4],['pstrik','Strikje',5],['pbloem','Bloemetje',5],['psjaal','Sjaaltje',6],['feest','Feestmutsje',6],['pkroon','Kroontje',8],['pbandana','Bandana',8],['pbril','Brilletje',10],['pdeken','Dekentje',12],['pzonhoed','Zonnehoedje',12]],
 pet:[['kat','Katje',0],['egel','Egeltje',20],['eend','Eendje',22],['konijn','Konijntje',24],['hond','Hondje',26],['vos','Vosje',30],['cavia','Cavia',22],['schildpad','Schildpadje',26]],
 room:[['plant','Potplant',0],['boeken','Boekjes',6],['slinger','Lichtslinger',7],['fruit','Fruitschaal',7],['hangplant','Hangplant',8],['lamp','Hanglampje',8],['kruiden','Kruidenpotjes',9],['tapijt','Gevlochten tapijt',10],['schilderij','Schilderijtje',12],['bol','Wolbolletje',8],['bakje','Voederbakje',8],['lijstjes','Fotolijstjes',14],['mand','Slaapmandje',16],['vloerplant','Grote plant',18],['staanlamp','Staande lamp',26],['zetel','Leeszetel',40],['zee','Uitzicht op zee',30],['bergen','Uitzicht op bergen',30],['stad','Uitzicht op de stad',30],['pompoen','Pompoentjes',6,{mo:[8,9,10]}],['vaas','Vaas met bloemen',-1,{ms:'d7'}],['kaars','Kaarsjes',-1,{ms:'p10'}],['vlag','Vlaggetjes',-1,{ms:'r5'}],['wkrans','Wandkrans',-1,{ms:'w25'}],['klok','Wandklok',-1,{ms:'d30'}]],
 ras:Object.entries(RAS).map(([id,r])=>[id,r[1],r[2],{dier:r[0]}])
};
/* hiervan draag of zet je er telkens maar één */
const MTGRP=[['muts','kerstmuts','krans','strohoed','cap','baret'],['bril','zonnebril'],['feest','pkroon','pzonhoed'],['zee','bergen','stad']],MTLIJST=['acc','room','pacc'];
const mtAan=(on,it)=>MTLIJST.includes(it.cat)?{...on,[it.cat]:[...(on[it.cat]||[]).filter(x=>x!==it.id&&!MTGRP.some(g=>g.includes(x)&&g.includes(it.id))),it.id]}:it.cat==='ras'?{...on,pet:it.m.dier}:{...on,[it.cat]:it.id};
const MTCAT=[['out','Kleren'],['acc','Accessoires'],['pet','Huisdiertjes'],['pacc','Voor je diertje'],['room','Kamertje'],['look','Uiterlijk']];
const SKIN=['#f8e1cf','#f3d6bd','#e8c2a0','#c99a72','#8d5f3f'],HAIRC=['#c8642e','#e08a4a','#6b4a33','#3a2a22','#b07a45','#d9b07a','#8a8178','#e8e2d8','#8a3b3f','#c98a9a'],HSTYLE=[['knot','Knotje'],['kort','Kort'],['lang','Lang'],['krul','Krullen'],['bob','Bob'],['staart','Paardenstaart'],['vlecht','Vlechten'],['knotjes','Twee knotjes']];
const CLOTH=['#9daf84','#4f5b40','#7d9cb8','#3f5a78','#c27c55','#c8574a','#d4a557','#e9b89a','#b89ac8','#f3e8d6','#5a4a3c','#3a3a44'],HOME=['#c27c55','#9daf84','#7d9cb8','#d4a557','#e9b89a','#b89ac8','#f3e8d6','#5a4a3c'];
/* de kamer zelf: altijd gratis te kiezen; de eerste keuze is de gewone kamer */
const MUUR=['','#dfe8dc','#d9e4ea','#f0d9cc','#eedfe6','#f3e3b8','#d3cfc6'],VLOER=['','#b98d63','#8f6a4c','#cfc8bd','#e6d8c3'],GORD=['','#8fa88a','#7d9cb8','#d4a557','#b89ac8','#f3e8d6'],BEHANG=[['','Effen'],['baan','Banen'],['stip','Stippen'],['bloemetje','Bloemetjes']];
const PATC=[['','Effen'],['streep','Streepjes'],['stip','Stippen'],['ruit','Ruitjes']],PATP=[['','Effen'],['gestreept','Gestreept'],['gevlekt','Gevlekt']];
const MTVAR={cavia:{pal:['#c98a4e','#8a6440','#efe2cc','#4a4440','#a5a3a0'],pat:PATP},schildpad:{pal:['#7d8f55','#a0714a','#5f7a6a','#c4a25a']},kat:{pal:['#e3a86b','#a5a3a0','#4a4440','#efe2cc','#a0714a','#d9c2a0'],pat:PATP},egel:{pal:['#9a7b5c','#7a604a','#c4a27e','#5e4a3a'],pat:PATP},eend:{pal:['#f6efe2','#ecc35a','#a0714a','#8aa86a'],pat:PATP},
 konijn:{pal:['#e9e1d3','#a5a3a0','#a0714a','#4a4440','#d9b48a'],pat:PATP},hond:{pal:['#c99a6a','#8a6440','#efe2cc','#4a4440','#d9a86b'],pat:PATP},vos:{pal:['#d9773d','#a5a3a0','#f3ede4','#b5552b'],pat:PATP},
 bel:{pal:['#d4a557','#e3e3e0','#c27c55','#7d9cb8']},pkroon:{pal:['#d4a557','#e3e3e0','#e9b89a']},pbloem:{pal:['#d4a557','#e9b89a','#c8574a','#b89ac8','#f3e8d6']},bril:{pal:['#5a4636','#3a3a44','#c27c55','#d4a557','#7d9cb8']},bloem:{pal:['#d4a557','#e9b89a','#c8574a','#b89ac8','#f3e8d6']},krans:{pal:['#e9b89a','#b89ac8','#f2c4c4','#f3e8d6']},
 boeken:{pal:HOME},slinger:{pal:['#d4a557','#f3e8d6','#e9b89a','#9daf84','#7d9cb8']},lamp:{pal:HOME},kaars:{pal:['#f3e3c3','#e9b89a','#b89ac8','#9daf84','#c8574a']},schilderij:{pal:['#a97c55','#d4a557','#5a4a3c','#f3e8d6','#9daf84']},klok:{pal:['#a97c55','#d4a557','#5a4a3c','#3a3a44']},
 tapijt:{pal:HOME,pat:[['','Effen'],['streep','Streepjes'],['ruit','Ruitjes']]},vaas:{pal:HOME,pat:PATC},plant:{pal:HOME},hangplant:{pal:HOME},kruiden:{pal:HOME},fruit:{pal:HOME},pompoen:{pal:['#e39a4f','#d4a557','#f3e8d6','#9daf84']},vlag:{pal:HOME},wkrans:{pal:['#c27c55','#c8574a','#d4a557','#b89ac8']},strohoed:{pal:CLOTH},oorbel:{pal:['#d4a557','#e3e3e0','#e9b89a','#7d9cb8']},ketting:{pal:['#d4a557','#e3e3e0','#e9b89a','#7d9cb8']},zonnebril:{pal:['#3a3a44','#5a4636','#c8574a','#d4a557']},koptel:{pal:CLOTH},pbril:{pal:['#5a4636','#3a3a44','#c8574a','#d4a557']},smoking:{pal:['#35323a','#3f5a78','#6d2f3f','#4f5b40']},
 mand:{pal:['#b98d63','#8f6a4c','#9daf84','#7d9cb8']},bol:{pal:CLOTH},bakje:{pal:HOME},lijstjes:{pal:['#a97c55','#d4a557','#5a4a3c','#f3e8d6']},vloerplant:{pal:HOME},staanlamp:{pal:HOME},zetel:{pal:CLOTH,pat:PATC}};
const mtVar=(cat,id)=>RAS[id]?{pal:[RAS[id][3],...MTVAR[RAS[id][0]].pal],pat:MTVAR[RAS[id][0]].pat}:MTVAR[id]||(cat==='out'||cat==='acc'||cat==='pacc'?{pal:CLOTH,pat:PATC}:{pal:HOME});
function shade(h,a){const n=parseInt(String(h).slice(1),16);if(isNaN(n))return h;let r=n>>16,g=n>>8&255,b=n&255;const t=a<0?0:255,k=Math.abs(a);r=Math.round(r+(t-r)*k);g=Math.round(g+(t-g)*k);b=Math.round(b+(t-b)*k);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function patDef(pid,c,pt){const lt=shade(c,.38),dk=shade(c,-.22);let g='<rect width="8" height="8" fill="'+c+'"/>';
  if(pt==='streep')g+='<path d="M0 2h8M0 6h8" stroke="'+lt+'" stroke-width="1.6"/>';else if(pt==='baan')g='<rect width="8" height="8" fill="'+c+'"/><rect width="4" height="8" fill="'+shade(c,.3)+'"/>';else if(pt==='bloemetje')return '<pattern id="'+pid+'" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="'+c+'"/>'+[[5,5],[14,14]].map(([x,y])=>'<g fill="'+shade(c,-.17)+'"><circle cx="'+x+'" cy="'+(y-1.7)+'" r="1.3"/><circle cx="'+(x+1.7)+'" cy="'+y+'" r="1.3"/><circle cx="'+x+'" cy="'+(y+1.7)+'" r="1.3"/><circle cx="'+(x-1.7)+'" cy="'+y+'" r="1.3"/></g><circle cx="'+x+'" cy="'+y+'" r=".9" fill="'+lt+'"/>').join('')+'</pattern>';else if(pt==='stip')g+='<circle cx="2" cy="2" r="1.1" fill="'+lt+'"/><circle cx="6" cy="6" r="1.1" fill="'+lt+'"/>';
  else if(pt==='ruit')g+='<path d="M0 4h8M4 0v8" stroke="'+dk+'" stroke-width="1.5" opacity=".7"/><path d="M0 1h8M1 0v8" stroke="'+lt+'" stroke-width=".7"/>';
  else if(pt==='gestreept')g+='<path d="M1 0l2 8M5 0l2 8" stroke="'+dk+'" stroke-width="1.5" opacity=".8"/>';else if(pt==='gevlekt'){g='<rect width="16" height="16" fill="'+c+'"/><ellipse cx="4" cy="5" rx="3.4" ry="2.6" fill="'+(shade(c,0)==='#f6efe2'?'#a0714a':dk)+'"/><ellipse cx="12" cy="12" rx="2.6" ry="2" fill="'+(c>'#c'?shade(c,-.45):shade(c,.6))+'"/>';return '<pattern id="'+pid+'" width="16" height="16" patternUnits="userSpaceOnUse">'+g+'</pattern>'}
  return '<pattern id="'+pid+'" width="8" height="8" patternUnits="userSpaceOnUse">'+g+'</pattern>'}
const mtItem=id=>{for(const c in MT){const x=MT[c].find(y=>y[0]===id);if(x)return {cat:c,id,n:x[1],p:x[2],m:x[3]||{}}}return null};
function mtState(){const m=goals().maatje||{};const kl=(v,d)=>/^#[0-9a-f]{3,8}$/i.test(v)?v:d;const own=m.own||[],ras={};Object.entries(m.ras||{}).forEach(([p,r])=>{if(RAS[r]&&RAS[r][0]===p&&(!RAS[r][2]||own.includes(r)))ras[p]=r});return {ras,doel:m.doel||'',col:m.col||{},own,on:{out:'trui',acc:[],pet:'kat',room:['plant'],pacc:[],...(m.on||{})},look:{skin:SKIN[1],hair:HAIRC[0],style:'knot',...(m.look||{}),skin:kl(m.look&&m.look.skin,SKIN[1]),hair:kl(m.look&&m.look.hair,HAIRC[0]),muur:kl(m.look&&m.look.muur,''),vloer:kl(m.look&&m.look.vloer,''),gordijn:kl(m.look&&m.look.gordijn,'')},petName:m.petName||'',hide:!!m.hide}}
const mtSave=o=>{const m=goals().maatje||{};saveSet({maatje:{...m,...o}})};
const mtOwned=(st0,id)=>{const it=mtItem(id);return !!it&&(it.p===0||st0.own.includes(id)||(!!it.m.ms&&msReached().includes(it.m.ms)))};
const mtShow=(st0,it)=>!it.m.mo||it.m.mo.includes(new Date().getMonth())||st0.own.includes(it.id);
/* zaadjes: altijd uit je gegevens berekend, je kan ze nooit kwijtraken */
function seeds(){
  const o=dstats(),st0=mtState(),spent=st0.own.reduce((a,id)=>a+Math.max(0,(mtItem(id)||{}).p||0),0);
  return {earned:o.earn,spent,bal:Math.max(0,o.earn-spent),today:o.tdE,full:o.full,toBonus:o.td>=ZVAN?ZN.reeks-o.fullN%ZN.reeks:ZA.reeks-(o.full-o.fullN)%ZA.reeks};
}
/* tekening in lagen; o.id maakt de verwijzingen uniek */
function sceneParts(o){
  const id=o.id||'s',ev=o.time==='avond',dk=o.dark,L='#5a4636',sw='1.6',sage='#8fa88a',terra='#c8693f',honey='#e3b04b',cream='#f3e3c3';
  const C=dk?{wall:'#2a3229',wall2:'#232b23',floor:'#3a3026',plank:'#2e261e',sky1:'#1d2b45',sky2:'#3b4a6b',hill:'#2c3d31',hill2:'#24332a',wood:'#6e5038'}:
    ev?{wall:'#e6d6b8',wall2:'#dccaa8',floor:'#c9ab84',plank:'#b8976f',sky1:'#3d4a72',sky2:'#c98a6a',hill:'#6f8a6a',hill2:'#5f7a5a',wood:'#a97c55'}:
    {wall:'#f1e6cf',wall2:'#e9dcc0',floor:'#dcc39f',plank:'#cfb08a',sky1:'#cfe3dc',sky2:'#f7e6b8',hill:'#9db58f',hill2:'#86a27c',wood:'#a97c55'};
  const lk=o.look;const tint=c=>dk?shade(c,-.76):ev?shade(c,-.1):c;if(lk.muur){C.wall=tint(lk.muur);C.wall2=shade(C.wall,-.07)}if(lk.vloer){C.floor=dk?shade(lk.vloer,-.62):ev?shade(lk.vloer,-.1):lk.vloer;C.plank=shade(C.floor,-.14)}
  const skin=lk.skin,hair=lk.hair,P={},room=o.room||[],CO=o.col||{};let pd='';const pdone={};
  const cOf=(k,d)=>(CO[k]&&CO[k].c)||d;
  const F=(k,d)=>{const c=cOf(k,d),pt=CO[k]&&CO[k].p;if(!pt)return c;const pid=id+'pt'+k;if(!pdone[pid]){pdone[pid]=1;pd+=patDef(pid,c,pt)}return 'url(#'+pid+')'};
  P.defs='<defs><linearGradient id="'+id+'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+C.sky1+'"/><stop offset="1" stop-color="'+C.sky2+'"/></linearGradient><radialGradient id="'+id+'glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><radialGradient id="'+id+'sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c4" stop-opacity=".7"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient><clipPath id="'+id+'win"><rect x="236" y="20" width="84" height="62" rx="6"/></clipPath>';
  if(lk.behang)pd+=patDef(id+'bhg',C.wall,lk.behang);
  let w='<rect width="360" height="140" fill="'+(lk.behang?'url(#'+id+'bhg)':C.wall)+'"/><rect width="360" height="10" fill="'+C.wall2+'"/><rect y="112" width="360" height="28" fill="'+C.floor+'"/><path d="M0 112h360M40 112l-8 28M110 112l-4 28M190 112v28M270 112l4 28M340 112l8 28" stroke="'+C.plank+'" stroke-width="1.2"/>';
  const se=o.season,nd=ev||dk,zicht=room.find(x=>MTGRP[3].includes(x)),V={};
  V.tuin='<path d="M236 70c14-10 26-12 40-6s26 2 44-6v24h-84z" fill="'+(se==='winter'?(dk?'#4a5560':'#e9eef0'):se==='herfst'?(dk?'#4a3a28':'#c9a46a'):C.hill)+'"/><path d="M236 76c20-6 40-4 84-2v8h-84z" fill="'+(se==='winter'?(dk?'#3d4650':'#d6dee2'):C.hill2)+'"/>';
  V.zee='<path d="M236 58h84v24h-84z" fill="'+(nd?'#2f5068':'#7fb0c4')+'"/><path d="M242 64h10M262 68h12M292 63h12M250 74h14M284 74h16" stroke="'+(nd?'#4f7890':'#b8d8e0')+'" stroke-width="1.2" stroke-linecap="round"/><path d="M254 57h13l-3 4h-7z" fill="'+terra+'"/><path d="M260 56V42l8 12z" fill="'+(nd?'#cfc8bd':'#fbf7ef')+'"/><path d="M236 78q42-6 84 0v4h-84z" fill="'+(nd?'#8a7a60':'#ecd9ac')+'"/>';
  V.bergen='<path d="M232 74l22-32 14 18 12-12 24 26z" fill="'+(nd?'#475066':'#93a3b5')+'"/><path d="M254 42l-7 10 5-1 3 3 4-4 3 1zM280 48l-5 5 4-1 3 3 3-1 1-1z" fill="'+(nd?'#a9b2c0':'#fbf9f4')+'"/><path d="M286 74l18-22 18 22z" fill="'+(nd?'#3b4458':'#7f91a5')+'"/><path d="M236 72c24-8 50-6 84 0v10h-84z" fill="'+(se==='winter'&&!nd?'#e9eef0':C.hill2)+'"/><path d="M246 74l3-8 3 8zM254 76l3-9 3 9zM306 75l3-8 3 8z" fill="'+(nd?'#22352a':'#5f7f5c')+'"/>';
  V.stad='<g fill="'+(nd?'#2b3350':'#b9b3ac')+'"><path d="M236 52h12v30h-12zM262 44h12v38h-12zM290 50h10v32h-10z"/></g><g fill="'+(nd?'#39415f':'#9a938c')+'"><path d="M248 60h14v22h-14zM274 56h16v26h-16zM300 60h20v22h-20z"/><path d="M300 60l10-8 10 8zM248 60l7-6 7 6z"/></g><g fill="'+(nd?'#f4cf7a':'#f3ead8')+'">'+[[239,56],[243,62],[239,68],[265,49],[269,55],[265,61],[269,67],[293,55],[293,63],[252,65],[257,71],[278,61],[284,67],[279,73],[305,66],[312,66],[305,73]].map(([x,y])=>'<rect x="'+x+'" y="'+y+'" width="2.6" height="3.2" rx=".4"/>').join('')+'</g>';
  w+='<g clip-path="url(#'+id+'win)"><rect x="236" y="20" width="84" height="62" fill="url(#'+id+'sky)"/>'+(ev||dk?'<circle cx="300" cy="36" r="5" fill="#f4ecd2"/><circle cx="262" cy="30" r=".9" fill="#fff"/><circle cx="282" cy="44" r=".8" fill="#fff"/>':'<circle cx="296" cy="40" r="9" fill="'+honey+'" opacity=".9"/>')+
   (V[zicht]||V.tuin)+
   (se==='winter'?'<g class="snow" fill="#fff" opacity=".9"><circle cx="248" cy="32" r="1.2"/><circle cx="270" cy="52" r="1"/><circle cx="310" cy="58" r="1.3"/><circle cx="288" cy="26" r="1"/><circle cx="256" cy="60" r="1.1"/><circle cx="300" cy="48" r="1"/></g>':
    se==='lente'?'<g fill="#f2c4c4"><circle cx="250" cy="34" r="1.6"/><circle cx="272" cy="56" r="1.4"/><circle cx="306" cy="30" r="1.5"/><circle cx="290" cy="62" r="1.3"/></g>':
    se==='herfst'?'<g fill="'+terra+'"><path d="M250 34l3 2-3 2-3-2z"/><path d="M290 58l3 2-3 2-3-2z"/><path d="M308 34l3 2-3 2-3-2z"/></g>':'')+'</g>'+
   '<rect x="236" y="20" width="84" height="62" rx="6" fill="none" stroke="'+C.wood+'" stroke-width="4"/><path d="M278 20v62M236 51h84" stroke="'+C.wood+'" stroke-width="2.5"/><path d="M230 84h96" stroke="'+C.wood+'" stroke-width="4" stroke-linecap="round"/>';
  if(!ev&&!dk)w+='<path d="M236 82l-40 30h70l12-30z" fill="url(#'+id+'sun)" opacity=".7"/>';
  w+='<path d="M226 14c8 0 10 2 12 0v6c-4 30-2 50 4 66-8 2-14 0-18-2 2-24 2-46 2-70z" fill="'+(lk.gordijn||terra)+'" opacity=".85" stroke="'+L+'" stroke-width="1.2"/><path d="M220 14h108" stroke="'+C.wood+'" stroke-width="3" stroke-linecap="round"/>';
  w+='<path d="M14 44h80" stroke="'+C.wood+'" stroke-width="4" stroke-linecap="round"/><rect x="20" y="28" width="12" height="16" rx="3" fill="'+cream+'" stroke="'+L+'" stroke-width="1.2"/><rect x="20" y="27" width="12" height="4" rx="1.5" fill="'+terra+'"/><rect x="36" y="31" width="10" height="13" rx="3" fill="'+cream+'" stroke="'+L+'" stroke-width="1.2"/><rect x="36" y="30" width="10" height="3.5" rx="1.5" fill="'+sage+'"/>';
  w+='<rect x="132" y="88" width="84" height="6" rx="3" fill="'+C.wood+'" stroke="'+L+'" stroke-width="1.2"/><path d="M140 94v18M208 94v18" stroke="'+C.wood+'" stroke-width="4" stroke-linecap="round"/>';
  P.wall=w;
  const R={};
  R.plant='<path d="M72 44l3-12h14l3 12z" fill="'+F('plant',terra)+'" stroke="'+L+'" stroke-width="1.2"/><path d="M82 32c-2-8-8-12-14-12 0 7 6 11 14 12zM82 32c1-9 6-14 13-14 0 8-6 13-13 14zM82 32c0-6 2-10 4-14" fill="'+sage+'" stroke="'+L+'" stroke-width="1.1"/>';
  R.boeken='<rect x="50" y="26" width="6" height="18" fill="'+cOf('boeken',sage)+'" stroke="'+L+'" stroke-width="1"/><rect x="57" y="28" width="6" height="16" fill="'+shade(cOf('boeken',sage),.35)+'" stroke="'+L+'" stroke-width="1"/><rect x="64" y="25" width="6" height="19" fill="'+shade(cOf('boeken',sage),-.25)+'" stroke="'+L+'" stroke-width="1"/>';
  R.hangplant='<path d="M160 0v14" stroke="'+L+'" stroke-width="1"/><path d="M152 14h16l-2 9h-12z" fill="'+F('hangplant',cream)+'" stroke="'+L+'" stroke-width="1.1"/><path d="M154 22c-4 6-3 14 0 20M160 23c0 8 1 14-2 22M166 22c4 6 3 12 1 18" stroke="'+sage+'" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
  R.slinger='<path d="M10 8q40 14 80 0" stroke="'+L+'" stroke-width=".8" fill="none"/><g fill="'+cOf('slinger',honey)+'" class="tw"><circle cx="26" cy="12" r="2.2"/><circle cx="50" cy="15" r="2.2"/><circle cx="74" cy="12" r="2.2"/></g>';
  R.tapijt='<ellipse cx="270" cy="124" rx="52" ry="9" fill="'+F('tapijt',honey)+'" opacity=".85"/><ellipse cx="270" cy="124" rx="42" ry="6" fill="none" stroke="'+shade(cOf('tapijt',honey),-.3)+'" stroke-width="1.5" stroke-dasharray="4 3"/>';
  R.lamp=(ev||dk?'<circle cx="196" cy="60" r="46" fill="url(#'+id+'glow)"/>':'')+'<path d="M196 0v40" stroke="'+L+'" stroke-width="1"/><path d="M184 52c0-8 5-12 12-12s12 4 12 12z" fill="'+(ev||dk?shade(cOf('lamp',honey),.35):cOf('lamp',honey))+'" stroke="'+L+'" stroke-width="1.2"/>';
  R.kruiden='<g stroke="'+L+'" stroke-width="1.1"><path d="M244 82l1-7h9l1 7z" fill="'+F('kruiden',terra)+'"/><path d="M262 82l1-7h9l1 7z" fill="'+cream+'"/><path d="M280 82l1-7h9l1 7z" fill="'+F('kruiden',terra)+'"/></g><g stroke="'+sage+'" stroke-width="2" stroke-linecap="round" fill="none"><path d="M247 75l-2-6M250 75v-8M253 75l2-6M265 75l-1-6M268 75v-7M271 75l2-5M283 75l-2-7M286 75v-6M289 75l2-7"/></g>';
  R.schilderij='<rect x="28" y="56" width="40" height="28" rx="2" fill="'+cream+'" stroke="'+cOf('schilderij',C.wood)+'" stroke-width="3"/><path d="M31 80l10-10 7 6 6-8 11 12z" fill="'+sage+'"/><circle cx="58" cy="64" r="3" fill="'+honey+'"/>';
  R.fruit='<path d="M198 86h18a9 5 0 0 1-18 0z" fill="'+F('fruit',cream)+'" stroke="'+L+'" stroke-width="1.1"/><circle cx="203" cy="83" r="3.4" fill="'+terra+'" stroke="'+L+'" stroke-width=".9"/><circle cx="210" cy="83" r="3.4" fill="'+honey+'" stroke="'+L+'" stroke-width=".9"/><circle cx="206.5" cy="79.5" r="3" fill="'+sage+'" stroke="'+L+'" stroke-width=".9"/>';
  R.pompoen='<g stroke="'+L+'" stroke-width="1.1"><ellipse cx="26" cy="108" rx="9" ry="6.5" fill="'+cOf('pompoen','#e39a4f')+'"/><path d="M26 102v8M21 103q-2 5 0 10M31 103q2 5 0 10" fill="none"/><ellipse cx="42" cy="110" rx="6" ry="4.5" fill="'+honey+'"/></g><path d="M26 102q1-4 4-4M42 105.5q1-3 3-3" stroke="#6f8a4f" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  R.vaas='<path d="M310 84c-4-2-4-10 0-14h6c4 4 4 12 0 14z" fill="'+F('vaas','#7d9cb8')+'" stroke="'+L+'" stroke-width="1.1"/><path d="M313 70c-2-6-6-8-8-12M313 70c0-6 1-10 4-14M313 70c2-5 6-7 9-9" stroke="#6f8a4f" stroke-width="1.3" fill="none"/><g stroke="'+L+'" stroke-width=".7"><circle cx="305" cy="57" r="3" fill="#e9b89a"/><circle cx="317" cy="55" r="3" fill="'+honey+'"/><circle cx="322" cy="61" r="2.6" fill="#f2c4c4"/></g>';
  R.kaars=(ev||dk?'<circle cx="300" cy="72" r="14" fill="url(#'+id+'glow)"/>':'')+'<g stroke="'+L+'" stroke-width="1"><rect x="294" y="74" width="5" height="10" rx="1" fill="'+cOf('kaars',cream)+'"/><rect x="301" y="77" width="5" height="7" rx="1" fill="'+cOf('kaars',cream)+'"/></g><path d="M296.5 73c-1.6-2 0-4 0-5 1 1.4 1.6 3 0 5zM303.5 76c-1.6-2 0-4 0-5 1 1.4 1.6 3 0 5z" fill="#f2b440" class="tw"/>';
  R.vlag='<path d="M222 4q54 12 108 0" stroke="'+L+'" stroke-width=".8" fill="none"/>'+[[232,cOf('vlag','#c27c55')],[248,shade(cOf('vlag','#c27c55'),.4)],[264,cOf('vlag','#c27c55')],[280,shade(cOf('vlag','#c27c55'),.4)],[296,cOf('vlag','#c27c55')],[312,shade(cOf('vlag','#c27c55'),.4)]].map(([x,c],i)=>{const y=4+Math.sin((x-222)/108*Math.PI)*6;return '<path d="M'+(x-5)+' '+y.toFixed(1)+'h10l-5 8z" fill="'+c+'" stroke="'+L+'" stroke-width=".7"/>'}).join('');
  R.wkrans='<circle cx="341" cy="72" r="9" fill="none" stroke="#6f8a4f" stroke-width="4"/><circle cx="341" cy="72" r="9" fill="none" stroke="'+sage+'" stroke-width="2" stroke-dasharray="2 3"/><g fill="'+cOf('wkrans','#c27c55')+'"><circle cx="335" cy="66" r="1.6"/><circle cx="348" cy="70" r="1.6"/><circle cx="338" cy="80" r="1.6"/></g><path d="M338 82l3 4 3-4" fill="'+terra+'"/>';
  R.klok='<circle cx="341" cy="40" r="10" fill="'+cream+'" stroke="'+cOf('klok',C.wood)+'" stroke-width="2.5"/><path d="M341 40v-6M341 40l4 2" stroke="'+L+'" stroke-width="1.3" stroke-linecap="round"/><circle cx="341" cy="40" r="1" fill="'+L+'"/>';
  MTGRP[3].forEach(v=>{R[v]='<svg x="232" y="16" width="92" height="70" viewBox="232 16 92 70"><g clip-path="url(#'+id+'win)"><rect x="236" y="20" width="84" height="62" fill="url(#'+id+'sky)"/>'+V[v]+'</g><rect x="236" y="20" width="84" height="62" rx="6" fill="none" stroke="'+C.wood+'" stroke-width="4"/></svg>'});
  const zc=cOf('zetel','#7d9cb8');R.zetel='<path d="M26 116v5M66 116v5" stroke="'+C.wood+'" stroke-width="3.5" stroke-linecap="round"/><path d="M24 106V88c0-7 5-10 11-10h22c6 0 11 3 11 10v18z" fill="'+F('zetel',zc)+'" stroke="'+L+'" stroke-width="1.5"/><rect x="28" y="100" width="36" height="11" rx="4" fill="'+shade(zc,.2)+'" stroke="'+L+'" stroke-width="1.3"/><path d="M18 98c0-6 10-6 10 0v18h-7c-2 0-3-1-3-3zM64 98c0-6 10-6 10 0v15c0 2-1 3-3 3h-7z" fill="'+F('zetel',zc)+'" stroke="'+L+'" stroke-width="1.4"/><path d="M27 116h38v-5H27z" fill="'+shade(zc,-.18)+'" stroke="'+L+'" stroke-width="1.2"/><rect x="38" y="87" width="16" height="14" rx="4" fill="'+cream+'" stroke="'+L+'" stroke-width="1.1" transform="rotate(-8 46 94)"/>';
  R.staanlamp=(nd?'<circle cx="12" cy="68" r="34" fill="url(#'+id+'glow)"/>':'')+'<path d="M12 70v48" stroke="'+C.wood+'" stroke-width="2.6"/><ellipse cx="12" cy="119" rx="8" ry="2.6" fill="'+C.wood+'" stroke="'+L+'" stroke-width="1.1"/><path d="M6 54h12l6 17H0z" fill="'+(nd?shade(cOf('staanlamp',honey),.35):cOf('staanlamp',honey))+'" stroke="'+L+'" stroke-width="1.3"/>';
  R.vloerplant='<g fill="#7d9a72" stroke="'+L+'" stroke-width="1.1"><path d="M341 112c-4-10-14-14-19-12 2 8 10 13 19 12zM341 112c4-11 11-14 17-13-1 8-8 14-17 13zM340 110c-6-9-7-18-3-24 6 5 7 15 3 24z"/></g><path d="M331 110h20l-3 17h-14z" fill="'+F('vloerplant',cream)+'" stroke="'+L+'" stroke-width="1.3"/>';
  const lc=cOf('lijstjes',C.wood);R.lijstjes='<rect x="126" y="22" width="16" height="20" rx="1.5" fill="'+cream+'" stroke="'+lc+'" stroke-width="2.4"/><path d="M134 37c-6-4-5-9-2-9 1 0 2 1 2 2 0-1 1-2 2-2 3 0 4 5-2 9z" fill="'+terra+'"/><rect x="136" y="48" width="20" height="15" rx="1.5" fill="'+cream+'" stroke="'+lc+'" stroke-width="2.4"/><path d="M139 60l5-6 4 4 2-2 3 4z" fill="'+sage+'"/>';
  const mc=cOf('mand','#b98d63');R.mand='<ellipse cx="271" cy="119" rx="31" ry="9" fill="'+shade(mc,-.2)+'" stroke="'+L+'" stroke-width="1.4"/><ellipse cx="271" cy="116.5" rx="26" ry="6" fill="'+cream+'" stroke="'+L+'" stroke-width="1"/>';P.mand='<path d="M240 119c2 11 14 14 31 14s29-3 31-14c-6 5-17 7-31 7s-25-2-31-7z" fill="'+mc+'" stroke="'+L+'" stroke-width="1.4"/><path d="M250 126l2 5M260 127.500l1 5M271 128v5M282 127.500l-1 5M292 126l-2 5" stroke="'+shade(mc,-.3)+'" stroke-width="1.2"/>';
  const bc=cOf('bol',terra);R.bol='<path d="M226 131q8 4 16 0" stroke="'+bc+'" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="221" cy="126" r="7" fill="'+bc+'" stroke="'+L+'" stroke-width="1.3"/><path d="M215.500 123q6-3 11 2M215 127q6-3 11 2M218 120.500q5 4 4 12" stroke="'+shade(bc,.4)+'" stroke-width="1.1" fill="none"/>';
  R.bakje='<path d="M308 124h20l3 8h-26z" fill="'+cOf('bakje','#7d9cb8')+'" stroke="'+L+'" stroke-width="1.3"/><ellipse cx="318" cy="124" rx="10" ry="2.8" fill="#a0714a" stroke="'+L+'" stroke-width="1.2"/>';
  P.room=R;
  // tafel: wat er gebeurt
  const a=o.act;let t='';
  const cupG=a==='koken'?'':' transform="translate(-38 0)"';
  if(a!=='water'&&a!=='lezen')t+='<g'+cupG+'><path d="M180 78h14v7a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4z" fill="'+(a==='thee'?sage:cream)+'" stroke="'+L+'" stroke-width="1.2"/><path d="M194 80a3 3 0 0 1 0 6" stroke="'+L+'" stroke-width="1.2" fill="none"/><g class="steam" stroke="'+(dk?'#cfd6c8':'#b9a98e')+'" stroke-width="1.3" fill="none" stroke-linecap="round"><path d="M184 74c-2-3 2-5 0-9"/><path d="M190 74c-2-3 2-5 0-9"/></g></g>';
  if(a==='koken')t+='<g transform="translate(-8 0)"><path d="M150 78h20v6a4 4 0 0 1-4 4h-12a4 4 0 0 1-4-4z" fill="'+terra+'" stroke="'+L+'" stroke-width="1.2"/><path d="M148 78h24" stroke="'+L+'" stroke-width="1.6" stroke-linecap="round"/><g class="steam" stroke="'+(dk?'#cfd6c8':'#b9a98e')+'" stroke-width="1.3" fill="none" stroke-linecap="round"><path d="M156 74c-2-3 2-5 0-9"/><path d="M163 74c-2-3 2-5 0-9"/></g><g fill="'+honey+'" class="tw"><path d="M146 62l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z"/><path d="M172 56l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z"/></g></g>';
  if(a==='water')t+='<path transform="translate(-8 0)" d="M150 72h11l-1.6 16h-7.8z" fill="#dbe9f2" stroke="'+L+'" stroke-width="1.2"/><path transform="translate(-8 0)" d="M151.3 77h8.4l-1 11h-6.4z" fill="#7fb4ec" opacity=".85"/>';
  if(a==='lezen')t+='<g transform="translate(-22 0)"><path d="M162 86c6-3 12-3 18 0 6-3 12-3 18 0v2c-6-2-12-2-18 0-6-2-12-2-18 0z" fill="'+cream+'" stroke="'+L+'" stroke-width="1.1"/><path d="M180 86v2" stroke="'+L+'" stroke-width="1"/><path d="M186 78h11v6a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3z" fill="'+cream+'" stroke="'+L+'" stroke-width="1.1"/></g>';
  P.table=t;
  // personage
  const tx=104,out=o.out||'trui',acc=o.acc||[];
  const TOPc=cOf(out,{trui:sage,overall:'#7d9cb8',jurk:terra,regenjas:honey,winterjas:'#6e5a46',tshirt:'#f3e8d6',hoodie:'#b89ac8',sport:'#3f5a78',vest:'#c27c55',kimono:'#e9b89a',smoking:'#35323a',gala:'#6d4a78'}[out]||sage),TOP=F(out,TOPc);
  let m='<path d="M'+(tx-12)+' 112v-14h24v14" stroke="'+C.wood+'" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="'+(tx-15)+'" y="94" width="30" height="5" rx="2.5" fill="'+C.wood+'" stroke="'+L+'" stroke-width="1.1"/>';
  if(lk.style==='lang')m+='<path d="M'+(tx-15)+' 46c-3 10-3 20 0 28h30c3-8 3-18 0-28z" fill="'+hair+'" stroke="'+L+'" stroke-width="1.3"/>';
  if(lk.style==='bob')m+='<path d="M'+(tx-16)+' 46c-3 9-2 15 0 18 8 3 24 3 32 0 2-3 3-9 0-18z" fill="'+hair+'" stroke="'+L+'" stroke-width="1.3"/>';
  if(lk.style==='staart')m+='<path d="M'+(tx-10)+' 38c-14-2-19 12-15 34 7-3 8-10 9-17 1-6 4-9 7-11z" fill="'+hair+'" stroke="'+L+'" stroke-width="1.3"/>';
  if(lk.style==='knotjes')m+='<circle cx="'+(tx-11)+'" cy="35" r="6" fill="'+hair+'" stroke="'+L+'" stroke-width="1.3"/><circle cx="'+(tx+11)+'" cy="35" r="6" fill="'+hair+'" stroke="'+L+'" stroke-width="1.3"/>';
  if(out==='hoodie')m+='<ellipse cx="'+tx+'" cy="66" rx="14" ry="6" fill="'+shade(TOPc,-.18)+'" stroke="'+L+'" stroke-width="1.2"/>';
  m+=(out==='gala'?'<path d="M'+(tx-20)+' 104c2-18 8-28 9-38h22c1 10 7 20 9 38q-20 5-40 0z" fill="'+TOP+'" stroke="'+L+'" stroke-width="'+sw+'"/><path d="M'+(tx-10)+' 82q10 4 20 0" stroke="'+honey+'" stroke-width="2" fill="none"/><g fill="#f8e7b8">'+[[-9,91],[-2,96],[5,90],[10,98],[-13,99],[1,87]].map(([x,y])=>'<circle cx="'+(tx+x)+'" cy="'+y+'" r="1"/>').join('')+'</g>':out==='jurk'?'<path d="M'+(tx-17)+' 100c0-18 6-34 17-34s17 16 17 34z" fill="'+TOP+'" stroke="'+L+'" stroke-width="'+sw+'"/><path d="M'+(tx-6)+' 67l6 5 6-5" fill="'+cream+'" stroke="'+L+'" stroke-width="1.1"/>':'<path d="M'+(tx-14)+' 96c0-16 4-30 14-30s14 14 14 30z" fill="'+TOP+'" stroke="'+L+'" stroke-width="'+sw+'"/>');
  if(out==='trui')m+='<path d="M'+(tx-9)+' 80h18M'+(tx-10)+' 86h20" stroke="'+shade(TOPc,.35)+'" stroke-width="1.2"/>';
  if(out==='overall')m+='<path d="M'+(tx-8)+' 76h16v20h-16z" fill="'+shade(TOPc,-.2)+'" stroke="'+L+'" stroke-width="1.1"/><circle cx="'+(tx-5)+'" cy="78" r="1.2" fill="'+honey+'"/><circle cx="'+(tx+5)+'" cy="78" r="1.2" fill="'+honey+'"/>';
  if(out==='regenjas')m+='<path d="M'+tx+' 70v26" stroke="'+L+'" stroke-width="1.1"/><circle cx="'+(tx+3)+'" cy="78" r="1.2" fill="'+L+'"/><circle cx="'+(tx+3)+'" cy="86" r="1.2" fill="'+L+'"/>';
  if(out==='winterjas')m+='<path d="M'+(tx-11)+' 70c6 5 16 5 22 0l1 6c-7 4-17 4-24 0z" fill="#f2ead8" stroke="'+L+'" stroke-width="1.1"/><path d="M'+tx+' 76v20" stroke="'+L+'" stroke-width="1.1"/>';
  if(out==='hoodie')m+='<path d="M'+(tx-7)+' 86h13l2 8H'+(tx-9)+'z" fill="'+shade(TOPc,-.14)+'" stroke="'+L+'" stroke-width="1"/><path d="M'+(tx-3)+' 70v7M'+(tx+3)+' 70v7" stroke="'+cream+'" stroke-width="1.3" stroke-linecap="round"/>';
  if(out==='sport')m+='<path d="M'+tx+' 68v28" stroke="'+cream+'" stroke-width="1.6"/><path d="M'+(tx-10)+' 74l-3 21M'+(tx+10)+' 74l3 21" stroke="'+cream+'" stroke-width="2"/><path d="M'+(tx-6)+' 67q6 4 12 0" stroke="'+cream+'" stroke-width="2" fill="none"/>';
  if(out==='vest')m+='<path d="M'+(tx-5)+' 67h10l-2 29h-6z" fill="'+cream+'" stroke="'+L+'" stroke-width="1.1"/><g fill="'+L+'"><circle cx="'+(tx+6)+'" cy="78" r="1.1"/><circle cx="'+(tx+6)+'" cy="85" r="1.1"/><circle cx="'+(tx+6)+'" cy="92" r="1.1"/></g>';
  if(out==='kimono')m+='<path d="M'+(tx-7)+' 67l9 15M'+(tx+7)+' 67l-12 17" stroke="'+cream+'" stroke-width="2.6"/><path d="M'+(tx-13)+' 84h26v6h-27z" fill="'+shade(TOPc,-.4)+'" stroke="'+L+'" stroke-width="1"/>';
  if(out==='smoking')m+='<path d="M'+(tx-6)+' 67h12l-6 17z" fill="#fbf7ef" stroke="'+L+'" stroke-width="1"/><path d="M'+tx+' 71l-5-3v6zM'+tx+' 71l5-3v6z" fill="#b5483f" stroke="'+L+'" stroke-width=".8"/><g fill="#e9dfd0"><circle cx="'+tx+'" cy="88" r="1"/><circle cx="'+tx+'" cy="93" r="1"/></g>';
  if(acc.includes('schort'))m+='<path d="M'+(tx-9)+' 78h18l2 18h-22z" fill="'+F('schort',cream)+'" stroke="'+L+'" stroke-width="1.1"/><path d="M'+(tx-5)+' 84h10" stroke="'+terra+'" stroke-width="1"/>';
  const ax=a==='lezen'?28:a==='koken'?30:26;
  m+='<path d="M'+(tx+8)+' 76c6 3 14 5 '+ax+' 6" stroke="'+TOP+'" stroke-width="6.5" stroke-linecap="round" fill="none"/>'+(out==='tshirt'?'<path d="M'+(tx+20)+' 79.500L'+(tx+ax+6)+' 82" stroke="'+skin+'" stroke-width="5.500" stroke-linecap="round"/>':'')+'<circle cx="'+(tx+ax+8)+'" cy="82" r="3.6" fill="'+skin+'" stroke="'+L+'" stroke-width="1.2"/>';
  if(acc.includes('sjaal'))m+='<path d="M'+(tx-11)+' 68c6 4 16 4 22 0l1 5c-7 4-17 4-24 0z" fill="'+F('sjaal',terra)+'" stroke="'+L+'" stroke-width="1.2"/><path d="M'+(tx+4)+' 72l3 12 5-1-3-11" fill="'+F('sjaal',terra)+'" stroke="'+L+'" stroke-width="1.1"/>';
  m+='<path d="M'+(tx-4)+' 62h8v6h-8z" fill="'+skin+'"/><circle cx="'+tx+'" cy="50" r="15" fill="'+skin+'" stroke="'+L+'" stroke-width="'+sw+'"/>';
  const hs=lk.style;
  if(hs==='krul')m+='<g fill="'+hair+'" stroke="'+L+'" stroke-width="1.1"><circle cx="'+(tx-11)+'" cy="42" r="6"/><circle cx="'+(tx-4)+'" cy="36" r="6.5"/><circle cx="'+(tx+5)+'" cy="36" r="6.5"/><circle cx="'+(tx+12)+'" cy="42" r="6"/><circle cx="'+(tx-14)+'" cy="50" r="4.5"/><circle cx="'+(tx+15)+'" cy="50" r="4.5"/></g>';
  else m+='<path d="M'+(tx-15)+' 50c-1-12 6-19 15-19s16 6 15 16c-6-1-12-5-14-10-3 6-9 11-16 13z" fill="'+hair+'" stroke="'+L+'" stroke-width="1.3"/>'+(hs==='knot'?'<circle cx="'+(tx+3)+'" cy="31" r="6" fill="'+hair+'" stroke="'+L+'" stroke-width="1.3"/>':'');
  m+='<path d="M'+(tx-7)+' 53q2.5 2 5 0M'+(tx+3)+' 53q2.5 2 5 0" stroke="'+L+'" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="'+(tx-8)+'" cy="57" rx="3" ry="1.8" fill="#e99c86" opacity=".55"/><ellipse cx="'+(tx+9)+'" cy="57" rx="3" ry="1.8" fill="#e99c86" opacity=".55"/><path d="M'+(tx-1)+' 59q1.5 1.2 3 0" stroke="'+L+'" stroke-width="1.2" fill="none" stroke-linecap="round"/>'+(lk.spr?'<g fill="#b8704a" opacity=".6">'+[[-10,56],[-7,58],[-9,59.5],[8,56],[11,58],[9,59.5],[-1,55.5],[2,55.5]].map(([x,y])=>'<circle cx="'+(tx+x)+'" cy="'+y+'" r=".75"/>').join('')+'</g>':'');
  if(hs==='vlecht')m+=[-1,1].map(z=>[58,64,70,76].map((y,i)=>'<ellipse cx="'+(tx+z*(14.5-i*.3))+'" cy="'+y+'" rx="'+(3.9-i*.3)+'" ry="3.8" fill="'+hair+'" stroke="'+L+'" stroke-width="1"/>').join('')+'<circle cx="'+(tx+z*13.500)+'" cy="80" r="1.8" fill="'+terra+'" stroke="'+L+'" stroke-width=".8"/>').join('');
  if(acc.includes('ketting'))m+='<path d="M'+(tx-6)+' 67q6 10 12 0" stroke="'+cOf('ketting',honey)+'" stroke-width="1.4" fill="none"/><circle cx="'+tx+'" cy="73" r="2" fill="'+cOf('ketting',honey)+'" stroke="'+L+'" stroke-width=".7"/>';
  if(acc.includes('oorbel'))m+=[-15,15].map(x=>'<circle cx="'+(tx+x)+'" cy="57" r="2" fill="'+cOf('oorbel',honey)+'" stroke="'+L+'" stroke-width=".8"/>').join('');
  if(acc.includes('zonnebril'))m+='<g fill="'+cOf('zonnebril','#3a3a44')+'" stroke="'+L+'" stroke-width="1"><path d="M'+(tx-9.500)+' 50h9c0 5-2 7-4.500 7s-4.500-2-4.500-7zM'+(tx+1.500)+' 50h9c0 5-2 7-4.500 7s-4.500-2-4.500-7z"/><path d="M'+(tx-1)+' 51h3"/></g><path d="M'+(tx-7)+' 52l2 0M'+(tx+4)+' 52l2 0" stroke="#fff" stroke-width="1" opacity=".6"/>';
  if(acc.includes('bril'))m+='<g fill="none" stroke="'+cOf('bril',L)+'" stroke-width="1.3"><circle cx="'+(tx-4.5)+'" cy="53" r="4.2"/><circle cx="'+(tx+5.5)+'" cy="53" r="4.2"/><path d="M'+(tx-.3)+' 53h1.6"/></g>';
  if(acc.includes('strik'))m+='<path d="M'+(tx+10)+' 36l-6-4v8zM'+(tx+10)+' 36l6-4v8z" fill="'+F('strik',terra)+'" stroke="'+L+'" stroke-width="1"/><circle cx="'+(tx+10)+'" cy="36" r="1.6" fill="'+cOf('strik',terra)+'" stroke="'+L+'" stroke-width=".9"/>';
  if(acc.includes('bloem'))m+='<g transform="translate('+(tx-11)+' 38)"><g fill="'+cOf('bloem',honey)+'" stroke="'+L+'" stroke-width=".8"><circle cx="0" cy="-3" r="2.4"/><circle cx="3" cy="0" r="2.4"/><circle cx="0" cy="3" r="2.4"/><circle cx="-3" cy="0" r="2.4"/></g><circle r="1.6" fill="'+terra+'"/></g>';
  if(acc.includes('krans'))m+='<g stroke="'+L+'" stroke-width=".8">'+[-13,-7,0,7,13].map((dx,i)=>'<circle cx="'+(tx+dx)+'" cy="'+(36+Math.abs(dx)*.35).toFixed(1)+'" r="3" fill="'+[cOf('krans','#e9b89a'),shade(cOf('krans','#e9b89a'),.4),honey,shade(cOf('krans','#e9b89a'),.4),cOf('krans','#e9b89a')][i]+'"/>').join('')+'</g>';
  if(acc.includes('strohoed'))m+='<ellipse cx="'+tx+'" cy="40" rx="26" ry="6" fill="#e6c57a" stroke="'+L+'" stroke-width="1.3"/><path d="M'+(tx-13)+' 40c0-10 6-15 13-15s13 5 13 15z" fill="#e6c57a" stroke="'+L+'" stroke-width="1.3"/><path d="M'+(tx-13)+' 37h26" stroke="'+cOf('strohoed',terra)+'" stroke-width="2.4"/>';
  if(acc.includes('kerstmuts'))m+='<path d="M'+(tx-16)+' 43c2-14 10-19 18-18 8 1 12 8 18 14-4-2-8-2-10 0" fill="'+F('kerstmuts','#c8574a')+'" stroke="'+L+'" stroke-width="1.3"/><path d="M'+(tx-17)+' 43h28v5h-28z" fill="#f6efe2" stroke="'+L+'" stroke-width="1.2" rx="2"/><circle cx="'+(tx+20)+'" cy="40" r="3.6" fill="#f6efe2" stroke="'+L+'" stroke-width="1.1"/>';
  if(acc.includes('cap'))m+='<path d="M'+(tx-15)+' 43c0-12 7-17 15-17s15 5 15 17z" fill="'+F('cap','#c8574a')+'" stroke="'+L+'" stroke-width="1.3"/><path d="M'+(tx+4)+' 41c10-2 19 0 23 4-6 2-15 1-24-1z" fill="'+shade(cOf('cap','#c8574a'),-.2)+'" stroke="'+L+'" stroke-width="1.2"/><circle cx="'+tx+'" cy="26" r="1.6" fill="'+shade(cOf('cap','#c8574a'),-.2)+'"/>';
  if(acc.includes('baret'))m+='<path d="M'+(tx-20)+' 38c0-10 10-14 20-14s18 4 18 11c0 5-6 7-12 6-8-1-14 2-20 3-4 0-6-2-6-6z" fill="'+F('baret','#c8574a')+'" stroke="'+L+'" stroke-width="1.3"/><path d="M'+(tx-2)+' 24l1-4" stroke="'+L+'" stroke-width="1.6" stroke-linecap="round"/>';
  if(acc.includes('koptel'))m+='<path d="M'+(tx-16)+' 50c-2-26 34-26 32 0" stroke="'+L+'" stroke-width="4.600" fill="none"/><path d="M'+(tx-16)+' 50c-2-26 34-26 32 0" stroke="'+cOf('koptel','#e9b89a')+'" stroke-width="2.600" fill="none"/>'+[-16,16].map(x=>'<rect x="'+(tx+x-3.500)+'" y="45" width="7" height="12" rx="3.500" fill="'+cOf('koptel','#e9b89a')+'" stroke="'+L+'" stroke-width="1.2"/>').join('');
  if(acc.includes('muts'))m+='<path d="M'+(tx-16)+' 44c0-12 7-18 16-18s16 6 16 18z" fill="'+F('muts',honey)+'" stroke="'+L+'" stroke-width="1.3"/><path d="M'+(tx-17)+' 44h34v5h-34z" fill="'+shade(cOf('muts',honey),-.25)+'" stroke="'+L+'" stroke-width="1.2"/><circle cx="'+tx+'" cy="24" r="4" fill="'+shade(cOf('muts',honey),-.25)+'" stroke="'+L+'" stroke-width="1.1"/>';
  P.me='<g class="me">'+m+'</g>';
  // huisdiertje (ogen dicht van tevredenheid)
  const px=270,py=116,eye=(x,y)=>'<path d="M'+(x-2)+' '+y+'q2 1.5 4 0" stroke="'+L+'" stroke-width="1.2" fill="none" stroke-linecap="round"/>';
  let p='';const pet=o.pet||'kat',ras=(o.ras||{})[pet]||'',vk=ras||pet;
  const furC=cOf(vk,ras?RAS[ras][3]:(MTVAR[pet]||{pal:['#e3a86b']}).pal[0]),pa=o.pacc||[];
  const DR=dierSVG({pet,ras,ev,fur:furC,vul:F(vk,furC),mix:shade,clip:(k,v)=>{pd+='<clipPath id="'+id+'dk'+k+'">'+v+'</clipPath>';return 'url(#'+id+'dk'+k+')'}}),PH=DR.kop;p+=DR.svg;
  if(pa.length){const hx=PH.x,hy=PH.y,r=PH.r;let q='';
    if(pa.includes('psjaal'))q+='<path d="M'+(hx-r*.9)+' '+(hy+r*.75)+'q'+(r*.9)+' '+(r*.6)+' '+(r*1.8)+' 0l.5 3.4q-'+(r*.95)+' '+(r*.6)+' -'+(r*1.9)+' 0z" fill="'+F('psjaal',terra)+'" stroke="'+L+'" stroke-width="1"/><path d="M'+(hx+r*.5)+' '+(hy+r*1.05)+'l1.5 6 3-1-1-5.5" fill="'+F('psjaal',terra)+'" stroke="'+L+'" stroke-width=".9"/>';
    if(pa.includes('halsband'))q+='<path d="M'+(hx-r*.8)+' '+(hy+r*.75)+'q'+(r*.8)+' '+(r*.5)+' '+(r*1.6)+' 0" stroke="'+cOf('halsband','#c8574a')+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    if(pa.includes('bel'))q+='<circle cx="'+hx+'" cy="'+(hy+r*1.22)+'" r="2.3" fill="'+cOf('bel','#d4a557')+'" stroke="'+L+'" stroke-width=".8"/><path d="M'+(hx-1)+' '+(hy+r*1.3)+'h2" stroke="'+L+'" stroke-width=".6"/>';
    if(pa.includes('pstrik'))q+='<g transform="translate('+(hx+r*.7)+' '+(hy-r*.7)+')"><path d="M0 0l-4.5-3v6zM0 0l4.5-3v6z" fill="'+F('pstrik','#e9b89a')+'" stroke="'+L+'" stroke-width=".8"/><circle r="1.3" fill="'+cOf('pstrik','#e9b89a')+'" stroke="'+L+'" stroke-width=".7"/></g>';
    if(pa.includes('pbloem'))q+='<g transform="translate('+(hx-r*.75)+' '+(hy-r*.6)+')"><g fill="'+cOf('pbloem',honey)+'" stroke="'+L+'" stroke-width=".6"><circle cy="-2.2" r="1.8"/><circle cx="2.2" r="1.8"/><circle cy="2.2" r="1.8"/><circle cx="-2.2" r="1.8"/></g><circle r="1.2" fill="'+terra+'"/></g>';
    if(pa.includes('feest'))q+='<path d="M'+(hx-r*.55)+' '+(hy-r*.75)+'l'+(r*.55)+' -'+(r*1.3)+' '+(r*.55)+' '+(r*1.3)+'z" fill="'+F('feest','#7d9cb8')+'" stroke="'+L+'" stroke-width=".9"/><circle cx="'+hx+'" cy="'+(hy-r*2.1)+'" r="1.6" fill="'+honey+'" stroke="'+L+'" stroke-width=".6"/>';
    if(pa.includes('pdeken'))q='<path d="M'+(px-3)+' '+(py-20)+'q9-3 17 3l1 12q-9 3-20 0z" fill="'+F('pdeken',terra)+'" stroke="'+L+'" stroke-width="1"/>'+q;
    if(pa.includes('pbandana'))q+='<path d="M'+(hx-r*.8)+' '+(hy+r*.7)+'q'+(r*.8)+' '+(r*.5)+' '+(r*1.6)+' 0l-'+(r*.6)+' '+(r*1.05)+'q-'+(r*.25)+' '+(r*.2)+' -'+(r*.4)+' 0z" fill="'+F('pbandana','#c8574a')+'" stroke="'+L+'" stroke-width="1"/>';
    if(pa.includes('pbril')){const zij=['eend','egel','cavia','schildpad'].includes(pet),y=hy-(pet==='egel'?-2:1.5),c=cOf('pbril',L);q+='<g fill="#fff" fill-opacity=".25" stroke="'+c+'" stroke-width="1.2">'+(zij?'<circle cx="'+(hx-(pet==='egel'?0:pet==='eend'?1:2))+'" cy="'+y+'" r="3.4"/><path d="M'+(hx+2.500)+' '+y+'h4"/>':'<circle cx="'+(hx-4)+'" cy="'+y+'" r="3.4"/><circle cx="'+(hx+4)+'" cy="'+y+'" r="3.4"/>')+'</g>'}
    if(pa.includes('pzonhoed'))q+='<ellipse cx="'+hx+'" cy="'+(hy-r*.72)+'" rx="'+(r*1.35)+'" ry="'+(r*.32)+'" fill="#e6c57a" stroke="'+L+'" stroke-width="1"/><path d="M'+(hx-r*.65)+' '+(hy-r*.75)+'c0-'+(r*.9)+' '+(r*1.3)+'-'+(r*.9)+' '+(r*1.3)+' 0z" fill="#e6c57a" stroke="'+L+'" stroke-width="1"/><path d="M'+(hx-r*.65)+' '+(hy-r*.85)+'h'+(r*1.3)+'" stroke="'+cOf('pzonhoed',terra)+'" stroke-width="1.8"/>';
    if(pa.includes('pkroon'))q+='<path d="M'+(hx-r*.6)+' '+(hy-r*.8)+'v-'+(r*.6)+'l'+(r*.3)+' '+(r*.3)+' '+(r*.3)+' -'+(r*.45)+' '+(r*.3)+' '+(r*.45)+' '+(r*.3)+' -'+(r*.3)+'v'+(r*.6)+'z" fill="'+cOf('pkroon','#d4a557')+'" stroke="'+L+'" stroke-width=".8"/>';
    p+=q}
  if(a==='water')p='<ellipse cx="'+(px-36)+'" cy="'+(py-1)+'" rx="8" ry="3" fill="#7fb4ec" stroke="'+L+'" stroke-width="1"/>'+p;
  if(ev&&o.scene)p+='<text x="'+(px+6)+'" y="'+(py-30)+'" font-size="10" fill="'+(dk?'#cfd6c8':L)+'" font-family="Young Serif,serif" class="zz">z</text>';
  P.pet='<g class="pet">'+p+'</g>';
  P.defs+=pd+'</defs>';
  P.night=ev?'<rect width="360" height="140" fill="'+(dk?'#0b1020':'#2b2350')+'" opacity="'+(dk?.22:.13)+'"/>':'';
  return P;
}
function sceneSVG(o){const P=sceneParts({...o,scene:true}),room=o.room||[];
  const back=['vlag','slinger','schilderij','klok','wkrans','boeken','plant','kruiden','vaas','kaars','hangplant','lamp','lijstjes','tapijt','vloerplant','staanlamp','zetel','pompoen','bol','bakje','mand'].filter(x=>room.includes(x)).map(x=>P.room[x]).join('');
  return '<svg class="scene" viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+P.defs+P.wall+back+(room.includes('fruit')?P.room.fruit:'')+P.table+P.me+P.pet+(room.includes('mand')?P.mand:'')+P.night+'</svg>'}
const THUMB={ketting:'84 48 40 38',schort:'78 60 54 42',out:'62 14 88 100',acc:'80 18 48 50',pet:'228 72 80 52',plant:'64 12 34 36',boeken:'44 20 32 28',slinger:'4 2 94 22',fruit:'192 70 30 22',hangplant:'142 0 36 50',lamp:'170 0 52 60',kruiden:'238 62 56 24',tapijt:'214 110 112 26',schilderij:'22 50 52 40',pompoen:'12 94 40 24',vaas:'296 46 32 40',kaars:'284 60 30 28',vlag:'220 0 112 22',wkrans:'326 58 30 32',klok:'326 26 30 30',zetel:'12 74 68 50',staanlamp:'-8 50 40 74',vloerplant:'318 82 44 48',lijstjes:'120 18 42 50',mand:'236 106 70 30',bol:'210 116 36 20',bakje:'300 118 36 18',zee:'232 16 92 70',bergen:'232 16 92 70',stad:'232 16 92 70'};
function mtThumb(cat,id,st0){
  const o={id:'t'+id,time:'middag',col:st0.col,look:st0.look,out:cat==='out'?id:'trui',acc:cat==='acc'?[id]:[],pet:cat==='pet'?id:cat==='ras'?RAS[id][0]:cat==='pacc'?st0.on.pet:'kat',ras:cat==='ras'?{[RAS[id][0]]:id}:cat==='pet0'?{}:st0.ras,pacc:cat==='pacc'?[id]:[],room:[],act:'lezen'};if(cat==='pet0')o.pet=id;const P=sceneParts(o);
  const vb=cat==='room'?THUMB[id]:['pacc','ras','pet0'].includes(cat)?THUMB.pet:cat==='acc'&&THUMB[id]||THUMB[cat],body=cat==='room'?P.defs+P.room[id]+(id==='mand'?P.mand:''):['pet','pacc','ras','pet0'].includes(cat)?P.defs+P.pet:P.defs+P.me;
  return '<svg viewBox="'+vb+'" aria-hidden="true">'+body+'</svg>';
}
/* wat je maatje nu doet: altijd vriendelijk */
function sceneNow(k){
  const td=today(),h=new Date().getHours(),isT=k===td,mo=pk(k).getMonth();
  const time=!isT?'middag':h<11?'ochtend':h<18?'middag':'avond';
  const its=dayItems(k),t=tot(its),g=gDay(k),ws=wSum(k),wg=wGoal(),lastW=waterOf(k).reduce((a,x)=>Math.max(a,+x.t||0),0),st0=mtState(),pn=st0.petName||(MT.pet.find(x=>x[0]===st0.on.pet)||['','je diertje'])[1].toLowerCase();
  let act='lezen',txt;const D=pn.charAt(0).toUpperCase()+pn.slice(1),z=L=>beurt(L,k,its.length).replace('{D}',D),we=[0,6].includes(pk(k).getDay());
  if(isT&&Date.now()-lastW<45*60e3){act='water';txt=z(ws>=wg?MAATZIN.vol:MAATZIN.water)}
  else if(isT&&h>=20){act='thee';txt=z(MAATZIN.avond)}
  else if(its.length&&hitG('p',t.p,g.p)){act='koken';txt=isT?z(MAATZIN.eiwit):z(MAATZIN.terug)}
  else if(!isT)txt=z(k<td?MAATZIN.terug:MAATZIN.straks);
  else if(time==='ochtend'){act='koffie';txt=z([...MAATZIN.ochtend,...(we?MAATZIN.weekend:[]),...(g.isTrain?MAATZIN.train:[])])}
  else if(time==='avond')txt=z(MAATZIN.avond);
  else txt=z(its.length?[...MAATZIN.bezig,...(g.isTrain?MAATZIN.train:[])]:MAATZIN.middag);
  return {time,act,txt,season:mo===11||mo<2?'winter':mo<5?'lente':mo<8?'zomer':'herfst'};
}
const LSEED='mijnvoeding:seedsSeen',isDark=()=>matchMedia('(prefers-color-scheme: dark)').matches;
function maatjeCard(k){
  const st0=mtState(),sd=seeds();if(st0.hide)return '';
  const n=sceneNow(k),seen=+localStorage.getItem(LSEED)||0,gain=seen&&sd.earned>seen?sd.earned-seen:0;
  if(!seen||gain)setTimeout(()=>{try{localStorage.setItem(LSEED,sd.earned)}catch(e){}},2600);
  const first=!(goals().maatje);if(k===today())checkMilestones();
  const its=dayItems(k),now={k,n:its.length,w:wSum(k),ph:its.length&&hitG('p',tot(its).p,goals().p)},pv=mtPrev&&mtPrev.k===k?mtPrev:null;mtPrev=now;
  const react=pv&&!REDUCED()?(now.ph&&!pv.ph?' stars':now.w>pv.w?' sip':now.n>pv.n?' hop':''):'';
  return '<button class="mscene'+react+'" data-maatje aria-label="Mijn Maatje openen. '+esc(n.txt)+' Je hebt '+sd.bal+' zaadjes.">'+sceneSVG({id:'v',dark:isDark(),...n,col:st0.col,look:st0.look,out:st0.on.out,acc:st0.on.acc,pet:st0.on.pet,ras:st0.ras,room:st0.on.room,pacc:st0.on.pacc})+
   '<span class="bub">'+esc(first?'Hoi! Tik om kennis te maken.':n.txt)+'</span><span class="pts">'+I.seed+''+sd.bal+'</span>'+(gain?'<span class="gain">+'+gain+'</span>':'')+(react===' stars'?'<span class="stars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>':'')+'</button>';
}
let mtPrev=null;
let mtUI={tab:'acc',try:null};
/* kleur hoort bij het ras, zodat je tuxedo zwart blijft als je gewone kat ros is */
const mtKleurId=(st0,id)=>{const it=mtItem(id);return it&&it.cat==='pet'&&st0.ras[id]||id};
function rasHTML(st0,sd,pet,tr){const L=MT.ras.filter(x=>x[3].dier===pet),nu=st0.ras[pet]||'';if(!L.length)return '';
  const T=mtItem(tr),kies=T&&T.cat==='ras'?tr:nu;
  return '<b>Ras</b><div class="mtras">'+[['','Gewoon',0],...L].map(([id,n,p])=>{const own=!id||mtOwned(st0,id);return '<button data-mtras="'+id+'" data-dier="'+pet+'" class="'+(kies===id?'sel':'')+'" aria-pressed="'+(nu===id)+'">'+mtThumb(id?'ras':'pet0',id||pet,st0)+'<span>'+esc(n)+'</span><small>'+(own?(nu===id?'Aan':p?'In bezit':'Gratis'):I.seed+p)+'</small></button>'}).join('')+'</div>'}
/* de kamer zelf */
function kamerHTML(st0){const rij=(k,l,A,std)=>'<label class="f">'+l+'</label><div class="mtsw">'+A.map((c,i)=>'<button data-mtkam="'+k+'" data-v="'+c+'" class="'+((st0.look[k]||'')===c?'sel':'')+'" style="background:'+(c||std)+'" aria-label="'+l+' '+(i?i+1:'gewoon')+'"></button>').join('')+'</div>';
  return '<details class="more mtkamer"'+(mtUI.kamer?' open':'')+'><summary><span>Muur, vloer en gordijn</span><small>gratis</small><i class="chev">'+I.down+'</i></summary>'+rij('muur','Muur',MUUR,'#f1e6cf')+'<label class="f">Behang</label><div class="chips">'+BEHANG.map(([k,l])=>'<button data-mtkam="behang" data-v="'+k+'" class="'+((st0.look.behang||'')===k?'sel':'')+'">'+l+'</button>').join('')+'</div>'+rij('vloer','Vloer',VLOER,'#dcc39f')+rij('gordijn','Gordijn',GORD,'#c8693f')+'</details>'}
/* spaardoel: één spulletje waar je voor spaart */
function doelHTML(st0,sd){const it=st0.doel&&mtItem(st0.doel);if(!it||it.p<=0||mtOwned(st0,it.id))return '';const kl=sd.bal>=it.p;
  return '<button class="mtdoel" data-mtgo="'+it.id+'"><span class="th">'+mtThumb(it.cat,it.id,st0)+'</span><span class="tx"><b>'+(kl?'Genoeg gespaard: ':'Je spaart voor: ')+esc(it.n.toLowerCase())+'</b><span class="mtbar"><i style="width:'+Math.min(100,sd.bal/it.p*100).toFixed(0)+'%"></i></span></span><em>'+Math.min(sd.bal,it.p)+'/'+it.p+'</em></button>'}
function openMaatje(tab){
  if(tab)mtUI={tab,try:null};
  if(!goals().maatje)mtSave({own:[],on:{out:'trui',acc:[],pet:'kat',room:['plant']}});
  const st0=mtState(),sd=seeds(),T=mtUI.tab,tr=mtUI.try;let on=st0.on,ras=st0.ras;
  if(tr){const it=mtItem(tr);on=mtAan(on,it);if(it.cat==='ras')ras={...ras,[it.m.dier]:tr}}
  const n=sceneNow(st.date),y=dlg.open?$('#sh').scrollTop:0;
  const pn=st0.petName;
  let body='';
  const fid=T!=='look'&&mtUI.focus&&mtItem(mtUI.focus)&&mtItem(mtUI.focus).cat===T?mtUI.focus:null,colP=fid?(()=>{const it=mtItem(fid),ck=mtKleurId(st0,fid),V=mtVar(it.cat,ck),cur=st0.col[ck]||{};
    return '<section class="mtcol">'+(it.cat==='pet'&&mtOwned(st0,fid)?rasHTML(st0,sd,fid,tr):'')+'<b>Kleur van '+(it.cat==='pet'?'je ':'je ')+esc(it.n.toLowerCase())+'</b><div class="mtsw">'+V.pal.map((c,i)=>'<button data-mtc="'+c+'" class="'+((cur.c||'')===c||(!cur.c&&i===0&&false)?'sel':'')+'" style="background:'+c+'" aria-label="Kleur '+(i+1)+'"></button>').join('')+(cur.c?'<button class="mtreset" data-mtc="" aria-label="Standaardkleur">↺</button>':'')+'</div>'+
     (V.pat?'<div class="mtpat">'+V.pat.map(([k,l])=>'<button data-mtp="'+k+'" class="'+((cur.p||'')===k?'sel':'')+'"><svg viewBox="0 0 16 16" aria-hidden="true"><defs>'+(k?patDef('pv'+k,cur.c||V.pal[0],k):'')+'</defs><rect width="16" height="16" rx="5" fill="'+(k?'url(#pv'+k+')':(cur.c||V.pal[0]))+'"/></svg>'+l+'</button>').join('')+'</div>':'')+'<small>Kleuren wisselen is altijd gratis.</small></section>'})():'';
  if(T==='look')body='<label class="f">Huidskleur</label><div class="mtsw">'+SKIN.map(c=>'<button data-mtskin="'+c+'" class="'+(st0.look.skin===c?'sel':'')+'" style="background:'+c+'" aria-label="Huidskleur"></button>').join('')+'</div>'+
    '<label class="f">Haarkleur</label><div class="mtsw">'+HAIRC.map(c=>'<button data-mthair="'+c+'" class="'+(st0.look.hair===c?'sel':'')+'" style="background:'+c+'" aria-label="Haarkleur"></button>').join('')+'</div>'+
    '<label class="swl" style="margin:12px 0 4px"><input type="checkbox" id="mtspr"'+(st0.look.spr?' checked':'')+'><span>Sproetjes</span></label>'+
    '<label class="f">Kapsel</label><div class="chips">'+HSTYLE.map(([s,l])=>'<button data-mtstyle="'+s+'" class="'+(st0.look.style===s?'sel':'')+'">'+l+'</button>').join('')+'</div>'+
    '<label class="f" for="mtpn">Naam van je diertje</label><input type="text" id="mtpn" maxlength="20" value="'+esc(pn)+'" placeholder="bv. Mosje">'+
    '<label class="swl" style="margin-top:16px"><input type="checkbox" id="mtshow"'+(st0.hide?'':' checked')+'><span>Toon op Vandaag<small>Uit: dan zie je enkel een klein knopje met je zaadjes.</small></span></label>';
  else {const LST=MT[T].filter(x=>mtShow(st0,mtItem(x[0])));body='<div class="mtgrid">'+LST.map(([id,nm,pr,meta],ix)=>{const own=mtOwned(st0,id),wear=['acc','room','pacc'].includes(T)?st0.on[T].includes(id):st0.on[T]===id,M=meta&&meta.ms&&MS.find(x=>x[0]===meta.ms),lock=pr<0&&!own;
    return '<button class="mtit'+(own?' own':'')+(wear?' on':'')+(tr===id?' try':'')+(mtUI.focus===id?' foc':'')+(lock?' lock':'')+(!own&&pr>sd.bal?' far':'')+'" data-mtit="'+id+'"><span class="th">'+mtThumb(T,id,st0)+(meta&&meta.mo?'<em class="szn">seizoen</em>':'')+(M?'<em class="szn ms">mijlpaal</em>':'')+'</span><b>'+esc(nm)+'</b><small>'+(own?(wear?(mtUI.focus===id&&['acc','room','pacc'].includes(T)?'Tik om uit te doen':'Aan'):pr>0?'In bezit':pr<0?'Verdiend':'Gratis'):lock?esc(M[1]):''+I.seed+''+pr)+'</small></button>'+((ix%3===2||ix===LST.length-1)&&fid&&LST.slice(ix-ix%3,ix+1).some(x=>x[0]===fid)?colP:'')}).join('')+'</div>';if(T==='room')body=kamerHTML(st0)+body}
  const tit=tr&&mtItem(tr),buy=tit&&!mtOwned(st0,tr)&&tit.p<0?'<div class="mtbuy"><span><b>'+esc(tit.n)+'</b><small>Dit kan je niet kopen: je verdient het met de mijlpaal "'+esc(MS.find(x=>x[0]===tit.m.ms)[1])+'".</small></span></div>':tit&&!mtOwned(st0,tr)?'<div class="mtbuy"><span><b>'+esc(tit.n)+'</b><small>'+(sd.bal>=tit.p?'Zo ziet het eruit. Vrijspelen?':'Nog '+(tit.p-sd.bal)+' zaadjes te gaan.')+'</small></span>'+(sd.bal>=tit.p?'<button class="btn pri" data-mtbuy="'+tr+'">'+I.seed+tit.p+' · Vrijspelen</button>':st0.doel===tr?'<button class="btn" data-mtspaar="">Niet meer sparen</button>':'<button class="btn pri" data-mtspaar="'+tr+'">Spaar hiervoor</button>')+'</div>':'';
  sheet('Mijn Maatje','<div class="mtprev">'+sceneSVG({id:'m',dark:isDark(),...n,col:st0.col,look:st0.look,out:on.out,acc:on.acc,pet:on.pet,ras,room:on.room,pacc:on.pacc})+'<span class="pts">'+I.seed+''+sd.bal+' zaadjes</span></div>'+doelHTML(st0,sd)+
   '<div class="seg mttabs">'+MTCAT.map(([c,l])=>'<button data-mttab="'+c+'" class="'+(T===c?'sel':'')+'">'+l+'</button>').join('')+'</div>'+body+buy+
   '<details class="more mtinfo"><summary><span>Zo verdien je zaadjes</span><small>vandaag al '+sd.today+'</small><i class="chev">'+I.down+'</i></summary><ul class="note">'+(today()>=ZVAN?'<li>Dag ingevuld (2 of meer momenten): 2</li><li>Eiwitdoel gehaald: 2, bijna gehaald: 1</li><li>Waterdoel gehaald: 1</li><li>Groente of fruit gegeten: 1</li><li>Elke 5 ingevulde dagen, ook niet na elkaar: 5 extra (nog '+sd.toBonus+(sd.toBonus===1?' dag':' dagen')+')</li><li>Weekuitdaging gelukt: '+zTar(monday(today())).week+'</li>':'<li>Vandaag geldt nog het oude tempo. Vanaf '+nice(ZVAN)+' groeien zaadjes trager: hooguit 6 per dag, met een extraatje per 5 ingevulde dagen en per weekuitdaging.</li>')+'<li>Alles wat je al gespaard of gekocht had, blijft van jou.</li><li>Je kan zaadjes nooit kwijtraken, ook niet als je een dag overslaat.</li></ul></details>',
   (pn?pn+' en jij':'Je maatje en je diertje')+' · '+n.txt);
  $('#sh').scrollTop=y;const cp=$('#sh .mtcol');if(cp&&mtUI.scroll){mtUI.scroll=false;cp.scrollIntoView({block:'nearest',behavior:REDUCED()?'auto':'smooth'})}
  const pi=$('#mtpn');if(pi)pi.addEventListener('change',e=>{mtSave({petName:e.target.value.trim().slice(0,20)});toast('Naam opgeslagen');openMaatje()});
  const sp=$('#mtspr');if(sp)sp.addEventListener('change',e=>{mtSave({look:{...mtState().look,spr:e.target.checked}});openMaatje()});
  const sh=$('#mtshow');if(sh)sh.addEventListener('change',e=>{mtSave({hide:!e.target.checked});openMaatje()});
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,st1=mtState();
    if(d.mttab){mtUI={tab:d.mttab,try:null,focus:d.mttab==='pet'?st1.on.pet:null};openMaatje();return}
    if(d.mtkam){mtUI.kamer=true;mtSave({look:{...((goals().maatje||{}).look||{}),[d.mtkam]:d.v}});buzzP(6);openMaatje();return}
    if(d.mtras!=null){const r=d.mtras;if(r&&!mtOwned(st1,r)){mtUI.try=mtUI.try===r?null:r;openMaatje();return}
      const R2={...((goals().maatje||{}).ras||{})};if(r)R2[d.dier]=r;else delete R2[d.dier];mtUI.try=null;mtUI.focus=d.dier;buzzP(6);mtSave({ras:R2,on:{...st1.on,pet:d.dier}});openMaatje();return}
    if(d.mtspaar!=null){mtSave({doel:d.mtspaar});toast(d.mtspaar?'Je spaart nu voor: '+mtItem(d.mtspaar).n.toLowerCase():'Spaardoel weggehaald');openMaatje();return}
    if(d.mtgo){const it=mtItem(d.mtgo);mtUI={tab:it.cat==='ras'?'pet':it.cat,try:it.cat==='ras'&&!mtOwned(st1,it.m.dier)?null:it.id,focus:it.cat==='ras'?it.m.dier:it.id,scroll:true};openMaatje();return}
    if(d.mtskin||d.mthair||d.mtstyle){mtSave({look:{...st1.look,...(d.mtskin?{skin:d.mtskin}:d.mthair?{hair:d.mthair}:{style:d.mtstyle})}});openMaatje();return}
    if(d.mtc!=null||d.mtp!=null){const f=mtUI.focus&&mtKleurId(st1,mtUI.focus);if(!f)return;const c0={...(st1.col[f]||{})};if(d.mtc!=null){if(d.mtc)c0.c=d.mtc;else{delete c0.c;delete c0.p}}if(d.mtp!=null)c0.p=d.mtp;const col={...st1.col,[f]:c0};mtSave({col});buzzP(6);openMaatje();return}
    if(d.mtit){const it=mtItem(d.mtit),wasF=mtUI.focus===d.mtit;mtUI.focus=d.mtit;mtUI.scroll=!wasF;
      if(!mtOwned(st1,d.mtit)){mtUI.try=wasF&&mtUI.try===d.mtit?null:d.mtit;if(!mtUI.try)mtUI.focus=null;openMaatje();return}
      mtUI.try=null;let o2=st1.on;
      if(MTLIJST.includes(it.cat)&&o2[it.cat].includes(it.id)){if(!wasF){openMaatje();return}o2={...o2,[it.cat]:o2[it.cat].filter(x=>x!==it.id)};mtUI.focus=null}else o2=mtAan(o2,it);
      mtSave({on:o2});openMaatje();return}
    if(d.mtbuy){const it=mtItem(d.mtbuy),s2=seeds();if(!it||it.p<0||s2.bal<it.p||mtOwned(st1,it.id))return;
      mtSave({own:[...st1.own,it.id],on:mtAan(st1.on,it),...(it.cat==='ras'?{ras:{...((goals().maatje||{}).ras||{}),[it.m.dier]:it.id}}:{}),...(st1.doel===it.id?{doel:''}:{})});mtUI.try=null;buzzP([10,50,16]);celebrate();toast(it.n+' vrijgespeeld!');openMaatje();
      const pv=$('.mtprev');if(pv&&!REDUCED())pv.classList.add('yay');return}};
}

/* ---------- Trainingsdag: wat eet je best voor en na krachttraining ---------- */
const TT={o:['ochtend','Ochtend'],m:['middag','Middag'],a:['avond','Avond']};
const r5=x=>Math.round(x/5)*5;
function trainPlan(k){
  const g=goals(),w=+g.w||70,tt=(S.days[k]&&S.days[k].tt)||g.train.tt||'a';
  const pre={c:Math.min(60,Math.max(25,r5(w*.6))),p:20},post={p:Math.min(40,Math.max(20,r5(w*.4))),c:Math.min(70,Math.max(30,r5(w*.8)))};
  const when={o:{pre:'Licht ontbijt 1 à 2 uur ervoor, of iets kleins 30–60 min ervoor',post:'Je ontbijt of lunch na de training',preS:'o',postS:'l'},
    m:{pre:'Je lunch, 2 à 3 uur ervoor',post:'Een eiwitrijk tussendoortje meteen erna',preS:'l',postS:'t'},
    a:{pre:'Een tussendoortje rond 16 uur, 1 à 2 uur ervoor',post:'Je avondeten na de training',preS:'t',postS:'d'}}[tt];
  return {g,w,tt,pre,post,when,day:r5(w*1.6),perMeal:Math.min(40,Math.max(20,r5(w*.4)))};
}
function trainAdvies(k,t){
  const g=gDay(k);if(!g.isTrain||k<today()||(trVan(k).length&&trVan(k).every(x=>TRZACHT.includes(x.type))))return '';
  const P=trainPlan(k),open=st.trOpen,ci=cycInfo(k),pLeft=Math.max(0,g.p-t.p);
  const tips=[];
  if(g.p<P.day-5)tips.push('Voor spierbehoud en -opbouw is ±1,6 g eiwit per kilo een goed minimum: voor jou ±'+P.day+' g per dag. Je eiwitdoel staat nu op '+n0(g.p)+' g; dat kan je bij Mijn doelen verhogen.');
  tips.push('Verdeel je eiwit over 4 momenten van ±'+P.perMeal+' g. Je dagtotaal telt wel het zwaarst.');
  tips.push('Drink ±500 ml in de 2 uur voor je training en drink tijdens het sporten regelmatig een slok.');
  if(ci&&ci.ph==='lut')tips.push('Je zit in je luteale fase en kan daardoor meer honger hebben. Een extra eiwitrijk tussendoortje past goed.');
  if(ci&&ci.ph==='men')tips.push('Tijdens je menstruatie mag je training lichter. Eet ijzerrijk (rood vlees, linzen, spinazie) samen met vitamine C.');
  if(ci&&(ci.ph==='fol'||ci.ph==='ov'))tips.push('Voel je je energiek? Dan is dit een fijn moment om iets zwaarder te trainen.');
  return '<details class="trmore"'+(open?' open':'')+'><summary>Eten rond je training'+I.down+'</summary>'+(pLeft>0&&k===today()?'<p class="note">Vandaag nog '+n0(pLeft)+' g eiwit te gaan.</p>':'')+
   '<div class="seg trt" role="group" aria-label="Wanneer train je?">'+Object.entries(TT).map(([x,[,n]])=>'<button data-trtime="'+x+'" class="'+(P.tt===x?'sel':'')+'" aria-pressed="'+(P.tt===x)+'">'+n+'</button>').join('')+'</div>'+
   '<div class="trrow"><b>Voor</b><div><p>'+P.when.pre+': ±'+P.pre.c+' g koolhydraten en ±'+P.pre.p+' g eiwit, met weinig vet en vezels zodat het licht ligt.</p><small>Bv. banaan met rijstwafels, boterham met honing, witte rijst met kip.</small></div><button class="btn sm" data-trideas="voor">Ideeën</button></div>'+
   '<div class="trrow"><b>Na</b><div><p>'+P.when.post+': ±'+P.post.p+' g eiwit en ±'+P.post.c+' g koolhydraten om aan te vullen.</p><small>Bv. kwark met banaan en granola, kip of zalm met aardappel, omelet met een boterham.</small></div><button class="btn sm" data-trideas="na">Ideeën</button></div>'+
   '<ul>'+tips.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><p class="note">Algemene richtlijnen voor gezonde volwassenen die aan krachttraining doen. Heb je een medische aandoening, overleg dan met een diëtist.</p></details>';
}

/* ---------- Trainingslogboek ---------- */
const TRTYPE=[['kracht','Krachttraining'],['wandelen','Wandelen'],['lopen','Lopen'],['fietsen','Fietsen'],['zwemmen','Zwemmen'],['groep','Groepsles'],['yoga','Yoga of pilates'],['ander','Iets anders']],TRZACHT=['wandelen','yoga'];
const TRINT=[['1','Licht','Je kan makkelijk praten.'],['2','Matig','Praten lukt, zingen niet meer.'],['3','Zwaar','Je kan maar een paar woorden na elkaar zeggen, of je spieren geraken echt moe.']];
const trNaam=x=>x.type==='ander'&&x.naam?x.naam:(TRTYPE.find(y=>y[0]===x.type)||TRTYPE[7])[1];
const trInt=x=>(TRINT.find(y=>+y[0]===+x.int)||TRINT[1])[1].toLowerCase();
const trMin=k=>trVan(k).reduce((a,x)=>a+(+x.min||0),0);
/* de laatste keer dat je iets logde, als vertrekpunt voor de volgende */
const trLaatst=()=>{const k=Object.keys(S.days).filter(d=>trVan(d).length).sort().pop();return k?trVan(k)[trVan(k).length-1]:null};
/* Hoeveel extra calorieën horen bij je training?
   MET = hoeveel keer zoveel energie als in rust (Compendium of Physical Activities), per type licht/matig/zwaar, eerder laag gekozen.
   Netto (min 1, want rusten had je ook gedaan) x gewicht x uren. Daarvan stelt de app een deel voor: je dagdoel rekent via
   je activiteit al op wat sport, en je lichaam bespaart zelf ook iets. trDeel is een vuistregel, geen meting. */
const TRMET={kracht:[3,3.5,5],wandelen:[3,3.5,4.3],lopen:[7,8.3,9.3],fietsen:[4,6.8,8],zwemmen:[5.8,5.8,9.8],groep:[4.8,6,8],yoga:[2.3,2.8,4],ander:[2.5,4.5,6]};
/* Vulde je zelf calorieën in (horloge), dan gaan die voor. Een horloge toont bij een activiteit het totaal, dus trekken we rust (1 MET) eraf. */
const trKcal=(x,w)=>x.kcal?Math.max(0,x.kcal-w*x.min/60):((TRMET[x.type]||TRMET.ander)[(+x.int||2)-1]-1)*w*x.min/60;
const trDeel=act=>act<1.3?.7:act<1.5?.5:act<1.65?.35:.25;
/* verdeling per training: kracht vraagt vooral eiwit (als je doel nog geen 1,6 g per kilo haalt) en koolhydraten, stevig bewegen vooral koolhydraten, rustig bewegen je gewone verdeling */
function exMix(L){
  const g=goals(),w=+g.w||70,eigen=[g.pp,g.pc,g.pf],kr=g.p>=w*1.6?[15,70,15]:[30,55,15];if(!L.length)return eigen;
  const D=L.map(x=>({k:trKcal(x,w),m:x.type==='kracht'?kr:TRZACHT.includes(x.type)||+x.int===1?eigen:[15,80,5]})),som=D.reduce((a,x)=>a+x.k,0)||1,p=Math.round(D.reduce((a,x)=>a+x.m[0]*x.k,0)/som),f=Math.round(D.reduce((a,x)=>a+x.m[2]*x.k,0)/som);
  return [p,100-p-f,f]}
/* voorstel voor een dag, of null zonder gelogde training */
function exVoorstel(k){const L=trVan(k);if(!L.length||trOud(k))return null;const g=goals(),bruto=L.reduce((a,x)=>a+trKcal(x,+g.w||70),0),ex=Math.min(1500,Math.round(bruto*trDeel(+g.act||1.375)/50)*50),m=exMix(L);return {bruto,ex,m,plus:exGram(ex,m)}}
function setExtra(k,v){v=v>0?Math.max(50,Math.min(1500,Math.round(v))):0;setDag(k,{ex:v,exm:v?exMix(trVan(k)):null})}
/* Venster met je gewone doel, wat erbij komt en het nieuwe totaal. Op de dag zelf staat enkel de som. */
function plusBalk(n,b,p,kl){const v=Math.round(b),t=Math.round(b+p);return '<li><span>'+n+'</span><span>'+n0(v)+(t>v?' <em>+ '+n0(t-v)+'</em>':'')+' = <b>'+n0(t)+' g</b></span><i class="pb" aria-hidden="true"><i style="width:'+(b/(b+p||1)*100).toFixed(1)+'%;background:'+kl+'"></i><i class="pbx" style="background:'+kl+'"></i></i></li>'}
function openPlus(k){
  const g=gDay(k),v=exVoorstel(k),aan=!!g.basis,b=goals(),ex=aan?g.ex:v?v.ex:0,plus=aan?g.plus:v&&v.plus;if(!ex)return;
  const L=trVan(k),w=+b.w||70,eigen=L.some(x=>x.kcal);
  sheet(aan?'Je doel met training':'Voorstel voor je training','<p class="plsom">'+n0(b.kcal)+' <em>+ '+n0(ex)+'</em> = <b>'+n0(b.kcal+ex)+' kcal</b></p>'+
   '<ul class="plb">'+plusBalk('Eiwit',b.p,plus.p,MC.p)+plusBalk('Koolhydraten',b.c,plus.c,MC.c)+plusBalk('Vet',b.f,plus.f,MC.f)+'</ul><p class="note">Vol = je gewone doel. Gestreept = wat erbij komt.</p>'+
   (v?'<h4>Hoe kom ik hieraan?</h4><ul class="plh">'+L.map(x=>'<li><span>'+esc(trNaam(x))+', '+n0(x.min)+' min</span><b>'+(x.kcal?n0(x.kcal):'± '+n0(Math.round((trKcal(x,w)+w*x.min/60)/10)*10))+' kcal</b></li>').join('')+
     '<li><span>Zonder wat je in rust ook verbrandt</span><b>± '+n0(Math.round(v.bruto/10)*10)+' kcal</b></li><li><span>Voorstel om extra te eten</span><b>'+(v.ex?'+'+n0(v.ex)+' kcal':'niets')+'</b></li></ul><p class="note">'+(eigen?'Je eigen cijfers gaan voor op mijn schatting. ':'')+'Het voorstel is lager, omdat je dagdoel al op wat beweging rekent.</p>'+whyHTML('verbruik'):'')+
   (v&&v.ex&&(!aan||g.ex!==v.ex)?'<div class="actions"><button class="btn pri big" data-exv="'+v.ex+'">'+(aan?'Voorstel overnemen (+'+n0(v.ex)+' kcal)':'+'+n0(v.ex)+' kcal toevoegen')+'</button></div>':''),nice(k));
  const kn=$('#sh [data-exv]');if(kn)kn.onclick=()=>neemExtra(k,+kn.dataset.exv)}
function neemExtra(k,v){const voor=S.days[k]||{};closeSheet();setExtra(k,v);buzz();toast('Je doel is nu '+n0(gDay(k).kcal)+' kcal','Ongedaan maken',()=>setDag(k,{ex:voor.ex||0,exm:voor.exm||null}))}
/* kort regeltje op de kaart Training */
function exHTML(k,g){
  const v=exVoorstel(k);if(!v)return '';
  if(g.ex)return '<button class="linkb" data-exuitleg>Bekijk de verdeling</button>';
  if(!v.ex)return '<p class="note exn">Te weinig verbruikt om er iets voor bij te eten.</p>';
  return '<div class="exv"><p><b>+'+n0(v.ex)+' kcal</b><button class="linkb" data-exuitleg>Bekijk voorstel</button></p><button class="btn pri" data-exv="'+v.ex+'">Toevoegen</button></div>'}
function trainCard(k,t){
  const g=gDay(k),L=trVan(k),oud=trOud(k),plan=!L.length&&g.isTrain;
  return '<section class="card trcard" id="trcard"><div class="trh"><span class="sico">'+I.dumb+'</span><h3>Training<small>'+(L.length?trMin(k)+' min'+(L.length>1?' · '+L.length+' trainingen':''):plan&&!oud?(k<today()?'Was gepland, niet gelogd':'Staat gepland'):'Nog niets gelogd')+'</small></h3><button class="add" data-trnew aria-label="Training loggen">'+I.plus+'</button></div>'+
   (L.length?'<ul class="trl">'+L.map(x=>'<li><button data-tredit="'+esc(x.id)+'"><b>'+esc(trNaam(x))+'</b><small>'+n0(x.min)+' min · '+trInt(x)+(x.kcal?' · '+n0(x.kcal)+' kcal':'')+(x.note?' · '+esc(x.note):'')+'</small></button></li>').join('')+'</ul>':'')+
   (oud?'<p class="note trx">'+(g.ex?'Deze dag kreeg +'+n0(g.ex)+' kcal, volgens je instelling van toen. Dat blijft zo.':'Deze dag had geen extra calorieën. Dat blijft zo.')+'</p>':
    (!g.ex&&(exVoorstel(k)||{}).ex?'':'<div class="trx"><label class="swl"><input type="checkbox" id="trkc"'+(g.ex?' checked':'')+'><span>Extra calorieën<small>'+(g.ex?'Je budget is '+n0(g.kcal)+' kcal':'Uit. Je budget blijft '+n0(g.kcal)+' kcal')+'</small></span></label>'+
    (g.ex?'<div class="stepper"><button data-exs="-50" aria-label="50 kcal minder"'+(g.ex<=50?' disabled':'')+'>−</button><b>+'+n0(g.ex)+'</b><button data-exs="50" aria-label="50 kcal meer"'+(g.ex>=1500?' disabled':'')+'>+</button></div>':'')+'</div>')+exHTML(k,g))+
   (L.length&&k===today()?'<button class="linkb" data-trideas="">Wat eet ik nu het best?</button>':'')+(plan&&!oud&&k>=today()?'<button class="linkb" data-trrust>Toch een rustdag</button>':'')+trainAdvies(k,t)+'</section>';
}
function openTraining(k,id){
  const oud=trVan(k).find(x=>x.id===id),v=oud||trLaatst(),f={type:v?v.type:'kracht',int:String(v?v.int:2)};
  sheet(oud?'Training wijzigen':'Training loggen','<form id="trform"><label class="f">Wat deed je?</label><div class="chips" id="trty">'+TRTYPE.map(([x,n])=>'<button type="button" data-trty="'+x+'">'+n+'</button>').join('')+'</div>'+
   '<div id="trnb"><label class="f" for="trn">Naam</label><input type="text" id="trn" maxlength="40" placeholder="bv. klimmen" value="'+esc(v&&v.naam||'')+'"></div>'+
   '<label class="f" for="trm">Hoelang? (minuten)</label><input type="text" id="trm" inputmode="numeric" value="'+esc(v?v.min:45)+'"><div class="chips trmq">'+[20,30,45,60,90].map(x=>'<button type="button" data-trm="'+x+'" aria-label="'+x+' minuten">'+x+'</button>').join('')+'</div>'+
   '<label class="f" for="trk">Verbrande calorieën <small class="note">niet verplicht</small></label><input type="text" id="trk" inputmode="numeric" placeholder="bv. uit Garmin" value="'+esc(oud&&oud.kcal||'')+'"><p class="note" id="trku"></p>'+
   '<label class="f">Hoe zwaar was het?</label><div class="seg" id="trin">'+TRINT.map(([x,n])=>'<button type="button" data-trin="'+x+'">'+n+'</button>').join('')+'</div><p class="note" id="trinu" style="margin-top:-4px"></p>'+
   '<label class="f" for="trno">Notitie <small class="note">niet verplicht</small></label><textarea id="trno" rows="2" maxlength="300" placeholder="bv. benen, squat 40 kg">'+esc(oud&&oud.note||'')+'</textarea>'+
   '<div class="actions"><button class="btn pri big">Training opslaan</button>'+(oud?'<button type="button" class="btn" data-trdel>Verwijderen</button>':'')+'</div></form>',nice(k));
  const kies=(sel,q,x)=>$('#sh').querySelectorAll(sel).forEach(b=>{const on=b.dataset[q]===String(x);b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
  const toon=()=>{kies('[data-trty]','trty',f.type);kies('[data-trin]','trin',f.int);kies('[data-trm]','trm',num($('#trm').value));$('#trnb').classList.toggle('hid',f.type!=='ander');$('#trinu').textContent=TRINT.find(x=>x[0]===f.int)[2];
    const m=num($('#trm').value),w=+goals().w||70;$('#trku').textContent=$('#trk').value.trim()?'Ik reken met dit cijfer. Neem het getal dat bij je activiteit staat.':m>0&&m<=900?'Laat je dit leeg, dan schat ik ongeveer '+n0(Math.round((trKcal({type:f.type,int:f.int,min:m},w)+w*m/60)/10)*10)+' kcal.':''};
  $('#trk').oninput=()=>toon();
  $('#trm').oninput=toon;toon();
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.trty){f.type=d.trty;toon();return}if(d.trin){f.int=d.trin;toon();return}if(d.trm){$('#trm').value=d.trm;toon();return}
    if('trdel' in d){const voor=trVan(k);setDag(k,{tr:voor.filter(x=>x.id!==id)});closeSheet();toast('Training verwijderd','Ongedaan maken',()=>setDag(k,{tr:voor}))}};
  $('#trform').onsubmit=e=>{e.preventDefault();const min=Math.round(num($('#trm').value)),naam=$('#trn').value.trim(),note=$('#trno').value.trim();
    if(!(min>=1&&min<=900)){toast('Vul in hoeveel minuten je trainde, bijvoorbeeld 45');$('#trm').focus();return}
    const kt=$('#trk').value.trim(),kcal=Math.round(num(kt));if(kt&&!(kcal>=1&&kcal<=5000)){toast('Vul calorieën in tussen 1 en 5.000, of laat het leeg');$('#trk').focus();return}
    const x={id:oud?oud.id:uid(),type:f.type,min,int:+f.int,t:oud?oud.t:Date.now()};if(kt)x.kcal=kcal;if(f.type==='ander'&&naam)x.naam=naam;if(note)x.note=note;
    setDag(k,{tr:oud?trVan(k).map(y=>y.id===id?x:y):[...trVan(k),x]});closeSheet();buzz();const vs=exVoorstel(k);if(vs&&vs.ex&&!extraVan(k))toast('Training opgeslagen. Voorstel: +'+n0(vs.ex)+' kcal','Toevoegen',()=>setExtra(k,vs.ex));else toast('Training opgeslagen')};
}
/* logboek van de week, op het tabblad Week */
function trWeekHTML(mon){
  const D=Array.from({length:7},(_,i)=>addD(mon,i)).filter(d=>trVan(d).length||(!trOud(d)&&extraVan(d))),n=D.reduce((a,d)=>a+trVan(d).length,0);
  return '<h2 class="sec">Trainingen</h2>'+(D.length?'<p class="lead">'+(n?n+(n===1?' training':' trainingen')+', samen '+n0(D.reduce((a,d)=>a+trMin(d),0))+' minuten.':'Geen training gelogd.')+' Tik op een dag om hem te openen.</p><div class="lnk trw">'+D.map(d=>'<button data-date="'+d+'" data-gotab="dag">'+I.dumb+'<span>'+DAYL[pk(d).getDay()].replace(/^./,q=>q.toUpperCase())+(extraVan(d)&&!trOud(d)?' <em>+'+n0(extraVan(d))+' kcal</em>':'')+trVan(d).map(x=>'<small>'+esc(trNaam(x))+' · '+n0(x.min)+' min · '+trInt(x)+'</small>').join('')+'</span>'+I.r+'</button>').join('')+'</div>':'<p class="lead">Nog niets gelogd. Je logt een training onderaan je dag, bij Training.</p>');
}

/* ---------- Coach-rapport voor AI: anoniem, op je klembord ---------- */
function coachReport(N){
  const g=goals(),q=quiz(),to=addD(today(),-1),from=addD(to,-(N-1)),days=[];
  for(let d=from;d<=to;d=addD(d,1)){const it=dayItems(d);days.push({d,n:it.length,t:tot(it),gk:gDay(d).kcal,tr:dayType(d)==='train',w:wSum(d),it})}
  const f=days.filter(x=>x.n),pc=(v,gl)=>gl?' ('+n0(v/gl*100)+'%)':'',L=[];
  const mean=(a,k)=>a.reduce((s,x)=>s+x.t[k],0)/(a.length||1);
  L.push('Hallo! Je bent mijn voedingscoach. Analyseer mijn voortgang hieronder. Kijk of mijn eiwitinname en mijn trainingsdagen goed zijn afgestemd op mijn doel, en geef 3 concrete, haalbare verbeterpunten voor de komende 2 weken.'+(g.cyc.on?' Houd rekening met mijn cyclus.':'')+' Stel gerust eerst een vraag als je iets mist.','');
  L.push('=== PROFIEL (anoniem) ===');
  L.push((g.sex==='m'?'Man':'Vrouw')+' · '+g.age+' jaar · '+n0(g.h)+' cm');
  L.push('Doel: '+((DOELEN.find(x=>x[0]===g.doel)||['',g.doel])[1]));
  L.push('Dagdoel: '+n0(g.kcal)+' kcal · eiwit '+n0(g.p)+' g · koolh. '+n0(g.c)+' g · vet '+n0(g.f)+' g · vezels '+n0(g.vz)+' g');
  if(g.train.on)L.push('Vaste trainingsdagen: '+(g.train.days.length?g.train.days.slice().sort((a,b)=>((a+6)%7)-((b+6)%7)).map(x=>DAYS[x]).join(', '):'zelf aangeduid'));
  if(q.eetstijl||q.smaak)L.push('Voorkeur: '+[q.eetstijl,q.smaak].filter(Boolean).join(', '));
  L.push('','=== AFGELOPEN '+N+' DAGEN ('+nice(from)+' – '+nice(to)+', '+f.length+' dagen ingevuld) ===');
  if(!f.length)L.push('Geen maaltijden ingevuld in deze periode.');
  else{const a={kcal:mean(f,'kcal'),p:mean(f,'p'),c:mean(f,'c'),f:mean(f,'f'),vz:mean(f,'vz')},gk=f.reduce((s,x)=>s+x.gk,0)/f.length;
    L.push('Gemiddeld per dag: '+n0(a.kcal)+' kcal ('+n0(a.kcal/gk*100)+'% van het doel)');
    L.push('  Eiwit '+n0(a.p)+' g'+pc(a.p,g.p)+' · Koolh. '+n0(a.c)+' g'+pc(a.c,g.c)+' · Vet '+n0(a.f)+' g'+pc(a.f,g.f)+' · Vezels '+n0(a.vz)+' g'+pc(a.vz,g.vz));
    L.push('Eiwit per kg lichaamsgewicht: '+n1(a.p/(+g.w||70))+' g');
    L.push('Binnen het caloriedoel: '+f.filter(x=>kcalOk(x.t.kcal,x.gk)).length+' van '+f.length+' dagen · eiwitdoel gehaald: '+f.filter(x=>hitG('p',x.t.p,g.p)).length+' van '+f.length);
    if(f.some(x=>x.tr)){const T=f.filter(x=>x.tr),R=f.filter(x=>!x.tr);
      if(T.length)L.push('Trainingsdagen ('+T.length+'): gem. '+n0(mean(T,'kcal'))+' kcal (doel gem. '+n0(T.reduce((s,x)=>s+x.gk,0)/T.length)+') · eiwit '+n0(mean(T,'p'))+' g · koolh. '+n0(mean(T,'c'))+' g');
      if(R.length)L.push('Rustdagen ('+R.length+'):      gem. '+n0(mean(R,'kcal'))+' kcal (doel gem. '+n0(R.reduce((s,x)=>s+x.gk,0)/R.length)+') · eiwit '+n0(mean(R,'p'))+' g · koolh. '+n0(mean(R,'c'))+' g')}
    else L.push('Trainingsdagen: niet bijgehouden in de app');
    const sl={};f.forEach(x=>x.it.forEach(i=>{sl[i.slot]=(sl[i.slot]||0)+(+i.kcal||0)}));const tk=Object.values(sl).reduce((s,v)=>s+v,0)||1;
    L.push('Verdeling kcal: '+SLOTS.filter(([s])=>sl[s]).map(([s,n])=>n.toLowerCase()+' '+n0(sl[s]/tk*100)+'%').join(' · '));
    const src=sources(from,to);
    L.push('Grootste eiwitbronnen: '+src.filter(x=>x.p>0).sort((a,b)=>b.p-a.p).slice(0,5).map(x=>x.name.toLowerCase()).join(', '));
    L.push('Grootste caloriebronnen: '+src.sort((a,b)=>b.kcal-a.kcal).slice(0,5).map(x=>x.name.toLowerCase()).join(', '))}
  const lg=days.filter(x=>trVan(x.d).length);if(lg.length){L.push('','=== TRAININGEN ===');lg.forEach(x=>L.push(nice(x.d)+': '+trVan(x.d).map(y=>(y.type==='ander'?'andere training':trNaam(y).toLowerCase())+' '+n0(y.min)+' min, '+trInt(y)+(y.kcal?', '+n0(y.kcal)+' kcal verbrand':'')).join(' + ')+(extraVan(x.d)?' (+'+n0(extraVan(x.d))+' kcal)':'')));L.push('')}
  const wd=days.filter(x=>x.w>0),wg=wGoal();
  L.push('Water: '+(wd.length?'gem. '+Lt(wd.reduce((s,x)=>s+x.w,0)/wd.length)+' L op '+wd.length+' dagen met water (doel '+Lt(wg)+' L) · doel gehaald op '+wd.filter(x=>x.w>=wg).length+' dagen':'niet bijgehouden'));
  const ms=MEASURES.map(([m,n,u])=>{const r=bodyRows(m).filter(x=>x.d>=from&&x.d<=today());if(!r.length)return null;const a=r[0],b=r[r.length-1];
    return n+': '+(r.length>1?n1(a.v)+' → '+n1(b.v)+' '+u+' ('+(b.v-a.v>0?'+':b.v<a.v?'−':'±')+n1(Math.abs(b.v-a.v))+' '+u+')':n1(b.v)+' '+u+' (één meting)')}).filter(Boolean);
  L.push('','=== GEWICHT EN AFMETINGEN ===');
  if(ms.length){L.push(...ms);if(g.streef)L.push('Streefgewicht: '+n1(+g.streef)+' kg');const wa=weekAvgs().filter(x=>x.w>=monday(from));if(wa.length>1)L.push('Weekgemiddelden gewicht: '+wa.map(x=>n1(x.avg)+(x.open?' (loopt nog)':'')).join(' → ')+' kg')}
  else L.push('Geen metingen in deze periode.'+(g.streef?' Streefgewicht: '+n1(+g.streef)+' kg':''));
  const ci=cycInfo(today());
  if(ci){L.push('','=== CYCLUS ===','Nu: '+ci.P.n.toLowerCase()+' (dag '+ci.day+' van ±'+ci.L+')'+(ci.pred?', voorspeld':''));
    const ph={};f.forEach(x=>{const c=cycInfo(x.d);if(c){const o=ph[c.P.n]||(ph[c.P.n]=[]);o.push(x)}});
    Object.entries(ph).forEach(([n,a])=>L.push(n+' ('+a.length+' d): gem. '+n0(mean(a,'kcal'))+' kcal · eiwit '+n0(mean(a,'p'))+' g'))}
  L.push('','(Gemaakt met Mijn voeding. Zonder naam of contactgegevens.)');
  return L.join('\n');
}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(e){}
  try{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0;top:0';(dlg.open?dlg:document.body).appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(e){return false}
}
function openCoachRep(N){
  const txt=coachReport(N);
  sheet('Coach-rapport voor AI','<div class="seg" style="max-width:260px;margin:0 0 12px">'+[14,30].map(n=>'<button data-crn="'+n+'" class="'+(n===N?'sel':'')+'">'+n+' dagen</button>').join('')+'</div>'+
   '<p class="note" style="margin-top:0">Anoniem: geen naam, e-mail of geboortedatum. Plak het in Claude (of een andere AI) en je krijgt persoonlijk advies.</p>'+
   '<textarea class="crep" readonly aria-label="Rapport">'+esc(txt)+'</textarea>'+
   '<div class="actions"><button class="btn pri" id="crcopy">'+I.copy+'Kopieer opnieuw</button>'+(navigator.share?'<button class="btn" id="crshare">'+I.up+'Delen</button>':'')+'</div>','Laatste '+N+' dagen, tot en met gisteren');
  copyText(txt).then(ok=>toast(ok?'Gekopieerd. Plak het in Claude.':'Kopiëren lukte niet: houd de tekst ingedrukt en kies Kopiëren.'));
  $('#sh').onclick=e=>{const b=e.target.closest('[data-crn]');if(b&&+b.dataset.crn!==N)openCoachRep(+b.dataset.crn)};
  $('#crcopy').onclick=()=>copyText(txt).then(ok=>toast(ok?'Gekopieerd. Plak het in Claude.':'Kopiëren lukte niet: houd de tekst ingedrukt en kies Kopiëren.'));
  const sh=$('#crshare');if(sh)sh.onclick=()=>navigator.share({text:txt}).catch(()=>{});
}
/* ---------- In huis: koelkast en afgevinkte boodschappen ---------- */
const ALWAYS_IN=new Set(['olie']),ALWAYS_RE=/\b(zout|peper|water|kraanwater|olijfolie|olie|bakspray|kruiden)\b/;
const shopFr=()=>goals().shopFridge!==false;
let haveC=null;
function haveCtx(){
  const done=Object.entries(S.shop).filter(([,x])=>x.done),key=Object.keys(S.fridge).join(',')+'|'+(shopFr()?done.map(([k])=>k).join(','):'-');
  if(haveC&&haveC.key===key)return haveC;
  const ids=new Set(Object.keys(S.fridge).filter(id=>prod(id))),names=[];
  ids.forEach(id=>names.push(norm(prod(id).name)));
  if(shopFr())done.forEach(([,x])=>{if(x.pid)ids.add(x.pid);names.push(norm(String(x.text).replace(/\(.*?\)/g,'')))});
  return haveC={key,ids,names:[...new Set(names)].filter(n=>n.length>=3),any:ids.size>0||names.length>0};
}
/* true = in huis, false = niet, null = telt niet mee (zout, peper, olie, water…) */
function ingHave(i,C){
  if(!i||i.head||i.pid==='-'||ALWAYS_IN.has(i.pid))return null;
  const low=String(i.name||'').toLowerCase().replace(/\(optioneel\)/,'').trim(),n=norm(low);
  if(!i.pid&&(ALWAYS_RE.test(n)||NEGL.test(low)))return null;
  if(/\(optioneel\)/.test(i.name||''))return null;
  if(i.pid&&C.ids.has(i.pid))return true;
  const w=' '+n+' ';return C.names.some(x=>w.includes(' '+x+' ')||(n.length>=4&&(' '+x+' ').includes(w)));
}
function recHave(r){const C=haveCtx();let n=0,h=0;const miss=[];(r.ing||[]).forEach(i=>{const v=ingHave(i,C);if(v==null)return;n++;if(v)h++;else miss.push(i)});return {n,h,miss,all:n>0&&h===n}}
const haveBadge=(hv,cls)=>!hv||!hv.n||!hv.h?'':'<span class="hvb'+(hv.all?' all':'')+(cls?' '+cls:'')+'">'+(hv.all?I.ok:'')+hv.h+'/'+hv.n+' in huis</span>';
/* ---------- Sterren: 1 tot 5, ook halve ----------
   Eigen recept: op het recept zelf. Idee uit de app: bij de instellingen, op naam. 0 = nog geen score. */
const ideeSter=n=>(goals().stars||{})[n]||0;
const sterVan=id=>{const r=recB(id);return !r?0:id==='idee'?ideeSter(r.name):r.stars||0};
/* voor de rangschikking (lager = eerder): 4 en 5 sterren komen naar voren, 1 en 2 zakken ver weg */
const sterSc=n=>!n?0:n<=2?1.2:(3-n)*.25;
const sterMini=n=>n?'<span class="smini" role="img" aria-label="'+n1(n)+' van 5 sterren">'+I.starF+n1(n)+'</span>':'';
function zetSter(id,n){
  if(id==='idee'){const o={...(goals().stars||{})},nm=recB(id).name;if(n)o[nm]=n;else delete o[nm];saveSet({stars:o});return}
  const o=S.recipes[id];if(!o)return;const {stars,starsAt,...x}=o;put('recipes',id,n?{...x,stars:n,starsAt:Date.now()}:x)}
const sterHTML=n=>'<div class="sterk"><div class="sterb"><b>Jouw score</b><small id="stert"></small></div><div class="ster" id="ster" role="slider" tabindex="0" aria-label="Jouw score" aria-valuemin="0" aria-valuemax="5" aria-valuenow="'+n+'"><span class="sl">'+I.star.repeat(5)+'</span><span class="sv">'+I.starF.repeat(5)+'</span></div><button class="linkb" id="sterx">Score wissen</button></div>';
/* tikken of vegen over de sterren; pijltjestoetsen werken ook */
function bindSter(id){
  const el=$('#ster');if(!el)return;let nu=sterVan(id),sleep=false;
  const toon=n=>{el.style.setProperty('--n',n);el.setAttribute('aria-valuenow',n);el.setAttribute('aria-valuetext',n?n1(n)+' van 5 sterren':'nog geen score');$('#stert').textContent=n?n1(n)+' van 5':'Tik of veeg over de sterren';$('#sterx').classList.toggle('hid',!n)};
  const zet=n=>{toon(n);if(n!==nu){nu=n;zetSter(id,n);buzz()}};
  const bij=e=>{const b=el.getBoundingClientRect();return Math.max(1,Math.min(5,Math.ceil((e.clientX-b.left)/b.width*10)/2))};
  el.onpointerdown=e=>{if(e.button)return;sleep=true;try{el.setPointerCapture(e.pointerId)}catch(x){}toon(bij(e))};
  el.onpointermove=e=>{if(sleep)toon(bij(e))};
  el.onpointerup=e=>{if(sleep){sleep=false;zet(bij(e))}};
  el.onpointercancel=()=>{sleep=false;toon(nu)};
  el.onkeydown=e=>{const k=e.key,n=k==='ArrowRight'||k==='ArrowUp'?Math.min(5,nu?nu+.5:1):k==='ArrowLeft'||k==='ArrowDown'?Math.max(1,nu-.5):k==='Home'?1:k==='End'?5:k==='Delete'||k==='Backspace'?0:null;if(n!=null){e.preventDefault();zet(n)}};
  $('#sterx').onclick=()=>{zet(0);el.focus({preventScroll:true})};toon(nu);
}
function recCardHTML({id,r,N,tags},hv,later){
  return '<button class="rcard" data-rec="'+esc(id)+'"><div class="rph c-'+esc(r.cat)+'"'+(r.photo?' data-foto="'+esc(id)+'" data-th="1"':r.img?' data-img="'+esc(r.img)+'"':'')+(later?' data-teken="'+esc(id)+'">':'>'+recDish(r))+(N.known?'<span class="rkb">'+n0(N.per.kcal)+' kcal</span>':'')+haveBadge(hv)+(tasted()[id]?'<span class="stamp" aria-label="Geproefd">Geproefd</span>':'')+'</div><div class="rb"><b>'+esc(r.name)+'</b><small>'+sterMini(r.stars)+(N.known?n0(N.per.p)+' g eiwit':'nog geen waarden')+(r.time?' · '+esc(r.time)+' min':'')+'</small>'+(tags&&tags.length?'<span class="rtags">'+tags.slice(0,2).map(t=>'<i>'+esc(t)+'</i>').join('')+'</span>':'')+'</div></button>';
}
function canMake(){
  if(!haveCtx().any)return [];const F=trFocus(st.date);
  return Object.entries(S.recipes).map(([id,r])=>{const hv=recHave(r);return {id,r,hv}}).filter(x=>x.hv.n&&x.hv.h&&(x.hv.n-x.hv.h<=2)&&x.hv.h/x.hv.n>=.5)
   .map(x=>{const I=recInfo(x.r);return {...x,...I,sc:(x.hv.n-x.hv.h)*.4+sterSc(x.r.stars)-(I.N.known?trFit(I.N.per,F,x.r.cat==='t'):0)}})
   .sort((a,b)=>a.sc-b.sc||b.hv.h/b.hv.n-a.hv.h/a.hv.n||(b.r.at||0)-(a.r.at||0)).slice(0,10);
}

/* ---------- Eén recept bekijken ---------- */
/* van = het item in je dagboek waar je vandaan komt */
function openRecipe(id,por,van){
  const uitDag=van&&dayItems(st.date).find(i=>i.id===van),weer=p=>openRecipe(id,p,van);
  const r=recB(id),idee=id==='idee';if(!r)return;const P=por||(+r.por||1),f=P/(+r.por||1),N=recNut(r),tags=recTags(r,N),pp=N.per,host=hostOf(r.url);
  const ings=r.ing||[],tools=r.tools||[],steps=r.steps||[],hvC=haveCtx();
  sheet(r.name,
   (uitDag?'<div class="rvan"><span><b>'+esc(uitDag.amt||'1 portie')+' · '+n0(uitDag.kcal)+' kcal</b><small>'+slotName(uitDag.slot)+', '+esc(st.date===today()?'vandaag':nice(st.date))+'</small></span><div class="rvb">'+(steps.length?'<button class="btn sm pri" data-rstap>Stappenplan</button>':'')+'<button class="btn sm" data-rvan>Hoeveelheid aanpassen</button></div></div>':'')+
   (r.photo?'<div class="rhero" data-foto="'+esc(id)+'"></div>':r.img?'<div class="rhero" data-img="'+esc(r.img)+'"></div>':'<div class="rhero dishh rph c-'+esc(r.cat)+'">'+recDish(r)+'</div>')+
   '<div class="rtags big"><i class="cat">'+SI[r.cat]+slotName(r.cat)+'</i>'+(r.time?'<i>'+I.clock+esc(r.time)+' min</i>':'')+tags.map(t=>'<i>'+esc(t)+'</i>').join('')+'</div>'+
   '<div class="rnut"><div class="rk"><b>'+(N.known?n0(pp.kcal):'–')+'</b><span>kcal per portie</span></div><div class="rm">'+[['p','Eiwit'],['c','Koolh.'],['f','Vet'],['vz','Vezels']].map(([k,l])=>'<span><i style="background:'+MC[k]+'"></i><b>'+(N.known?n1(pp[k])+' g':'–')+'</b>'+l+'</span>').join('')+'</div></div>'+
   (!idee&&N.cnt&&N.known<N.cnt?'<p class="note rkn">≈ Berekend met '+N.known+' van '+N.cnt+' ingrediënten. Tik op Bewerken om de andere te koppelen.</p>':'')+
   (()=>{const hv=haveCtx().any?recHave(r):null;if(!hv||!hv.n)return '';return '<div class="rhave'+(hv.all?' all':'')+'"><span class="hvring" style="--fill:'+(hv.h/hv.n*100).toFixed(0)+'"><b>'+hv.h+'/'+hv.n+'</b></span><span class="tx">'+(hv.all?'Je hebt alle '+hv.n+' ingrediënten in huis':'Je hebt '+hv.h+' van de '+hv.n+' ingrediënten in huis')+'<small>'+(hv.all?'Je kan meteen beginnen.':'Ontbreekt: '+esc(hv.miss.slice(0,4).map(i=>i.name.replace(/\s*\(optioneel\)/,'')).join(', ')+(hv.miss.length>4?' en '+(hv.miss.length-4)+' meer':'')))+'</small></span>'+(hv.all?'':'<button class="btn sm" data-rmiss="'+esc(id)+'">'+I.cart+'Zet wat ontbreekt op mijn lijst</button>')+'</div>'})()+
   sterHTML(sterVan(id))+
   '<div class="ract"><button class="btn pri" data-rday>'+I.plus+'Op mijn dag</button><button class="btn" data-rshop>'+I.cart+'Op mijn lijst</button></div>'+
   '<div class="rpor"><span><b>Porties</b><small>'+(N.known?'samen '+n0(pp.kcal*P)+' kcal':'')+'</small></span><span class="stepper"><button data-rp="-1" aria-label="Eén portie minder">−</button><b>'+fmtQ(P)+'</b><button data-rp="1" aria-label="Eén portie meer">+</button></span></div>'+
   '<div class="sech rh2"><h3 class="rh">Ingrediënten</h3>'+(ings.length?'<button class="btn sm" data-ringe>'+I.pen+'Aanpassen</button>':'')+'</div><ul class="rings">'+ings.map(i=>i.head?'<li class="hd">'+esc(i.name)+'</li>':'<li><span><b>'+esc(ingQty(i,f))+'</b> '+esc(i.name)+'</span>'+(hvC.any&&ingHave(i,hvC)?'<em>in huis</em>':'')+'</li>').join('')+'</ul>'+
   (tools.length?'<h3 class="rh">Benodigdheden</h3><ul class="rtools">'+tools.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
   (steps.length?'<h3 class="rh" id="rstap" tabindex="-1">Bereiding</h3><ol class="rsteps">'+steps.map(x=>/:$/.test(x)?'<li class="hd">'+esc(x)+'</li>':'<li><span>'+esc(x)+'</span></li>').join('')+'</ol>':'')+
   ((r.tips||[]).length?'<h3 class="rh">Tips</h3><ul class="rtips">'+r.tips.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
   (webURL(r.url)?'<a class="srcl" href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+I.link+'<span>Origineel recept bekijken<small>'+esc(host||r.url)+'</small></span>'+I.r+'</a>':'')+
   (idee?'<a class="srcl" href="'+esc(zoekWeb('recept '+r.name))+'" target="_blank" rel="noopener noreferrer">'+I.link+'<span>Meer versies op het internet<small>zoekt naar dit gerecht</small></span>'+I.r+'</a><div class="actions"><button class="btn" data-isave>'+I.book+'Opslaan in mijn recepten</button><button class="btn" data-iedit>'+I.pen+'Eerst aanpassen</button></div>':
   '<div class="actions"><button class="btn" data-redit>'+I.pen+'Bewerken</button><button class="btn" data-rshare>'+I.up+'Delen</button></div>'),
   slotName(r.cat)+(N.known?' · '+n0(pp.kcal)+' kcal per portie':''));
  fillFotos($('#sh'));bindSter(id);
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if('rstap' in d){const h=$('#rstap');h.scrollIntoView({block:'start',behavior:REDUCED()?'auto':'smooth'});h.focus({preventScroll:true});return}
    if('rvan' in d){const x=dayItems(st.date).find(i=>i.id===van);if(x)openMealAmount(x.mid,x);return}
    if(d.rp){const np=Math.max(1,Math.min(40,P+ +d.rp));if(np!==P){const y=$('#sh').scrollTop;weer(np);$('#sh').scrollTop=y}return}
    if('ringe' in d){openIngEdit(r,x=>{if(idee)IDEE={...r,...x};else put('recipes',id,{...S.recipes[id],...x});toast('Hoeveelheden opgeslagen');weer(P)},()=>weer(P));return}
    if('rday' in d){openToDay('r:'+id,1,()=>weer(P));return}
    if('rshop' in d){shopRecipe(id,P);return}
    if(d.rmiss){{const hv=recHave(r);hv.miss.forEach(i=>shopAdd({text:i.name,pid:i.pid||'',note:r.name,src:recSrc(id)}));b.innerHTML=I.ok+'Op je lijst';b.disabled=true;toast(nItems(hv.miss.length)+' op je boodschappenlijst')}return}
    if('isave' in d){const {s,...x}=r,nid='r'+uid();put('recipes',nid,{...x,...(sterVan(id)?{stars:sterVan(id),starsAt:Date.now()}:{}),at:Date.now()});toast(r.name+' staat in je recepten');openRecipe(nid);return}
    if('iedit' in d){openMealAmount(null,null,{name:r.name,items:recParts(r),slot:r.cat,date:st.date});return}
    if('redit' in d){openRecipeForm(id);return}
    if('rshare' in d){shareRecipe(id,P);return}};
}
/* hoeveelheden van een recept precies aanpassen: in de eigen maat (2 el, 1 stuk) of in gram.
   r: {name,por,ing,map}. klaar krijgt {ing,map}; terug sluit zonder iets te veranderen */
const QPRE=/^(\d+\s+\d\/\d|\d\/\d|\d*\s*[½¼¾⅓⅔⅛]|\d+(?:[.,]\d+)?(?:\s*(?:-|–|à|a|tot)\s*\d+(?:[.,]\d+)?(?=\s|[a-z]))?)/i;
function ingZet(o,v,gram){const w=gTxt(v),i=o.i0;let t;
  if(i.u==='g'||i.u==='ml')t=w+' '+i.u+' '+i.name;else if(gram)t=w+' g '+i.name;
  else if(i.q!=null&&QPRE.test(i.t))t=i.t.replace(QPRE,w);else t=w+' '+(i.u&&i.u!=='stuk'?i.u+' ':'')+i.name;
  const n=parseIng(t,i.pid?{[t]:i.pid}:null);
  if(!gram&&i.g!=null&&i.q)n.g=Math.round(i.g/i.q*v*10)/10;
  return {...n,pid:i.pid}}
function openIngEdit(r,klaar,terug){
  const L=(r.ing||[]).map(i=>({i,i0:i,gram:i.q==null}));let anders=false;
  const por=Math.max(1,num(r.por)||1),info=i=>{const p=i.pid&&i.pid!=='-'&&prod(i.pid);return i.pid==='-'?'telt niet mee':!p?'nog niet gekoppeld':i.g==null?'nog geen hoeveelheid':(i.u==='g'||i.u==='ml'?'':n0(i.g)+' g · ')+n0(p.kcal*i.g/100)+' kcal'};
  const som=()=>{const N=recNut({ing:L.map(o=>o.i),por});return N.known?pvHTML(N.per):'<span>Nog geen voedingswaarden</span>'};
  const rij=(o,x)=>{const i=o.i0;if(i.head)return '<li class="hd">'+esc(i.name)+'</li>';const vast=i.pid==='-'&&i.q==null,eigen=i.u==='g'||i.u==='ml'?i.u:i.u||'stuk',keus=i.q!=null&&i.g>0&&eigen!=='g'&&eigen!=='ml'&&i.pid!=='-';
    return '<li><span class="t"><b>'+esc(i.name)+'</b><small data-iei="'+x+'">'+esc(info(o.i))+'</small></span>'+(vast?'':'<span class="iemaat"><input type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" data-ieq="'+x+'" value="'+(o.i.q==null?'':gTxt(o.gram?o.i.g:o.i.q))+'" placeholder="…" aria-label="Hoeveelheid '+esc(i.name)+'">'+
      (keus?'<select data-ieu="'+x+'" aria-label="Maat voor '+esc(i.name)+'"><option value="">'+esc(eigen)+'</option><option value="g"'+(o.gram?' selected':'')+'>gram</option></select>':'<span>'+esc(i.q==null?'g':eigen)+'</span>')+'</span>')+
      '<button class="icon-btn mrm" data-iex="'+x+'" aria-label="'+esc(i.name)+' weglaten">'+I.x+'</button></li>'};
  const draw=y=>{
    sheet('Hoeveelheden','<p class="lead" style="margin:0 0 8px">Tik op een getal om het precies in te vullen. Dit is voor '+(por===1?'1 portie':gTxt(por)+' porties samen')+'.</p><ul class="medit iel">'+L.map(rij).join('')+'</ul>'+
     '<button class="btn sm" id="ieadd" style="margin:4px 0 8px">'+I.plus+'Iets toevoegen</button><label class="f">Per portie</label><div class="preview" id="iepv">'+som()+'</div>'+
     '<div class="actions"><button class="btn pri" id="ieok">Opslaan</button><button class="btn" id="ieterug">Terug</button></div>',r.name||'Recept');
    if(y!=null)$('#sh').scrollTop=y;
    const live=x=>{anders=true;$('[data-iei="'+x+'"]').textContent=info(L[x].i);$('#iepv').innerHTML=som()};
    $('#sh').querySelectorAll('[data-ieq]').forEach(inp=>{const x=+inp.dataset.ieq;
      inp.onfocus=()=>inp.select();inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();inp.blur()}};
      inp.oninput=()=>{const v=num(inp.value);if(!(v>0))return;L[x].i=ingZet(L[x],Math.min(20000,v),L[x].gram);live(x)};
      inp.onblur=()=>{const o=L[x];inp.value=o.i.q==null?'':gTxt(o.gram?o.i.g:o.i.q)}});
    $('#sh').querySelectorAll('[data-ieu]').forEach(sel=>sel.onchange=()=>{const x=+sel.dataset.ieu,o=L[x],i=o.i0,g=o.i.g;o.gram=sel.value==='g';o.i=ingZet(o,o.gram?g:Math.round(g/(i.g/i.q)*100)/100,o.gram);$('[data-ieq="'+x+'"]').value=gTxt(o.gram?o.i.g:o.i.q);live(x)});
    $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;
      if(b.dataset.iex!=null){const x=+b.dataset.iex,o=L.splice(x,1)[0];anders=true;draw($('#sh').scrollTop);toast(o.i0.name+' weggelaten','Ongedaan maken',()=>{L.splice(x,0,o);if($('.iel'))draw($('#sh').scrollTop)})}};
    $('#ieadd').onclick=()=>{const y2=$('#sh').scrollTop;openPicker('Wat doe je erbij?',pid=>{const p=prod(pid);if(p){const g=(defAmt(p).g||100)*por,t=gTxt(g)+' g '+p.name,i=parseIng(t,{[t]:pid});L.push({i,i0:i,gram:false});anders=true}setTimeout(()=>draw(y2),0)},null,{eens:true,terug:()=>draw(y2)})};
    $('#ieterug').onclick=()=>{if(anders)toast('Er is niets veranderd aan je recept');terug()};
    $('#ieok').onclick=()=>{const ing=L.map(o=>o.i),oud=r.map||{},map={};ing.forEach((i,x)=>{if(i.head)return;const k=L[x].i0.t;if(oud[k]!=null)map[i.t]=oud[k];else if(i.pid&&(i.t!==k||(parseIng(i.t)||{}).pid!==i.pid))map[i.t]=i.pid});buzz();klaar({ing,map})};
  };
  draw();
}
const recSrc=id=>id!=='idee'?'r:'+id:RECIPES.some(x=>x.name===IDEE.name)?'b:'+IDEE.name:'';
function shopRecipe(id,P){
  const r=recB(id);if(!r)return;const f=P/(+r.por||1);let n=0,skip=0;
  (r.ing||[]).forEach(i=>{if(i.head||i.pid==='-')return;if(ingHave(i,haveCtx())!==false){skip++;return}shopAdd({text:ingPlain(i,f),pid:i.pid||'',note:r.name+' · '+fmtQ(P)+(P===1?' portie':' porties'),src:recSrc(id)});n++});
  buzz();toast(n?nItems(n).replace('item','ingrediënt').replace('ingrediënts','ingrediënten')+' op je lijst'+(skip?' ('+skip+' al in huis)':''):'Alles staat al in je koelkast','Bekijk',()=>{closeSheet();st.tab='lijst';render();scrollTo(0,0)});
}
async function shareRecipe(id,P){
  const r=S.recipes[id];if(!r)return;const f=P/(+r.por||1),N=recNut(r);
  const txt=r.name+'\n'+fmtQ(P)+(P===1?' portie':' porties')+(r.time?' · '+r.time+' min':'')+(N.known?' · '+n0(N.per.kcal)+' kcal per portie':'')+'\n\nIngrediënten\n'+(r.ing||[]).map(i=>i.head?'\n'+i.name:'- '+ingPlain(i,f)).join('\n')+
    ((r.tools||[]).length?'\n\nBenodigdheden\n'+r.tools.map(x=>'- '+x).join('\n'):'')+((r.steps||[]).length?'\n\nBereiding\n'+r.steps.map((x,i)=>(i+1)+'. '+x).join('\n'):'')+((r.tips||[]).length?'\n\nTips\n'+r.tips.map(x=>'- '+x).join('\n'):'')+(r.url?'\n\nBron: '+r.url:'');
  try{if(navigator.share){await navigator.share({title:r.name,text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(txt);toast('Recept gekopieerd: plak het waar je wilt')}catch(e){toast('Delen lukt niet op dit toestel')}
}

/* ---------- Op je dag zetten (recept, maaltijd of gerecht van je lijst) ---------- */
function srcInfo(src){
  const i=src.indexOf(':'),t=src.slice(0,i),id=src.slice(i+1);
  if(t==='r'){const r=recB(id);return r&&{name:r.name,parts:recParts(r),cat:r.cat,rid:id==='idee'?null:id}}
  if(t==='m'){const m=S.meals[id];return m&&{name:m.name,parts:m.items,cat:null,mid:id}}
  if(t==='b'){const r=RECIPES.find(x=>x.name===id);return r&&{name:r.name,cat:r.type==='snack'?'t':null,parts:r.ing.map(([pid,g])=>{const p=prod(pid);return p&&{name:p.name,brand:'',pid,g,amt:amtText(p,g),...forG(p,g)}}).filter(Boolean)}}
  return null;
}
function openToDay(src,x0,back){
  const info=srcInfo(src);if(!info)return;const td=today();let d=td,x=x0||1,slot=info.cat||defSlot();
  const days=[[td,'Vandaag'],[addD(td,1),'Morgen'],[addD(td,2),cap(DAYL[pk(addD(td,2)).getDay()])]];
  const draw=()=>{const t=tot(info.parts);
    sheet('Op mijn dag','<p class="tdn"><b>'+esc(info.name)+'</b></p>'+
     '<label class="f">Wanneer</label><div class="chips">'+days.map(([k,l])=>'<button data-tdd="'+k+'" class="'+(d===k?'sel':'')+'">'+l+'</button>').join('')+'</div>'+
     '<label class="f">Moment</label><div class="chips">'+SLOTS.map(([s,n])=>'<button data-tds="'+s+'" class="'+(slot===s?'sel':'')+'">'+n+'</button>').join('')+'</div>'+
     '<label class="f">Hoeveel eet jij?</label><div class="rpor" style="margin:0"><span><b id="tdt">'+porTxt(x)+'</b><small id="tdk">'+n0(t.kcal*x)+' kcal</small></span><span class="stepper"><button data-tdx="-1" aria-label="Halve portie minder">−</button><input type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" id="tdq" class="mxq" value="'+gTxt(x)+'" aria-label="Aantal porties"><button data-tdx="1" aria-label="Halve portie meer">+</button></span></div>'+
     (info.parts.length?'<button class="btn sm" id="tdparts" style="margin:12px 0 0">'+I.pen+'Hoeveelheden aanpassen</button>':'')+
     '<div class="preview" id="tdpv">'+pvHTML({kcal:t.kcal*x,p:t.p*x,c:t.c*x,f:t.f*x,vz:t.vz*x})+'</div>'+
     (info.parts.length?'':'<p class="warn">Er zijn nog geen ingrediënten met voedingswaarden. Het komt op je dag zonder calorieën.</p>')+
     '<div class="actions"><button class="btn pri big" id="tdok">'+I.plus+'Zet op '+(d===td?'vandaag':d===addD(td,1)?'morgen':DAYL[pk(d).getDay()])+'</button>'+(back?'<button class="btn" id="tdback">Terug</button>':'')+'</div>');
    const inp=$('#tdq');inp.onfocus=()=>inp.select();inp.onblur=()=>{inp.value=gTxt(x)};inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();inp.blur()}};
    inp.oninput=()=>{const v=num(inp.value);if(!(v>0))return;x=Math.min(20,v);$('#tdt').textContent=porTxt(x);$('#tdk').textContent=n0(t.kcal*x)+' kcal';$('#tdpv').innerHTML=pvHTML({kcal:t.kcal*x,p:t.p*x,c:t.c*x,f:t.f*x,vz:t.vz*x})};
    $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.dataset;
      if(b.id==='tdparts'){openMealAmount(null,null,{name:info.name,items:info.parts,slot,date:d,rid:info.rid},{parts:info.parts.map(y=>({...y})),x,slot,ch:true,rec:''});return}
      if(q.tdd){d=q.tdd;draw();return}if(q.tds){slot=q.tds;draw();return}if(q.tdx){x=Math.max(Math.min(.5,x),Math.min(20,x+ +q.tdx*.5));draw();return}
      if(b.id==='tdback'){back();return}
      if(b.id==='tdok'){const it=entryM({name:info.name,items:info.parts},info.mid,x,slot);it.amt=porTxt(x);if(info.rid)it.rid=info.rid;
        addWithUndo(d,[it],info.name+' staat op '+(d===td?'vandaag':d===addD(td,1)?'morgen':nice(d)));
        Object.entries(S.shop).forEach(([sid,s])=>{if(s.src===src&&s.pl!==d)put('shop',sid,{...s,pl:d})});closeSheet()}};
  };
  draw();
}

/* ---------- Recept schrijven of bewerken ---------- */
let recDraft=null;
function openRecipeForm(id,draft,auto){
  if(draft)recDraft=draft;
  else if(id&&S.recipes[id]){const r=S.recipes[id];recDraft={id,name:r.name,cat:r.cat||'d',por:r.por||1,time:r.time||'',url:r.url||'',tags:(r.tags||[]).slice(),ingT:(r.ing||[]).map(i=>i.t).join('\n'),toolsT:(r.tools||[]).join('\n'),stepsT:(r.steps||[]).join('\n'),tipsT:(r.tips||[]).join('\n'),img:r.img||'',map:{...(r.map||{})},photo:!!r.photo,ex:r.ex,at:r.at}}
  else recDraft=blankDraft();
  drawRecipeForm();
  if(auto){$('#rimp').value=auto;$('#rimpgo').click()}
}
function ingPreview(d){
  const L=d.ingT.split('\n').map(l=>parseIng(l,d.map)).filter(Boolean),R={ing:L,por:num(d.por)||1,cat:d.cat,time:d.time,tags:d.tags},N=recNut(R);
  return (L.length?'<ul class="ingp">'+L.map((i,ix)=>{if(i.head)return '<li class="hd">'+esc(i.name)+'</li>';const p=i.pid&&i.pid!=='-'?prod(i.pid):null;
    return '<li class="'+(p&&i.g!=null?'ok':i.pid==='-'?'ng':'no')+'"><span>'+esc(i.t)+'<small>'+(p?esc(p.name)+(i.g!=null?' · '+n0(i.g)+' g · '+n0(p.kcal*i.g/100)+' kcal':' · hoeveelheid onbekend'):i.pid==='-'?'telt niet mee (kruiden, zout…)':'niet herkend')+'</small></span><button class="fr" data-rmap="'+esc(i.t)+'">'+(p?'Wijzigen':'Koppelen')+'</button></li>'}).join('')+'</ul>'+
    '<p class="ingsum">'+(N.known?'≈ <b>'+n0(N.per.kcal)+' kcal</b> per portie · '+n1(N.per.p)+' g eiwit':'Nog geen voedingswaarden')+(N.cnt>N.known?' · '+(N.cnt-N.known)+' nog te koppelen':'')+'</p>':'')+
    (L.some(i=>!i.head)?'<button class="btn sm" data-ringe style="margin:8px 0 0">'+I.pen+'Hoeveelheden aanpassen</button>':'')+
    '<p class="note" style="margin:8px 0 0">Automatische kenmerken: '+(recAuto(R,N).join(', ')||'nog geen')+'.</p>';
}
/* de link lukte niet binnen de tijd: meteen verder kunnen met de tekst */
const misHTML=m=>'<div class="warn mis" role="status" style="margin:0 0 12px"><b>'+(m.offline?'Je hebt nu geen internet.':m.tt?'Dit filmpje kon ik niet op tijd lezen.':'Deze website kon ik niet op tijd lezen.')+'</b> '+
  (m.tt?'Kopieer het onderschrift in TikTok (houd je vinger op de tekst en kies Kopiëren) en plak het hieronder.':'Kopieer de tekst van het recept op de website en plak die hieronder.')+' De link is bewaard.'+
  '<div class="actions">'+(webURL(m.url)?'<a class="btn sm" target="_blank" rel="noopener noreferrer" href="'+esc(webURL(m.url))+'">'+I.link+(m.tt?'Open het filmpje':'Open de website')+'</a>':'')+'<button class="btn sm" id="rimpweer"'+(m.bezig?' disabled':'')+'>'+(m.bezig?'Ik blijf het proberen…':m.op?'Nog eens proberen':'Blijf het proberen')+'</button></div>'+(m.bezig?'<small>Je kan intussen gewoon verder werken.</small>':'')+'</div>';
/* op vraag langer proberen, zonder iets te blokkeren. Heb je intussen zelf iets ingevuld, dan blijft dat staan. */
async function blijfProberen(d){const m=d._mis;if(!m||m.bezig)return;m.bezig=true;const b=$('#rimpweer');if(b){b.disabled=true;b.textContent='Ik blijf het proberen…'}
  const leeg=()=>recDraft===d&&dlg.open&&$('#rimp')&&!$('#rimp').value.trim()&&!d.ingT.trim()&&!d.stepsT.trim();
  let r=null;try{r=await importRecipe(m.url,30000)}catch(e){}
  m.bezig=false;m.op=true;if(!leeg()){const b=$('#rimpweer');if(b&&recDraft===d){b.disabled=false;b.textContent='Nog eens proberen'}return}
  if(r&&r.how!=='nolink'){const n=d.name;d._mis=null;recInvullen(d,r);if(n.trim())d.name=n}else d._mis={...m,offline:navigator.onLine===false};
  drawRecipeForm()}
/* het ingelezen recept in het formulier zetten, met een verslagje */
function recInvullen(d,res){const {d:nd,how,tt,offline,url}=res;
    const keep={id:d.id,photo:d.photo,map:d.map};Object.assign(d,nd,keep,{tags:d.tags.length?d.tags:nd.tags,img:nd._img||d.img||'',url:nd.url||d.url||'',name:nd.name||d.name||''});
    const lines=k=>(d[k]||'').split('\n').filter(x=>x.trim()&&!/:$/.test(x.trim())).length;
    d._mis=how==='nolink'?{tt,offline,url}:null;if(how==='nolink'){d._ok=false;d._msg=''}
    else if(!d.name&&!d.ingT&&!d.stepsT){d._ok=false;d._msg='Ik vond geen recept in deze tekst. Staan de ingrediënten elk op een eigen regel?'}
    else{const ni=lines('ingT'),ns=lines('stepsT'),nt=lines('toolsT'),L=d.ingT.split('\n').map(l=>parseIng(l,d.map)).filter(x=>x&&!x.head),nk=L.filter(i=>i.pid).length,miss=[];
      if(!d.name)miss.push('naam');if(!ni)miss.push('ingrediënten');if(!ns)miss.push('bereiding');if(!nd.time)miss.push('tijd');
      d._ok=how!=='ttnorec'&&!d._trFail&&!miss.includes('ingrediënten')&&!miss.includes('bereiding');
      d._msg=(d._trFail?'<b>Dit recept staat in '+esc(LANGN[d._lang]||'een andere taal')+'. Vertalen lukte nu niet</b> ('+(d._trFail==='quota'?'de gratis vertaaldienst zit vandaag aan zijn limiet':'geen verbinding met de vertaaldienst')+'). Probeer later opnieuw met de knop hieronder.<div class="actions"><button class="btn" id="rtrgo">Opnieuw vertalen</button></div>':'')+(how==='ttnorec'?'<b>Het onderschrift van dit filmpje bevat geen volledig recept.</b> Waarschijnlijk staan de ingrediënten enkel in het filmpje zelf of in de reacties. Ik heb bewaard wat ik vond. Vul de ingrediënten aan, of plak ze hierboven als je ze ergens als tekst vindt.<br><br>':'')+'<b>Ingelezen'+(how==='link'?' van '+esc(hostOf(d.url)):how==='tiktok'||how==='ttnorec'?' van TikTok'+(nd._who?' ('+esc(nd._who)+')':''):'')+'</b><ul class="impl">'+[d.name&&'Naam: '+esc(d.name),'Soort: '+esc(slotName(d.cat)),'Porties: '+esc(d.por),nd.time&&'Tijd: '+esc(d.time)+' min',ni&&ni+' ingrediënten'+(nk<ni?' ('+nk+' herkend, de rest koppel je hieronder)':', allemaal herkend'),nt&&nt+' benodigdheden',ns&&ns+(ns===1?' stap':' stappen'),lines('tipsT')&&lines('tipsT')+' tips',d._lang&&!d._trFail&&'Vertaald uit '+(LANGN[d._lang]||'een andere taal'),d.img&&(nd._tt?'Foto uit het filmpje':'Foto van de website')].filter(Boolean).map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(miss.length?'Niet gevonden: '+miss.join(', ')+'. Vul dat zelf aan.':'Kijk alles even na en tik op Recept opslaan.')}
    if(d.img&&!d.photo){const iu=d.img;grabImg(iu,d.id).then(ok=>{if(ok&&recDraft===d){d.photo=true;d.img='';if(dlg.open&&$('#rn'))drawRecipeForm()}})}
}
function drawRecipeForm(){
  const d=recDraft;if(!d)return;const isNew=!S.recipes[d.id];
  sheet(isNew?'Nieuw recept':'Recept bewerken',
   (isNew?'<div class="imp">'+(d._mis?misHTML(d._mis):'')+'<label class="f" for="rimp" style="margin-top:0">'+(d._mis?'Plak hier de tekst van het recept':'Inlezen uit een link of tekst')+'</label><textarea id="rimp" rows="'+(d._mis?5:3)+'" placeholder="'+(d._mis?'Ingrediënten en bereiding, gewoon alles samen…':'Plak hier een link (website of TikTok) of de volledige tekst van een recept…')+'"></textarea><button class="btn acc" id="rimpgo">'+I.spark+'Inlezen</button>'+(d._msg?'<div class="'+(d._ok?'okbox':'warn')+'" style="margin:12px 0 0">'+d._msg+'</div>':'')+'</div>':'')+
   (()=>{const lg=d._trFail?'nl':langOf([d.name,d.ingT,d.stepsT,d.tipsT].join('\n'));return lg!=='nl'?'<div class="warn trbar" style="margin:0 0 12px">Dit recept staat in '+esc(LANGN[lg]||'een andere taal')+'.<div class="actions" style="padding-bottom:0"><button class="btn acc" id="rtrgo">'+I.spark+'Vertaal naar het Nederlands</button></div></div>':''})()+
   '<div class="rphoto c-'+esc(d.cat)+'"'+(d.photo?' data-foto="'+esc(d.id)+'"':d.img?' data-img="'+esc(d.img)+'"':'')+'><label class="btn sm light">'+I.cam+(d.photo?'Andere foto':'Foto toevoegen')+'<input type="file" accept="image/*" id="rfile" hidden></label>'+(d.photo||d.img?'<button class="btn sm light" id="rfdel">Foto verwijderen</button>':'')+'</div>'+
   '<label class="f" for="rn">Naam</label><input type="text" id="rn" value="'+esc(d.name)+'" placeholder="bv. Pasta met spinazie en kip">'+
   '<label class="f">Soort</label><div class="seg" id="rcs" style="margin-top:0">'+SLOTS.map(([s,n])=>'<button data-rc="'+s+'" class="'+(d.cat===s?'sel':'')+'">'+n+'</button>').join('')+'</div>'+
   '<div class="frow"><div><label class="f" for="rpo">Porties</label><input type="text" inputmode="numeric" id="rpo" value="'+esc(d.por)+'"></div><div><label class="f" for="rti">Tijd (minuten)</label><input type="text" inputmode="numeric" id="rti" value="'+esc(d.time)+'" placeholder="bv. 25"></div></div>'+
   '<label class="f" for="rur">Link naar het origineel</label><input type="url" id="rur" value="'+esc(d.url)+'" placeholder="https://…" inputmode="url">'+
   '<label class="f" for="ring">Ingrediënten <small class="note">één per regel, voor alle porties samen</small></label><textarea id="ring" rows="6" placeholder="200 g kipfilet&#10;1 ui&#10;2 el olijfolie&#10;peper en zout">'+esc(d.ingT)+'</textarea><div id="ringp">'+ingPreview(d)+'</div>'+
   '<label class="f" for="rto">Benodigdheden <small class="note">één per regel</small></label><textarea id="rto" rows="2" placeholder="Ovenschaal&#10;Staafmixer">'+esc(d.toolsT)+'</textarea>'+
   '<label class="f" for="rst">Bereiding <small class="note">één stap per regel, van begin tot einde</small></label><textarea id="rst" rows="6" placeholder="Verwarm de oven voor op 200 °C.&#10;Snijd de groenten in stukken.">'+esc(d.stepsT)+'</textarea>'+
   '<label class="f" for="rtp">Tips <small class="note">optioneel, één per regel</small></label><textarea id="rtp" rows="2" placeholder="bv. Lekker met een frisse salade.">'+esc(d.tipsT||'')+'</textarea>'+
   '<label class="f">Eigen kenmerken</label><div class="chips" id="rtg">'+RTAGS.map(t=>'<button data-rtg="'+t+'" class="'+(d.tags.includes(t)?'sel':'')+'">'+t+'</button>').join('')+'</div>'+
   '<div class="actions"><button class="btn pri big" id="rok">Recept opslaan</button>'+(isNew?'':'<button class="btn danger" id="rdel">Recept verwijderen</button>')+'</div>');
  fillFotos($('#sh'));
  const bind=(s,k)=>$(s).addEventListener('input',e=>{d[k]=e.target.value});
  bind('#rn','name');bind('#rpo','por');bind('#rti','time');bind('#rur','url');bind('#rto','toolsT');bind('#rst','stepsT');bind('#rtp','tipsT');
  let pt;const upd=()=>{clearTimeout(pt);pt=setTimeout(()=>{const y=$('#ringp');if(y)y.innerHTML=ingPreview(d)},250)};
  $('#ring').addEventListener('input',e=>{d.ingT=e.target.value;upd()});$('#rpo').addEventListener('input',upd);
  $('#rfile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{await fotoPut(d.id,await shrinkPhoto(f));d.photo=true;drawRecipeForm()}catch(x){toast('Deze foto kon ik niet openen. Kies een andere, of maak een nieuwe.')}};
  if($('#rfdel'))$('#rfdel').onclick=()=>{if(d.photo){d.photo=false;d._delFoto=true}else d.img='';drawRecipeForm()};
  if($('#rtrgo'))$('#rtrgo').onclick=async()=>{const b=$('#rtrgo');b.dataset.busy=b.innerHTML;b.disabled=true;b.textContent='Bezig met vertalen…';
    try{const lg=await toDutch(d,20000);d._trFail='';d._ok=true;d._msg=lg?'<b>Vertaald uit '+esc(LANGN[lg]||'een andere taal')+'.</b> Kijk alles even na en tik op Recept opslaan.':'Dit recept staat al in het Nederlands.';toast(lg?'Vertaald. Kijk het na en tik op Recept opslaan.':'Dit recept staat al in het Nederlands.')}
    catch(e){toast(e&&e.message==='quota'?'De vertaaldienst zit vandaag aan zijn limiet. Probeer morgen opnieuw.':'Vertalen lukte niet. Is er internet?');freeBusy();return}
    drawRecipeForm()};
  if($('#rimpweer'))$('#rimpweer').onclick=()=>blijfProberen(d);
  if($('#rimpgo'))$('#rimpgo').onclick=async()=>{const v=$('#rimp').value.trim();if(!v){toast('Plak eerst een link of tekst');return}
    const b=$('#rimpgo');b.dataset.busy=b.innerHTML;b.disabled=true;b.textContent='Bezig met inlezen…';if(/^https?:\/\//.test(v)&&v.length<300)b.insertAdjacentHTML('afterend','<p class="note" style="margin:8px 0 0;text-align:center">'+(/tiktok\.com/i.test(v)?'Ik lees het TikTok-filmpje.':'Ik lees de website.')+' Dit duurt hooguit 6 seconden.</p><div class="skelrec" aria-hidden="true"><i class="ph"></i><i class="tt"></i>'+[64,52,70,46].map(w=>'<i style="width:'+w+'%"></i>').join('')+'</div>');
    let res;try{res=await importRecipe(v,WACHT,()=>{const n=$('.imp p.note');if(recDraft===d&&n)n.textContent='Gelezen. Nu nog even vertalen, hooguit 6 seconden.'})}catch(e){if(recDraft!==d)return;freeBusy();toast('Inlezen lukte niet door een onverwachte fout. Probeer het opnieuw, of plak de tekst van het recept.');return}
    if(recDraft!==d)return;recInvullen(d,res);if(!dlg.open||!$('#rimp'))return;
    drawRecipeForm();if(d._mis)$('#rimp').focus({preventScroll:true})};
  $('#sh').onclick=e=>{const b=e.target.closest('button');if(!b)return;const q=b.dataset;
    if(q.rc){d.cat=q.rc;$('#rcs').querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));upd();return}
    if(q.rtg){const i=d.tags.indexOf(q.rtg);if(i>=0)d.tags.splice(i,1);else d.tags.push(q.rtg);b.classList.toggle('sel',i<0);return}
    if('ringe' in q){const y=$('#sh').scrollTop,weer=()=>{drawRecipeForm();$('#sh').scrollTop=y};openIngEdit({name:d.name,por:d.por,map:d.map,ing:d.ingT.split('\n').map(l=>parseIng(l,d.map)).filter(Boolean)},x=>{d.ingT=x.ing.map(i=>i.t).join('\n');d.map=x.map;weer();toast('Aangepast. Tik onderaan op Recept opslaan.')},weer);return}
    if(q.rmap!=null){const line=q.rmap,y=$('#sh').scrollTop,klaar=v=>{if(v)d.map[line]=v;drawRecipeForm();$('#sh').scrollTop=y},i0=parseIng(line,{});
      openPicker('Koppel: '+line,klaar,null,{eens:true,q:i0?ingBase(i0.name):'',neg:()=>klaar('-'),terug:()=>klaar()});return}};
  $('#rok').onclick=()=>{const name=(d.name||'').trim();if(!name){toast('Geef je recept een naam');$('#rn').focus();return}
    const ing=d.ingT.split('\n').map(l=>parseIng(l,d.map)).filter(Boolean);const used=new Set(ing.map(i=>i.t)),map={};Object.keys(d.map).forEach(k=>{if(used.has(k))map[k]=d.map[k]});
    const r={name,cat:d.cat,por:Math.max(1,Math.round(num(d.por))||1),time:Math.round(num(d.time))||'',url:webURL(d.url),tags:d.tags,ing,map,
      tools:d.toolsT.split('\n').map(x=>x.replace(/^[\s\-–•*]+/,'').trim()).filter(Boolean),steps:cleanSteps(d.stepsT.split('\n').map(x=>x.trim())),tips:(d.tipsT||'').split('\n').map(x=>x.replace(/^[\s\-–•*]+/,'').trim()).filter(Boolean),img:d.photo?'':webURL(d.img),photo:!!d.photo,at:d.at||Date.now()};
    if(d.ex)r.ex=true;const oud=S.recipes[d.id];if(oud&&oud.stars){r.stars=oud.stars;r.starsAt=oud.starsAt||Date.now()}if(d._delFoto&&!d.photo)fotoDel(d.id);
    put('recipes',d.id,r);recDraft=null;toast(name+' opgeslagen');openRecipe(d.id)};
  if($('#rdel'))$('#rdel').onclick=()=>{const id=d.id,old=S.recipes[id];del('recipes',id);recDraft=null;closeSheet();toast(old.name+' verwijderd','Ongedaan maken',()=>put('recipes',id,old))};
}
/* voorbeeldrecepten, één keer */
function seedRecipes(){
  if(goals().recSeed||Object.keys(S.recipes).length)return;
  EXR.forEach(x=>{const ing=x.ing.split('\n').map(l=>parseIng(l)).filter(Boolean);put('recipes',x.id,{name:x.name,cat:x.cat,por:x.por,time:x.time,url:'',tags:x.tags||[],ing,map:{},tools:x.tools.split('\n'),steps:x.steps.split('\n'),photo:false,at:Date.now()-EXR.indexOf(x)*1000,ex:true})});
  saveSet({recSeed:true});
}

if(/[?&]dbg\b/.test(location.search))window.__rec={parseRecipeText,parseIng,ldToDraft,importRecipe,fromURL,fromTikTok,toDutch,langOf,splitForeignIng,prod};
/* ---------- Kleine vensters en hulpjes ---------- */
let wDate=today();
function openWeight(){
  const d=st.date>today()?today():st.date,w=S.body[d]&&S.body[d].w,last=bodyRows('w').filter(x=>x.d<d).pop();wDate=d;
  sheet('Gewicht','<form id="wform"><input type="text" id="wq" class="bigin" inputmode="decimal" step="0.1" placeholder="'+(last?n1(last.v):'kg')+'" aria-label="Gewicht in kg" value="'+(w?esc(w):'')+'">'+
   '<p class="note" style="text-align:center">'+(last?'Vorige keer: '+n1(last.v)+' kg op '+esc(nice(last.d))+'. ':'')+'Weeg je liefst \'s ochtends, na het toilet en voor het ontbijt.</p>'+
   '<div class="actions"><button class="btn pri big">'+(w?'Gewicht wijzigen':'Gewicht opslaan')+'</button></div></form>'+
   '<button class="linkb" id="gow">Je grafiek en alle metingen bekijken</button>',nice(d));
  $('#gow').onclick=()=>{closeSheet();st.tab='voortgang';st.pv='lichaam';st.pm='w';render();scrollTo(0,0)};
  setTimeout(()=>{const i=$('#wq');if(i&&matchMedia('(pointer:coarse)').matches)i.focus()},300);
}
function openSlotMenu(s){
  const date=st.date,its=dayItems(date).filter(i=>i.slot===s),name=slotName(s);if(!its.length)return;
  const prevD=addD(date,-1),nextD=addD(date,1),pv=dayItems(prevD).filter(i=>i.slot===s),isT=date===today();
  sheet(name,'<div class="mlist">'+
   '<button data-m="prev"'+(pv.length?'':' disabled')+'><span class="ico">'+I.copy+'</span><span class="tx">Kopieer van '+(isT?'gisteren':'de dag ervoor')+'<small>'+(pv.length?esc(pv.map(x=>x.name).join(', '))+' · '+n0(tot(pv).kcal)+' kcal':'Toen stond er niets bij je '+SLOTL[s])+'</small></span></button>'+
   '<button data-m="next"><span class="ico">'+I.r+'</span><span class="tx">Kopieer naar '+(isT?'morgen':'de dag erna')+'<small>'+nItems(its.length)+' · '+n0(tot(its).kcal)+' kcal</small></span></button>'+
   '<button data-m="meal"><span class="ico">'+I.book+'</span>Opslaan als maaltijd</button>'+
   '<button data-m="copy"><span class="ico">'+I.copy+'</span>Kopieer naar…</button>'+
   '<button data-m="move"><span class="ico">'+I.move+'</span>Verplaats naar…</button>'+
   '<button data-m="sel"><span class="ico">'+I.check+'</span>Items selecteren</button>'+
   '<button data-m="clear" class="dng"><span class="ico">'+I.trash+'</span>'+name+' leegmaken</button></div>',nItems(its.length)+' · '+n0(tot(its).kcal)+' kcal');
  $('#sh').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;
    if(m==='prev'){closeSheet();addWithUndo(date,pv.map(i=>copyIt(i)),name+' van '+(isT?'gisteren':nice(prevD))+' toegevoegd ('+n0(tot(pv).kcal)+' kcal)');return}
    if(m==='next'){closeSheet();addWithUndo(nextD,its.map(i=>copyIt(i)),name+' gekopieerd naar '+(isT?'morgen':nice(nextD)));return}
    if(m==='meal'){mealDraft={id:null,name:'Mijn '+SLOTL[s],items:toParts(its)};drawMealForm()}
    else if(m==='copy')openCopyTo(its,SLOTL[s],false);
    else if(m==='move')openCopyTo(its,SLOTL[s],true);
    else if(m==='sel'){closeSheet();st.sel={date,ids:new Set(its.map(i=>i.id))};render()}
    else if(m==='clear'){closeSheet();const old=dayItems(date);setDay(date,old.filter(i=>i.slot!==s));toast(name+' leeggemaakt','Ongedaan maken',()=>setDay(date,old))}};
}
/* − en + naast een item: hele sneden en stuks, hele lepels of glazen, anders 5 of 10 gram */
function stepEntry(id,dir){
  const date=st.date,items=dayItems(date).slice(),ix=items.findIndex(i=>i.id===id);if(ix<0)return;const e=items[ix];let n;
  if(!e.pid&&e.parts){const m=(e.mid&&S.meals[e.mid])||{name:e.name,items:e.parts},x0=e.x||1,x=Math.max(.5,x0+dir*.5);if(x===x0)return;
    n=entryM(m,e.mid,x,e.slot,e.id);if(!e.mid){n.amt=x===1?e.amt:n.amt}}
  else{const p=prod(e.pid);if(!p)return;let u=e.u!=null?e.u:'g',q=e.u!=null?num(e.q):num(e.g);if(u!=='g'&&!p.por[+u]){u='g';q=num(e.g)}
    const unitIx=p.un&&p.uw?p.por.findIndex(x=>Math.abs(x.g-p.uw)<.01):-1;
    if(u!=='g'&&+u!==unitIx&&(/portie|100 g/i.test(p.por[+u].n)||q%1)){u='g';q=num(e.g)}
    const s=u==='g'?((dir<0?q-1:q)<50?5:10):(+u===unitIx?(p.st||1):1);
    const q2=Math.max(s,Math.round((Math.round(q/s)*s+dir*s)*100)/100);if(q2===q)return;
    n=entryP(p,u==='g'?q2:q2*p.por[+u].g,u,q2,e.slot,e.id)}
  items[ix]={...e,...n};setDay(date,items);buzz();
}
function openRecurList(){
  const R=recurList();
  sheet('Vaste items',R.length?'<p class="note" style="margin-top:0">Deze items zet de app vanzelf op je dag. Wil je er één niet meer? Tik op Niet meer herhalen.</p><ul class="list">'+R.map(r=>'<li><span class="t"><b>'+esc(r.item.name)+'</b><small>'+esc(r.item.amt||'')+' · '+slotName(r.slot)+' · '+(r.days==='all'?'elke dag':'op weekdagen')+'</small></span><button class="fr" data-rstop="'+esc(r.id)+'">Niet meer herhalen</button></li>').join('')+'</ul>':
   '<div class="empty">'+ILL.list+'<b>Nog geen vaste items</b><p>Eet je iets elke dag, zoals je koffie met melk? Open het product en kies bij herhalen voor "Elke dag" of "Op weekdagen".</p></div>');
  $('#sh').onclick=e=>{const b=e.target.closest('[data-rstop]');if(!b)return;const oud=recurList();saveSet({recur:oud.filter(r=>r.id!==b.dataset.rstop)});openRecurList();toast('Gestopt: komt niet meer vanzelf terug','Ongedaan maken',()=>{saveSet({recur:oud});if(dlg.open&&/vaste items/i.test($('#sh').textContent))openRecurList()})};
}
const pairOf=v=>v==='armen'?['armL','armR']:v==='dijen'?['dijL','dijR']:[v];
const focusFor=v=>['overzicht','cyclus','inzicht','lichaam'].includes(v)?['w','taille']:pairOf(v);
/* staafjes per dag, met een streep op je dagdoel */
function vbarsHTML(days,goal,opt){
  opt=opt||{};const max=Math.max(goal*1.25,...days.map(x=>(x.g||0)*1.1),...days.map(x=>x.k))||1,td=today();
  return '<div class="vbars'+(opt.flat?' flat':'')+'">'+days.map(x=>{const tag=opt.nav?'button':'div';
    return '<'+tag+' class="vb'+(x.d===td?' td':'')+'"'+(opt.nav?' data-date="'+x.d+'" data-gotab="dag" aria-label="'+nice(x.d)+': '+n0(x.k)+' kcal"':'')+'><span class="v">'+(x.k?n0(x.k):'–')+'</span><span class="col"><i class="'+(x.fut&&x.k?'plan':x.k>(x.g||goal)?'over':'')+'" style="--fill:'+(x.k/max*100).toFixed(2)+'"></i><u style="bottom:'+((x.g||goal)/max*100)+'%"></u></span><span class="d">'+DAYS[pk(x.d).getDay()]+(opt.nav?' '+pk(x.d).getDate():'')+(x.tr?'<em class="trd">'+I.dumb+'</em>':'')+'</span></'+tag+'>'}).join('')+'</div>';
}
/* lijntekeningen voor lege schermen: dunne lijnen in pruim, één accent in koraal; ze tekenen zichzelf */
const illS=(inner)=>'<svg class="ill" viewBox="0 0 132 96" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse class="sh" cx="66" cy="89" rx="40" ry="4"/><circle class="blob" cx="66" cy="48" r="34"/>'+inner.replace(/<(path|circle|rect|ellipse) /g,'<$1 pathLength="1" ')+'</svg>';
const ILL={
 bowl:illS('<path class="d" d="M32 52h68c0 17-15 29-34 29S32 69 32 52z"/><path class="d" d="M56 81h20"/><path class="d" d="M76 52c2-8 9-12 15-11-1 7-7 11-15 11"/><path class="d a" d="M54 42c-4-5 4-8 0-14M66 40c-4-5 4-8 0-14M78 42c-4-5 4-8 0-14"/>'),
 book:illS('<path class="d" d="M66 30c-9-6-22-7-34-5v48c12-2 25-1 34 5 9-6 22-7 34-5V25c-12-2-25-1-34 5z"/><path class="d" d="M66 30v48"/><path class="d" d="M40 38c6-1 12 0 17 2M40 47c6-1 12 0 17 2M40 56c6-1 12 0 17 2"/><path class="d a" d="M78 60c0-9 6-14 14-15 1 8-5 14-14 15zM78 60l9-9"/>'),
 bag:illS('<path class="d" d="M38 42h56l-5 38H43z"/><path class="d" d="M54 42c0-9 5-14 12-14s12 5 12 14"/><path class="d a" d="M78 44l12-20 4 3-11 19"/><path class="d a" d="M91 24l2-7M93 26l7-2"/><path class="d" d="M50 58h32"/>'),
 list:illS('<rect class="d" x="40" y="16" width="52" height="66" rx="10"/><rect class="d" x="55" y="11" width="22" height="10" rx="5"/><path class="d a" d="M49 38l4 4 7-8"/><path class="d" d="M66 38h17M49 56l4 4 7-8M66 56h17"/>'),
 chart:illS('<path class="d" d="M28 76h76"/><path class="d" d="M28 64c9 0 11-14 19-14s11 10 19 10 11-22 19-22 9 6 15 6"/><path class="d a" d="M100 36c-2-4-8-3-8 1 0 4 8 8 8 8s8-4 8-8c0-4-6-5-8-1z"/>'),
 tape:illS('<circle class="d" cx="54" cy="50" r="19"/><circle class="d" cx="54" cy="50" r="6"/><path class="d a" d="M73 50h33v11H73"/><path class="d a" d="M80 50v4M87 50v5M94 50v4M101 50v5"/>'),
 fridge:illS('<rect class="d" x="45" y="16" width="42" height="66" rx="9"/><path class="d" d="M45 40h42M54 26v6M54 48v10"/><path class="d a" d="M76 60c-1.5-3-6-2.3-6 .8 0 3 6 6 6 6s6-3 6-6c0-3.1-4.5-3.8-6-.8z"/>'),
 glass:illS('<path class="d" d="M47 24h38l-5 56H52z"/><path class="d a" d="M50 46c5 3 10-3 16 0s11 3 16 0"/><path class="d a" d="M96 30c-3 4-4 6-4 8a4 4 0 0 0 8 0c0-2-1-4-4-8z"/>')
};

/* ---------- Lang indrukken op een receptkaart: even kijken zonder te openen ---------- */
let peek=null,peekEat=false;
document.addEventListener('pointerdown',e=>{const c=e.target.closest('.rcard[data-rec]');if(!c||e.button>0)return;const x0=e.clientX,y0=e.clientY;
  const cancel=()=>{if(peek&&peek.t)clearTimeout(peek.t);document.removeEventListener('pointermove',mv);if(peek&&peek.el){peek.el.classList.add('out');const el=peek.el;setTimeout(()=>el.remove(),180)}peek=null};
  const mv=ev=>{if(peek&&!peek.el&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>8)cancel()};
  peek={t:setTimeout(()=>{const r=S.recipes[c.dataset.rec];if(!r){cancel();return}const N=recNut(r),ings=(r.ing||[]).filter(i=>!i.head).slice(0,7);
    const el=document.createElement('div');el.className='peek';el.setAttribute('aria-hidden','true');
    el.innerHTML='<div class="pkc"><div class="pkimg rph c-'+esc(r.cat)+'">'+recDish(r)+'</div><div class="pkb2"><h4>'+esc(r.name)+'</h4><p class="pkm">'+(N.known?'<b>'+n0(N.per.kcal)+' kcal</b> · '+n0(N.per.p)+' g eiwit per portie':'nog geen voedingswaarden')+(r.time?' · '+esc(r.time)+' min':'')+'</p><ul>'+ings.map(i=>'<li>'+esc(ingPlain(i,1))+'</li>').join('')+'</ul><small>Loslaten om te sluiten · tikken om te openen</small></div></div>';
    document.body.appendChild(el);peek.el=el;peekEat=true;buzzP(8)},450)};
  document.addEventListener('pointermove',mv);
  const up=()=>{document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);cancel();setTimeout(()=>{peekEat=false},400)};
  document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
});
document.addEventListener('click',e=>{if(peekEat){peekEat=false;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest('.rcard'))e.preventDefault()});

/* ---------- Klikken ---------- */
document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('trmore'))st.trOpen=e.target.open},true);
document.addEventListener('change',e=>{if(e.target.id==='trkc'){const k=st.date;const v=exVoorstel(k);setExtra(k,e.target.checked?(v?v.ex||50:+goals().train.extra||250):0);toast('Je budget is '+n0(gDay(k).kcal)+' kcal');buzz();return}
  if(e.target.id==='shopFr'){saveSet({shopFridge:e.target.checked});haveC=null;toast(e.target.checked?'Afgevinkte boodschappen komen voortaan in je koelkast':'Afgevinkte boodschappen blijven uit je koelkast');render()}});
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t||t.closest('#sh'))return;
  const d=t.dataset;
  if(d.qslot){st.qs=d.qslot;render();return}
  if(d.habit!=null){const h=habitCache[+d.habit];if(h)addWithUndo(st.date,h.items.map(i=>copyIt(i,st.qs)),'Je vaste '+SLOTL[st.qs]+' toegevoegd ('+n0(tot(h.items).kcal)+' kcal)');return}
  if(d.fq){const it=addKeys([d.fq],st.qs);if(it.length)addWithUndo(st.date,it,it[0].name+' toegevoegd aan '+SLOTL[st.qs]);return}
  if(d.dayfrom){const src=addD(st.date,+d.dayfrom),filled=new Set(dayItems(st.date).map(i=>i.slot)),add=dayItems(src).filter(i=>!filled.has(i.slot)).map(i=>copyIt(i));addWithUndo(st.date,add,nItems(add.length)+' overgenomen van '+nice(src));return}
  if(d.smenu){openSlotMenu(d.smenu);return}
  if(d.istep){stepEntry(d.istep,+d.d);return}
  if('wsheet' in d){openWeight();return}
  if('bkdo' in d){doBackup();return}
  if('tour' in d){saveSet({tourDone:true});return}
  if('recurlist' in d){openRecurList();return}
  if(d.iseg){st.iseg=d.iseg;render();scrollTo(0,0);return}
  if('rnew' in d){openRecipeForm(null);return}
  if(d.rec){if(t.classList.contains('rcard'))openVanKaart(t,()=>openRecipe(d.rec));else openRecipe(d.rec);return}
  if(d.rcat!=null){st.rcat=d.rcat;render();return}
  if('rfopen' in d){st.rfOpen=!st.rfOpen;render();return}
  if(d.rft){const f=recF(),i=f.tags.indexOf(d.rft);if(i>=0)f.tags.splice(i,1);else f.tags.push(d.rft);render();return}
  if('rfclear' in d){st.rf=null;st.rq='';st.rcat='';render();return}
  if('macmore' in d){st.macOpen=!st.macOpen;try{localStorage.setItem('mijnvoeding:macopen',st.macOpen?'1':'')}catch(x){}render();return}
  if('daymenu' in d){openDayMenu();return}
  if('trnew' in d){openTraining(st.date);return}
  if(d.tredit){openTraining(st.date,d.tredit);return}
  if('trgo' in d){const c=$('#trcard');if(c){c.scrollIntoView({block:'center',behavior:REDUCED()?'auto':'smooth'});c.querySelector('.add').focus({preventScroll:true})}return}
  if('exuitleg' in d){openPlus(st.date);return}
  if(d.exv){neemExtra(st.date,+d.exv);return}
  if(d.exs){setExtra(st.date,extraVan(st.date)+ +d.exs);buzz();return}
  if('trrust' in d){const k=st.date;setDag(k,{dt:'rest'});toast('Rustdag','Ongedaan maken',()=>setDag(k,{dt:''}));return}
  if('pmore' in d){st.pmore=!st.pmore;render();return}
  if('peropen' in d){st.perOpen=true;render();return}
  if('water' in d){openWater();return}
  if('wq' in d){const k=st.date>today()?today():st.date;addWater(k,wUsage().fav);const c=document.querySelector('.wchip');if(c&&!REDUCED()){c.classList.add('splash');setTimeout(()=>c.classList.remove('splash'),900)}return}
  if('budget' in d){openBudget();return}
  if('goins' in d){st.tab='voortgang';st.pv='inzicht';render();scrollTo(0,0);return}
  if(d.insm){st.insm=d.insm;render();return}
  if(d.tab||d.gotab){const from=st.tab,to=d.tab||d.gotab;
    /* elke tab onthoudt waar je was; nog eens op de actieve tab tikken brengt je naar boven */
    if(d.tab&&!d.date&&to===from){scrollTo({top:0,behavior:REDUCED()?'auto':'smooth'});return}
    tabY[from]=scrollY;
    if(d.date)st.date=d.date;if(d.gotab==='ideeen')st.iseg='ideeen';st.tab=to;st.sel=null;if(st.tab==='week')st.week=monday(st.date);render();
    scrollTo(0,d.tab&&!d.date?(tabY[to]||0):0);return}
  if(t.id==='btnMore'){st.tab='meer';st.sel=null;render();scrollTo(0,0);return}
  if(d.again){const src=dayItems(addD(st.date,-1)).filter(i=>i.slot===d.again);addWithUndo(st.date,src.map(i=>copyIt(i)),slotName(d.again)+' zoals gisteren ('+n0(tot(src).kcal)+' kcal)');return}
  if(d.pm){st.pm=d.pm;render();return}
  if(d.date){st.date=d.date;st.sel=null;render();return}
  if(d.nav){goDay(+d.nav);return}
  if('today' in d){st.date=today();st.sel=null;render();return}
  if(d.add){openAdd(d.add);return}
  if(d.tsel){const s=st.sel.ids;s.has(d.tsel)?s.delete(d.tsel):s.add(d.tsel);if(!s.size)st.sel=null;render();return}
  if(d.entry){if(lpFired||swFired){lpFired=false;return}if(st.sel&&st.sel.date===st.date){const s=st.sel.ids;s.has(d.entry)?s.delete(d.entry):s.add(d.entry);if(!s.size)st.sel=null;render()}else openEntry(d.entry);return}
  if('copy' in d){openCopyTo(dayItems(st.date),'hele dag ('+nice(st.date)+')',false);return}
  if('copyfrom' in d){openCopy();return}
  if(t.id==='btnCal'){openCal();return}
  if(t.id==='btnGoals'||'goals' in d){openGoals();return}
  if('cycinfo' in d){openPhase();return}
  if('cycset' in d){openCycle();return}
  if('quiz' in d){const q=goals().quiz;if(q)showQuizResult(q);else openQuiz(0);return}
  if(d.review){openReviewSheet(d.review);return}
  if('gopv' in d){st.tab='voortgang';st.pv='overzicht';render();scrollTo(0,0);return}
  if(d.wnav){st.week=addD(st.week,+d.wnav);render();return}
  if('copyweek' in d){copyWeek();return}
  if(d.pv){st.pv=d.pv;render();return}
  if(d.per){st.per=d.per;st.perOpen=false;render();return}
  if('startw' in d){openStart();return}
  if('bodyadd' in d){openBody(null,focusFor(pvEff()));return}
  if(d.bodyedit){openBody(d.bodyedit,focusFor(pvEff()));return}
  if(d.adjust){const g=goals();saveSet({kcal:g.kcal+ +d.adjust});toast('Dagdoel is nu '+n0(g.kcal+ +d.adjust)+' kcal');return}
  if(d.syncw){saveSet({w:+d.syncw});toast('Gewicht bijgewerkt. Kijk bij je doelen of je het advies wilt overnemen.','Doelen',openGoals);return}
  if(d.want!=null){st.want=st.want===d.want?null:d.want;render();return}
  if(d.mood!=null){st.mood=d.mood;render();return}
  if('fridgeopen' in d){openFridge();return}
  if('coachrep' in d){openCoachRep(14);return}
  if('maatje' in d){openMaatje(goals().maatje?null:'look');return}
  if(d.pick){const f={swipe:openSwipe,slot:openSlot,finish:openFinish,week:()=>{wkMenu=null;openWeekMenu()}}[d.pick];if(f)f();return}
  if(d.kliek){const y=addD(st.date,-1),i=dayItems(y).find(x=>x.id===d.kliek);if(i){addWithUndo(st.date,[copyIt(i,i.slot)],'Restje staat op je dag');buzzP(10)}return}
  if('haptic' in d){const on=goals().haptic===false;saveSet({haptic:on});if(on)buzzP(15);toast(on?'Zacht trillen staat aan':'Zacht trillen staat uit');return}
  if('chopen' in d){openChallenge();return}
  if(d.chpick){const mon=monday(today());saveSet({wch:{...(goals().wch||{}),[mon]:d.chpick}});buzzP(10);toast('Uitdaging gekozen: '+CH[d.chpick][0].toLowerCase()+'. Veel plezier!');return}
  if(d.trtime){const k=st.date;setDag(k,{tt:d.trtime});const tr=goals().train;saveSet({train:{...tr,tt:d.trtime}});return}
  if('tipnieuw' in d){dagTip(true);render();return}
  if(d.nu){const x=nuL[+d.nu];if(x){if(x.src==='boek')openRecipe(x.rid);else openIdee(x.s)}return}
  if(d.nushop){const x=nuL[+d.nushop];if(x){const M=nuMis(x);M.forEach(i=>shopAdd({text:i.name,pid:i.pid==='-'?'':i.pid||'',note:x.name}));toast(nItems(M.length)+' op je boodschappenlijst','Bekijk',()=>{st.tab='lijst';render()});buzz()}return}
  if('trideas' in d){st.tab='ideeen';st.iseg='ideeen';st.mood=d.trideas;st.want=null;render();scrollTo(0,0);return}
  if('rster' in d){st.rster=!st.rster;render();return}
  if('rcan' in d){st.rcan=!st.rcan;render();return}
  if(d.sug){addSug(+d.sug);return}
  if(d.sugopen){const s=sugCache[+d.sugopen];if(s)openVanKaart(document.querySelector('[data-sugopen="'+d.sugopen+'"]').closest('.sug'),()=>openIdee(s));return}
  if('sugnew' in d){sugN++;sugGezien=[...sugGezien,...sugCache.map(x=>x.name)].slice(-48);const y=scrollY;render();scrollTo(0,y);return}
  if(d.sugshop){const s=sugCache[+d.sugshop];if(s){s.miss.forEach(x=>shopAdd({text:x.name,pid:x.id,note:s.base||s.name}));toast(nItems(s.miss.length)+' op je boodschappenlijst','Bekijk',()=>{st.tab='lijst';render();scrollTo(0,0)})}return}
  if(d.shop){const x=S.shop[d.shop];if(x){const li=t.closest('li');if(!x.done&&li&&!li.classList.contains('tick')&&!REDUCED()){li.classList.add('tick');buzz();setTimeout(()=>t.click(),520);return}put('shop',d.shop,{...x,done:!x.done});shopToFridge(d.shop,x,!x.done);
    if(!x.done&&x.src&&!x.pl&&Object.values(S.shop).filter(y=>y.src===x.src).every(y=>y.done)){const inf=srcInfo(x.src);if(inf)toast('Alles voor '+inf.name+' in je kar. Op je dag zetten?','Op mijn dag',()=>openToDay(x.src))}}return}
  if(d.shopday){openToDay(d.shopday);return}
  if(d.sq){const x=S.shop[d.sq];if(x){const q=(x.q||1)+ +d.d;if(q<1)return;put('shop',d.sq,{...x,q})}return}
  if(d.srep){const x=S.shop[d.srep];if(x){put('shop',d.srep,{...x,rep:!x.rep});toast(x.rep?'Niet meer herhalen':'Komt elke week terug op je lijst')}return}
  if(d.shopdel){const id=d.shopdel,old=S.shop[id];del('shop',id);toast(old.text+' verwijderd','Ongedaan maken',()=>put('shop',id,old));return}
  if('shopclear' in d){const old=Object.entries(S.shop).filter(([,x])=>x.done);old.forEach(([id,x])=>{if(x.rep)put('shop',id,{...x,done:false});else del('shop',id)});toast(nItems(old.length)+' weggehaald');return}
  if('shopfridge' in d){let n=0;Object.values(S.shop).forEach(x=>{if(x.done&&x.pid&&prod(x.pid)&&!S.fridge[x.pid]){put('fridge',x.pid,{at:Date.now()});n++}});toast(n+' producten in je koelkast gezet');return}
  if('shopmeal' in d){openShopMeal();return}
  if('shoppick' in d){openPicker('Op je boodschappenlijst',naarLijst);return}
  if('shopscan' in d){openScan(pid=>{naarLijst(pid);closeSheet()});return}
  if('shoplbl' in d){openLabel(pid=>{naarLijst(pid);closeSheet()});return}
  if(d.mseg){st.mseg=d.mseg;render();return}
  if('newmeal' in d){openMealForm(null);return}
  if(d.editmeal){openMealForm(d.editmeal);return}
  if(d.usemeal){addCtx={slot:defSlot(),date:st.date};openMealAmount(d.usemeal);return}
  if('newprod' in d){addCtx=null;openProductForm(null,null);return}
  if(d.editprod){openProductForm(d.editprod,null);return}
  if(d.tf2){if(S.fridge[d.tf2])del('fridge',d.tf2);else put('fridge',d.tf2,{at:Date.now()});return}
});
$('#sh').addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t||!addCtx||!$('#res'))return;const d=t.dataset;
  if(d.atab){addCtx.tab=d.atab;fillRes();return}
  if(d.asel){addCtx.sel.has(d.asel)?addCtx.sel.delete(d.asel):addCtx.sel.set(d.asel,1);fillRes();return}
  if(d.apick){if(d.apick[0]==='m')openMealAmount(d.apick.slice(2));else openAmount(d.apick.slice(2));return}
  if(d.qadd){quickAdd(d.qadd);return}
  if(d.fav){const on=togFav(d.fav);fillRes();toast(on?keyName(d.fav)+' staat bij je favorieten':keyName(d.fav)+' uit je favorieten');return}
  if('nladd' in d){addParsed();return}
  if(d.oq){const id=saveOff(addCtx.online[+d.oq]);quickAdd('p:'+id);return}
  if(d.osel){const id=saveOff(addCtx.online[+d.osel]);addCtx.sel.set('p:'+id,1);fillRes();return}
  if(d.opick){openAmount(saveOff(addCtx.online[+d.opick]));return}
});
document.addEventListener('change',e=>{const x=e.target;if(x.dataset&&'momentsel' in x.dataset)x.closest('details').querySelector('b').textContent=x.selectedOptions[0].text});
document.addEventListener('submit',e=>{if(e.target.id==='wform'){e.preventDefault();const v=num($('#wq').value);if(!(v>25&&v<350)){toast('Vul je gewicht in kilo in, bijvoorbeeld 68,4');return}put('body',wDate,{...(S.body[wDate]||{}),w:r1(v)});buzz();closeSheet();toast('Gewicht '+n1(v)+' kg opgeslagen','Bekijk',()=>{st.tab='voortgang';st.pv='lichaam';st.pm='w';render();scrollTo(0,0)});return}
  if(e.target.id==='shopf'){e.preventDefault();const v=$('#shopin').value;if(v.trim()){const p=prods().find(x=>x.name.toLowerCase()===v.trim().toLowerCase());shopAdd({text:v,pid:p?p.id:''});setTimeout(()=>{const i=$('#shopin');if(i)i.focus()},60)}}});

/* ---------- Opstarten ---------- */
/* Pas starten als alles geladen is: tot dan doet een tik niets, anders schrijf je over je gegevens heen */
document.body.inert=true;
loadStore().then(()=>{
  /* beschadigde gegevens op dit toestel: enkel wat klopt gebruiken. Er wordt niets gewist. */
  try{start()}catch(e){console.error(e);try{enkelWatKlopt();leegCaches();start();
    toast('Een deel van je gegevens is beschadigd. Dat sla ik over.',null,null,9000)}catch(x){vastgelopen(x)}}
},vastgelopen);
function vastgelopen(e){console.error(e);document.body.inert=false;document.querySelector('nav.tabs').hidden=true;
  $('#btnCal').hidden=$('#btnMore').hidden=true;
  $('#view').innerHTML='<main class="wrap"><div class="empty"><b>Je gegevens gaan nu niet open</b><p>Er is niets gewist. Sluit de app helemaal en open ze opnieuw. Lukt het niet, start dan je toestel opnieuw op.</p><button class="btn pri" id="opnieuw">Opnieuw proberen</button></div></main>';
  $('#opnieuw').onclick=()=>location.reload()}
function start(){document.body.inert=false;
try{st.macOpen=!!localStorage.getItem('mijnvoeding:macopen')}catch(e){}
// oude metingen: één arm/dij → links
Object.entries(S.body).forEach(([d,b])=>{if((b.arm!=null&&b.armL==null)||(b.dij!=null&&b.dijL==null)){const n={...b};if(b.arm!=null){n.armL=b.arm;delete n.arm}if(b.dij!=null){n.dijL=b.dij;delete n.dij}put('body',d,n)}});
seedRecipes();
render();setStatus();
/* gedeeld vanuit een andere app (Delen → Mijn voeding) */
{const SP=new URLSearchParams(location.search),sh=SP.get('url')||SP.get('text')||SP.get('title');
 if(sh){const raw=[SP.get('title'),SP.get('text'),SP.get('url')].filter(Boolean).join('\n');history.replaceState(null,'',location.pathname);st.tab='ideeen';st.iseg='recepten';render();setTimeout(()=>openRecipeForm(null,null,raw),250)}}
/* vraag de browser om je gegevens niet zelf op te ruimen */
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>{if(!p)navigator.storage.persist()}).catch(()=>{})}catch(e){}
Sync.init().then(()=>{if(st.tab==='meer')render()});
setTimeout(()=>{(window.requestIdleCallback||(f=>setTimeout(f,0)))(()=>fotoOnderhoud())},4000);
}
/* ---------- Vangnet: een onverwachte fout laat nooit een knop hangen ---------- */
function freeBusy(){document.querySelectorAll('button[data-busy]').forEach(b=>{b.innerHTML=b.dataset.busy;delete b.dataset.busy;b.disabled=false});document.querySelectorAll('.imp p.note,.skelrec').forEach(n=>n.remove())}
let crashT=0;
function onCrash(reason){freeBusy();const m=String(reason&&(reason.message||reason)||'');
  if(navigator.onLine===false||/fetch|network|load failed|abort/i.test(m))return;
  if(Date.now()-crashT>5000){crashT=Date.now();try{toast('Er ging iets mis. Probeer het opnieuw.')}catch(x){}}}
addEventListener('error',e=>{if(e.target&&e.target!==window)return;onCrash(e.error||e.message)});
addEventListener('unhandledrejection',e=>onCrash(e.reason));
/* ---------- Onderhoud op de achtergrond: foto's lichter maken, wezen opruimen, vervallen fotolinks herstellen ---------- */
async function fotoOnderhoud(){
  try{const keys=(await fotoTx('readonly',x=>x.getAllKeys()))||[];
    for(const k of keys){const base=String(k).split('~')[0],r=S.recipes[base];if(recDraft&&recDraft.id===base)continue;
      if(r&&r.photo)continue;const td=T.recipes&&T.recipes[base];if(!r&&td&&Date.now()-td<3*864e5)continue;
      await fotoTx('readwrite',x=>x.delete(k)).catch(()=>{})}
    if(localStorage.getItem('mijnvoeding:fotov')!=='2'){
      for(const k of keys){if(String(k).includes('~')||!(S.recipes[k]&&S.recipes[k].photo))continue;const b=await fotoGet(k).catch(()=>null);if(!b)continue;
        if(b.size>160000||(canWebp()&&b.type!=='image/webp')){const nb=await shrinkPhoto(b,1000).catch(()=>null);if(nb&&nb.size<b.size)await fotoPut(k,nb).catch(()=>{});else if(!keys.includes(k+'~t'))await thumbURL(k)}
        else if(!keys.includes(k+'~t'))await thumbURL(k)}
      localStorage.setItem('mijnvoeding:fotov','2')}
  }catch(e){}
  if(navigator.onLine===false)return;
  let tries={};try{tries=JSON.parse(localStorage.getItem('mijnvoeding:imgtry')||'{}')}catch(e){}
  const td=today();let n=0;
  for(const [id,r] of Object.entries(S.recipes)){if(!r||r.photo||!r.img||tries[id]===td||n>=4)continue;n++;tries[id]=td;
    try{if(await grabImg(r.img,id)){const x=S.recipes[id];if(x)put('recipes',id,{...x,photo:true,img:''});continue}
      const ok=await new Promise(res=>{const i=new Image(),t=setTimeout(()=>res(false),8000);i.onload=()=>{clearTimeout(t);res(true)};i.onerror=()=>{clearTimeout(t);res(false)};i.src=r.img});
      if(!ok){const x=S.recipes[id];if(x)put('recipes',id,{...x,img:''})}}catch(e){}}
  for(const k in tries)if(!S.recipes[k])delete tries[k];try{localStorage.setItem('mijnvoeding:imgtry',JSON.stringify(tries))}catch(e){}
}
let lastDay=today();
function dayRoll(){if(!geladen)return;const td=today();if(td===lastDay)return;if(st.date===lastDay)st.date=td;if(st.week===monday(lastDay))st.week=monday(td);lastDay=td;if(!dlg.open)render()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')dayRoll()});
setInterval(()=>{if(document.visibilityState==='visible')dayRoll()},60000);
/* nieuwe versie: de app opent meteen vanaf je toestel, en vraagt het als er een nieuwe klaarstaat */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
  let herlaad=false,gevraagd=null;const sw=navigator.serviceWorker;
  sw.addEventListener('controllerchange',()=>{if(herlaad)location.reload()});
  const vraag=w=>{if(!sw.controller||gevraagd===w||w.state!=='installed')return;
    if(!geladen||dlg.open||!$('#toast').classList.contains('hid')){setTimeout(()=>vraag(w),4000);return}
    gevraagd=w;toast('Er is een nieuwe versie','Vernieuwen',async()=>{try{await allesBewaard()}catch(e){gevraagd=null;setTimeout(()=>{toast('Nog niet alles is opgeslagen. Ik vraag het zo opnieuw.');setTimeout(()=>vraag(w),6000)},50);return}if(w.state!=='installed')return location.reload();herlaad=true;w.postMessage('vernieuw')},20000)};
  sw.register('sw.js').then(r=>{if(r.waiting)vraag(r.waiting);
    r.addEventListener('updatefound',()=>{const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed')setTimeout(()=>vraag(w),1000)})});
    let laatst=Date.now();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Date.now()-laatst>3e5){laatst=Date.now();r.update().catch(()=>{})}});
  }).catch(()=>{})}
}
