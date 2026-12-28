/* Opslag: alles staat op dit toestel (IndexedDB). Optioneel wordt het
   gesynchroniseerd met je eigen Supabase-project, zodat telefoon en computer hetzelfde tonen. */
const KINDS=['days','products','meals','fridge','settings','shop','body','reviews','cycle','recipes'];
const S={},M={},T={};          // S = gegevens, M = laatst gewijzigd (ms), T = verwijderd (ms)
KINDS.forEach(k=>{S[k]={};M[k]={};T[k]={}});
const LS='mijnvoeding:data',LQ='mijnvoeding:queue',LC='mijnvoeding:sync';
let queue=[],qIdx=new Set();
const qKey=(k,id)=>k+'/'+id;
function qReindex(){const seen=new Set();queue=queue.filter(([k,id])=>{const q=qKey(k,id);if(seen.has(q))return false;seen.add(q);return true});qIdx=seen}
/* alleen bijhouden wat nog naar Supabase moet als synchroniseren aan staat; elk onderdeel maar één keer */
function qAdd(k,id){if(!Sync.cfg){let on=false;try{on=!!localStorage.getItem(LC)}catch(e){}if(!on)return}const q=qKey(k,id);if(qIdx.has(q))return;qIdx.add(q);queue.push([k,id]);wachtrijVuil=true}
let onChange=()=>{};
/* Elk onderdeel staat apart in IndexedDB: docs = {kind,id,data,m} of {kind,id,t} (t = verwijderd).
   Vroeger stond alles in één tekst in localStorage (LS). Die tekst blijft na de verhuis nog 30 dagen staan als kopie
   en wordt bij elke start samengevoegd: per onderdeel wint het nieuwste. Zo gaat niets verloren. */
const LM='mijnvoeding:opslag',KOPIE=30*864e5;
let dbP=null,opslag='idb',geladen=false;
const vuil=new Map();let wachtrijVuil=false,bezig=null,saveT=null,saveFout=0;
function dataDB(){return dbP||(dbP=new Promise((res,rej)=>{
  if(!window.indexedDB)return rej(new Error('geen IndexedDB'));
  const t=setTimeout(()=>rej(new Error('opslag antwoordt niet')),6000);
  const q=indexedDB.open('mijnvoeding-data',1);
  q.onupgradeneeded=()=>{q.result.createObjectStore('docs',{keyPath:['kind','id']});q.result.createObjectStore('meta')};
  q.onsuccess=()=>{clearTimeout(t);const db=q.result;db.onversionchange=()=>{db.close();dbP=null};db.onclose=()=>{dbP=null};res(db)};
  q.onerror=()=>{clearTimeout(t);rej(q.error)}}).catch(e=>{dbP=null;throw e}))}
/* geeft pas antwoord als alles echt is weggeschreven */
function dbTx(stores,mode,fn,opnieuw){return dataDB().then(db=>{let t;
  try{t=db.transaction(stores,mode)}catch(e){if(opnieuw||e.name!=='InvalidStateError')throw e;dbP=null;return dbTx(stores,mode,fn,true)}
  return new Promise((res,rej)=>{let q;t.oncomplete=()=>res(q&&'result' in q?q.result:undefined);
  t.onabort=t.onerror=()=>rej(t.error||new Error('opslaan mislukt'));q=fn(t);if(mode==='readwrite'&&t.commit)try{t.commit()}catch(e){}})})}
const metaGet=k=>dbTx(['meta'],'readonly',t=>t.objectStore('meta').get(k));
const metaPut=(k,v)=>dbTx(['meta'],'readwrite',t=>t.objectStore('meta').put(v,k));
const metaDel=k=>dbTx(['meta'],'readwrite',t=>t.objectStore('meta').delete(k));
const docVan=(k,id)=>id in S[k]?{kind:k,id,data:JSON.parse(JSON.stringify(S[k][id]??null)),m:M[k][id]||1}:{kind:k,id,t:T[k][id]||Date.now()};
function neemOver(k,id,data,m,t){if(t){delete S[k][id];delete M[k][id];T[k][id]=t}else{S[k][id]=data;M[k][id]=m;delete T[k][id]}}
const tijdVan=(k,id)=>Math.max(M[k][id]||0,T[k][id]||0);
function markeer(k,id){id=String(id);vuil.set(qKey(k,id),[k,id])}
/* wat in de oude tekst nieuwer is dan wat er al staat, erbij nemen */
/* inRij: enkel na de verhuis. Bij de verhuis zelf niet, anders duwt een oud toestel zijn oude gegevens over nieuwere online heen. */
function voegOudeToe(x,inRij){let n=0;KINDS.forEach(k=>{
  const sx=x.S&&x.S[k]||{},mx=x.M&&x.M[k]||{},tx=x.T&&x.T[k]||{};
  Object.keys(sx).forEach(id=>{const m=mx[id]||1;if(m>tijdVan(k,id)){neemOver(k,id,sx[id],m,0);markeer(k,id);if(inRij)qAdd(k,id);n++}});
  Object.keys(tx).forEach(id=>{if(!(id in sx)&&tx[id]>tijdVan(k,id)){neemOver(k,id,null,0,tx[id]);markeer(k,id);if(inRij)qAdd(k,id);n++}})});return n}
const leesOude=()=>{const r=localStorage.getItem(LS);return r?JSON.parse(r):null};
/* lezen begint al terwijl de browser de rest van de app nog inlaadt */
const leesDocs=()=>Promise.all([dbTx(['docs'],'readonly',t=>t.objectStore('docs').getAll()),metaGet('queue')]);
let vroeg=leesDocs();vroeg.catch(()=>{});
async function loadStore(){
  let verhuisd=0;try{verhuisd=+localStorage.getItem(LM)||0}catch(e){}
  try{
    const [docs,q]=await vroeg;vroeg=null;
    docs.forEach(d=>{if(S[d.kind])neemOver(d.kind,d.id,d.data,d.m,d.t)});
    let sync=false;try{sync=!!localStorage.getItem(LC)}catch(e){}
    if(q)queue=q;else if(sync)try{queue=JSON.parse(localStorage.getItem(LQ)||'[]')}catch(e){queue=[]}
    if(!sync)queue=[];qReindex();
    let oud=null,leesbaar=true;try{oud=leesOude()}catch(e){leesbaar=false}
    if(!leesbaar&&!verhuisd)throw new Error('oude gegevens onleesbaar');
    if(oud)voegOudeToe(oud,!!verhuisd);
    if(vuil.size||!verhuisd){wachtrijVuil=true;await saveNow(true);
      /* pas "verhuisd" zeggen als alles echt terug te lezen is */
      const n=await dbTx(['docs'],'readonly',t=>t.objectStore('docs').count()),m=KINDS.reduce((a,k)=>a+Object.keys(S[k]).length+Object.keys(T[k]).length,0);
      if(n<m)throw new Error('verhuis onvolledig');
      if(!verhuisd)try{localStorage.setItem(LM,String(verhuisd=Date.now()))}catch(e){}}
    if(oud&&leesbaar&&Date.now()-verhuisd>KOPIE)try{localStorage.removeItem(LS);localStorage.removeItem(LQ)}catch(e){}
  }catch(e){
    /* al verhuisd maar de opslag gaat niet open: stoppen, anders lijkt je app leeg of oud */
    if(verhuisd)throw e;
    /* toestel zonder IndexedDB: zoals vroeger in localStorage */
    opslag='ls';vuil.clear();KINDS.forEach(k=>{S[k]={};M[k]={};T[k]={}});
    const oud=leesOude();if(oud)KINDS.forEach(k=>{S[k]=oud.S&&oud.S[k]||{};M[k]=oud.M&&oud.M[k]||{};T[k]=oud.T&&oud.T[k]||{}});
    try{queue=localStorage.getItem(LC)?JSON.parse(localStorage.getItem(LQ)||'[]'):[]}catch(x){queue=[]}qReindex();
  }
  await Voor.load();geladen=true;
}
function saveStore(){if(!saveT)saveT=setTimeout(()=>{saveNow().catch(()=>{})},0)}
/* Enkel wat veranderde wordt weggeschreven. De belofte faalt als het opslaan mislukt; het blijft dan klaarstaan
   en de app probeert opnieuw. stil: geen melding en geen nieuwe poging (bij het opstarten). */
function saveNow(stil){clearTimeout(saveT);saveT=null;
  if(opslag==='ls'){try{localStorage.setItem(LS,JSON.stringify({S,M,T}));localStorage.setItem(LQ,JSON.stringify(queue));vuil.clear();wachtrijVuil=false;return Promise.resolve()}catch(e){saveMis();return Promise.reject(e)}}
  if(!vuil.size&&!wachtrijVuil)return bezig||Promise.resolve();
  const lijst=[...vuil.values()],docs=lijst.map(([k,id])=>docVan(k,id)),q=queue.slice();vuil.clear();wachtrijVuil=false;
  const p=dbTx(['docs','meta'],'readwrite',t=>{const o=t.objectStore('docs');docs.forEach(d=>o.put(d));t.objectStore('meta').put(q,'queue')})
    .then(()=>{saveFout=0;if(kanaal&&lijst.length)kanaal.postMessage(lijst)},e=>{lijst.forEach(([k,id])=>markeer(k,id));wachtrijVuil=true;
      if(!stil){saveMis();clearTimeout(saveT);saveT=setTimeout(()=>{saveNow().catch(()=>{})},Math.min(60000,3000*2**saveFout++))}throw e});
  const alles=bezig=Promise.all([bezig,p]);alles.catch(()=>{}).then(()=>{if(bezig===alles)bezig=null});return alles}
async function allesBewaard(){await saveNow();if(vuil.size)throw new Error('niet alles is opgeslagen')}
function saveMis(){if(saveFout<2)toast('Opslaan op dit toestel lukte niet. Maak plaats vrij en laat de app open: ik probeer het opnieuw.')}
addEventListener('pagehide',()=>{if(geladen)saveNow().catch(()=>{})});
document.addEventListener('visibilitychange',()=>{if(geladen&&document.visibilityState==='hidden')saveNow().catch(()=>{})});
/* de app staat twee keer open: wijzigingen van het andere venster overnemen */
const kanaal='BroadcastChannel' in window?new BroadcastChannel('mijnvoeding'):null;
if(kanaal)kanaal.onmessage=async e=>{if(e.data==='gewist'){geladen=false;location.reload();return}if(!geladen||opslag!=='idb'||!Array.isArray(e.data))return;
  try{const rij=await Promise.all(e.data.filter(([k])=>S[k]).map(([k,id])=>dbTx(['docs'],'readonly',t=>t.objectStore('docs').get([k,id]))));let n=0;e.data.forEach(([k,id])=>{if(S[k])qAdd(k,id)});
    rij.forEach(d=>{if(d&&(d.m||d.t)>tijdVan(d.kind,d.id)){neemOver(d.kind,d.id,d.data,d.m,d.t);n++}});if(n)onChange()}catch(x){}};
/* kopie van vóór het terugzetten van een back-up */
const LPRE='mijnvoeding:voorimport';
const Voor={er:false,
  async load(){try{const r=localStorage.getItem(LPRE);if(opslag==='ls'){this.er=!!r;return}
    if(r){await metaPut('voorimport',JSON.parse(r));localStorage.removeItem(LPRE)}this.er=!!await dbTx(['meta'],'readonly',t=>t.objectStore('meta').count('voorimport'))}catch(e){}},
  async save(S0){const x={datum:new Date().toISOString(),S:S0};if(opslag==='ls')localStorage.setItem(LPRE,JSON.stringify(x));else await metaPut('voorimport',x);this.er=true},
  async get(){return opslag==='ls'?JSON.parse(localStorage.getItem(LPRE)):metaGet('voorimport')},
  async clear(){this.er=false;if(opslag==='ls')localStorage.removeItem(LPRE);else await metaDel('voorimport')}};
function put(kind,id,data){S[kind][id]=data;M[kind][id]=Math.max(Date.now(),tijdVan(kind,id)+1);delete T[kind][id];markeer(kind,id);qAdd(kind,id);saveStore();onChange(kind);Sync.soon();return true}
function del(kind,id){if(!(id in S[kind]))return true;const t=Math.max(Date.now(),tijdVan(kind,id)+1);delete S[kind][id];T[kind][id]=t;delete M[kind][id];markeer(kind,id);qAdd(kind,id);saveStore();onChange(kind);Sync.soon();return true}

/* ---------- Controle van alles wat van buiten komt (back-up, synchronisatie) ----------
   Een bestand of antwoord van een server kan beschadigd of vervalst zijn. Daarom: enkel bekende soorten, veilige sleutels,
   getallen die echt getallen zijn, en tekst enkel in de velden die de app overal met esc() toont. */
const NIETKEY=new Set(['__proto__','constructor','prototype']);
const TEKST=new Set(['name','brand','amt','t','n','text','note','naam','steps','tools','tips','tags','nm','notice','good','bad','quiz','map','taste']);
const GETAL=new Set(['kcal','p','c','f','vz','g','q','x','ml','at','w']);
const VRIJEKEY=new Set(['map','taste','quiz']);
const isObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const getalOf=(v,anders)=>{const n=typeof v==='number'?v:typeof v==='string'&&/^\s*-?\d+([.,]\d+)?\s*$/.test(v)?+v.replace(',','.'):NaN;return Number.isFinite(n)&&Math.abs(n)<1e14?n:anders};
const kaal=(v,max)=>String(v).slice(0,max||300).replace(/[<>"`]/g,'');
const webURL=v=>{try{const u=new URL(String(v).trim());return /^https?:$/.test(u.protocol)&&!u.username&&!u.password?String(v).trim().slice(0,2000):''}catch(e){return ''}};
const okId=(k,id)=>typeof id==='string'&&id.length>0&&id.length<=200&&!NIETKEY.has(id)&&!/[<>"'`&\\\u0000-\u001f]/.test(id)&&(!/^(days|body|reviews|cycle)$/.test(k)||/^\d{4}-\d\d-\d\d$/.test(id));
function was(v,k,vrij,d,num){
  if(v===null||typeof v==='boolean')return v;
  if(typeof v==='number')return Number.isFinite(v)?v:0;
  if(typeof v==='string')return vrij?v.slice(0,20000):kaal(v);
  if(d>8||typeof v!=='object')return null;
  if(Array.isArray(v))return v.slice(0,5000).map(x=>was(x,k,vrij,d+1,num));
  const o={};Object.keys(v).slice(0,5000).forEach(q=>{if(NIETKEY.has(q)||q.length>500||(!VRIJEKEY.has(k)&&/[<>"`]/.test(q)))return;
    if(num&&GETAL.has(q)&&typeof v[q]==='string'){const n=getalOf(v[q]);if(n!==undefined)o[q]=n;return}
    o[q]=was(v[q],q,TEKST.has(q)||(vrij&&VRIJEKEY.has(k)),d+1,num)});return o}
const VOED=['kcal','p','c','f','vz'],objs=a=>Array.isArray(a)?a.filter(isObj):[],strs=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'||typeof x==='number').map(String):[];
const SLOTOK=['o','l','d','t'];
function wasItem(i){const o={...i,name:String(i.name??'').slice(0,300)||'Zonder naam'};if('amt' in o)o.amt=String(o.amt??'');if('brand' in o)o.brand=String(o.brand??'');VOED.forEach(k=>{o[k]=getalOf(o[k],0)});
  if('slot' in o&&!SLOTOK.includes(o.slot))o.slot='o';if('parts' in o)o.parts=objs(o.parts).map(wasItem);if('u' in o&&o.u!=='g'&&!(Number.isInteger(+o.u)&&+o.u>=0))o.u='g';return o}
/* geeft de veilige versie terug, of null als het onbruikbaar is */
function schoon(kind,id,data){
  if(!KINDS.includes(kind)||!okId(kind,id)||!isObj(data))return null;
  const o=was(data,'',false,0,!/^(settings|reviews|cycle)$/.test(kind));
  if(kind==='days'){o.items=objs(o.items).map(i=>({...wasItem(i),slot:SLOTOK.includes(i.slot)?i.slot:'o'}));if('water' in o)o.water=objs(o.water).map(x=>({...x,ml:getalOf(x.ml,0)})).filter(x=>x.ml>0)}
  else if(kind==='meals'){o.name=String(o.name||'Maaltijd');o.items=objs(o.items).map(wasItem)}
  else if(kind==='products'){
    const vast=CAT.some(c=>c.id===id);if(!vast&&!o.name)o.name='Product';
    if('name' in o)o.name=String(o.name);VOED.forEach(k=>{if(k in o||!vast)o[k]=getalOf(o[k],0)});['brand','code','cat'].forEach(k=>{if(k in o)o[k]=String(o[k]??'')});if('tags' in o)o.tags=strs(o.tags);
    if('por' in o){o.por=objs(o.por).map(x=>({...x,n:String(x.n??'portie'),g:getalOf(x.g,0)})).filter(x=>x.g>0);if(!o.por.length)delete o.por}}
  else if(kind==='recipes'){o.name=String(o.name||'Recept');['tools','steps','tips','tags'].forEach(k=>{if(k in o)o[k]=strs(o[k])});
    o.ing=objs(o.ing).map(i=>({...i,t:String(i.t??i.name??''),name:String(i.name??i.t??''),...('pid' in i?{pid:String(i.pid??'')}:{})}));
    o.url=data.url?webURL(data.url):'';o.img=data.img?webURL(data.img):'';if(!SLOTOK.includes(o.cat))o.cat='d';o.por=Math.max(1,Math.min(100,getalOf(o.por,1)));o.time=getalOf(o.time,'');if('map' in o&&!isObj(o.map))o.map={}}
  else if(kind==='shop'){if(!o.text)return null;o.text=String(o.text);if('q' in o)o.q=Math.max(1,getalOf(o.q,1));['note','src','pid','cat'].forEach(k=>{if(k in o)o[k]=String(o[k]??'')});if(typeof data.src==='string'&&!/[<>]/.test(data.src))o.src=data.src.slice(0,300)}
  else if(kind==='reviews'){if(!isObj(o.avg)||!isObj(o.goal)||o.mon!==id)return null;['n','ph','wh'].forEach(k=>{o[k]=getalOf(o[k],0)});['notice','good','bad'].forEach(k=>{o[k]=strs(o[k]);if(k+'W' in o)o[k+'W']=strs(o[k+'W'])});o.kcalDays=(Array.isArray(o.kcalDays)?o.kcalDays:[]).slice(0,7).map(x=>getalOf(x,0));o.body=objs(o.body)}
  else if(kind==='body')Object.keys(o).forEach(k=>{const n=getalOf(o[k]);if(n===undefined)delete o[k];else o[k]=n});
  else if(kind==='settings'&&id==='main'&&typeof DEF!=='undefined'){if('recur' in o)o.recur=objs(o.recur);Object.keys(DEF).forEach(k=>{if(!(k in o)||DEF[k]==null)return;const soort=v=>Array.isArray(v)?'lijst':typeof v;
    if(typeof DEF[k]==='number'){const n=getalOf(o[k]);if(n===undefined)delete o[k];else o[k]=n}else if(o[k]!=null&&soort(DEF[k])!==soort(o[k]))delete o[k]})}
  vormVast(kind,o);return o}
/* een score is 1 tot 5, per halve ster */
const sterOk=v=>{const n=getalOf(v);return n>=1&&n<=5?Math.round(n*2)/2:0};
const TROK=['kracht','wandelen','lopen','fietsen','zwemmen','groep','yoga','ander'];
/* lijsten blijven lijsten, keuzes blijven bekende keuzes: anders loopt een scherm vast */
function vormVast(kind,o){
  const lijst=(x,...ks)=>ks.forEach(k=>{if(k in x)x[k]=strs(x[k])}),groep=(x,...ks)=>ks.forEach(k=>{if(k in x&&!isObj(x[k]))delete x[k]}),tekst=(x,...ks)=>ks.forEach(k=>{if(k in x&&typeof x[k]!=='string')delete x[k]}),keuze=(x,k,l)=>{if(k in x&&!l.includes(x[k]))delete x[k]};
  if(kind==='days'){lijst(o,'recDone');keuze(o,'dt',['train','rest']);keuze(o,'tt',['o','m','a']);
    if('ex' in o){const n=getalOf(o.ex);if(n>0&&n<=1500)o.ex=Math.round(n);else delete o.ex}
    if('exm' in o){const m=Array.isArray(o.exm)?o.exm.map(x=>getalOf(x)):[];if(o.ex&&m.length===3&&m.every(x=>x>=0&&x<=100)&&Math.abs(m[0]+m[1]+m[2]-100)<1)o.exm=m;else delete o.exm}
    if('tr' in o){o.tr=objs(o.tr).filter(x=>typeof x.id==='string'&&getalOf(x.min)>=1&&getalOf(x.min)<=900).map(x=>{const y={...x,type:TROK.includes(x.type)?x.type:'ander',min:Math.round(getalOf(x.min)),int:[1,2,3].includes(+x.int)?+x.int:2};if('kcal' in y){const n=getalOf(y.kcal);if(n>=1&&n<=5000)y.kcal=Math.round(n);else delete y.kcal}tekst(y,'naam','note');return y});if(!o.tr.length)delete o.tr}}
  if(kind==='products'&&'un' in o&&!(Array.isArray(o.un)&&o.un.length===2&&o.un.every(x=>typeof x==='string')))delete o.un;
  if(kind==='recipes'&&'stars' in o){const n=sterOk(o.stars);if(n)o.stars=n;else{delete o.stars;delete o.starsAt}}
  if(kind==='shop')tekst(o,'pl');
  if(kind!=='settings')return;
  lijst(o,'fav');groep(o,'maatje','wch','taste','quiz','cyc','train','stars');if(o.stars)Object.keys(o.stars).forEach(k=>{const n=sterOk(o.stars[k]);if(n)o.stars[k]=n;else delete o.stars[k]});tekst(o,'shopWeek');
  if('recur' in o)o.recur=objs(o.recur).filter(x=>isObj(x.item)&&['all','wk'].includes(x.days)).map(x=>({...x,item:wasItem(x.item)}));
  if(o.quiz)lijst(o.quiz,'niet','meer','moeilijk');
  if(o.train){if('days' in o.train&&!Array.isArray(o.train.days))delete o.train.days;keuze(o.train,'tt',['o','m','a']);if('van' in o.train&&!/^\d{4}-\d\d-\d\d$/.test(o.train.van))delete o.train.van;groep(o.train,'oud');if(o.train.oud&&!Array.isArray(o.train.oud.days))delete o.train.oud}
  if(o.cyc)['len','plen'].forEach(k=>{if(k in o.cyc&&!(getalOf(o.cyc[k])>0))delete o.cyc[k]});
  const m=o.maatje;if(m){lijst(m,'own','msSeen');groep(m,'col','on','look','ras');tekst(m,'petName','doel');if(m.ras)tekst(m.ras,...Object.keys(m.ras));if(m.on){lijst(m.on,'acc','room','pacc');tekst(m.on,'out','pet')}if(m.look)tekst(m.look,'skin','hair','style','muur','vloer','gordijn','behang')}}
/* beschadigde opslag: in het geheugen enkel houden wat klopt; op het toestel wordt niets gewist */
function enkelWatKlopt(){KINDS.forEach(k=>Object.keys(S[k]).forEach(id=>{const d=schoon(k,id,S[k][id]);if(d)S[k][id]=d;else delete S[k][id]}))}

/* ---------- Synchronisatie met Supabase (optioneel) ---------- */
/* de geheime sleutel van een project mag nooit in een app: die negeert alle toegangsregels */
function sleutelFout(k){k=String(k||'').trim();if(/^sb_secret_/i.test(k))return 'geheim';if(/^sb_publishable_[\w-]{10,}$/.test(k))return '';
  if(/^eyJ[\w-]+\.[\w-]+\.[\w-]+$/.test(k))try{return JSON.parse(atob(k.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).role==='anon'?'':'geheim'}catch(e){}return 'vorm'}
const projectURL=u=>{try{const x=new URL(String(u).trim());return x.protocol==='https:'&&!x.username&&!x.password?x.origin:''}catch(e){return ''}};
const LEIG='mijnvoeding:eigenaar';   // van welk account zijn de gegevens op dit toestel
const SQL=`-- Mijn voeding: opslag voor synchronisatie.
-- Plak alles in Supabase bij SQL Editor en klik op Run. Opnieuw uitvoeren mag altijd: je gegevens blijven staan.

-- 1. De tabel: elk onderdeel van de app is één rij van één gebruiker.
create table if not exists public.docs (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null,
  id text not null,
  data jsonb,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);

-- 2. Volgnummer van de server. Zo mist een toestel nooit iets, ook niet als een ander toestel lang offline was.
create sequence if not exists public.docs_seq as bigint;
alter table public.docs add column if not exists seq bigint not null default nextval('public.docs_seq');
alter table public.docs alter column seq drop default;
create unique index if not exists docs_user_seq on public.docs (user_id, seq);
drop index if exists public.docs_user_updated;

-- 3. De nieuwste wijziging wint: een oudere versie overschrijft nooit een nieuwere.
create or replace function public.docs_bewaak() returns trigger language plpgsql set search_path = '' as $$
begin
  -- Eén toestel tegelijk per gebruiker, zodat volgnummers altijd in de juiste volgorde zichtbaar worden.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.user_id::text, 0));
  if tg_op = 'UPDATE' and new.updated_at < old.updated_at then
    return null;
  end if;
  new.seq := pg_catalog.nextval('public.docs_seq');
  return new;
end $$;
revoke all on function public.docs_bewaak() from public, anon, authenticated;
drop trigger if exists docs_bewaak on public.docs;
create trigger docs_bewaak before insert or update on public.docs for each row execute function public.docs_bewaak();

-- 4. Slot op de tabel (Row Level Security): zonder regel hieronder kan niemand iets lezen of wijzigen.
alter table public.docs enable row level security;
alter table public.docs force row level security;

-- Oude regels weg, zodat er geen te ruime regel kan achterblijven.
do $$ declare r record; begin
  for r in select policyname from pg_policies where schemaname = 'public' and tablename = 'docs' loop
    execute format('drop policy %I on public.docs', r.policyname);
  end loop;
end $$;

-- Wie niet ingelogd is, mag niets. Wie ingelogd is: lezen, toevoegen en wijzigen. Echt verwijderen doet de app nooit.
revoke all on public.docs from public, anon, authenticated;
revoke all on sequence public.docs_seq from public, anon, authenticated;
grant select, insert, update on public.docs to authenticated;
grant usage on sequence public.docs_seq to authenticated;

-- Je ziet en wijzigt enkel je eigen rijen.
create policy "eigen data lezen" on public.docs for select to authenticated using ((select auth.uid()) = user_id);
create policy "eigen data toevoegen" on public.docs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "eigen data wijzigen" on public.docs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- 5. Enkel wat de app kent, en niets dat onredelijk groot is.
alter table public.docs drop constraint if exists docs_geldig;
alter table public.docs add constraint docs_geldig check (
  kind in ('days','products','meals','fridge','settings','shop','body','reviews','cycle','recipes')
  and length(id) between 1 and 200
  and (data is null or (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 1000000))
) not valid;

-- 6. Controle: hieronder verschijnt of alles goed staat.
select case when c.relrowsecurity and c.relforcerowsecurity
    and (select count(*) from pg_policies where schemaname = 'public' and tablename = 'docs') = 3
    and not has_table_privilege('anon', 'public.docs', 'select, insert, update, delete')
    and exists (select 1 from pg_trigger where tgrelid = c.oid and tgname = 'docs_bewaak' and tgenabled <> 'D')
  then 'Klaar. Alles staat goed en je gegevens zijn afgeschermd.'
  else 'Er ging iets mis. Voer de code nog eens helemaal uit.' end as resultaat
from pg_class c where c.oid = 'public.docs'::regclass;`;

/* wat de app zelf invulde (voorbeeldrecepten, weekinstelling) telt als oud: alles wat online staat, gaat voor */
function automatischIsOud(){
  const o=S.settings.main,m=o&&o.maatje;if(o&&Object.keys(o).every(k=>k==='recSeed'||k==='shopWeek'||(k==='maatje'&&isObj(m)&&Object.keys(m).every(x=>x==='msSeen')))){M.settings.main=1;markeer('settings','main')}
  /* een voorbeeldrecept dat je nooit aanpaste: opgeslagen op het moment dat het gemaakt werd */
  Object.keys(S.recipes).forEach(id=>{const r=S.recipes[id];if(r.ex&&Math.abs(M.recipes[id]-r.at)<10000){M.recipes[id]=1;markeer('recipes',id)}})}

const Sync={
  cfg:null,sb:null,user:null,ander:false,busy:false,last:null,err:'',t:null,
  load(){try{this.cfg=JSON.parse(localStorage.getItem(LC)||'null')}catch(e){this.cfg=null}},
  save(){try{localStorage.setItem(LC,JSON.stringify(this.cfg))}catch(e){}},
  async lib(){if(window.supabase)return window.supabase;await loadScript('vendor/supabase.js');return window.supabase},
  /* gegevens van een ander account op dit toestel: eerst vragen, nooit vanzelf mengen */
  wie(){return this.user&&this.cfg?this.cfg.url+'|'+this.user.id:''},
  kijkEigenaar(){let e=null;try{e=localStorage.getItem(LEIG)}catch(x){}const w=this.wie();this.ander=!!(w&&e&&e!==w);if(w&&!e)this.neemEigenaar();return !this.ander},
  neemEigenaar(){try{localStorage.setItem(LEIG,this.wie())}catch(x){}this.ander=false},
  async meenemen(){this.neemEigenaar();this.cfg.seq=null;delete this.cfg.pulled;this.save();this.allesInRij();await this.now()},
  allesInRij(){queue=[];qIdx=new Set();KINDS.forEach(k=>{Object.keys(S[k]).concat(Object.keys(T[k])).forEach(id=>qAdd(k,id))});wachtrijVuil=true},
  async init(){
    this.load();if(!this.cfg||!this.cfg.url||!this.cfg.key)return;
    if(sleutelFout(this.cfg.key)==='geheim'){this.forget();toast('Je koppeling gebruikte een geheime sleutel. Die heb ik van dit toestel gewist. Koppel opnieuw met de publieke sleutel en maak in Supabase een nieuwe geheime sleutel.');return}
    if(!projectURL(this.cfg.url)){this.err='De Project URL klopt niet';setStatus();return}
    try{const L=await this.lib();this.sb=L.createClient(this.cfg.url,this.cfg.key,{auth:{persistSession:true,storageKey:'mijnvoeding:auth',detectSessionInUrl:false},global:{fetch:(u,o={})=>fetch(u,o.signal||!AbortSignal.timeout?o:{...o,signal:AbortSignal.timeout(45000)})}});
      /* een link kan je nooit in het account van iemand anders inloggen; tokens in het adres worden gewist */
      if(/access_token=|refresh_token=|[?&]code=/.test(location.hash+location.search))history.replaceState(null,'',location.pathname);
      const {data}=await this.sb.auth.getSession();this.user=data.session?data.session.user:null;
      this.sb.auth.onAuthStateChange((ev,ses)=>{this.user=ses?ses.user:null;this.kijkEigenaar();setStatus();if(this.user)setTimeout(()=>this.now(),0)});
      this.kijkEigenaar();setStatus();if(this.user)this.now();
    }catch(e){this.err='Verbinden lukte niet: '+nlErr(e);setStatus()}
  },
  soon(){if(!this.user)return;clearTimeout(this.t);this.t=setTimeout(()=>this.now(),1500)},
  async now(){
    if(!this.sb||!this.user||this.busy||!this.kijkEigenaar())return;
    const uid=this.user.id;
    if(!navigator.onLine){this.err='Offline: wordt later gesynchroniseerd';setStatus();return}
    this.busy=true;setStatus();
    try{
      /* altijd eerst ophalen, dan pas versturen: zo schrijft een toestel nooit iets ouds over iets nieuws heen.
         cfg.seq = tot waar we de volgnummers van de server al hebben. pulled = van voor v59, dan halen we één keer alles op. */
      if(!this.cfg.seq&&!this.cfg.pulled)automatischIsOud();
      const max=await this.haal(uid),mis=await this.stuur(uid);
      await allesBewaard();this.cfg.seq=max;delete this.cfg.pulled;this.save();this.last=new Date();
      this.err=mis?(mis===1?'1 onderdeel is':mis+' onderdelen zijn')+' te groot om te synchroniseren; de rest is gelijk':'';
    }catch(e){this.err='Synchroniseren mislukt: '+nlErr(e)}
    this.busy=false;setStatus();
    if(queue.length&&!this.err)this.soon();   // wat tijdens het versturen wijzigde
  },
  async stuur(uid){
    // eigen wijzigingen versturen; geeft terug hoeveel onderdelen de databank weigerde
    const seen=new Set(),rows=[],verstuurd=new Map();let mis=0;
    for(const [k,id] of queue){const key=qKey(k,id);if(seen.has(key))continue;seen.add(key);
      const deleted=!(id in S[k]);const t=deleted?(T[k][id]||Date.now()):(M[k][id]||Date.now());
      rows.push({user_id:uid,kind:k,id,data:deleted?null:S[k][id],deleted,updated_at:new Date(t).toISOString(),tijd:tijdVan(k,id)})}
    const weg=L=>this.sb.from('docs').upsert(L.map(({tijd,...r})=>r),{onConflict:'user_id,kind,id'}),klaar=r=>verstuurd.set(qKey(r.kind,r.id),r.tijd);
    for(let i=0;i<rows.length;i+=400){const L=rows.slice(i,i+400),{error}=await weg(L);if(!error){L.forEach(klaar);continue}
      if(error.code!=='23514')throw error;
      /* één onderdeel dat de databank weigert (te groot), mag de rest niet tegenhouden */
      for(const r of L){const {error:e}=await weg([r]);if(!e)klaar(r);else if(e.code==='23514')mis++;else throw e}}
    /* wat intussen opnieuw gewijzigd is, blijft in de rij */
    queue=queue.filter(([k,id])=>verstuurd.get(qKey(k,id))!==tijdVan(k,id));qReindex();wachtrijVuil=true;return mis},
  async haal(uid){
    // wijzigingen van andere toestellen ophalen
    let max=this.cfg.seq||0,changed=false;
    for(;;){
      const {data,error}=await this.sb.from('docs').select('kind,id,data,deleted,updated_at,seq').eq('user_id',uid).gt('seq',max).order('seq').limit(1000);
      if(error)throw error;
      if(!this.user||this.user.id!==uid)throw new Error('session missing');
      if(!data.length)break;
      for(const r of data){if(!KINDS.includes(r.kind)||!okId(r.kind,r.id))continue;const rt=Date.parse(r.updated_at);if(!Number.isFinite(rt))continue;
        const nw=r.deleted?null:schoon(r.kind,r.id,r.data);if(!r.deleted&&!nw)continue;const lt=Math.max(M[r.kind][r.id]||0,T[r.kind][r.id]||0);
        if(rt>lt){if(r.deleted){delete S[r.kind][r.id];delete M[r.kind][r.id];T[r.kind][r.id]=rt}else{S[r.kind][r.id]=nw;M[r.kind][r.id]=rt;delete T[r.kind][r.id]}markeer(r.kind,r.id);changed=true}}
      const n=+data[data.length-1].seq;if(!(n>max))throw new Error('docs.seq');max=n}
    if(changed)onChange();return max},
  async signIn(email,pw){const {error}=await this.sb.auth.signInWithPassword({email,password:pw});if(error)throw error},
  async signUp(email,pw){const {data,error}=await this.sb.auth.signUp({email,password:pw,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;return data},
  async signOut(){try{await this.sb.auth.signOut({scope:'local'})}catch(e){}this.user=null;this.ander=false;setStatus()},
  async connect(url,key){this.cfg={url:projectURL(url),key:key.trim(),seq:null};this.save();
    /* alles wat al op dit toestel staat, gaat mee bij de eerste synchronisatie */
    this.allesInRij();await saveNow().catch(()=>{});this.sb=null;this.user=null;await this.init()},
  forget(){try{localStorage.removeItem('mijnvoeding:auth')}catch(e){}this.ander=false;this.cfg=null;queue=[];qIdx=new Set();wachtrijVuil=true;saveNow().catch(()=>{});try{localStorage.removeItem(LC)}catch(e){}this.sb=null;this.user=null;setStatus()}
};
function setStatus(){
  const el=document.getElementById('status');if(!el)return;
  el.textContent=!Sync.cfg?'Bewaard op dit toestel':Sync.ander?'Ander account: niet gesynchroniseerd':!Sync.user?'Niet ingelogd: alleen op dit toestel':Sync.busy?'Synchroniseren…':Sync.err?Sync.err:'Gesynchroniseerd';
  /* rustig als alles gewoon lokaal staat; enkel tonen als er iets te melden valt */
  el.hidden=!Sync.cfg;
}
addEventListener('online',()=>Sync.now());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')Sync.now()});
setInterval(()=>{if(document.visibilityState==='visible')Sync.now()},60000);

/* Foutmeldingen van Supabase en het netwerk in gewoon Nederlands */
function nlErr(e){const m=String(e&&(e.message||e.error_description||e.msg)||e||'');
  const L=[[/docs.*seq|column \S*seq\S* does not exist/i,'je databank gebruikt nog de vorige code; kopieer de SQL-code hieronder en voer ze opnieuw uit (stap 2)'],[/invalid login credentials/i,'het e-mailadres of wachtwoord klopt niet'],[/email not confirmed/i,'bevestig eerst je e-mailadres via de mail die je kreeg'],
   [/already registered|already been registered|user already exists/i,'er bestaat al een account met dit e-mailadres; kies Inloggen'],[/password should be at least|weak password/i,'kies een langer wachtwoord (minstens 8 tekens)'],
   [/invalid format|invalid email|unable to validate email/i,'dat e-mailadres is niet geldig'],[/rate limit|too many|for security purposes/i,'even te veel pogingen; wacht een minuut en probeer opnieuw'],
   [/jwt expired|refresh token|session.*(expired|missing)/i,'je sessie is verlopen; log opnieuw in'],[/invalid api key|no api key|apikey/i,'de sleutel klopt niet; kijk de publieke sleutel (anon) na'],
   [/relation .*docs.* does not exist|could not find the table|schema cache/i,'de tabel ontbreekt in Supabase; voer de SQL-code uit (stap 2)'],[/row-level security|violates|permission denied/i,'geen toegang; voer de SQL-code opnieuw uit (stap 2)'],
   [/failed to fetch|networkerror|load failed|network request failed|err_internet|timeout|aborted/i,'geen verbinding met internet'],[/laden mislukt/i,'een onderdeel van de app kon niet laden; is er internet?']];
  for(const [re,t] of L)if(re.test(m))return t;return navigator.onLine===false?'geen verbinding met internet':'onbekende fout, probeer het later opnieuw'}
const scripts={};
function loadScript(src){if(scripts[src])return scripts[src];return scripts[src]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>{delete scripts[src];rej(new Error('laden mislukt'))};document.head.appendChild(s)})}
