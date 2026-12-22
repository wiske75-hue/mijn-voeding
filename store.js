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
async function loadStore(){
  let verhuisd=0;try{verhuisd=+localStorage.getItem(LM)||0}catch(e){}
  try{
    const [docs,q]=await Promise.all([dbTx(['docs'],'readonly',t=>t.objectStore('docs').getAll()),metaGet('queue')]);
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
if(kanaal)kanaal.onmessage=async e=>{if(!geladen||opslag!=='idb'||!Array.isArray(e.data))return;
  try{const rij=await Promise.all(e.data.filter(([k])=>S[k]).map(([k,id])=>dbTx(['docs'],'readonly',t=>t.objectStore('docs').get([k,id]))));let n=0;e.data.forEach(([k,id])=>{if(S[k])qAdd(k,id)});
    rij.forEach(d=>{if(d&&(d.m||d.t)>tijdVan(d.kind,d.id)){neemOver(d.kind,d.id,d.data,d.m,d.t);n++}});if(n)onChange()}catch(x){}};
/* kopie van vóór het terugzetten van een back-up */
const LPRE='mijnvoeding:voorimport';
const Voor={er:false,
  async load(){try{const r=localStorage.getItem(LPRE);if(opslag==='ls'){this.er=!!r;return}
    if(r){await metaPut('voorimport',JSON.parse(r));localStorage.removeItem(LPRE)}this.er=!!await metaGet('voorimport')}catch(e){}},
  async save(S0){const x={datum:new Date().toISOString(),S:S0};if(opslag==='ls')localStorage.setItem(LPRE,JSON.stringify(x));else await metaPut('voorimport',x);this.er=true},
  async get(){return opslag==='ls'?JSON.parse(localStorage.getItem(LPRE)):metaGet('voorimport')},
  async clear(){this.er=false;if(opslag==='ls')localStorage.removeItem(LPRE);else await metaDel('voorimport')}};
function put(kind,id,data){S[kind][id]=data;M[kind][id]=Math.max(Date.now(),tijdVan(kind,id)+1);delete T[kind][id];markeer(kind,id);qAdd(kind,id);saveStore();onChange();Sync.soon();return true}
function del(kind,id){if(!(id in S[kind]))return true;const t=Math.max(Date.now(),tijdVan(kind,id)+1);delete S[kind][id];T[kind][id]=t;delete M[kind][id];markeer(kind,id);qAdd(kind,id);saveStore();onChange();Sync.soon();return true}

/* ---------- Synchronisatie met Supabase (optioneel) ---------- */
const SQL=`create table if not exists public.docs (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null,
  id text not null,
  data jsonb,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);
alter table public.docs enable row level security;
create policy "eigen data lezen" on public.docs for select using (auth.uid() = user_id);
create policy "eigen data toevoegen" on public.docs for insert with check (auth.uid() = user_id);
create policy "eigen data wijzigen" on public.docs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "eigen data verwijderen" on public.docs for delete using (auth.uid() = user_id);
create index if not exists docs_user_updated on public.docs (user_id, updated_at);`;

const Sync={
  cfg:null,sb:null,user:null,busy:false,last:null,err:'',t:null,
  load(){try{this.cfg=JSON.parse(localStorage.getItem(LC)||'null')}catch(e){this.cfg=null}},
  save(){try{localStorage.setItem(LC,JSON.stringify(this.cfg))}catch(e){}},
  async lib(){if(window.supabase)return window.supabase;await loadScript('vendor/supabase.js');return window.supabase},
  async init(){
    this.load();if(!this.cfg||!this.cfg.url||!this.cfg.key)return;
    try{const L=await this.lib();this.sb=L.createClient(this.cfg.url,this.cfg.key,{auth:{persistSession:true,storageKey:'mijnvoeding:auth',detectSessionInUrl:true}});
      const {data}=await this.sb.auth.getSession();this.user=data.session?data.session.user:null;
      this.sb.auth.onAuthStateChange((ev,ses)=>{this.user=ses?ses.user:null;setStatus();if(this.user)this.now()});
      setStatus();if(this.user)this.now();
    }catch(e){this.err='Verbinden lukte niet: '+nlErr(e);setStatus()}
  },
  soon(){if(!this.user)return;clearTimeout(this.t);this.t=setTimeout(()=>this.now(),1500)},
  async now(){
    if(!this.sb||!this.user||this.busy)return;
    if(!navigator.onLine){this.err='Offline: wordt later gesynchroniseerd';setStatus();return}
    this.busy=true;setStatus();
    try{
      // 1. eigen wijzigingen versturen
      const seen=new Set(),rows=[],verstuurd=new Map();
      for(const [k,id] of queue){const key=k+'/'+id;if(seen.has(key))continue;seen.add(key);
        const deleted=!(id in S[k]);const t=deleted?(T[k][id]||Date.now()):(M[k][id]||Date.now());
        verstuurd.set(key,tijdVan(k,id));rows.push({user_id:this.user.id,kind:k,id,data:deleted?null:S[k][id],deleted,updated_at:new Date(t).toISOString()})}
      for(let i=0;i<rows.length;i+=400){const {error}=await this.sb.from('docs').upsert(rows.slice(i,i+400),{onConflict:'user_id,kind,id'});if(error)throw error}
      /* wat intussen opnieuw gewijzigd is, blijft in de rij */
      queue=queue.filter(([k,id])=>verstuurd.get(qKey(k,id))!==tijdVan(k,id));qReindex();wachtrijVuil=true;
      // 2. wijzigingen van andere toestellen ophalen
      const since=this.cfg.pulled||'1970-01-01T00:00:00Z';let from=0,max=since,changed=false;
      for(;;){
        const {data,error}=await this.sb.from('docs').select('kind,id,data,deleted,updated_at').gt('updated_at',since).order('updated_at').range(from,from+999);
        if(error)throw error;
        for(const r of data){if(!S[r.kind])continue;const rt=Date.parse(r.updated_at);const lt=Math.max(M[r.kind][r.id]||0,T[r.kind][r.id]||0);
          if(rt>lt){if(r.deleted){delete S[r.kind][r.id];delete M[r.kind][r.id];T[r.kind][r.id]=rt}else{S[r.kind][r.id]=r.data;M[r.kind][r.id]=rt;delete T[r.kind][r.id]}markeer(r.kind,r.id);changed=true}
          if(r.updated_at>max)max=r.updated_at}
        if(data.length<1000)break;from+=1000}
      await allesBewaard();this.cfg.pulled=max;this.save();this.err='';this.last=new Date();
      if(changed)onChange();
    }catch(e){this.err='Synchroniseren mislukt: '+nlErr(e)}
    this.busy=false;setStatus();
  },
  async signIn(email,pw){const {error}=await this.sb.auth.signInWithPassword({email,password:pw});if(error)throw error},
  async signUp(email,pw){const {data,error}=await this.sb.auth.signUp({email,password:pw,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;return data},
  async signOut(){await this.sb.auth.signOut();this.user=null;setStatus()},
  async connect(url,key){this.cfg={url:url.trim().replace(/\/$/,''),key:key.trim(),pulled:null};this.save();
    /* alles wat al op dit toestel staat, gaat mee bij de eerste synchronisatie */
    queue=[];qIdx=new Set();KINDS.forEach(k=>{Object.keys(S[k]).concat(Object.keys(T[k])).forEach(id=>qAdd(k,id))});wachtrijVuil=true;await saveNow().catch(()=>{});this.sb=null;this.user=null;await this.init()},
  forget(){this.cfg=null;queue=[];qIdx=new Set();wachtrijVuil=true;saveNow().catch(()=>{});try{localStorage.removeItem(LC)}catch(e){}this.sb=null;this.user=null;setStatus()}
};
function setStatus(){
  const el=document.getElementById('status');if(!el)return;
  el.textContent=!Sync.cfg?'Bewaard op dit toestel':!Sync.user?'Niet ingelogd: alleen op dit toestel':Sync.busy?'Synchroniseren…':Sync.err?Sync.err:'Gesynchroniseerd';
  /* rustig als alles gewoon lokaal staat; enkel tonen als er iets te melden valt */
  el.hidden=!Sync.cfg;
}
addEventListener('online',()=>Sync.now());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')Sync.now()});
setInterval(()=>{if(document.visibilityState==='visible')Sync.now()},60000);

/* Foutmeldingen van Supabase en het netwerk in gewoon Nederlands */
function nlErr(e){const m=String(e&&(e.message||e.error_description||e.msg)||e||'');
  const L=[[/invalid login credentials/i,'het e-mailadres of wachtwoord klopt niet'],[/email not confirmed/i,'bevestig eerst je e-mailadres via de mail die je kreeg'],
   [/already registered|already been registered|user already exists/i,'er bestaat al een account met dit e-mailadres; kies Inloggen'],[/password should be at least|weak password/i,'kies een langer wachtwoord (minstens 8 tekens)'],
   [/invalid format|invalid email|unable to validate email/i,'dat e-mailadres is niet geldig'],[/rate limit|too many|for security purposes/i,'even te veel pogingen; wacht een minuut en probeer opnieuw'],
   [/jwt expired|refresh token|session.*(expired|missing)/i,'je sessie is verlopen; log opnieuw in'],[/invalid api key|no api key|apikey/i,'de sleutel klopt niet; kijk de publieke sleutel (anon) na'],
   [/relation .*docs.* does not exist|could not find the table|schema cache/i,'de tabel ontbreekt in Supabase; voer de SQL-code uit (stap 2)'],[/row-level security|violates|permission denied/i,'geen toegang; voer de SQL-code opnieuw uit (stap 2)'],
   [/failed to fetch|networkerror|load failed|network request failed|err_internet|timeout|aborted/i,'geen verbinding met internet'],[/laden mislukt/i,'een onderdeel van de app kon niet laden; is er internet?']];
  for(const [re,t] of L)if(re.test(m))return t;return navigator.onLine===false?'geen verbinding met internet':'onbekende fout, probeer het later opnieuw'}
const scripts={};
function loadScript(src){if(scripts[src])return scripts[src];return scripts[src]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>{delete scripts[src];rej(new Error('laden mislukt'))};document.head.appendChild(s)})}
