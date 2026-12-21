/* Opslag: alles staat op dit toestel (localStorage). Optioneel wordt het
   gesynchroniseerd met je eigen Supabase-project, zodat telefoon en computer hetzelfde tonen. */
const KINDS=['days','products','meals','fridge','settings','shop','body','reviews','cycle','recipes'];
const S={},M={},T={};          // S = gegevens, M = laatst gewijzigd (ms), T = verwijderd (ms)
KINDS.forEach(k=>{S[k]={};M[k]={};T[k]={}});
const LS='mijnvoeding:data',LQ='mijnvoeding:queue',LC='mijnvoeding:sync';
let queue=[];
let onChange=()=>{};
function loadStore(){
  try{const x=JSON.parse(localStorage.getItem(LS)||'null');if(x)KINDS.forEach(k=>{S[k]=(x.S&&x.S[k])||{};M[k]=(x.M&&x.M[k])||{};T[k]=(x.T&&x.T[k])||{}})}catch(e){}
  try{queue=JSON.parse(localStorage.getItem(LQ)||'[]')}catch(e){queue=[]}
}
let saveT;
function saveStore(){clearTimeout(saveT);saveT=setTimeout(saveNow,150)}
function saveNow(){try{localStorage.setItem(LS,JSON.stringify({S,M,T}));localStorage.setItem(LQ,JSON.stringify(queue))}catch(e){toast('Opslaan op dit toestel lukte niet: geheugen vol?')}}
addEventListener('pagehide',saveNow);
function put(kind,id,data){S[kind][id]=data;M[kind][id]=Date.now();delete T[kind][id];queue.push([kind,id]);saveStore();onChange();Sync.soon();return true}
function del(kind,id){if(!(id in S[kind]))return true;delete S[kind][id];T[kind][id]=Date.now();delete M[kind][id];queue.push([kind,id]);saveStore();onChange();Sync.soon();return true}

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
    }catch(e){this.err='Verbinden lukte niet';setStatus()}
  },
  soon(){if(!this.user)return;clearTimeout(this.t);this.t=setTimeout(()=>this.now(),1500)},
  async now(){
    if(!this.sb||!this.user||this.busy)return;
    if(!navigator.onLine){this.err='Offline: wordt later gesynchroniseerd';setStatus();return}
    this.busy=true;setStatus();
    try{
      // 1. eigen wijzigingen versturen
      const seen=new Set(),rows=[];
      for(const [k,id] of queue){const key=k+'/'+id;if(seen.has(key))continue;seen.add(key);
        const deleted=!(id in S[k]);const t=deleted?(T[k][id]||Date.now()):(M[k][id]||Date.now());
        rows.push({user_id:this.user.id,kind:k,id,data:deleted?null:S[k][id],deleted,updated_at:new Date(t).toISOString()})}
      const sent=queue.length;
      for(let i=0;i<rows.length;i+=400){const {error}=await this.sb.from('docs').upsert(rows.slice(i,i+400),{onConflict:'user_id,kind,id'});if(error)throw error}
      queue.splice(0,sent);
      // 2. wijzigingen van andere toestellen ophalen
      const since=this.cfg.pulled||'1970-01-01T00:00:00Z';let from=0,max=since,changed=false;
      for(;;){
        const {data,error}=await this.sb.from('docs').select('kind,id,data,deleted,updated_at').gt('updated_at',since).order('updated_at').range(from,from+999);
        if(error)throw error;
        for(const r of data){if(!S[r.kind])continue;const rt=Date.parse(r.updated_at);const lt=Math.max(M[r.kind][r.id]||0,T[r.kind][r.id]||0);
          if(rt>lt){if(r.deleted){delete S[r.kind][r.id];delete M[r.kind][r.id];T[r.kind][r.id]=rt}else{S[r.kind][r.id]=r.data;M[r.kind][r.id]=rt;delete T[r.kind][r.id]}changed=true}
          if(r.updated_at>max)max=r.updated_at}
        if(data.length<1000)break;from+=1000}
      this.cfg.pulled=max;this.save();saveNow();this.err='';this.last=new Date();
      if(changed)onChange();
    }catch(e){this.err='Synchroniseren mislukt: '+(e.message||e)}
    this.busy=false;setStatus();
  },
  async signIn(email,pw){const {error}=await this.sb.auth.signInWithPassword({email,password:pw});if(error)throw error},
  async signUp(email,pw){const {data,error}=await this.sb.auth.signUp({email,password:pw,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;return data},
  async signOut(){await this.sb.auth.signOut();this.user=null;setStatus()},
  async connect(url,key){this.cfg={url:url.trim().replace(/\/$/,''),key:key.trim(),pulled:null};this.save();this.sb=null;this.user=null;await this.init()},
  forget(){this.cfg=null;try{localStorage.removeItem(LC)}catch(e){}this.sb=null;this.user=null;setStatus()}
};
function setStatus(){
  const el=document.getElementById('status');if(!el)return;
  el.textContent=!Sync.cfg?'Bewaard op dit toestel':!Sync.user?'Niet ingelogd: alleen op dit toestel':Sync.busy?'Synchroniseren…':Sync.err?Sync.err:'Gesynchroniseerd';
}
addEventListener('online',()=>Sync.now());
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')Sync.now()});
setInterval(()=>{if(document.visibilityState==='visible')Sync.now()},60000);

const scripts={};
function loadScript(src){if(scripts[src])return scripts[src];return scripts[src]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>{delete scripts[src];rej(new Error('laden mislukt'))};document.head.appendChild(s)})}
