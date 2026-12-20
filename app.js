/* Mijn voeding – schermen en knoppen */
{
/* ---------- Hulpjes ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf0=new Intl.NumberFormat('nl-NL',{maximumFractionDigits:0}),nf1=new Intl.NumberFormat('nl-NL',{maximumFractionDigits:1});
const n0=x=>nf0.format(Math.round(x||0)),n1=x=>nf1.format(x||0);
const num=v=>+String(v??'').replace(',','.')||0;
const r1=x=>Math.round((+x||0)*10)/10;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pk=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(k,n)=>{const d=pk(k);d.setDate(d.getDate()+n);return key(d)};
const today=()=>key(new Date());
const monday=k=>{const d=pk(k);d.setDate(d.getDate()-(d.getDay()+6)%7);return key(d)};
const nice=k=>{const d=pk(k);return DAYS[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]};
const I={
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
 r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
 scan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 8v8M10 8v8M13 8v8M17 8v8"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>'
};
const nItems=n=>n+(n===1?' item':' items');
const ck=on=>'<span class="ck'+(on?' on':'')+'">'+I.ok+'</span>';

/* ---------- Gegevens ---------- */
const goals=()=>{const g={...DEF,...(S.settings.main||{})};g.p=g.kcal*g.pp/100/4;g.c=g.kcal*g.pc/100/4;g.f=g.kcal*g.pf/100/9;return g};
const fixP=p=>{const por=(p.por&&p.por.length?p.por:[{n:'100 g',g:100}]);return {brand:'',...p,vz:+p.vz||0,por}};
const prod=id=>{const c=CAT.find(p=>p.id===id),o=S.products[id];if(c)return o?fixP({...c,...o,id,cat:true,edited:true}):c;return o?fixP({...o,id}):null};
const prods=()=>[...CAT.map(c=>prod(c.id)),...Object.keys(S.products).filter(id=>!CAT.some(c=>c.id===id)).map(prod)];
const dayItems=k=>(S.days[k]&&S.days[k].items)||[];
const tot=items=>items.reduce((a,i)=>({kcal:a.kcal+(+i.kcal||0),p:a.p+(+i.p||0),c:a.c+(+i.c||0),f:a.f+(+i.f||0),vz:a.vz+(+i.vz||0)}),{kcal:0,p:0,c:0,f:0,vz:0});
const forG=(p,g)=>({kcal:p.kcal*g/100,p:p.p*g/100,c:p.c*g/100,f:p.f*g/100,vz:(+p.vz||0)*g/100});
const macLine=m=>'E '+n0(m.p)+' · K '+n0(m.c)+' · V '+n0(m.f)+' · Vz '+n0(m.vz||0);
const pvHTML=m=>'<span><b>'+n0(m.kcal)+'</b>kcal</span><span><b>'+n1(m.p)+' g</b>eiwit</span><span><b>'+n1(m.c)+' g</b>koolh.</span><span><b>'+n1(m.f)+' g</b>vet</span><span><b>'+n1(m.vz||0)+' g</b>vezels</span>';
const brandOf=p=>p.brand?p.brand:(p.cat?'Algemeen':'');
function setDay(k,items){const cur=S.days[k]||{};if(!items.length&&!cur.water)return del('days',k);return put('days',k,{...cur,items})}
function setWater(k,n){const cur=S.days[k]||{items:[]};n=Math.max(0,n);if(!n&&!(cur.items||[]).length)return del('days',k);return put('days',k,{...cur,items:cur.items||[],water:n})}

/* recent en vaak gebruikt, met de laatst gebruikte hoeveelheid */
function usage(){
  const rec=[],seen=new Set(),cnt={},last={};
  Object.keys(S.days).sort().reverse().forEach(d=>{const its=dayItems(d);for(let i=its.length-1;i>=0;i--){const e=its[i];
    const k=e.pid?'p:'+e.pid:e.mid&&S.meals[e.mid]?'m:'+e.mid:null;if(!k)continue;
    cnt[k]=(cnt[k]||0)+1;if(!last[k])last[k]=e;if(!seen.has(k)){seen.add(k);rec.push(k)}}});
  const freq=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);
  return {rec:rec.filter(k=>k[0]==='m'||prod(k.slice(2))).slice(0,30),freq:freq.filter(k=>k[0]==='m'||prod(k.slice(2))).slice(0,30),cnt,last};
}

/* ---------- Toestand ---------- */
function defSlot(){const h=new Date().getHours();return h<10?'o':h<14?'l':h<17?'t':h<21?'d':'t'}
const st={tab:'dag',date:today(),week:monday(today()),kseg:'koelkast',mseg:'maaltijden',ks:defSlot(),measure:'w',sel:null};

/* ---------- Melding ---------- */
let tt;
function toast(msg,label,fn){$('#toastMsg').textContent=msg;const b=$('#toastBtn');b.textContent=label||'';b.classList.toggle('hid',!label);b.onclick=()=>{fn&&fn();hideT()};$('#toast').classList.remove('hid');clearTimeout(tt);tt=setTimeout(hideT,5000)}
function hideT(){$('#toast').classList.add('hid')}
window.toast=toast;

/* ---------- Venster ---------- */
const dlg=$('#dlg');let onClose=null;
function sheet(title,html,sub){
  if(onClose){const f=onClose;onClose=null;f()}
  $('#sh').onclick=null;
  $('#sh').innerHTML='<div class="sh-h"><h3>'+esc(title)+(sub?'<small>'+esc(sub)+'</small>':'')+'</h3><button class="icon-btn" data-close aria-label="Sluiten">'+I.x+'</button></div>'+html;
  if(!dlg.open)dlg.showModal();$('#sh').scrollTop=0;
}
function closeSheet(){if(dlg.open)dlg.close()}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))closeSheet()});
dlg.addEventListener('close',()=>{if(onClose){const f=onClose;onClose=null;f()}});
const slotSel=(id,v)=>'<select id="'+id+'">'+SLOTS.map(([s,n])=>'<option value="'+s+'"'+(s===v?' selected':'')+'>'+n+'</option>').join('')+'</select>';

/* ---------- Render ---------- */
let rT;
function render(){
  document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.toggle('sel',b.dataset.tab===st.tab));
  const v=$('#view');
  v.innerHTML=st.tab==='dag'?viewDay():st.tab==='week'?viewWeek():st.tab==='lichaam'?viewBody():st.tab==='koelkast'?viewFridge():viewMore();
  if(st.tab==='lichaam')drawChart();
  if(st.tab==='meer')bindMore();
  selbar();
}
onChange=()=>{clearTimeout(rT);rT=setTimeout(render,30)};

/* ---------- DAG ---------- */
function viewDay(){
  const g=goals(),k=st.date,items=dayItems(k),t=tot(items),td=today();
  const rem=g.kcal-t.kcal,pct=Math.min(100,t.kcal/g.kcal*100),over=rem<0,mon=monday(k);
  let strip='';
  for(let i=0;i<7;i++){const d=addD(mon,i),dt=tot(dayItems(d)),w=Math.min(100,dt.kcal/g.kcal*100);
    strip+='<button data-date="'+d+'" class="'+(d===k?'sel ':'')+(d===td?'today':'')+'" aria-label="'+nice(d)+'"><span>'+DAYS[pk(d).getDay()]+'</span><b>'+pk(d).getDate()+'</b><i><em class="'+(dt.kcal>g.kcal?'over':'')+'" style="width:'+w+'%"></em></i></button>'}
  let eat=0,plan=0;for(let i=0;i<7;i++){const d=addD(mon,i),c=tot(dayItems(d)).kcal;if(d<=td)eat+=c;else plan+=c}
  const wb=g.kcal*7,wo=eat+plan>wb,isFut=k>td;
  const label=k===td?'Vandaag':k===addD(td,1)?'Morgen':k===addD(td,-1)?'Gisteren':DAYL[pk(k).getDay()];
  const mac=[['Eiwit','p','#7fb2ff'],['Koolhydraten','c','#f3c64d'],['Vet','f','#f49ac3'],['Vezels','vz','#c9e86f']].map(([n,x,col])=>
    '<div class="mrow"><span>'+n+'</span><div class="bar"><i style="width:'+Math.min(100,t[x]/g[x]*100)+'%;background:'+col+'"></i></div><span class="v">'+n0(t[x])+' / '+n0(g[x])+' g</span></div>').join('');
  const selOn=st.sel&&st.sel.date===k;
  const slots=SLOTS.map(([s,name])=>{
    const its=items.filter(i=>i.slot===s),sm=tot(its);
    return '<section class="slot"><div class="slot-h"><div style="flex:1"><h3>'+name+(its.length?' <span class="k">· '+n0(sm.kcal)+' kcal</span>':'')+'</h3>'+(its.length?'<div class="slot-m">'+macLine(sm)+' g</div>':'')+'</div>'+
    (its.length&&!selOn?'<button class="icon-btn" data-copyslot="'+s+'" aria-label="'+name+' kopiëren">'+I.copy+'</button>':'')+
    (!selOn?'<button class="add" data-add="'+s+'" aria-label="'+name+' toevoegen">'+I.plus+'Toevoegen</button>':'<button class="fr" data-selslot="'+s+'">Alles</button>')+'</div>'+
    (its.length?'<ul class="items">'+its.map(i=>{const on=selOn&&st.sel.ids.has(i.id);return '<li class="'+(on?'on':'')+'">'+(selOn?'<button class="ckb" data-tsel="'+esc(i.id)+'" aria-label="Selecteer '+esc(i.name)+'">'+ck(on)+'</button>':'')+'<button class="e" data-entry="'+esc(i.id)+'"><span class="n">'+esc(i.name)+'</span><span class="kc">'+n0(i.kcal)+'</span>'+(i.brand?'<span class="b">'+esc(i.brand)+'</span>':'')+'<span class="a">'+esc(i.amt||'')+' · '+macLine(i)+'</span></button></li>'}).join('')+'</ul>':'<div class="empty-slot">Nog niets'+(isFut?' gepland':' toegevoegd')+'.</div>')+'</section>'}).join('');
  const wat=(S.days[k]&&S.days[k].water)||0;
  const glasses=Array.from({length:Math.max(g.water,wat)},(_,i)=>'<i class="'+(i<wat?'f':'')+'"></i>').join('');
  return '<section class="hero"><div class="wrap">'+
   '<div class="datebar"><button class="icon-btn" data-nav="-1" aria-label="Vorige dag">'+I.l+'</button><h2>'+label+(isFut?'<span class="tag">Gepland</span>':'')+'<small>'+DAYL[pk(k).getDay()]+' '+pk(k).getDate()+' '+MONL[pk(k).getMonth()]+' '+pk(k).getFullYear()+'</small></h2>'+(k!==td?'<button class="chip-on" data-today>Vandaag</button>':'')+'<button class="icon-btn" data-nav="1" aria-label="Volgende dag">'+I.r+'</button></div>'+
   '<div class="strip">'+strip+'</div>'+
   '<div class="sum"><div class="ring'+(over?' over':'')+'" style="--v:'+pct+'"><div><strong>'+n0(Math.abs(rem))+'</strong><span>kcal '+(over?'te veel':'over')+'</span></div></div>'+
   '<div class="macros"><div class="mrow"><span>Calorieën</span><div class="bar"><i style="width:'+pct+'%;background:'+(over?'var(--acc)':'#9ff0c4')+'"></i></div><span class="v">'+n0(t.kcal)+' / '+n0(g.kcal)+'</span></div>'+mac+'</div></div>'+
   '<div class="budget"><div class="row"><span>Weekbudget (ma–zo)</span><b>'+n0(eat+plan)+' / '+n0(wb)+' kcal</b></div>'+
   '<div class="bbar'+(wo?' over':'')+'"><i class="eat" style="width:'+Math.min(100,eat/wb*100)+'%"></i><i class="plan" style="width:'+Math.max(0,Math.min(100-eat/wb*100,plan/wb*100))+'%"></i></div>'+
   '<div class="legend">'+(wo?'Je zit '+n0(eat+plan-wb)+' kcal boven je weekbudget.':'Nog '+n0(wb-eat-plan)+' kcal te besteden deze week.')+(plan?' Gestreept = gepland.':'')+'</div></div>'+
  '</div></section>'+
  '<main class="wrap">'+slots+
  '<div class="water"><b style="min-width:4.5em">Water</b><div class="gl" aria-label="'+wat+' glazen">'+glasses+'</div><span class="note">'+wat+' / '+g.water+' glazen</span><button class="round" data-water="-1" aria-label="Glas eraf">−</button><button class="round" data-water="1" aria-label="Glas erbij">+</button></div>'+
  '<div class="actions">'+(items.length?(selOn?'':'<button class="btn" data-selstart>Selecteren</button>')+'<button class="btn" data-copy>Dag kopiëren naar…</button>':'')+'<button class="btn" data-copyfrom>Kopieer van andere dag</button></div></main>';
}

/* ---------- Meerdere items selecteren op een dag ---------- */
function selbar(){
  const on=st.tab==='dag'&&st.sel&&st.sel.date===st.date;
  $('#selbar').classList.toggle('hid',!on);document.body.classList.toggle('selecting',!!on);
  if(!on)return;const n=st.sel.ids.size;
  $('#selCount').textContent=n+(n===1?' item geselecteerd':' items geselecteerd')+(n?' · '+n0(tot(selItems()).kcal)+' kcal':'');
  ['#selCopy','#selMove','#selMeal','#selDel'].forEach(s=>$(s).disabled=!n);
}
const selItems=()=>dayItems(st.sel.date).filter(i=>st.sel.ids.has(i.id));
$('#selCancel').onclick=()=>{st.sel=null;render()};
$('#selCopy').onclick=()=>openCopyTo(selItems(),selItems().length+' items',false);
$('#selMove').onclick=()=>openCopyTo(selItems(),selItems().length+' items',true);
$('#selDel').onclick=()=>{const date=st.sel.date,old=dayItems(date);const n=st.sel.ids.size;setDay(date,old.filter(i=>!st.sel.ids.has(i.id)));st.sel=null;render();toast(nItems(n)+' verwijderd','Ongedaan maken',()=>setDay(date,old))};
$('#selMeal').onclick=()=>{const its=selItems().flatMap(i=>i.parts?i.parts:[{name:i.name,brand:i.brand||'',pid:i.pid,g:i.g,amt:i.amt,kcal:i.kcal,p:i.p,c:i.c,f:i.f,vz:i.vz||0}]);mealDraft={id:null,name:'',items:its};drawMealForm()};

/* ---------- Toevoegen: recent, vaak, maaltijden, zoeken, meerdere tegelijk ---------- */
let addCtx=null;
function openAdd(slot){
  addCtx={slot,date:st.date,tab:usage().rec.length?'recent':'alles',q:'',sel:new Map(),online:null,onlineQ:''};
  sheet('Toevoegen aan '+SLOTS.find(s=>s[0]===slot)[1].toLowerCase(),
   '<div style="display:flex;gap:8px"><input type="search" id="q" placeholder="Zoek product, merk of maaltijd" autocomplete="off" aria-label="Zoeken"><button class="btn acc" id="btnScan" aria-label="Barcode scannen">'+I.scan+'Scan</button></div>'+
   '<div class="seg" id="addtabs" style="margin:10px 0 0"></div><ul class="res" id="res"></ul>'+
   '<div class="actions"><button class="btn" id="btnNewP">'+I.plus+'Nieuw product</button><button class="btn" id="btnQuick">Snel calorieën invullen</button></div>'+
   '<div class="sticky-add hid" id="addbar"><span id="addcount" style="flex:1;font-weight:600"></span><button class="btn pri" id="addgo">Verder</button></div>',nice(st.date));
  fillRes();
  $('#q').addEventListener('input',e=>{addCtx.q=e.target.value;fillRes()});
  $('#btnScan').onclick=openScan;
  $('#btnNewP').onclick=()=>openProductForm(null,true);
  $('#btnQuick').onclick=openQuick;
  $('#addgo').onclick=openReview;
}
function rowHTML(k,extra){
  const on=addCtx.sel.has(k);
  if(k[0]==='m'){const m=S.meals[k.slice(2)];if(!m)return '';const t=tot(m.items);
    return '<li><button class="ckb" data-asel="'+esc(k)+'" aria-label="Selecteer '+esc(m.name)+'">'+ck(on)+'</button><button class="r" data-apick="'+esc(k)+'"><span class="nm">'+esc(m.name)+'</span><span class="kc">'+n0(t.kcal)+' kcal</span><small>Maaltijd · '+m.items.length+' producten'+(extra||'')+'</small></button></li>'}
  const p=prod(k.slice(2));if(!p)return '';
  return '<li><button class="ckb" data-asel="'+esc(k)+'" aria-label="Selecteer '+esc(p.name)+'">'+ck(on)+'</button><button class="r" data-apick="'+esc(k)+'"><span class="nm">'+esc(p.name)+'</span><span class="kc">'+n0(p.kcal*p.por[0].g/100)+' kcal</span>'+(brandOf(p)?'<small>'+esc(brandOf(p))+'</small>':'')+'<small>'+esc(p.por[0].n)+' ('+n0(p.por[0].g)+' g)'+(S.fridge[p.id]?' · in je koelkast':'')+(extra||'')+'</small></button></li>';
}
function fillRes(){
  const q=addCtx.q.trim().toLowerCase(),u=usage();
  const tabs=[['recent','Recent'],['vaak','Vaak gebruikt'],['maaltijden','Mijn maaltijden'],['alles','Alles']];
  $('#addtabs').innerHTML=q?'':tabs.map(([v,n])=>'<button data-atab="'+v+'" class="'+(addCtx.tab===v?'sel':'')+'">'+n+'</button>').join('');
  let h='';
  if(q){
    const ms=Object.keys(S.meals).filter(id=>S.meals[id].name.toLowerCase().includes(q)).map(id=>'m:'+id);
    const ps=prods().filter(p=>(p.name+' '+(p.brand||'')).toLowerCase().includes(q)||(p.code&&p.code.includes(q)));
    ps.sort((a,b)=>(u.cnt['p:'+b.id]||0)-(u.cnt['p:'+a.id]||0)||a.name.localeCompare(b.name));
    if(ms.length)h+='<li class="grp">Mijn maaltijden</li>'+ms.map(k=>rowHTML(k)).join('');
    if(ps.length)h+='<li class="grp">Producten</li>'+ps.map(p=>rowHTML('p:'+p.id)).join('');
    if(!ms.length&&!ps.length)h+='<li class="grp">Niets gevonden in je eigen lijst.</li>';
    if(q.length>=3){
      if(addCtx.online&&addCtx.onlineQ===q){h+='<li class="grp">Online gevonden (Open Food Facts)</li>'+(addCtx.online.length?addCtx.online.map((p,i)=>'<li><button class="ckb" data-osel="'+i+'" aria-label="Selecteer '+esc(p.name)+'">'+ck(false)+'</button><button class="r" data-opick="'+i+'"><span class="nm">'+esc(p.name)+'</span><span class="kc">'+n0(p.kcal)+' kcal/100 g</span>'+(p.brand?'<small>'+esc(p.brand)+'</small>':'')+'<small>E '+n1(p.p)+' · K '+n1(p.c)+' · V '+n1(p.f)+' per 100 g</small></button></li>').join(''):'<li class="grp">Geen resultaten online.</li>')}
      else h+='<li style="border:0"><button class="btn" id="online" style="margin-top:10px">Zoek online: “'+esc(addCtx.q.trim())+'”</button></li>';
    }
  }else if(addCtx.tab==='recent'){h=u.rec.length?u.rec.map(k=>rowHTML(k)).join(''):'<li class="grp">Wat je toevoegt, verschijnt hier.</li>'}
  else if(addCtx.tab==='vaak'){h=u.freq.length?u.freq.map(k=>rowHTML(k,' · '+u.cnt[k]+'×')).join(''):'<li class="grp">Je meest gebruikte producten verschijnen hier.</li>'}
  else if(addCtx.tab==='maaltijden'){const ks=Object.keys(S.meals).sort((a,b)=>S.meals[a].name.localeCompare(S.meals[b].name));h=ks.length?ks.map(id=>rowHTML('m:'+id)).join(''):'<li class="grp">Nog geen eigen maaltijden. Maak er een via Meer → Mijn maaltijden, of selecteer items op een dag en kies "Als maaltijd".</li>'}
  else{h=prods().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>rowHTML('p:'+p.id)).join('')}
  $('#res').innerHTML=h;
  const ob=$('#online');if(ob)ob.onclick=searchOnline;
  const n=addCtx.sel.size;$('#addbar').classList.toggle('hid',!n);$('#addcount').textContent=n+(n===1?' gekozen':' gekozen');
}
async function searchOnline(){
  const q=addCtx.q.trim();$('#online').textContent='Zoeken…';$('#online').disabled=true;
  try{const r=await fetch('https://world.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&page_size=25&fields=code,product_name,product_name_nl,brands,nutriments,serving_quantity');
    const j=await r.json();addCtx.online=(j.products||[]).map(p=>offToProd(p,p.code)).filter(Boolean);addCtx.onlineQ=q.toLowerCase();fillRes()}
  catch(e){toast('Online zoeken lukte niet. Heb je internet?');const ob=$('#online');if(ob){ob.disabled=false;ob.textContent='Opnieuw proberen'}}
}
function offToProd(p,code){
  if(!p)return null;const n=p.nutriments||{};let kcal=n['energy-kcal_100g'];
  if(kcal==null&&n.energy_100g!=null)kcal=n.energy_100g/4.184;if(kcal==null)return null;
  const name=(p.product_name_nl||p.product_name||'').trim();if(!name)return null;
  const sq=+p.serving_quantity;
  const por=sq>0&&sq<2000?[{n:'1 portie',g:sq},{n:'100 g',g:100}]:[{n:'100 g',g:100}];
  return {name,brand:String(p.brands||'').split(',')[0].trim(),kcal:r1(kcal),p:r1(n.proteins_100g),c:r1(n.carbohydrates_100g),f:r1(n.fat_100g),vz:r1(n.fiber_100g),por,code:String(code||''),src:'off'};
}
function saveOff(p){const id=p.code?'off'+p.code:'u'+uid();if(!S.products[id])put('products',id,p);return id}
function lastAmount(pid){const u=usage().last['p:'+pid];return u&&u.u!=null?{u:u.u,q:u.q}:u&&u.g?{u:'g',q:u.g}:null}

/* overzicht van meerdere gekozen items */
function openReview(){
  const sel=[...addCtx.sel.keys()];
  const rows=sel.map(k=>{if(k[0]==='m'){const m=S.meals[k.slice(2)];return m?{k,type:'m',m,q:1}:null}
    const p=prod(k.slice(2));if(!p)return null;const la=lastAmount(p.id);
    let u=la?la.u:0,q=la?la.q:1;if(u!=='g'&&!p.por[+u]){u=0;q=1}return {k,type:'p',p,u,q}}).filter(Boolean);
  const grams=r=>r.type==='p'?(r.u==='g'?num(r.q):num(r.q)*r.p.por[+r.u].g):0;
  const mac=r=>r.type==='p'?forG(r.p,grams(r)):(t=>({kcal:t.kcal*num(r.q),p:t.p*num(r.q),c:t.c*num(r.q),f:t.f*num(r.q),vz:t.vz*num(r.q)}))(tot(r.m.items));
  sheet(rows.length+' items toevoegen',
   '<ul class="list" id="rv">'+rows.map((r,i)=>'<li style="flex-wrap:wrap"><span class="t" style="flex:1 1 100%">'+esc(r.type==='p'?r.p.name:r.m.name)+'<small>'+esc(r.type==='p'?brandOf(r.p):'Maaltijd')+' · <span id="rk'+i+'"></span></small></span>'+
     '<div class="frow" style="flex:1;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)"><input type="number" inputmode="decimal" step="any" data-rq="'+i+'" value="'+r.q+'" aria-label="Hoeveelheid">'+
     (r.type==='p'?'<select data-ru="'+i+'" aria-label="Eenheid"><option value="g">gram</option>'+r.p.por.map((x,j)=>'<option value="'+j+'"'+(String(r.u)===String(j)?' selected':'')+'>'+esc(x.n)+' ('+n0(x.g)+' g)</option>').join('')+'</select>':'<span class="note" style="align-self:center">portie(s)</span>')+'</div></li>').join('')+'</ul>'+
   '<label class="f" for="rvslot">Moment</label>'+slotSel('rvslot',addCtx.slot)+
   '<div class="preview" id="rvtot"></div><div class="actions"><button class="btn pri" id="rvok">Alles toevoegen</button><button class="btn" id="rvback">Terug</button></div>',nice(addCtx.date));
  rows.forEach((r,i)=>{if(r.type==='p'&&r.u!=='g')$('[data-ru="'+i+'"]').value=String(r.u);else if(r.type==='p')$('[data-ru="'+i+'"]').value='g'});
  const upd=()=>{rows.forEach((r,i)=>{const m=mac(r);$('#rk'+i).textContent=n0(m.kcal)+' kcal'+(r.type==='p'?' · '+n0(grams(r))+' g':'')});$('#rvtot').innerHTML=pvHTML(tot(rows.map(mac)))};upd();
  $('#rv').addEventListener('input',e=>{const i=e.target.dataset.rq;if(i!=null){rows[+i].q=e.target.value;upd()}});
  $('#rv').addEventListener('change',e=>{const i=e.target.dataset.ru;if(i!=null){const r=rows[+i],g=grams(r);r.u=e.target.value==='g'?'g':+e.target.value;r.q=r.u==='g'?Math.round(g):Math.round(g/r.p.por[r.u].g*100)/100||1;$('[data-rq="'+i+'"]').value=r.q;upd()}});
  $('#rvback').onclick=()=>{const c=addCtx;openAdd(c.slot);addCtx.sel=c.sel;addCtx.tab=c.tab;fillRes()};
  $('#rvok').onclick=()=>{const slot=$('#rvslot').value,date=addCtx.date;
    const add=rows.filter(r=>num(r.q)>0).map(r=>r.type==='p'?entryP(r.p,grams(r),r.u,num(r.q),slot):entryM(r.m,r.k.slice(2),num(r.q),slot));
    if(!add.length)return;setDay(date,[...dayItems(date),...add]);closeSheet();toast(nItems(add.length)+' toegevoegd')};
}
function entryP(p,g,u,q,slot,id){
  const amt=u==='g'?n0(g)+' g':(q===1?p.por[+u].n:n1(q)+' × '+p.por[+u].n.replace(/^1 /,''))+' ('+n0(g)+' g)';
  return {id:id||uid(),name:p.name,brand:p.brand||'',amt,g,u,q,pid:p.id,slot,...forG(p,g)};
}
function entryM(m,mid,x,slot,id){const t=tot(m.items);return {id:id||uid(),name:m.name,amt:x===1?'1 portie':n1(x)+' porties',x,mid,parts:m.items,slot,kcal:t.kcal*x,p:t.p*x,c:t.c*x,f:t.f*x,vz:t.vz*x}}

/* één product: per 100 g, eenheden, eigen porties */
function openAmount(pid,entry){
  const p0=prod(pid);if(!p0)return;
  const p={...p0,por:p0.por.map(x=>({...x}))};
  const ctx=entry?{slot:entry.slot,date:st.date}:{slot:addCtx?addCtx.slot:defSlot(),date:addCtx?addCtx.date:st.date};
  let editVals=false;
  const la=!entry&&lastAmount(pid);
  const cur=entry?{u:entry.u!=null?entry.u:'g',q:entry.u!=null?entry.q:entry.g}:la&&(la.u==='g'||p.por[+la.u])?{...la}:{u:0,q:1};
  const grams=()=>{const q=num(cur.q);return cur.u==='g'?q:q*(p.por[+cur.u]?p.por[+cur.u].g:0)};
  const saveProd=()=>{const d={name:p.name,brand:p.brand||'',kcal:p.kcal,p:p.p,c:p.c,f:p.f,vz:p.vz,por:p.por,code:p.code||''};if(p.side)d.side=true;if(p.src)d.src=p.src;put('products',p.id,d)};
  const upd=()=>{const g=grams(),m=forG(p,g);$('#gram').textContent=cur.u==='g'?'':'= '+n0(g)+' gram';
    $('#perrow').innerHTML='<td>Per 100 g</td><td>'+n0(p.kcal)+'</td><td>'+n1(p.p)+'</td><td>'+n1(p.c)+'</td><td>'+n1(p.f)+'</td><td>'+n1(p.vz)+'</td>';
    $('#pvrow').innerHTML='<td><b>Jouw portie</b><br><small class="note">'+n0(g)+' g</small></td><td><b>'+n0(m.kcal)+'</b></td><td><b>'+n1(m.p)+'</b></td><td><b>'+n1(m.c)+'</b></td><td><b>'+n1(m.f)+'</b></td><td><b>'+n1(m.vz)+'</b></td>'};
  const draw=()=>{
    sheet(p.name,
     '<table class="per"><thead><tr><th></th><th>kcal</th><th>Eiwit</th><th>Koolh.</th><th>Vet</th><th>Vezels</th></tr></thead><tbody><tr id="perrow"></tr><tr id="pvrow"></tr></tbody></table>'+
     (editVals?'<div class="frow" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,96px),1fr))">'+[['kcal','Calorieën'],['p','Eiwit (g)'],['c','Koolh. (g)'],['f','Vet (g)'],['vz','Vezels (g)']].map(([k,l])=>'<div><label class="f" for="v_'+k+'">'+l+' /100 g</label><input type="number" inputmode="decimal" id="v_'+k+'" value="'+esc(p[k])+'"></div>').join('')+'</div><label style="display:flex;gap:8px;align-items:center;font-size:14px;min-height:40px"><input type="checkbox" id="keepv" checked style="width:20px;height:20px"> Bewaar deze waarden voor dit product</label>':'<button class="linkb" id="editv">Calorieën en macro\'s aanpassen</button>')+
     '<div class="frow" style="grid-template-columns:minmax(0,1fr) minmax(0,1.5fr)"><div><label class="f" for="qty">Hoeveel</label><input type="number" id="qty" inputmode="decimal" min="0" step="any"></div><div><label class="f" for="unit">Eenheid</label><select id="unit"><option value="g">gram</option>'+p.por.map((x,i)=>'<option value="'+i+'">'+esc(x.n)+' ('+n0(x.g)+' g)</option>').join('')+'</select></div></div>'+
     '<p class="note" id="gram" style="margin:4px 0 0"></p>'+
     '<details><summary class="linkb" style="list-style:none;cursor:pointer">Eigen portie instellen (bijv. 1 eetlepel = 15 g)</summary>'+
     '<div class="frow" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) auto;align-items:end"><div><label class="f" for="pn2">Naam</label><input type="text" id="pn2" placeholder="1 eetlepel"></div><div><label class="f" for="pg2">Gram</label><input type="number" id="pg2" inputmode="decimal"></div><button class="btn" id="addpor">Bewaar</button></div>'+
     (p.por.length>1?'<p class="note">Je porties: '+p.por.map((x,i)=>esc(x.n)+' = '+n0(x.g)+' g'+(i?' <button class="fr" data-delpor="'+i+'" style="min-height:32px;margin:2px">weg</button>':'')).join(' · ')+'</p>':'')+'</details>'+
     '<label class="f" for="slotSel">Moment</label>'+slotSel('slotSel',ctx.slot)+
     '<div class="actions"><button class="btn pri" id="ok">'+(entry?'Opslaan':'Toevoegen')+'</button>'+(entry?'<button class="btn" id="cpy">Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>',brandOf(p));
    $('#unit').value=String(cur.u);$('#qty').value=cur.q;upd();
    $('#qty').addEventListener('input',()=>{cur.q=$('#qty').value;upd()});
    $('#unit').addEventListener('change',()=>{const nu=$('#unit').value,g=grams();cur.u=nu==='g'?'g':+nu;cur.q=cur.u==='g'?Math.round(g):(Math.round(g/p.por[cur.u].g*100)/100||1);$('#qty').value=cur.q;upd()});
    if(editVals)['kcal','p','c','f','vz'].forEach(k=>$('#v_'+k).addEventListener('input',e=>{p[k]=num(e.target.value);upd()}));
    else $('#editv').onclick=()=>{editVals=true;draw()};
    $('#addpor').onclick=()=>{const n=$('#pn2').value.trim(),g=num($('#pg2').value);if(!n||!(g>0)){toast('Vul een naam en het gewicht in gram in');return}
      p.por.push({n,g});saveProd();cur.u=p.por.length-1;cur.q=1;draw();toast('Portie "'+n+'" bewaard')};
    $('#sh').querySelectorAll('[data-delpor]').forEach(b=>b.onclick=()=>{p.por.splice(+b.dataset.delpor,1);saveProd();cur.u='g';cur.q=Math.round(grams())||100;draw()});
    $('#ok').onclick=()=>{const g=grams();if(!(g>0)){toast('Vul een hoeveelheid in');return}
      if(editVals&&$('#keepv').checked)saveProd();
      const it=entryP(p,g,cur.u,num(cur.q),$('#slotSel').value,entry&&entry.id);
      const items=dayItems(ctx.date).slice(),ix=items.findIndex(x=>x.id===it.id);if(ix>=0)items[ix]=it;else items.push(it);
      setDay(ctx.date,items);closeSheet();if(!entry)toast(p.name+' toegevoegd')};
    if(entry){$('#rm').onclick=()=>removeEntry(entry.id);$('#cpy').onclick=()=>openCopyTo([entry],p.name,false)}
  };
  draw();
}
function openMealAmount(mid,entry){
  const m=S.meals[mid]||(entry&&{name:entry.name,items:entry.parts||[]});if(!m)return;
  const t=tot(m.items),ctx=entry?{slot:entry.slot,date:st.date}:{slot:addCtx?addCtx.slot:defSlot(),date:addCtx?addCtx.date:st.date};
  sheet(m.name,'<ul class="note" style="padding-left:18px">'+m.items.map(i=>'<li>'+esc(i.name)+(i.brand?' ('+esc(i.brand)+')':'')+' – '+esc(i.amt)+'</li>').join('')+'</ul>'+
   '<label class="f" for="mx">Aantal porties</label><input type="number" id="mx" inputmode="decimal" min="0.25" step="0.25" value="'+(entry?entry.x||1:1)+'">'+
   '<label class="f" for="slotSel">Moment</label>'+slotSel('slotSel',ctx.slot)+
   '<div class="preview" id="pv"></div><div class="actions"><button class="btn pri" id="ok">'+(entry?'Opslaan':'Toevoegen')+'</button>'+(entry?'<button class="btn" id="cpy">Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>','Maaltijd');
  const upd=()=>{const x=num($('#mx').value);$('#pv').innerHTML=pvHTML({kcal:t.kcal*x,p:t.p*x,c:t.c*x,f:t.f*x,vz:t.vz*x})};
  upd();$('#mx').addEventListener('input',upd);
  $('#ok').onclick=()=>{const x=num($('#mx').value);if(!(x>0))return;
    const it=entryM(m,mid,x,$('#slotSel').value,entry&&entry.id);
    const items=dayItems(ctx.date).slice(),ix=items.findIndex(y=>y.id===it.id);if(ix>=0)items[ix]=it;else items.push(it);
    setDay(ctx.date,items);closeSheet();if(!entry)toast(m.name+' toegevoegd')};
  if(entry){$('#rm').onclick=()=>removeEntry(entry.id);$('#cpy').onclick=()=>openCopyTo([entry],m.name,false)}
}
function openQuick(entry){
  const e=entry&&entry.quick?entry:null;
  sheet(e?'Snel invullen':'Snel calorieën invullen','<p class="note" style="margin-top:0">Voor als je niet precies weet wat erin zit, bijvoorbeeld op restaurant.</p>'+
   '<label class="f" for="qn">Omschrijving</label><input type="text" id="qn" value="'+esc(e?e.name:'')+'" placeholder="bijv. Pasta op restaurant">'+
   '<div class="frow"><div><label class="f" for="qk">Calorieën</label><input type="number" id="qk" inputmode="numeric" value="'+(e?Math.round(e.kcal):'')+'"></div><div><label class="f" for="qp">Eiwit (g)</label><input type="number" id="qp" inputmode="decimal" value="'+(e?r1(e.p):'')+'"></div><div><label class="f" for="qc">Koolh. (g)</label><input type="number" id="qc" inputmode="decimal" value="'+(e?r1(e.c):'')+'"></div><div><label class="f" for="qf">Vet (g)</label><input type="number" id="qf" inputmode="decimal" value="'+(e?r1(e.f):'')+'"></div><div><label class="f" for="qv">Vezels (g)</label><input type="number" id="qv" inputmode="decimal" value="'+(e?r1(e.vz):'')+'"></div></div>'+
   '<label class="f" for="slotSel">Moment</label>'+slotSel('slotSel',e?e.slot:(addCtx?addCtx.slot:defSlot()))+
   '<div class="actions"><button class="btn pri" id="ok">'+(e?'Opslaan':'Toevoegen')+'</button>'+(e?'<button class="btn" id="cpy">Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>');
  const date=e?st.date:(addCtx?addCtx.date:st.date);
  $('#ok').onclick=()=>{const k=num($('#qk').value);if(!(k>0)){toast('Vul de calorieën in');return}
    const it={id:e?e.id:uid(),quick:true,name:$('#qn').value.trim()||'Snel ingevuld',amt:'snel ingevuld',slot:$('#slotSel').value,kcal:k,p:num($('#qp').value),c:num($('#qc').value),f:num($('#qf').value),vz:num($('#qv').value)};
    const items=dayItems(date).slice(),ix=items.findIndex(y=>y.id===it.id);if(ix>=0)items[ix]=it;else items.push(it);setDay(date,items);closeSheet();if(!e)toast('Toegevoegd')};
  if(e){$('#rm').onclick=()=>removeEntry(e.id);$('#cpy').onclick=()=>openCopyTo([e],e.name,false)}
}
function removeEntry(id){
  const date=st.date,items=dayItems(date),old=items.find(i=>i.id===id);
  setDay(date,items.filter(i=>i.id!==id));closeSheet();toast(old.name+' verwijderd','Ongedaan maken',()=>setDay(date,[...dayItems(date),old]));
}
function openEntry(id){
  const e=dayItems(st.date).find(i=>i.id===id);if(!e)return;
  if(e.quick)openQuick(e);
  else if(e.pid&&prod(e.pid))openAmount(e.pid,e);
  else if(e.mid||e.parts)openMealAmount(e.mid,e);
  else openQuick({...e,quick:true});
}

/* ---------- Barcode: live camera, foto of typen ---------- */
const FORMATS=['ean_13','ean_8','upc_a','upc_e','code_128'];
async function zxingHints(){await loadScript('vendor/zxing.min.js');const Z=window.ZXing,h=new Map();h.set(Z.DecodeHintType.TRY_HARDER,true);h.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E,Z.BarcodeFormat.CODE_128]);return {Z,h}}
function openScan(){
  sheet('Barcode scannen',
   '<div class="cam"><video id="vid" playsinline muted autoplay></video><div class="frame"></div><div class="ln"></div></div>'+
   '<p class="note" id="scanMsg">Camera starten… Richt op de barcode, die wordt vanzelf gelezen.</p>'+
   '<label class="f" for="code">Of typ de cijfers onder de barcode</label><div style="display:flex;gap:8px"><input type="text" id="code" inputmode="numeric" autocomplete="off"><button class="btn" id="find">Zoek</button></div>'+
   '<div class="actions"><label class="btn filebtn">'+I.cam+'Foto kiezen<input type="file" id="shot" accept="image/*"></label></div>'+
   '<p class="note">Producten die de app niet kent, worden opgezocht in Open Food Facts, een gratis online lijst. Staat het er niet in, dan vul je het één keer zelf in. Om te testen: '+CAT.filter(p=>p.code).slice(0,3).map(p=>'<button class="fr" data-code="'+p.code+'" style="margin:2px">'+p.code+'</button>').join('')+'</p>');
  let stop=()=>{},done=false;
  const found=c=>{if(done)return;done=true;stop();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}lookCode(c)};
  onClose=()=>{done=true;stop()};
  (async()=>{
    const vid=$('#vid');
    try{
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('geen camera');
      let native=false;
      if('BarcodeDetector' in window){try{const f=await BarcodeDetector.getSupportedFormats();native=f.includes('ean_13')}catch(e){}}
      if(native){
        const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}}});
        if(done){stream.getTracks().forEach(t=>t.stop());return}
        vid.srcObject=stream;await vid.play();
        const det=new BarcodeDetector({formats:FORMATS});let alive=true;
        stop=()=>{alive=false;stream.getTracks().forEach(t=>t.stop())};
        const loop=async()=>{if(!alive)return;try{const r=await det.detect(vid);if(r.length){found(r[0].rawValue);return}}catch(e){}setTimeout(loop,120)};
        loop();
      }else{
        const {Z}=await zxingHints();if(done)return;
        const reader=new Z.BrowserMultiFormatReader(undefined,200); // zonder extra instellingen leest hij live het best
        stop=()=>{try{reader.reset()}catch(e){}};
        await reader.decodeFromConstraints({video:{facingMode:{ideal:'environment'}}},vid,res=>{if(res)found(res.getText())});
      }
      if($('#scanMsg'))$('#scanMsg').textContent='Richt op de barcode. Houd hem stil en goed belicht.';
    }catch(e){if($('#scanMsg'))$('#scanMsg').textContent='De camera kon niet starten. Geef de app toestemming voor de camera (in de instellingen van je browser), of kies een foto of typ de cijfers.'}
  })();
  $('#find').onclick=()=>{const c=$('#code').value.trim();if(c)found(c)};
  $('#sh').querySelectorAll('[data-code]').forEach(b=>b.onclick=()=>found(b.dataset.code));
  $('#shot').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;$('#scanMsg').textContent='Barcode lezen…';
    try{const c=await decodeFile(f);if(c)found(c);else $('#scanMsg').textContent='Geen barcode gevonden op de foto. Probeer dichterbij en scherper, of typ de cijfers.'}
    catch(err){$('#scanMsg').textContent='Lezen lukte niet. Typ de cijfers onder de barcode.'}};
}
async function decodeFile(file){
  const {Z,h}=await zxingHints();
  const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file)});
  const reader=new Z.BrowserMultiFormatReader(h);
  for(const max of [1400,900,2000]){const sc=Math.min(1,max/Math.max(img.width,img.height)),cv=document.createElement('canvas');
    cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
    try{const r=await reader.decodeFromImageUrl(cv.toDataURL('image/png'));if(r)return r.getText()}catch(e){}}
  return null;
}
async function lookCode(c){
  c=String(c||'').trim();if(!c)return;
  const p=prods().find(x=>x.code&&x.code===c);
  if(p){toast('Gevonden: '+p.name);openAmount(p.id);return}
  sheet('Product opzoeken','<p>Barcode <b>'+esc(c)+'</b> wordt opgezocht in Open Food Facts…</p>');
  try{
    const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+encodeURIComponent(c)+'.json?fields=code,product_name,product_name_nl,brands,nutriments,serving_quantity');
    const j=r.ok?await r.json():null;const np=j&&j.status===1?offToProd(j.product,c):null;
    if(np){const id=saveOff(np);toast('Gevonden: '+np.name+(np.brand?' ('+np.brand+')':''));openAmount(id);return}
  }catch(e){toast('Online opzoeken lukte niet. Vul het product zelf in.')}
  openProductForm(null,true,c);
}

/* ---------- Kopiëren en verplaatsen ---------- */
function openCopy(){
  const k=st.date;
  sheet('Kopieer naar '+nice(k),'<label class="f" for="cd">Van welke dag?</label><input type="date" id="cd" value="'+addD(k,-1)+'">'+
   '<label class="f" for="cw">Wat?</label><select id="cw"><option value="all">De hele dag</option>'+SLOTS.map(([s,n])=>'<option value="'+s+'">Alleen '+n.toLowerCase()+'</option>').join('')+'</select>'+
   '<p class="note" id="cinfo"></p><div class="actions"><button class="btn pri" id="ok">Kopiëren</button></div>');
  const info=()=>{const w=$('#cw').value,its=dayItems($('#cd').value).filter(i=>w==='all'||i.slot===w);$('#cinfo').textContent=its.length?its.length+' items, '+n0(tot(its).kcal)+' kcal':'Op die dag staat (bij dit moment) nog niets.'};
  info();$('#cd').addEventListener('input',info);$('#cw').addEventListener('change',info);
  $('#ok').onclick=()=>{const src=$('#cd').value;if(!src)return;const w=$('#cw').value;
    const its=dayItems(src).filter(i=>w==='all'||i.slot===w).map(i=>({...i,id:uid()}));
    if(!its.length){toast('Er is niets om te kopiëren');return}
    setDay(k,[...dayItems(k),...its]);closeSheet();toast(nItems(its.length)+' gekopieerd naar '+nice(k))};
}
function openCopyTo(items,label,move){
  const from=st.date;
  const cp={sel:new Set([move?from:addD(from,1)]),mon:monday(from),slot:'same'};
  const draw=()=>{
    const td=today();let h='';
    for(let i=0;i<14;i++){const d=addD(cp.mon,i);h+='<button data-cpd="'+d+'" class="'+(cp.sel.has(d)?'on ':'')+(d===td?'td':'')+'" aria-pressed="'+cp.sel.has(d)+'">'+DAYS[pk(d).getDay()]+'<b>'+pk(d).getDate()+'</b>'+MON[pk(d).getMonth()]+'</button>'}
    sheet((move?'Verplaats ':'Kopieer ')+label,
     '<p class="note" style="margin-top:0">'+items.length+(items.length===1?' item':' items')+' · '+n0(tot(items).kcal)+' kcal. '+(move?'Kies één dag (ook dezelfde dag) en het moment.':'Tik één of meer dagen aan, ook dezelfde dag kan.')+'</p>'+
     '<div class="weeknav"><button class="icon-btn" id="cpPrev" aria-label="Eerdere weken">'+I.l+'</button><b style="flex:1;text-align:center">'+esc(nice(cp.mon))+' – '+esc(nice(addD(cp.mon,13)))+'</b><button class="icon-btn" id="cpNext" aria-label="Latere weken">'+I.r+'</button></div>'+
     '<div class="pick">'+h+'</div><label class="f" for="cps">Bij welk moment?</label><select id="cps"><option value="same">Zelfde moment als nu</option>'+SLOTS.map(([s,n])=>'<option value="'+s+'">'+n+'</option>').join('')+'</select>'+
     '<div class="actions"><button class="btn pri" id="ok">'+(move?'Verplaatsen':'Kopieer naar '+cp.sel.size+(cp.sel.size===1?' dag':' dagen'))+'</button></div>');
    $('#cps').value=cp.slot;$('#cps').onchange=e=>cp.slot=e.target.value;
    $('#cpPrev').onclick=()=>{cp.mon=addD(cp.mon,-7);draw()};$('#cpNext').onclick=()=>{cp.mon=addD(cp.mon,7);draw()};
    $('#sh').querySelectorAll('[data-cpd]').forEach(b=>b.onclick=()=>{const d=b.dataset.cpd;if(move){cp.sel=new Set([d])}else{cp.sel.has(d)?cp.sel.delete(d):cp.sel.add(d)}draw()});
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

/* ---------- Kalender ---------- */
function openCal(m0){
  const m=m0||st.date.slice(0,8)+'01',g=goals(),td=today();
  const first=pk(m),off=(first.getDay()+6)%7,days=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
  let h=['ma','di','wo','do','vr','za','zo'].map(x=>'<span class="wd">'+x+'</span>').join('')+'<span></span>'.repeat(off),ok=0,bad=0;
  for(let i=1;i<=days;i++){const d=key(new Date(first.getFullYear(),first.getMonth(),i)),its=dayItems(d),k=tot(its).kcal;let c='',lab='niets ingevuld';
    if(its.length&&d<=td){if(k<=g.kcal){c='ok';ok++;lab='binnen je doel'}else{c='bad';bad++;lab='boven je doel'}}else if(its.length){c='pl';lab='gepland'}
    h+='<button data-cald="'+d+'" class="'+(d===td?'td ':'')+(d===st.date?'sel':'')+'" aria-label="'+nice(d)+': '+lab+'">'+i+'<i class="'+c+'"></i></button>'}
  sheet('Kalender','<div class="weeknav"><button class="icon-btn" id="calP" aria-label="Vorige maand">'+I.l+'</button><h3 style="flex:1;text-align:center;margin:0;font-size:19px">'+MONL[first.getMonth()]+' '+first.getFullYear()+'</h3><button class="icon-btn" id="calN" aria-label="Volgende maand">'+I.r+'</button></div>'+
   '<div class="cal">'+h+'</div><p class="note" style="display:flex;gap:14px;flex-wrap:wrap;margin-top:12px"><span><span class="dot" style="background:var(--ok)"></span>Op of onder je doel ('+ok+')</span><span><span class="dot" style="background:var(--bad)"></span>Boven je doel ('+bad+')</span><span><span class="dot" style="box-shadow:inset 0 0 0 2px var(--mut)"></span>Gepland</span></p>');
  const mv=n=>openCal(key(new Date(first.getFullYear(),first.getMonth()+n,1)));
  $('#calP').onclick=()=>mv(-1);$('#calN').onclick=()=>mv(1);
  $('#sh').querySelectorAll('[data-cald]').forEach(b=>b.onclick=()=>{st.date=b.dataset.cald;st.tab='dag';st.sel=null;closeSheet();render();scrollTo(0,0)});
}

/* ---------- Eigen product ---------- */
function openProductForm(id,back,code){
  const p=id?prod(id):{name:'',brand:'',kcal:'',p:'',c:'',f:'',vz:'',por:[{n:'1 portie',g:100}],code:code||''};
  const cat=id&&p.cat;
  sheet(id?'Product bewerken':'Nieuw product',
   (code&&!id?'<p class="calc" style="margin-top:0">Barcode <b>'+esc(code)+'</b> is niet gevonden. Vul de waarden van de verpakking één keer in: daarna herkent de app hem meteen.</p>':'')+
   '<label class="f" for="pn">Wat is het?</label><input type="text" id="pn" value="'+esc(p.name)+'" placeholder="bijv. Griekse yoghurt">'+
   '<label class="f" for="pb">Merk</label><input type="text" id="pb" value="'+esc(p.brand||'')+'" placeholder="bijv. Danone (mag leeg)">'+
   '<p class="note" style="margin:10px 0 0">Voedingswaarden per 100 gram (staat op de verpakking)</p>'+
   '<div class="frow"><div><label class="f" for="pk">Calorieën</label><input type="number" id="pk" inputmode="decimal" value="'+esc(p.kcal)+'"></div><div><label class="f" for="pp">Eiwit (g)</label><input type="number" id="pp" inputmode="decimal" value="'+esc(p.p)+'"></div><div><label class="f" for="pc">Koolh. (g)</label><input type="number" id="pc" inputmode="decimal" value="'+esc(p.c)+'"></div><div><label class="f" for="pf">Vet (g)</label><input type="number" id="pf" inputmode="decimal" value="'+esc(p.f)+'"></div><div><label class="f" for="pvz">Vezels (g)</label><input type="number" id="pvz" inputmode="decimal" value="'+esc(p.vz)+'"></div></div>'+
   '<div class="frow"><div><label class="f" for="ppl">Standaardportie heet</label><input type="text" id="ppl" value="'+esc(p.por[0].n)+'"></div><div><label class="f" for="ppg">Die weegt (gram)</label><input type="number" id="ppg" inputmode="decimal" value="'+esc(p.por[0].g)+'"></div></div>'+
   '<p class="note">Meer porties (zoals "1 eetlepel = 15 g") stel je in wanneer je het product toevoegt.</p>'+
   '<label class="f" for="pcode">Barcode (mag leeg)</label><input type="text" id="pcode" inputmode="numeric" value="'+esc(p.code||'')+'">'+
   '<div class="actions"><button class="btn pri" id="ok">Opslaan</button>'+(id&&!cat?'<button class="btn danger" id="rm">Verwijderen</button>':'')+(cat&&p.edited?'<button class="btn" id="reset">Standaardwaarden terug</button>':'')+'</div>');
  $('#ok').onclick=()=>{const v=s=>num($(s).value),name=$('#pn').value.trim();if(!name){toast('Geef het product een naam');return}
    const por=p.por.slice();por[0]={n:$('#ppl').value.trim()||'1 portie',g:v('#ppg')||100};
    const np={name,brand:$('#pb').value.trim(),kcal:v('#pk'),p:v('#pp'),c:v('#pc'),f:v('#pf'),vz:v('#pvz'),por,code:$('#pcode').value.trim()};if(p.side)np.side=true;
    const nid=id||'u'+uid();put('products',nid,np);if(back){openAmount(nid)}else closeSheet();toast(name+' opgeslagen')};
  if(id&&!cat)$('#rm').onclick=()=>{const old=S.products[id];del('products',id);closeSheet();toast(old.name+' verwijderd','Ongedaan maken',()=>put('products',id,old))};
  if(cat&&p.edited)$('#reset').onclick=()=>{del('products',id);closeSheet();toast('Standaardwaarden hersteld')};
}

/* ---------- Eigen maaltijd ---------- */
let mealDraft=null;
function openMealForm(id){mealDraft=id?{id,name:S.meals[id].name,items:S.meals[id].items.map(x=>({...x}))}:{id:null,name:'',items:[]};drawMealForm()}
function drawMealForm(){
  const m=mealDraft,t=tot(m.items);
  sheet(m.id?'Maaltijd bewerken':'Nieuwe maaltijd',
   '<label class="f" for="mn">Naam van de maaltijd</label><input type="text" id="mn" value="'+esc(m.name)+'" placeholder="bijv. Mijn vaste ontbijt">'+
   '<ul class="list" style="margin-top:8px">'+m.items.map((i,ix)=>'<li><span class="t">'+esc(i.name)+'<small>'+(i.brand?esc(i.brand)+' · ':'')+esc(i.amt)+' · '+n0(i.kcal)+' kcal</small></span><button class="icon-btn" data-rmi="'+ix+'" aria-label="Haal weg">'+I.x+'</button></li>').join('')+'</ul>'+
   '<div class="frow" style="margin-top:6px;grid-template-columns:minmax(0,2fr) minmax(0,1fr)"><div><label class="f" for="mp">Product</label><select id="mp">'+prods().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+(p.brand?' – '+esc(p.brand):'')+'</option>').join('')+'</select></div><div><label class="f" for="mg">Gram</label><input type="number" id="mg" inputmode="decimal" placeholder="portie"></div></div>'+
   '<div class="actions" style="padding-top:8px"><button class="btn" id="addi">'+I.plus+'Product erbij</button></div>'+
   '<div class="preview">'+pvHTML(t)+'</div><div class="actions"><button class="btn pri" id="ok">Maaltijd opslaan</button>'+(m.id?'<button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>');
  $('#mn').addEventListener('input',e=>m.name=e.target.value);
  $('#addi').onclick=()=>{const p=prod($('#mp').value);if(!p)return;const g=num($('#mg').value)||p.por[0].g;m.items.push({name:p.name,brand:p.brand||'',pid:p.id,g,amt:n0(g)+' g',...forG(p,g)});drawMealForm()};
  $('#sh').querySelectorAll('[data-rmi]').forEach(b=>b.onclick=()=>{m.items.splice(+b.dataset.rmi,1);drawMealForm()});
  $('#ok').onclick=()=>{if(!m.name.trim()){toast('Geef de maaltijd een naam');return}if(!m.items.length){toast('Voeg minstens één product toe');return}
    put('meals',m.id||'m'+uid(),{name:m.name.trim(),items:m.items});closeSheet();if(st.sel){st.sel=null;render()}toast('Maaltijd opgeslagen')};
  if(m.id)$('#rm').onclick=()=>{const id=m.id,old=S.meals[id];del('meals',id);closeSheet();toast(old.name+' verwijderd','Ongedaan maken',()=>put('meals',id,old))};
}

/* ---------- Doelen met percentages ---------- */
function calcGoals(x){
  const bmr=10*x.w+6.25*x.h-5*x.age+(x.sex==='m'?5:-161),tdee=bmr*x.act;
  const adj={afvallen:-500,houden:0,aankomen:300}[x.doel]||0;
  const kcal=Math.max(x.sex==='m'?1500:1200,Math.round((tdee+adj)/10)*10);
  const pG=x.w*(x.doel==='houden'?1.4:1.8);
  const pp=Math.min(35,Math.max(15,Math.round(pG*4/kcal*100))),pf=x.doel==='aankomen'?25:30,pc=100-pp-pf;
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),adj,kcal,pp,pc,pf,vz:Math.max(25,Math.round(kcal/1000*14))};
}
function openGoals(){
  const g=goals();let doel=g.doel;
  sheet('Mijn doelen',
  '<label class="f">Wat wil je?</label><div class="seg" id="gdseg" style="margin:0">'+DOELEN.map(([v,n])=>'<button data-gd="'+v+'" class="'+(g.doel===v?'sel':'')+'">'+n+'</button>').join('')+'</div>'+
  '<div class="frow"><div><label class="f" for="gsex">Geslacht</label><select id="gsex"><option value="v">Vrouw</option><option value="m">Man</option></select></div><div><label class="f" for="gage">Leeftijd</label><input type="number" id="gage" inputmode="numeric" value="'+g.age+'"></div><div><label class="f" for="gh">Lengte (cm)</label><input type="number" id="gh" inputmode="numeric" value="'+g.h+'"></div><div><label class="f" for="gw">Gewicht (kg)</label><input type="number" id="gw" inputmode="decimal" value="'+g.w+'"></div><div><label class="f" for="gst">Streefgewicht (kg)</label><input type="number" id="gst" inputmode="decimal" value="'+esc(g.streef)+'" placeholder="mag leeg"></div></div>'+
  '<label class="f" for="gact">Hoe actief ben je?</label><select id="gact">'+ACTS.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select>'+
  '<div class="calc" id="calcbox"></div><button class="btn" id="take">Advies overnemen</button>'+
  '<h3 style="margin:22px 0 4px">Dagdoel</h3>'+
  '<div class="frow"><div><label class="f" for="gk">Calorieën per dag</label><input type="number" id="gk" inputmode="numeric" value="'+g.kcal+'"></div><div><label class="f" for="gvz">Vezels (g)</label><input type="number" id="gvz" inputmode="numeric" value="'+g.vz+'"></div><div><label class="f" for="gwat">Water (glazen)</label><input type="number" id="gwat" inputmode="numeric" value="'+g.water+'"></div></div>'+
  '<label class="f">Verdeling van je calorieën (samen 100%)</label><div class="seg" id="pres" style="margin:4px 0 6px">'+PRESETS.map((p,i)=>'<button data-pre="'+i+'">'+p[0]+'</button>').join('')+'</div>'+
  [['pp','Eiwit',g.pp],['pc','Koolhydraten',g.pc],['pf','Vet',g.pf]].map(([k,l,v])=>'<div class="pctrow"><span><b>'+l+'</b><br><small class="note" id="'+k+'g"></small></span><input type="range" id="'+k+'r" min="5" max="70" step="1" value="'+v+'" aria-label="'+l+' procent"><span class="num"><input type="number" id="'+k+'" inputmode="numeric" value="'+v+'" aria-label="'+l+' procent">%</span></div>').join('')+
  '<div id="pctinfo"></div>'+
  '<div class="actions"><button class="btn pri" id="ok">Opslaan</button></div>'+
  '<p class="note">Berekend met de formule van Mifflin-St Jeor, een veelgebruikte schatting. Bij afvallen −500 kcal (ongeveer ½ kg per week), bij aankomen +300 kcal. Gezonde grenzen die de app controleert: eiwit 0,8–2,5 g per kg lichaamsgewicht, vet 20–40%, koolhydraten minstens 20%. Kijk na 2–3 weken in het tabblad Lichaam hoe je gewicht reageert.</p>');
  $('#gsex').value=g.sex;$('#gact').value=String(g.act);
  const prof=()=>({doel,sex:$('#gsex').value,age:num($('#gage').value)||35,h:num($('#gh').value)||168,w:num($('#gw').value)||70,act:+$('#gact').value,streef:$('#gst').value?num($('#gst').value):''});
  const show=()=>{const c=calcGoals(prof());$('#calcbox').innerHTML='Je lichaam verbruikt in rust ongeveer <b>'+n0(c.bmr)+' kcal</b>, met je beweging erbij ongeveer <b>'+n0(c.tdee)+' kcal</b> per dag. '+(c.adj<0?'Om af te vallen: 500 kcal minder.':c.adj>0?'Om aan te komen: 300 kcal meer.':'Om op gewicht te blijven: ongeveer evenveel.')+'<br>Advies: <b>'+n0(c.kcal)+' kcal</b> · eiwit '+c.pp+'% · koolhydraten '+c.pc+'% · vet '+c.pf+'% · vezels '+c.vz+' g.';return c};
  const setP=(pp,pc,pf)=>{[['pp',pp],['pc',pc],['pf',pf]].forEach(([k,v])=>{$('#'+k).value=v;$('#'+k+'r').value=v});check()};
  const check=()=>{const k=num($('#gk').value),pp=num($('#pp').value),pc=num($('#pc').value),pf=num($('#pf').value),sum=pp+pc+pf,w=prof().w;
    const gp=k*pp/400,gc=k*pc/400,gf=k*pf/900;
    $('#ppg').textContent=n0(gp)+' g · '+n1(gp/w)+' g/kg';$('#pcg').textContent=n0(gc)+' g';$('#pfg').textContent=n0(gf)+' g';
    const warn=[];
    if(sum!==100)warn.push('Samen is dit <b>'+sum+'%</b>. Dat moet precies 100% zijn: '+(sum>100?'haal '+(sum-100)+'% weg':'voeg '+(100-sum)+'% toe')+'.');
    if(gp/w<0.8)warn.push('Eiwit is erg laag ('+n1(gp/w)+' g per kg). Minimaal 0,8 g per kg is gezond, bij afvallen liefst 1,6–2,0.');
    if(gp/w>2.5)warn.push('Eiwit is erg hoog ('+n1(gp/w)+' g per kg). Meer dan 2,5 g per kg heeft geen extra nut.');
    if(pf<20)warn.push('Vet onder 20% is te weinig voor je hormonen en vitamines.');
    if(pf>40)warn.push('Vet boven 40% laat weinig ruimte voor koolhydraten en vezels.');
    if(pc<20)warn.push('Minder dan 20% koolhydraten is moeilijk vol te houden en geeft weinig vezels.');
    if(k<1200)warn.push('Minder dan 1.200 kcal per dag is te weinig om gezond vol te houden.');
    $('#pctinfo').innerHTML=warn.length?'<div class="warn">'+warn.join('<br>')+'</div>':'<div class="okbox">Samen 100%: dit is haalbaar binnen '+n0(k)+' kcal.</div>';
    $('#ok').disabled=sum!==100||k<500;};
  ['pp','pc','pf'].forEach(k=>{$('#'+k+'r').addEventListener('input',e=>{$('#'+k).value=e.target.value;check()});$('#'+k).addEventListener('input',e=>{$('#'+k+'r').value=e.target.value;check()})});
  $('#gk').addEventListener('input',check);
  $('#pres').onclick=e=>{const b=e.target.closest('[data-pre]');if(b){const p=PRESETS[+b.dataset.pre];setP(p[1],p[2],p[3])}};
  ['#gsex','#gage','#gh','#gw','#gact'].forEach(s=>$(s).addEventListener('change',()=>{show();check()}));
  $('#gdseg').onclick=e=>{const b=e.target.closest('[data-gd]');if(!b)return;doel=b.dataset.gd;$('#gdseg').querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));show()};
  $('#take').onclick=()=>{const c=show();$('#gk').value=c.kcal;$('#gvz').value=c.vz;setP(c.pp,c.pc,c.pf);toast('Advies ingevuld: tik op Opslaan')};
  show();check();
  $('#ok').onclick=()=>{put('settings','main',{...prof(),kcal:num($('#gk').value),pp:num($('#pp').value),pc:num($('#pc').value),pf:num($('#pf').value),vz:num($('#gvz').value)||30,water:num($('#gwat').value)||8});closeSheet();toast('Doelen opgeslagen')};
}

/* ---------- WEEK ---------- */
function weekData(mon){const td=today();return Array.from({length:7},(_,i)=>{const d=addD(mon,i);return {d,t:tot(dayItems(d)),n:dayItems(d).length,fut:d>td,water:(S.days[d]&&S.days[d].water)||0}})}
function evaluate(wd,g){
  const done=wd.filter(x=>!x.fut&&x.n>0);if(!done.length)return null;
  const n=done.length,avg={kcal:0,p:0,c:0,f:0,vz:0};done.forEach(x=>{for(const k in avg)avg[k]+=x.t[k]/n});
  const good=[],bad=[],dev=avg.kcal/g.kcal-1,onT=done.filter(x=>x.t.kcal<=g.kcal).length,overD=done.filter(x=>x.t.kcal>g.kcal*1.1),fatSh=avg.kcal?avg.f*9/avg.kcal:0;
  if(n>=6)good.push('Je hebt '+n+' van de 7 dagen bijgehouden. Daardoor kloppen de cijfers: sterk volgehouden.');
  if(Math.abs(dev)<=.07)good.push('Je gemiddelde van '+n0(avg.kcal)+' kcal lag dicht bij je doel van '+n0(g.kcal)+' kcal.');
  else if(g.doel==='afvallen'&&dev<0&&dev>-.2)good.push('Je bleef gemiddeld '+n0(-dev*g.kcal)+' kcal per dag onder je doel: goed voor afvallen.');
  else if(g.doel==='aankomen'&&dev>0&&dev<.15)good.push('Je at gemiddeld iets boven je doel, passend bij aankomen.');
  if(onT>0&&onT>=Math.ceil(n/2))good.push(onT+' van de '+n+' dagen bleef je op of onder je calorieën (groene bolletjes in de kalender).');
  if(avg.p>=g.p*.9)good.push('Eiwit zat op niveau ('+n0(avg.p)+' g per dag): helpt je verzadigd te blijven en spieren te behouden.');
  else bad.push('Eiwit was gemiddeld '+n0(avg.p)+' g, je doel is '+n0(g.p)+' g. Voeg per dag ongeveer '+n0(g.p-avg.p)+' g toe: een bakje magere kwark (± 16 g) of een kipfilet (± 34 g) helpt al veel.');
  if(avg.vz>=g.vz*.9)good.push('Je at genoeg vezels ('+n0(avg.vz)+' g per dag): goed voor je darmen en een verzadigd gevoel.');
  else bad.push('Vezels waren gemiddeld '+n0(avg.vz)+' g, je doel is '+n0(g.vz)+' g. Kies volkoren brood of havermout, eet bij elke maaltijd groente en voeg een paar keer per week peulvruchten toe.');
  if(dev>.05&&g.doel!=='aankomen')bad.push('Je zat gemiddeld '+n0(dev*g.kcal)+' kcal per dag boven je doel.'+(overD.length?' Uitschieters: '+overD.map(x=>DAYL[pk(x.d).getDay()]).join(', ')+'. Plan die dagen volgende week vooruit.':''));
  else if(overD.length&&g.doel!=='aankomen')bad.push('Op '+overD.map(x=>DAYL[pk(x.d).getDay()]).join(', ')+' ging je ruim over je doel. Plan zulke dagen vooruit, dan zie je vooraf hoeveel ruimte er is.');
  if(dev<-.2&&g.doel!=='aankomen')bad.push('Je at gemiddeld '+n0(-dev*g.kcal)+' kcal minder dan je doel. Zo weinig eten houd je slecht vol: voeg een vaste, eiwitrijke snack toe.');
  if(g.doel==='aankomen'&&dev<0)bad.push('Voor aankomen at je te weinig: gemiddeld '+n0(-dev*g.kcal)+' kcal onder je doel. Een extra tussendoortje (bijv. yoghurt met granola) helpt.');
  if(fatSh>.38)bad.push('Vet leverde '+n0(fatSh*100)+'% van je calorieën. Kies vaker magere varianten en meet olie en sauzen af met een lepel.');
  const ks=done.map(x=>x.t.kcal);if(n>=3&&Math.max(...ks)-Math.min(...ks)>900)bad.push('Je dagen verschilden flink (van '+n0(Math.min(...ks))+' tot '+n0(Math.max(...ks))+' kcal). Een vaste maaltijd voor ontbijt of lunch maakt het rustiger.');
  const wat=done.reduce((a,x)=>a+x.water,0)/n;if(wat>0&&wat<g.water*.7)bad.push('Je dronk gemiddeld '+n1(wat)+' glazen water, je doel is '+g.water+'. Zet een fles water in zicht.');
  if(n<5&&wd.every(x=>!x.fut))bad.push('Je hebt '+n+' van de 7 dagen ingevuld. Probeer elke dag iets in te vullen, ook op dagen die minder goed gaan.');
  if(!good.length)good.push('Je bent begonnen met bijhouden: dat is de belangrijkste eerste stap.');
  if(!bad.length)bad.push('Weinig te verbeteren. Houd dit ritme vast en kopieer je beste dagen naar volgende week.');
  return {avg,n,good,bad:bad.slice(0,3),fatSh};
}
function viewWeek(){
  const g=goals(),mon=st.week,wd=weekData(mon),ev=evaluate(wd,g),max=Math.max(g.kcal*1.3,...wd.map(x=>x.t.kcal)),sum=wd.reduce((a,x)=>a+x.t.kcal,0),cur=mon===monday(today());
  const bars=wd.map(x=>'<div class="wb"><span>'+DAYS[pk(x.d).getDay()]+' '+pk(x.d).getDate()+'</span><div class="tr"><i class="'+(x.fut?'plan':x.t.kcal>g.kcal?'over':'')+'" style="width:'+(x.t.kcal/max*100)+'%"></i><u style="left:'+(g.kcal/max*100)+'%"></u></div><span class="v">'+(x.n?n0(x.t.kcal):'–')+'</span></div>').join('');
  const mb=ev?[['Eiwit','p','var(--p)'],['Koolhydraten','c','var(--c)'],['Vet','f','var(--f)'],['Vezels','vz','var(--vz)']].map(([n,k,c])=>'<div class="wb" style="grid-template-columns:7.5em minmax(0,1fr) 7em"><span>'+n+'</span><div class="tr"><i style="width:'+Math.min(100,ev.avg[k]/g[k]/1.3*100)+'%;background:'+c+'"></i><u style="left:'+(100/1.3)+'%"></u></div><span class="v">'+n0(ev.avg[k])+' / '+n0(g[k])+' g</span></div>').join(''):'';
  return '<section class="hero"><div class="wrap"><div class="datebar"><button class="icon-btn" data-wnav="-7" aria-label="Vorige week">'+I.l+'</button><h2>'+(cur?'Deze week':'Week van '+esc(nice(mon)))+'<small>'+esc(nice(mon))+' – '+esc(nice(addD(mon,6)))+'</small></h2><button class="icon-btn" data-wnav="7" aria-label="Volgende week">'+I.r+'</button></div>'+
   (ev?'<div class="kpis" style="margin:0"><div class="kpi"><b>'+n0(ev.avg.kcal)+'</b><span>kcal gemiddeld per dag (doel '+n0(g.kcal)+')</span></div><div class="kpi"><b>'+n0(sum)+'</b><span>van '+n0(g.kcal*7)+' kcal weekbudget</span></div><div class="kpi"><b>'+ev.n+' / 7</b><span>dagen ingevuld</span></div></div>':'<p style="margin:0">Nog geen ingevulde dagen in deze week.</p>')+
  '</div></section><main class="wrap"><h2 class="sec">Calorieën per dag</h2><p class="lead">Het streepje is je dagdoel. Oranje = boven je doel, gestreept = gepland.</p><div class="wbars">'+bars+'</div>'+
  (ev?'<h2 class="sec" style="margin-top:24px">Macro\'s gemiddeld</h2><div class="wbars">'+mb+'</div><p class="note">Eiwit '+n0(ev.avg.p*4/ev.avg.kcal*100)+'% · koolhydraten '+n0(ev.avg.c*4/ev.avg.kcal*100)+'% · vet '+n0(ev.fatSh*100)+'% van je calorieën (doel '+g.pp+' / '+g.pc+' / '+g.pf+'%).</p>'+
  '<div class="eval grid2" style="margin-top:18px"><div class="card"><h3>Wat ging goed</h3><ul>'+ev.good.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div><div class="card"><h3>Verbeterpunten voor volgende week</h3><ul>'+ev.bad.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></div>'+
  (cur?'<p class="note">De week is nog bezig: de evaluatie telt alleen dagen tot en met vandaag.</p>':''):'<div class="card"><b>Nog niets om te evalueren.</b><p class="note" style="margin:4px 0 0">Zodra je eten invult, zie je hier je gemiddelden en tips.</p></div>')+
  '<div class="actions"><button class="btn" data-goals>Mijn doelen aanpassen</button><button class="btn" data-copyweek>Kopieer deze week naar volgende week</button></div></main>';
}
function copyWeek(){const mon=st.week;let c=0;
  for(let i=0;i<7;i++){const src=addD(mon,i),dst=addD(mon,i+7),its=dayItems(src);if(its.length){c+=its.length;setDay(dst,[...dayItems(dst),...its.map(x=>({...x,id:uid()}))])}}
  toast(c?nItems(c)+' gekopieerd naar volgende week':'Deze week is nog leeg',c?'Bekijk':'',()=>{st.week=addD(mon,7);render()})}

/* ---------- LICHAAM: gewicht, afmetingen, grafiek, advies ---------- */
function bodyRows(m){return Object.keys(S.body).sort().map(d=>({d,v:S.body[d][m]})).filter(x=>x.v!=null&&x.v!=='')}
function weekAvgs(){const by={};bodyRows('w').forEach(x=>{const w=monday(x.d);(by[w]=by[w]||[]).push(+x.v)});
  return Object.keys(by).sort().map(w=>({w,avg:by[w].reduce((a,b)=>a+b,0)/by[w].length,n:by[w].length}))}
function weightAdvice(){
  const g=goals(),wa=weekAvgs();
  if(wa.length<2)return {txt:'Weeg je een paar keer per week, liefst \'s ochtends na het toilet en voor het ontbijt. Vanaf twee weken met metingen krijg je hier advies op basis van je weekgemiddelde.',delta:0};
  const a=wa[wa.length-2],b=wa[wa.length-1],ch=b.avg-a.avg,pct=ch/a.avg*100;
  let txt='Je weekgemiddelde ging van '+n1(a.avg)+' naar '+n1(b.avg)+' kg ('+(ch>0?'+':'')+n1(ch)+' kg, '+(pct>0?'+':'')+n1(pct)+'%). ',delta=0;
  if(g.doel==='afvallen'){
    if(pct>-0.2){txt+='Je valt (nog) nauwelijks af. Gezond tempo is 0,5–1% per week. Kijk eerst of je elke dag alles invult; klopt dat, verlaag dan je dagdoel met ongeveer 150 kcal of beweeg wat meer.';delta=-150}
    else if(pct<-1){txt+='Je valt sneller af dan 1% per week. Dat kost vaak spiermassa en energie. Verhoog je dagdoel met ongeveer 150 kcal en let op je eiwit.';delta=150}
    else txt+='Mooi tempo: tussen 0,2 en 1% per week. Ga zo door, verander nog niets.';
  }else if(g.doel==='aankomen'){
    if(pct<0.1){txt+='Je komt (nog) nauwelijks aan. Verhoog je dagdoel met ongeveer 150 kcal, bijvoorbeeld met een extra tussendoortje.';delta=150}
    else if(pct>0.6){txt+='Je komt sneller aan dan 0,5% per week; dan is het vaak vooral vet. Verlaag je dagdoel met ongeveer 100 kcal.';delta=-100}
    else txt+='Goed tempo om aan te komen (0,1–0,5% per week). Combineer het met krachttraining.';
  }else{
    if(pct>0.3){txt+='Je komt wat aan. Verlaag je dagdoel met ongeveer 100 kcal om op gewicht te blijven.';delta=-100}
    else if(pct<-0.3){txt+='Je valt wat af. Verhoog je dagdoel met ongeveer 100 kcal.';delta=100}
    else txt+='Je gewicht is stabiel: precies wat je wilt.';
  }
  if(wa.length>=3){const f=wa[Math.max(0,wa.length-5)],weeks=wa.length-1-Math.max(0,wa.length-5);if(weeks>0)txt+=' Over de laatste '+weeks+' weken gemiddeld '+((b.avg-f.avg)/weeks>0?'+':'')+n1((b.avg-f.avg)/weeks)+' kg per week.'}
  if(g.streef){const rest=b.avg-g.streef;if(Math.abs(rest)>=0.3)txt+=' Nog '+n1(Math.abs(rest))+' kg tot je streefgewicht van '+n1(g.streef)+' kg.';else txt+=' Je zit op je streefgewicht!'}
  return {txt,delta};
}
function viewBody(){
  const g=goals(),wa=weekAvgs(),last=bodyRows('w').slice(-1)[0],adv=weightAdvice(),m=MEASURES.find(x=>x[0]===st.measure),rows=bodyRows(st.measure);
  const first=rows[0],lastM=rows[rows.length-1];
  return '<section class="hero"><div class="wrap"><div class="datebar"><h2>Lichaam<small>Gewicht en afmetingen</small></h2></div>'+
   '<div class="kpis" style="margin:0"><div class="kpi"><b>'+(last?n1(last.v)+' kg':'–')+'</b><span>laatste weging'+(last?' ('+nice(last.d)+')':'')+'</span></div><div class="kpi"><b>'+(wa.length?n1(wa[wa.length-1].avg)+' kg':'–')+'</b><span>weekgemiddelde</span></div><div class="kpi"><b>'+(g.streef?n1(g.streef)+' kg':'–')+'</b><span>streefgewicht</span></div></div>'+
   '<div class="actions"><button class="btn" data-bodyadd style="background:#fff;color:#0e5a3a;border:0">'+I.plus+'Meting toevoegen</button></div></div></section>'+
  '<main class="wrap"><h2 class="sec">Verloop</h2><div class="seg">'+MEASURES.map(([k,n])=>'<button data-measure="'+k+'" class="'+(st.measure===k?'sel':'')+'">'+n+'</button>').join('')+'</div>'+
  (rows.length?'<svg class="chart" id="chart" role="img" aria-label="Grafiek van '+esc(m[1])+'"></svg><p class="note">'+(st.measure==='w'?'Punten = metingen, groene lijn = weekgemiddelde. Het weekgemiddelde is betrouwbaarder dan één weging.':'')+(rows.length>1?' Verschil sinds '+nice(first.d)+': '+(lastM.v-first.v>0?'+':'')+n1(lastM.v-first.v)+' '+m[2]+'.':'')+'</p>':'<div class="card"><b>Nog geen metingen van '+esc(m[1].toLowerCase())+'.</b><p class="note" style="margin:4px 0 0">Tik op "Meting toevoegen".</p></div>')+
  '<h2 class="sec" style="margin-top:24px">Advies op basis van je weekgemiddelde</h2><div class="card"><p style="margin:0">'+esc(adv.txt)+'</p>'+(adv.delta?'<div class="actions" style="padding-bottom:0"><button class="btn pri" data-adjust="'+adv.delta+'">Pas mijn dagdoel aan ('+(adv.delta>0?'+':'')+adv.delta+' kcal → '+n0(g.kcal+adv.delta)+')</button></div>':'')+'</div>'+
  (wa.length?'<h2 class="sec" style="margin-top:24px">Weekgemiddelden</h2>'+wa.slice(-8).reverse().map((x,i,arr)=>{const prev=arr[i+1];const d=prev?x.avg-prev.avg:null;const good=d==null?'':(g.doel==='aankomen'?d>0:d<0)?'down':'up';return '<div class="wk"><span>Week van '+nice(x.w)+' <small class="note">('+x.n+'× gewogen)</small></span><b>'+n1(x.avg)+' kg</b><span class="'+good+'">'+(d==null?'':(d>0?'+':'')+n1(d))+'</span></div>'}).join(''):'')+
  (Object.keys(S.body).length?'<h2 class="sec" style="margin-top:24px">Alle metingen</h2><ul class="list">'+Object.keys(S.body).sort().reverse().slice(0,40).map(d=>'<li><button class="row" data-bodyedit="'+d+'">'+nice(d)+' '+pk(d).getFullYear()+'<small>'+MEASURES.filter(([k])=>S.body[d][k]!=null&&S.body[d][k]!=='').map(([k,n,u])=>n+' '+n1(S.body[d][k])+' '+u).join(' · ')+'</small></button></li>').join('')+'</ul>':'')+
  (last&&Math.abs(last.v-g.w)>=1?'<div class="calc">Je laatste gewicht ('+n1(last.v)+' kg) wijkt af van het gewicht in je doelen ('+n1(g.w)+' kg). <button class="linkb" data-syncw="'+last.v+'">Gewicht in mijn doelen bijwerken</button></div>':'')+
  '</main>';
}
function openBody(d0){
  const d=d0||today(),cur=S.body[d]||{};
  sheet(d0?'Meting bewerken':'Meting toevoegen','<label class="f" for="bd">Datum</label><input type="date" id="bd" value="'+d+'">'+
   '<div class="frow">'+MEASURES.map(([k,n,u])=>'<div><label class="f" for="b_'+k+'">'+n+' ('+u+')</label><input type="number" inputmode="decimal" step="0.1" id="b_'+k+'" value="'+esc(cur[k]??'')+'"></div>').join('')+'</div>'+
   '<p class="note">Vul alleen in wat je wilt; de rest mag leeg. Meet afmetingen altijd op dezelfde plek, bijvoorbeeld de taille ter hoogte van je navel.</p>'+
   '<div class="actions"><button class="btn pri" id="ok">Opslaan</button>'+(d0?'<button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>');
  $('#ok').onclick=()=>{const date=$('#bd').value;if(!date)return;const o={};MEASURES.forEach(([k])=>{const v=$('#b_'+k).value;if(v!=='')o[k]=num(v)});
    if(!Object.keys(o).length){toast('Vul minstens één waarde in');return}
    if(d0&&date!==d0)del('body',d0);put('body',date,{...(date!==d0?S.body[date]||{}:{}),...o});closeSheet();toast('Meting opgeslagen')};
  if(d0)$('#rm').onclick=()=>{const old=S.body[d0];del('body',d0);closeSheet();toast('Meting verwijderd','Ongedaan maken',()=>put('body',d0,old))};
}
let chartRO=null;
function drawChart(){
  const svg=document.getElementById('chart');if(!svg)return;
  if(chartRO)chartRO.disconnect();
  const draw=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;
    const rows=bodyRows(st.measure).map(x=>({t:pk(x.d).getTime(),v:+x.v}));if(!rows.length){svg.innerHTML='';return}
    const avg=st.measure==='w'?weekAvgs().map(x=>({t:pk(x.w).getTime()+3*864e5,v:x.avg})):[];
    const all=[...rows,...avg],g=goals();if(st.measure==='w'&&g.streef)all.push({t:rows[0].t,v:+g.streef});
    let t0=Math.min(...all.map(x=>x.t)),t1=Math.max(...all.map(x=>x.t));if(t1-t0<6*864e5){t0-=3*864e5;t1+=3*864e5}
    let v0=Math.min(...all.map(x=>x.v)),v1=Math.max(...all.map(x=>x.v));const pad=Math.max(.5,(v1-v0)*.15);v0-=pad;v1+=pad;
    const L=40,R=10,Tp=10,B=26,X=t=>L+(t-t0)/(t1-t0)*(W-L-R),Y=v=>Tp+(1-(v-v0)/(v1-v0))*(H-Tp-B);
    let s='';for(let i=0;i<=4;i++){const v=v0+(v1-v0)*i/4;s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="var(--line)"/><text x="'+(L-6)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+n1(v)+'</text>'}
    const ticks=Math.min(5,Math.max(2,Math.floor((W-L)/90)));for(let i=0;i<=ticks;i++){const t=t0+(t1-t0)*i/ticks,d=new Date(t);s+='<text x="'+X(t)+'" y="'+(H-6)+'" text-anchor="'+(i===0?'start':i===ticks?'end':'middle')+'">'+d.getDate()+' '+MON[d.getMonth()]+'</text>'}
    if(st.measure==='w'&&g.streef)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(g.streef)+'" y2="'+Y(g.streef)+'" stroke="var(--acc)" stroke-dasharray="5 5"/><text x="'+(W-R)+'" y="'+(Y(g.streef)-5)+'" text-anchor="end" style="fill:var(--acc)">streef</text>';
    s+='<polyline fill="none" stroke="'+(avg.length?'var(--mut)':'var(--g)')+'" stroke-opacity="'+(avg.length?.5:1)+'" stroke-width="2" points="'+rows.map(r=>X(r.t)+','+Y(r.v)).join(' ')+'"/>';
    s+=rows.map(r=>'<circle cx="'+X(r.t)+'" cy="'+Y(r.v)+'" r="3.5" fill="var(--bg)" stroke="var(--mut)" stroke-width="2"/>').join('');
    if(avg.length)s+='<polyline fill="none" stroke="var(--ok)" stroke-width="3.5" stroke-linejoin="round" points="'+avg.map(r=>X(r.t)+','+Y(r.v)).join(' ')+'"/>'+avg.map(r=>'<circle cx="'+X(r.t)+'" cy="'+Y(r.v)+'" r="4.5" fill="var(--ok)"/>').join('');
    svg.innerHTML=s};
  chartRO=new ResizeObserver(draw);chartRO.observe(svg);draw();
}

/* ---------- KOELKAST, suggesties en boodschappenlijst ---------- */
function remaining(k){const g=goals(),t=tot(dayItems(k));return {kcal:g.kcal-t.kcal,p:g.p-t.p,c:g.c-t.c,f:g.f-t.f,vz:g.vz-t.vz}}
function target(rem){return rem.kcal>900?600:rem.kcal>450?Math.round(rem.kcal*.75/10)*10:Math.max(120,rem.kcal)}
function wantShares(rem){let a=Math.max(rem.p,0)*4,b=Math.max(rem.c,0)*4,c=Math.max(rem.f,0)*9,s=a+b+c;if(s<50){a=.3;b=.4;c=.3;s=1}return [a/s,b/s,c/s]}
function score(m,T,w,rem){const k=m.kcal||1,sh=[m.p*4/k,m.c*4/k,m.f*9/k];return Math.abs(m.kcal-T)/T*1.4+Math.abs(sh[0]-w[0])*1.6+Math.abs(sh[1]-w[1])+Math.abs(sh[2]-w[2])-(rem.vz>3?Math.min(m.vz,rem.vz)/rem.vz*.3:0)}
function fridgeCombos(rem){
  const its=Object.keys(S.fridge).map(prod).filter(Boolean),T=target(rem),w=wantShares(rem),out=[],n=Math.min(its.length,24);
  const tryC=c=>{if(c.every(p=>p.side))return;const k0=c.reduce((a,p)=>a+p.kcal*p.por[0].g/100,0);if(k0<=0)return;const s=Math.min(2,Math.max(.5,T/k0));
    const parts=c.map(p=>{const g=Math.max(5,Math.round(p.por[0].g*s/5)*5);return {pr:p,g,...forG(p,g)}});const m=tot(parts);out.push({parts,m,sc:score(m,T,w,rem)+c.length*.04})};
  for(let i=0;i<n;i++){tryC([its[i]]);for(let j=i+1;j<n;j++){tryC([its[i],its[j]]);for(let l=j+1;l<n;l++)tryC([its[i],its[j],its[l]])}}
  out.sort((a,b)=>a.sc-b.sc);const pick=[];
  for(const o of out){if(pick.length>=3)break;const ids=o.parts.map(x=>x.pr.id);if(pick.some(q=>q.parts.filter(x=>ids.includes(x.pr.id)).length>=Math.min(2,ids.length)))continue;pick.push(o)}
  return pick.map(o=>{const ps=o.parts.slice().sort((a,b)=>(a.pr.side?1:0)-(b.pr.side?1:0)||b.kcal-a.kcal);
    return {name:ps[0].pr.name+(ps.length>1?' met '+ps.slice(1).map(x=>x.pr.name.toLowerCase()).join(' en '):''),parts:ps.map(x=>({name:x.pr.name,brand:x.pr.brand||'',pid:x.pr.id,g:x.g,amt:n0(x.g)+' g',...forG(x.pr,x.g)})),m:o.m,miss:[]}});
}
function recipeList(rem){
  const T=target(rem),w=wantShares(rem);
  return RECIPES.map(r=>{const parts=r.ing.map(([id,g])=>{const p=prod(id);return {name:p.name,pid:id,g,amt:g+' g',...forG(p,g)}});
    let m=tot(parts),x=1;if(m.kcal>T*1.25&&m.kcal*.5<=T*1.25)x=Math.max(.5,Math.round(T/m.kcal*4)/4);
    const sp=parts.map(q=>({...q,g:Math.round(q.g*x),amt:Math.round(q.g*x)+' g',kcal:q.kcal*x,p:q.p*x,c:q.c*x,f:q.f*x,vz:q.vz*x}));m=tot(sp);
    const miss=r.ing.filter(([id])=>!S.fridge[id]).map(([id])=>({id,name:prod(id).name}));
    return {name:r.name+(x!==1?' ('+(x===.5?'halve':n1(x)+'×')+' portie)':''),base:r.name,parts:sp,m,miss,sc:score(m,T,w,rem)+(m.kcal>rem.kcal+60?2:0)}}).sort((a,b)=>a.sc-b.sc);
}
let sugCache=[];
function sugCard(s,i){
  sugCache[i]=s;
  return '<article class="card sug"><h4>'+esc(s.name)+'</h4>'+(s.miss.length?'<p class="need">Nog nodig: '+esc(s.miss.map(x=>x.name.toLowerCase()).join(', '))+'</p>':'')+
  '<ul>'+s.parts.map(p=>'<li>'+esc(p.name)+' – '+esc(p.amt)+'</li>').join('')+'</ul>'+
  '<div class="mac"><span><b>'+n0(s.m.kcal)+'</b> kcal</span><span><span class="dot" style="background:var(--p)"></span>'+n0(s.m.p)+' g eiwit</span><span><span class="dot" style="background:var(--c)"></span>'+n0(s.m.c)+' g koolh.</span><span><span class="dot" style="background:var(--f)"></span>'+n0(s.m.f)+' g vet</span><span><span class="dot" style="background:var(--vz)"></span>'+n1(s.m.vz)+' g vezels</span></div>'+
  '<div class="actions"><button class="btn pri" data-sug="'+i+'">'+I.plus+'Zet op '+esc(nice(st.date))+'</button>'+(s.miss.length?'<button class="btn" data-sugshop="'+i+'">Op boodschappenlijst</button>':'')+'</div></article>';
}
function viewFridge(){
  const segs='<div class="seg">'+[['koelkast','Koelkast'],['boodschappen','Boodschappenlijst'+(()=>{const n=Object.values(S.shop).filter(x=>!x.done).length;return n?' ('+n+')':''})()]].map(([v,n])=>'<button data-kseg="'+v+'" class="'+(st.kseg===v?'sel':'')+'">'+n+'</button>').join('')+'</div>';
  if(st.kseg==='boodschappen')return viewShop(segs);
  const k=st.date,rem=remaining(k);sugCache=[];
  const fr=Object.keys(S.fridge).map(prod).filter(Boolean).sort((a,b)=>a.name.localeCompare(b.name));
  const combos=fr.length?fridgeCombos(rem):[],recs=recipeList(rem),inHouse=recs.filter(r=>!r.miss.length).slice(0,2),other=recs.filter(r=>r.miss.length&&r.miss.length<=2).slice(0,4);
  let i=0;
  const head=rem.kcal>0?'Je hebt op '+esc(nice(k))+' nog <b>'+n0(rem.kcal)+' kcal</b> over'+(rem.p>5?', waarvan je vooral nog <b>'+n0(rem.p)+' g eiwit</b> kunt gebruiken':'')+'.':'Je zit op of boven je doel. Hieronder staan alleen lichte opties.';
  return '<section class="hero"><div class="wrap">'+segs+'<div class="datebar"><button class="icon-btn" data-nav="-1" aria-label="Vorige dag">'+I.l+'</button><h2>Mijn koelkast<small>Suggesties voor '+esc(nice(k))+'</small></h2><button class="icon-btn" data-nav="1" aria-label="Volgende dag">'+I.r+'</button></div>'+
  '<p style="margin:0 0 14px">'+head+'</p><div class="chips">'+(fr.length?fr.map(p=>'<span class="chip">'+esc(p.name)+'<button data-unfridge="'+esc(p.id)+'" aria-label="'+esc(p.name)+' uit koelkast halen">'+I.x+'</button></span>').join(''):'<span style="opacity:.85">Je koelkast is nog leeg.</span>')+
  '</div><div class="actions"><button class="btn" data-fridgeadd style="background:#fff;color:#0e5a3a;border:0">'+I.plus+'Producten toevoegen</button>'+(fr.length?'':'<button class="chip-on" data-fridgebasic style="height:44px">Vul met basisproducten</button>')+'</div></div></section>'+
  '<main class="wrap"><h2 class="sec">A · Maak het met wat je in huis hebt</h2><p class="lead">Samengesteld uit je koelkast, passend bij je resterende calorieën en macro\'s.</p>'+
  (fr.length?'<div class="grid2">'+[...combos,...inHouse].map(s=>sugCard(s,i++)).join('')+'</div>':'<p class="lead">Zet eerst een paar producten in je koelkast.</p>')+
  '<h2 class="sec" style="margin-top:28px">B · Ideeën met andere producten</h2><p class="lead">Recepten en snacks die goed passen. Wat je mist, zet je met één tik op je boodschappenlijst.</p>'+
  '<div class="grid2">'+other.map(s=>sugCard(s,i++)).join('')+'</div><p class="note">Voedingswaarden zijn gemiddelden van gangbare producten.</p></main>';
}
function addSug(ix){
  const s=sugCache[ix];if(!s)return;
  sheet('Toevoegen','<p>'+esc(s.name)+'</p><label class="f" for="slotSel">Moment</label>'+slotSel('slotSel',st.ks)+'<div class="actions"><button class="btn pri" id="ok">Zet op '+esc(nice(st.date))+'</button><button class="btn" id="asmeal">En bewaar als maaltijd</button></div>');
  const go=asMeal=>{const slot=$('#slotSel').value;st.ks=slot;const it={id:uid(),name:s.name,amt:s.parts.length+' producten',x:1,parts:s.parts,slot,kcal:s.m.kcal,p:s.m.p,c:s.m.c,f:s.m.f,vz:s.m.vz};
    if(asMeal){const mid='m'+uid();put('meals',mid,{name:s.name,items:s.parts});it.mid=mid}
    setDay(st.date,[...dayItems(st.date),it]);closeSheet();toast('Toegevoegd aan '+nice(st.date),'Bekijk dag',()=>{st.tab='dag';render()})};
  $('#ok').onclick=()=>go(false);$('#asmeal').onclick=()=>go(true);
}
function shopAdd(text,group,pid){const t=String(text).trim();if(!t)return;
  const ex=Object.entries(S.shop).find(([,x])=>!x.done&&x.text.toLowerCase()===t.toLowerCase()&&(x.group||'')===(group||''));if(ex)return;
  put('shop','s'+uid(),{text:t,group:group||'',pid:pid||'',done:false,at:Date.now()})}
function viewShop(segs){
  const its=Object.entries(S.shop).sort((a,b)=>(a[1].done-b[1].done)||a[1].at-b[1].at);
  const groups={};its.forEach(([id,x])=>{(groups[x.group||'']=groups[x.group||'']||[]).push([id,x])});
  const done=its.filter(([,x])=>x.done);
  return '<section class="hero"><div class="wrap">'+segs+'<div class="datebar"><h2>Boodschappenlijst<small>'+(its.length-done.length)+' nog te halen</small></h2></div>'+
   '<form id="shopf" style="display:flex;gap:8px"><input type="text" id="shopin" placeholder="Wat heb je nodig?" aria-label="Nieuw item" autocomplete="off" style="background:#fff;color:#13231b;border:0"><button class="btn" style="background:#fff;color:#0e5a3a;border:0">'+I.plus+'Toevoegen</button></form>'+
   '<div class="actions"><button class="btn" data-shopmeal style="background:rgba(255,255,255,.12);color:#fff;border:0">Gerecht of maaltijd erop zetten</button></div></div></section>'+
  '<main class="wrap">'+(its.length?Object.keys(groups).sort((a,b)=>a===''?-1:b===''?1:a.localeCompare(b)).map(gname=>'<h3 style="margin:14px 0 2px">'+(gname?esc(gname):'Losse boodschappen')+'</h3><ul class="list">'+groups[gname].map(([id,x])=>'<li class="'+(x.done?'done':'')+'"><button class="ckb" data-shop="'+esc(id)+'" aria-label="'+esc(x.text)+(x.done?' niet afgevinkt':' afvinken')+'">'+ck(x.done)+'</button><span class="t">'+esc(x.text)+'</span><button class="icon-btn" data-shopdel="'+esc(id)+'" aria-label="'+esc(x.text)+' verwijderen" style="color:var(--mut)">'+I.x+'</button></li>').join('')+'</ul>').join('')+
   (done.length?'<div class="actions"><button class="btn" data-shopclear>Afgevinkte weghalen ('+done.length+')</button>'+(done.some(([,x])=>x.pid)?'<button class="btn" data-shopfridge>Afgevinkte producten in koelkast</button>':'')+'</div>':''):'<div class="card"><b>Je lijst is leeg.</b><p class="note" style="margin:4px 0 0">Typ hierboven wat je nodig hebt, of zet een gerecht dat je wilt proberen erop: dan komen alle ingrediënten op je lijst.</p></div>')+'</main>';
}
function openShopMeal(){
  const ms=Object.entries(S.meals);
  sheet('Gerecht op je lijst','<p class="note" style="margin-top:0">Kies een recept of een eigen maaltijd. Alle ingrediënten komen op je lijst; wat al in je koelkast staat, laat de app weg.</p>'+
   '<h3 style="margin:10px 0 0;font-size:17px">Recepten om te proberen</h3><ul class="list">'+RECIPES.map((r,i)=>'<li><span class="t">'+esc(r.name)+'<small>'+r.ing.map(([id])=>prod(id).name).join(', ')+'</small></span><button class="fr" data-shr="'+i+'">Op lijst</button></li>').join('')+'</ul>'+
   (ms.length?'<h3 style="margin:16px 0 0;font-size:17px">Mijn maaltijden</h3><ul class="list">'+ms.map(([id,m])=>'<li><span class="t">'+esc(m.name)+'<small>'+m.items.map(i=>esc(i.name)).join(', ')+'</small></span><button class="fr" data-shm="'+esc(id)+'">Op lijst</button></li>').join('')+'</ul>':''));
  $('#sh').onclick=e=>{const a=e.target.closest('[data-shr]'),b=e.target.closest('[data-shm]');
    if(a){const r=RECIPES[+a.dataset.shr];let n=0;r.ing.forEach(([id])=>{if(!S.fridge[id]){shopAdd(prod(id).name,r.name,id);n++}});a.textContent=n?'Toegevoegd':'Alles in huis';a.classList.add('on')}
    if(b){const m=S.meals[b.dataset.shm];let n=0;m.items.forEach(i=>{if(!(i.pid&&S.fridge[i.pid])){shopAdd(i.name+(i.brand?' ('+i.brand+')':''),m.name,i.pid);n++}});b.textContent=n?'Toegevoegd':'Alles in huis';b.classList.add('on')}};
}
function openFridgeAdd(){
  sheet('Wat heb je in huis?','<input type="search" id="fq" placeholder="Zoek product" aria-label="Zoek product"><ul class="list" id="fl" style="margin-top:8px"></ul>');
  const fill=q=>{q=q.toLowerCase();$('#fl').innerHTML=prods().filter(p=>!q||(p.name+' '+(p.brand||'')).toLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name)).map(p=>'<li><span class="t">'+esc(p.name)+'<small>'+esc(brandOf(p))+'</small></span><button class="fr'+(S.fridge[p.id]?' on':'')+'" data-tf="'+esc(p.id)+'">'+(S.fridge[p.id]?'In koelkast':'Toevoegen')+'</button></li>').join('')};
  fill('');$('#fq').addEventListener('input',e=>fill(e.target.value));
  $('#fl').onclick=e=>{const b=e.target.closest('[data-tf]');if(!b)return;toggleFridge(b.dataset.tf);b.classList.toggle('on',!!S.fridge[b.dataset.tf]);b.textContent=S.fridge[b.dataset.tf]?'In koelkast':'Toevoegen'};
}
function toggleFridge(id){if(S.fridge[id])del('fridge',id);else put('fridge',id,{at:Date.now()})}

/* ---------- MEER: producten, maaltijden, synchroniseren, back-up ---------- */
function viewMore(){
  const seg=st.mseg;let body='';
  if(seg==='maaltijden'){const ms=Object.entries(S.meals).sort((a,b)=>a[1].name.localeCompare(b[1].name));
    body='<p class="lead">Producten die je vaak samen eet, in één keer toevoegen. Tip: selecteer items op een dag en kies "Als maaltijd".</p><div class="actions" style="padding-top:0"><button class="btn pri" data-newmeal>'+I.plus+'Nieuwe maaltijd</button></div>'+
    (ms.length?'<ul class="list">'+ms.map(([id,m])=>{const t=tot(m.items);return '<li><button class="row" data-editmeal="'+esc(id)+'">'+esc(m.name)+'<small>'+m.items.map(i=>esc(i.name)).join(', ')+' · '+n0(t.kcal)+' kcal · E '+n0(t.p)+' g</small></button><button class="fr" data-usemeal="'+esc(id)+'">+ Dag</button></li>'}).join('')+'</ul>':'<div class="card"><b>Nog geen eigen maaltijden.</b><p class="note" style="margin:4px 0 0">Bijvoorbeeld je vaste ontbijt: havermout, melk en blauwe bessen.</p></div>');
  }else if(seg==='producten'){
    const q=(st.pq||'').toLowerCase();const ps=prods().filter(p=>!q||(p.name+' '+(p.brand||'')).toLowerCase().includes(q)).sort((a,b)=>(a.cat?1:0)-(b.cat?1:0)||a.name.localeCompare(b.name));
    body='<p class="lead">Tik op een product om de waarden per 100 g, het merk of de portie te wijzigen. Eigen en gescande producten staan bovenaan.</p><div style="display:flex;gap:8px"><input type="search" id="pq" placeholder="Zoek product of merk" value="'+esc(st.pq||'')+'" aria-label="Zoek product"><button class="btn pri" data-newprod>'+I.plus+'Nieuw</button></div>'+
     '<ul class="list" style="margin-top:8px">'+ps.map(p=>'<li><button class="row" data-editprod="'+esc(p.id)+'"><b style="font-weight:600">'+esc(p.name)+'</b><small>'+esc(brandOf(p))+(p.edited?' · aangepast':'')+'</small><small>Per 100 g: '+n0(p.kcal)+' kcal · '+macLine(p)+'</small></button><button class="fr'+(S.fridge[p.id]?' on':'')+'" data-tf2="'+esc(p.id)+'">'+(S.fridge[p.id]?'In koelkast':'Koelkast +')+'</button></li>').join('')+'</ul>';
  }else{
    const c=Sync.cfg;
    body='<div class="card"><h3 style="margin:0 0 6px">Synchroniseren tussen telefoon en computer</h3>'+
     (!c?'<p style="margin:0 0 8px">Nu staat alles alleen op dit toestel. Wil je op je telefoon én computer dezelfde gegevens? Koppel dan een gratis Supabase-project (stappen staan in de handleiding).</p>'+
       '<label class="f" for="sburl">Project URL</label><input type="url" id="sburl" placeholder="https://xxxx.supabase.co" autocomplete="off">'+
       '<label class="f" for="sbkey">Publieke sleutel (anon / publishable key)</label><input type="text" id="sbkey" autocomplete="off">'+
       '<div class="actions"><button class="btn pri" id="sbconnect">Koppelen</button></div>'+
       '<details><summary class="linkb" style="list-style:none;cursor:pointer">Code voor de SQL Editor van Supabase</summary><div class="actions" style="padding-top:4px"><button class="btn" id="copysql">Kopieer code</button></div><pre class="sql">'+esc(SQL)+'</pre></details>'
     :!Sync.user?'<p style="margin:0 0 8px">Gekoppeld aan <b>'+esc(c.url.replace('https://',''))+'</b>. Log in met hetzelfde e-mailadres en wachtwoord op al je toestellen.</p>'+
       '<label class="f" for="sbem">E-mailadres</label><input type="email" id="sbem" autocomplete="email"><label class="f" for="sbpw">Wachtwoord</label><input type="password" id="sbpw" autocomplete="current-password">'+
       '<div class="actions"><button class="btn pri" id="sbin">Inloggen</button><button class="btn" id="sbup">Account aanmaken</button><button class="btn" id="sbforget">Ontkoppelen</button></div><p class="note" id="sbmsg"></p>'
     :'<p style="margin:0">Ingelogd als <b>'+esc(Sync.user.email||'')+'</b>. '+(Sync.err?esc(Sync.err):Sync.last?'Laatst gesynchroniseerd om '+Sync.last.toLocaleTimeString('nl-NL',{hour:'2-digit',minute:'2-digit'})+'.':'')+'</p><div class="actions"><button class="btn pri" id="sbnow">Nu synchroniseren</button><button class="btn" id="sbout">Uitloggen</button></div>')+
     '</div><div class="card" style="margin-top:12px"><h3 style="margin:0 0 6px">Back-up</h3><p style="margin:0 0 8px">Bewaar af en toe een kopie van al je gegevens als bestand, of zet een kopie terug.</p><div class="actions" style="padding:0"><button class="btn" id="bkdown">Back-up downloaden</button><label class="btn filebtn">Back-up terugzetten<input type="file" id="bkup" accept="application/json,.json"></label></div></div>'+
     '<div class="card" style="margin-top:12px"><h3 style="margin:0 0 6px">Installeren als app</h3><p style="margin:0">iPhone: open deze pagina in Safari, tik op Delen en kies "Zet op beginscherm". Android: tik in Chrome op ⋮ en kies "App installeren" of "Toevoegen aan startscherm".</p></div>'+
     '<p class="note" style="margin-top:14px">Productgegevens van scans komen van Open Food Facts (openfoodfacts.org), een open database die door vrijwilligers wordt bijgehouden. Controleer de waarden met de verpakking.</p>';
  }
  return '<main class="wrap"><h2 class="sec">Meer</h2><div class="seg">'+[['maaltijden','Mijn maaltijden'],['producten','Producten'],['instellingen','Synchroniseren en back-up']].map(([v,n])=>'<button data-mseg="'+v+'" class="'+(seg===v?'sel':'')+'">'+n+'</button>').join('')+'</div>'+body+'</main>';
}
function bindMore(){
  const pq=$('#pq');if(pq)pq.addEventListener('input',e=>{st.pq=e.target.value;const pos=e.target.selectionStart;render();const n=$('#pq');n.focus();try{n.setSelectionRange(pos,pos)}catch(x){}});
  const b=(id,f)=>{const el=$(id);if(el)el.onclick=f};
  b('#sbconnect',async()=>{const u=$('#sburl').value,k=$('#sbkey').value;if(!/^https:\/\/.+/.test(u.trim())||k.trim().length<20){toast('Vul de URL en de sleutel in');return}await Sync.connect(u,k);render()});
  b('#copysql',async()=>{try{await navigator.clipboard.writeText(SQL);toast('Code gekopieerd')}catch(e){toast('Kopiëren lukte niet: selecteer de code zelf')}});
  const msg=t=>{const m=$('#sbmsg');if(m)m.textContent=t};
  b('#sbin',async()=>{try{msg('Inloggen…');await Sync.signIn($('#sbem').value.trim(),$('#sbpw').value);render()}catch(e){msg('Inloggen lukte niet: '+e.message)}});
  b('#sbup',async()=>{const pw=$('#sbpw').value;if(pw.length<8){msg('Kies een wachtwoord van minstens 8 tekens.');return}try{msg('Account aanmaken…');const d=await Sync.signUp($('#sbem').value.trim(),pw);msg(d.session?'Account gemaakt en ingelogd.':'Account gemaakt. Open de bevestigingsmail en klik op de link; log daarna hier in.');render()}catch(e){msg('Dat lukte niet: '+e.message)}});
  b('#sbforget',()=>{Sync.forget();render()});
  b('#sbnow',async()=>{await Sync.now();render();toast(Sync.err||'Gesynchroniseerd')});
  b('#sbout',async()=>{await Sync.signOut();render()});
  b('#bkdown',()=>{const blob=new Blob([JSON.stringify({app:'mijn-voeding',versie:1,datum:new Date().toISOString(),S},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mijn-voeding-backup-'+today()+'.json';document.body.appendChild(a);a.click();a.remove()});
  const up=$('#bkup');if(up)up.onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(!j.S)throw 0;let n=0;KINDS.forEach(k=>Object.entries(j.S[k]||{}).forEach(([id,v])=>{put(k,id,v);n++}));toast(n+' onderdelen teruggezet')}catch(x){toast('Dit is geen geldige back-up')}e.target.value=''};
}

/* ---------- Klikken ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t||t.closest('#sh'))return;
  const d=t.dataset;
  if(d.tab){st.tab=d.tab;st.sel=null;if(d.tab==='week')st.week=monday(st.date);render();scrollTo(0,0);return}
  if(d.date){st.date=d.date;st.sel=null;render();return}
  if(d.nav){st.date=addD(st.date,+d.nav);st.sel=null;render();return}
  if('today' in d){st.date=today();st.sel=null;render();return}
  if(d.add){openAdd(d.add);return}
  if(d.tsel){const s=st.sel.ids;s.has(d.tsel)?s.delete(d.tsel):s.add(d.tsel);render();return}
  if(d.entry){if(st.sel&&st.sel.date===st.date){const s=st.sel.ids;s.has(d.entry)?s.delete(d.entry):s.add(d.entry);render()}else openEntry(d.entry);return}
  if('selstart' in d){st.sel={date:st.date,ids:new Set()};render();return}
  if(d.selslot){const its=dayItems(st.date).filter(i=>i.slot===d.selslot),all=its.every(i=>st.sel.ids.has(i.id));its.forEach(i=>all?st.sel.ids.delete(i.id):st.sel.ids.add(i.id));render();return}
  if(d.water){setWater(st.date,((S.days[st.date]&&S.days[st.date].water)||0)+ +d.water);return}
  if('copy' in d){openCopyTo(dayItems(st.date),'hele dag ('+nice(st.date)+')',false);return}
  if('copyfrom' in d){openCopy();return}
  if(d.copyslot){const n=SLOTS.find(x=>x[0]===d.copyslot)[1];openCopyTo(dayItems(st.date).filter(i=>i.slot===d.copyslot),n.toLowerCase()+' van '+nice(st.date),false);return}
  if(t.id==='btnCal'){openCal();return}
  if(t.id==='btnGoals'||'goals' in d){openGoals();return}
  if(d.wnav){st.week=addD(st.week,+d.wnav);render();return}
  if('copyweek' in d){copyWeek();return}
  if('bodyadd' in d){openBody();return}
  if(d.bodyedit){openBody(d.bodyedit);return}
  if(d.measure){st.measure=d.measure;render();return}
  if(d.adjust){const s=S.settings.main||{},g=goals();put('settings','main',{...s,kcal:g.kcal+ +d.adjust});toast('Dagdoel is nu '+n0(g.kcal+ +d.adjust)+' kcal');return}
  if(d.syncw){put('settings','main',{...(S.settings.main||{}),w:+d.syncw});toast('Gewicht bijgewerkt. Kijk bij je doelen of je het advies wilt overnemen.','Doelen',openGoals);return}
  if(d.kseg){st.kseg=d.kseg;render();return}
  if(d.unfridge){const id=d.unfridge;del('fridge',id);toast((prod(id)||{}).name+' uit je koelkast','Ongedaan maken',()=>put('fridge',id,{at:Date.now()}));return}
  if('fridgeadd' in d){openFridgeAdd();return}
  if('fridgebasic' in d){['kwark','ei','banaan','appel','bessen','pinda','kip','brood','tomaat','komkommer','kaas','havermout','melk'].forEach(id=>put('fridge',id,{at:Date.now()}));return}
  if(d.sug){addSug(+d.sug);return}
  if(d.sugshop){const s=sugCache[+d.sugshop];if(s){s.miss.forEach(x=>shopAdd(x.name,s.base,x.id));toast(nItems(s.miss.length)+' op je boodschappenlijst','Bekijk',()=>{st.kseg='boodschappen';render()})}return}
  if(d.shop){const x=S.shop[d.shop];if(x)put('shop',d.shop,{...x,done:!x.done});return}
  if(d.shopdel){const id=d.shopdel,old=S.shop[id];del('shop',id);toast(old.text+' verwijderd','Ongedaan maken',()=>put('shop',id,old));return}
  if('shopclear' in d){const old=Object.entries(S.shop).filter(([,x])=>x.done);old.forEach(([id])=>del('shop',id));toast(nItems(old.length)+' weggehaald','Ongedaan maken',()=>old.forEach(([id,x])=>put('shop',id,x)));return}
  if('shopfridge' in d){let n=0;Object.values(S.shop).forEach(x=>{if(x.done&&x.pid&&prod(x.pid)&&!S.fridge[x.pid]){put('fridge',x.pid,{at:Date.now()});n++}});toast(n+' producten in je koelkast gezet');return}
  if('shopmeal' in d){openShopMeal();return}
  if(d.mseg){st.mseg=d.mseg;render();return}
  if('newmeal' in d){openMealForm(null);return}
  if(d.editmeal){openMealForm(d.editmeal);return}
  if(d.usemeal){addCtx={slot:defSlot(),date:st.date};openMealAmount(d.usemeal);return}
  if('newprod' in d){addCtx=null;openProductForm(null,false);return}
  if(d.editprod){openProductForm(d.editprod,false);return}
  if(d.tf2){toggleFridge(d.tf2);return}
});
/* klikken binnen het venster van "toevoegen" */
$('#sh').addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t||!addCtx||!$('#res'))return;const d=t.dataset;
  if(d.atab){addCtx.tab=d.atab;fillRes();return}
  if(d.asel){addCtx.sel.has(d.asel)?addCtx.sel.delete(d.asel):addCtx.sel.set(d.asel,1);fillRes();return}
  if(d.apick){if(d.apick[0]==='m')openMealAmount(d.apick.slice(2));else openAmount(d.apick.slice(2));return}
  if(d.osel){const id=saveOff(addCtx.online[+d.osel]);addCtx.sel.set('p:'+id,1);fillRes();return}
  if(d.opick){openAmount(saveOff(addCtx.online[+d.opick]));return}
});
document.addEventListener('submit',e=>{if(e.target.id==='shopf'){e.preventDefault();const v=$('#shopin').value;if(v.trim()){shopAdd(v,'');setTimeout(()=>{const i=$('#shopin');if(i)i.focus()},50)}}});

/* ---------- Opstarten ---------- */
loadStore();render();setStatus();Sync.init().then(()=>{if(st.tab==='meer')render()});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
