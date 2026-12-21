/* Mijn voeding – schermen en knoppen */
{
/* ---------- Hulpjes ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf0=new Intl.NumberFormat('nl-BE',{maximumFractionDigits:0}),nf1=new Intl.NumberFormat('nl-BE',{maximumFractionDigits:1});
const n0=x=>nf0.format(Math.round(x||0)),n1=x=>nf1.format(x||0);
const num=v=>+String(v??'').replace(',','.')||0;
const r1=x=>Math.round((+x||0)*10)/10;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pk=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const addD=(k,n)=>{const d=pk(k);d.setDate(d.getDate()+n);return key(d)};
const diffD=(a,b)=>Math.round((pk(a)-pk(b))/864e5);
const today=()=>key(new Date());
const monday=k=>{const d=pk(k);d.setDate(d.getDate()-(d.getDay()+6)%7);return key(d)};
const nice=k=>{const d=pk(k);return DAYS[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()]};
const nItems=n=>n+(n===1?' item':' items');
const frac=n=>{const w=Math.floor(n+1e-9),h=n-w>.25&&n-w<.75;return (w?w:'')+(h?'½':'')||'0'};
const I={
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>',
 r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>',
 down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
 scan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 7V4h3M21 7V4h-3M3 17v3h3M21 17v3h-3M7 8v8M10 8v8M13 8v8M17 8v8"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L5 14h6l-1 7 8-11h-6z"/></svg>',
 spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></svg>',
 rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>',
 scale:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 9a5 5 0 0 1 8 0l-2.5 2.5"/></svg>',
 cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2.2 11h10.6L20.5 7H6.6"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>',
 pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'
};
const ck=on=>'<span class="ck'+(on?' on':'')+'">'+I.ok+'</span>';
const MC={p:'var(--p)',c:'var(--c)',f:'var(--f)',vz:'var(--vz)'};

/* ---------- Gegevens ---------- */
const goals=()=>{const s=S.settings.main||{},g={...DEF,...s,cyc:{...DEF.cyc,...(s.cyc||{})}};g.p=g.kcal*g.pp/100/4;g.c=g.kcal*g.pc/100/4;g.f=g.kcal*g.pf/100/9;return g};
const quiz=()=>goals().quiz||{};
const saveSet=o=>put('settings','main',{...(S.settings.main||{}),...o});
const fixP=p=>{const por=(p.por&&p.por.length?p.por:[{n:'100 g',g:100}]);return {brand:'',cat:'overig',tags:[],...p,vz:+p.vz||0,por}};
const prod=id=>{const c=CAT.find(p=>p.id===id),o=S.products[id];if(c)return o?fixP({...c,...o,id,isCat:true,edited:true}):c;return o?fixP({...o,id}):null};
const prods=()=>[...CAT.map(c=>prod(c.id)),...Object.keys(S.products).filter(id=>!CAT.some(c=>c.id===id)).map(prod)];
const dayItems=k=>(S.days[k]&&S.days[k].items)||[];
const tot=items=>items.reduce((a,i)=>({kcal:a.kcal+(+i.kcal||0),p:a.p+(+i.p||0),c:a.c+(+i.c||0),f:a.f+(+i.f||0),vz:a.vz+(+i.vz||0)}),{kcal:0,p:0,c:0,f:0,vz:0});
const forG=(p,g)=>({kcal:p.kcal*g/100,p:p.p*g/100,c:p.c*g/100,f:p.f*g/100,vz:(+p.vz||0)*g/100});
const macLine=m=>'<span class="slot-m">'+macDots(m)+'</span>';
const macDots=m=>[['p','eiwit'],['c','koolh.'],['f','vet'],['vz','vezels']].map(([k,n])=>'<span class="md"><i style="background:'+MC[k]+'"></i>'+n0(m[k])+' g '+n+'</span>').join('');
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}};
const slotName=s=>(SLOTS.find(x=>x[0]===s)||SLOTS[0])[1];
const pvHTML=m=>'<span><b>'+n0(m.kcal)+'</b>kcal</span><span><b>'+n1(m.p)+' g</b>eiwit</span><span><b>'+n1(m.c)+' g</b>koolh.</span><span><b>'+n1(m.f)+' g</b>vet</span><span><b>'+n1(m.vz||0)+' g</b>vezels</span>';
const brandOf=p=>p.brand?p.brand:(p.isCat?'Algemeen':'');
const catName=c=>(CATS.find(x=>x[0]===c)||CATS[CATS.length-1])[1];
/* realistische hoeveelheden: hele sneden, halve bananen, grammen afgerond */
function roundReal(p,g){
  if(p.un&&p.uw){const n=Math.max(p.st,Math.round(g/p.uw/p.st)*p.st);return Math.round(n*p.uw)}
  if(g<=0)return 0;if(g<30)return Math.max(5,Math.round(g/5)*5);if(g<200)return Math.round(g/5)*5;return Math.round(g/10)*10;
}
function amtText(p,g){
  if(p.un&&p.uw){const n=g/p.uw;if(Math.abs(n*2-Math.round(n*2))<.05)return frac(n)+' '+(n<=1?p.un[0]:p.un[1])+' ('+n0(g)+' g)'}
  return n0(g)+' g';
}
function setDay(k,items){const cur=S.days[k]||{};if(!items.length)return del('days',k);return put('days',k,{...cur,items})}

/* dieet en allergieën uit de quiz */
function allowed(p){
  if(!p)return false;const q=quiz(),t=p.tags||[];
  if(q.dieet==='vega'&&(t.includes('vlees')||t.includes('vis')))return false;
  if(q.dieet==='pesco'&&t.includes('vlees'))return false;
  if(q.dieet==='vegan'&&(t.includes('vlees')||t.includes('vis')||t.includes('lact')||t.includes('ei')||p.id==='honing'))return false;
  for(const x of (q.niet||[]))if(x!=='geen'&&t.includes(x))return false;
  return true;
}

/* recent en vaak gebruikt */
function usage(){
  const rec=[],seen=new Set(),cnt={},last={};
  Object.keys(S.days).sort().reverse().forEach(d=>{const its=dayItems(d);for(let i=its.length-1;i>=0;i--){const e=its[i];
    const k=e.pid?'p:'+e.pid:e.mid&&S.meals[e.mid]?'m:'+e.mid:null;if(!k)continue;
    cnt[k]=(cnt[k]||0)+1;if(!last[k])last[k]=e;if(!seen.has(k)){seen.add(k);rec.push(k)}}});
  const ok=k=>k[0]==='m'||prod(k.slice(2));
  return {rec:rec.filter(ok).slice(0,30),freq:Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).filter(ok).slice(0,30),cnt,last};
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
const st={tab:'dag',date:today(),week:monday(today()),mseg:'instellingen',pv:'overzicht',pm:'taille',per:'90',ks:defSlot(),sel:null,want:null,mood:'',pq:'',moreIdeas:false};

/* ---------- Melding ---------- */
let tt;
function toast(msg,label,fn){const el=$('#toast'),host=dlg.open?dlg:document.body;if(el.parentNode!==host)host.appendChild(el);$('#toastMsg').textContent=msg;const b=$('#toastBtn');b.textContent=label||'';b.classList.toggle('hid',!label);b.onclick=()=>{fn&&fn();hideT()};$('#toast').classList.remove('hid');clearTimeout(tt);tt=setTimeout(hideT,5000)}
function hideT(){$('#toast').classList.add('hid')}
window.toast=toast;

/* ---------- Venster ---------- */
const dlg=$('#dlg');let onClose=null;
function sheet(title,html,sub){
  if(onClose){const f=onClose;onClose=null;f()}
  $('#sh').onclick=null;
  $('#sh').innerHTML='<button class="handle" data-close aria-label="Venster sluiten"></button><div class="sh-h"><h3>'+esc(title)+(sub?'<small>'+esc(sub)+'</small>':'')+'</h3><button class="icon-btn" data-close aria-label="Sluiten">'+I.x+'</button></div>'+html;
  if(!dlg.open)dlg.showModal();$('#sh').scrollTop=0;
}
function closeSheet(){if(dlg.open)dlg.close()}
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))closeSheet()});
dlg.addEventListener('close',()=>{const el=$('#toast');if(el.parentNode===dlg)document.body.appendChild(el);if(onClose){const f=onClose;onClose=null;f()}});
/* venster naar beneden vegen om te sluiten */
let dr=null;
dlg.addEventListener('pointerdown',e=>{if(!e.target.closest('.handle,.sh-h')||e.target.closest('.sh-h button'))return;dr={y:e.clientY,dy:0};dlg.style.transition='none'});
dlg.addEventListener('pointermove',e=>{if(!dr)return;dr.dy=Math.max(0,e.clientY-dr.y);dlg.style.transform='translateY('+dr.dy+'px)'});
const drEnd=()=>{if(!dr)return;const far=dr.dy>90;dr=null;dlg.style.transition='transform .2s';dlg.style.transform='';if(far){dlg.style.transition='';closeSheet()}};
dlg.addEventListener('pointerup',drEnd);dlg.addEventListener('pointercancel',drEnd);
dlg.addEventListener('click',e=>{if(e.target.closest('.handle')&&dlg.style.transform)e.stopPropagation()},true);
const slotSel=(id,v)=>'<select id="'+id+'">'+SLOTS.map(([s,n])=>'<option value="'+s+'"'+(s===v?' selected':'')+'>'+n+'</option>').join('')+'</select>';
const momentSel=(id,v)=>'<details class="more"><summary><span>Moment: <b>'+slotName(v)+'</b></span><small>wijzigen</small><i class="chev">'+I.down+'</i></summary>'+slotSel(id,v).replace('<select','<select onchange="this.closest(\'details\').querySelector(\'b\').textContent=this.selectedOptions[0].text"')+'</details>';
const catSel=(id,v)=>'<select id="'+id+'">'+CATS.map(([c,n])=>'<option value="'+c+'"'+(c===v?' selected':'')+'>'+n+'</option>').join('')+'</select>';

/* ---------- Render ---------- */
let rT;
function render(){
  document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.toggle('sel',b.dataset.tab===st.tab));
  const v=$('#view');
  v.innerHTML=st.tab==='dag'?viewDay():st.tab==='week'?viewWeek():st.tab==='voortgang'?viewProgress():st.tab==='ideeen'?viewIdeas():st.tab==='lijst'?viewShop():viewMore();
  if(st.tab==='voortgang')drawChart();
  if(st.tab==='meer')bindMore();
  const nOpen=Object.values(S.shop).filter(x=>!x.done).length,lb=document.querySelector('nav.tabs [data-tab="lijst"]');
  if(lb){let nb=lb.querySelector('.nb');if(nOpen){if(!nb){nb=document.createElement('span');nb.className='nb';lb.appendChild(nb)}nb.textContent=nOpen}else if(nb)nb.remove()}
  $('#btnMore').classList.toggle('sel',st.tab==='meer');
  selbar();
}
onChange=()=>{clearTimeout(rT);rT=setTimeout(render,30)};

/* ---------- VANDAAG ---------- */
function insights(k){
  const g=goals(),t=tot(dayItems(k)),rem=g.kcal-t.kcal,q=quiz(),out=[],td=today(),h=new Date().getHours(),ci=cycInfo(k);
  if(!dayItems(k).length)out.push(k<td?'Op deze dag is niets ingevuld.':'Nog niets ingevuld. Begin met je ontbijt, of plan je dag vooruit.');
  else if(rem>0)out.push('Je hebt nog '+n0(rem)+' kcal over, met ruimte voor '+n0(Math.max(0,g.p-t.p))+' g eiwit en '+n0(Math.max(0,g.vz-t.vz))+' g vezels.');
  else out.push('Je zit '+n0(-rem)+' kcal boven je doel. Geen ramp: je weekbudget vangt dit op als je de komende dagen iets lichter eet.');
  if(k===td&&h>=15&&t.p<g.p*.5)out.push('Het is al namiddag en je zit pas op '+n0(t.p)+' g eiwit. Een bakje magere kwark of skyr (± 20 g) helpt je op weg.');
  if(dayItems(k).length&&t.vz<g.vz*.5&&(k<td||h>=17))out.push('Vezels blijven achter ('+n0(t.vz)+' van '+n0(g.vz)+' g). Groente bij je avondeten of een handje frambozen helpt.');
  const prev=[];for(let i=1;i<=7;i++){const d=addD(k,-i),x=dayItems(d);if(x.length)prev.push(tot(x).kcal)}
  if(prev.length>=3&&dayItems(k).length&&k<td){const a=prev.reduce((x,y)=>x+y,0)/prev.length;if(Math.abs(t.kcal-a)>300)out.push('Deze dag zat '+n0(Math.abs(t.kcal-a))+' kcal '+(t.kcal>a?'boven':'onder')+' je gemiddelde van de week ervoor.')}
  if(ci){out.push('Cyclusdag '+ci.day+' ('+ci.P.n.toLowerCase()+'): '+ci.P.tip);if(ci.ph==='lut')out.push('In deze fase verbruik je ongeveer 100–300 kcal meer. Trek is normaal: kies een eiwitrijke snack met magnesium, zoals kwark met pure chocolade of een handje amandelen.');if(ci.ph==='men')out.push('Denk aan ijzer: linzen, mager rood vlees of spinazie, samen met iets met vitamine C.')}
  if(q.trek==='avond'||q.trek==='laat'){if(k===td&&h<19&&rem>250)out.push('Je hebt \'s avonds vaak trek. Houd ongeveer 200 kcal over voor een avondsnack, dan blijft het binnen je budget.')}
  if((q.moeilijk||[]).includes('regelmaat')&&k===td&&h>=13&&!dayItems(k).some(i=>i.slot==='l'))out.push('Je wilde regelmatiger eten: heb je al geluncht?');
  let streak=0;for(let d=dayItems(td).length?td:addD(td,-1);dayItems(d).length;d=addD(d,-1))streak++;
  if(streak>=3)out.push('Je houdt al '+streak+' dagen op rij alles bij. Knap volgehouden!');
  if(k===td&&!dayItems(addD(td,1)).length&&h>=18)out.push('Tip: plan je ontbijt van morgen alvast, dan begin je rustig.');
  return out.slice(0,6);
}
function viewDay(){
  ensureReviews();
  const g=goals(),k=st.date,items=dayItems(k),t=tot(items),td=today();
  const rem=g.kcal-t.kcal,pct=Math.min(100,t.kcal/g.kcal*100),over=rem<0,mon=monday(k),ci=cycInfo(k),prev=addD(k,-1);
  let strip='';
  for(let i=0;i<7;i++){const d=addD(mon,i),dt=tot(dayItems(d)),w=Math.min(100,dt.kcal/g.kcal*100),c=cycInfo(d);
    strip+='<button data-date="'+d+'" class="'+(d===k?'sel ':'')+(d===td?'today':'')+'" aria-label="'+nice(d)+'">'+(c&&c.ph==='men'?'<span class="cy" style="background:var(--men)"></span>':'')+'<span>'+DAYS[pk(d).getDay()]+'</span><b>'+pk(d).getDate()+'</b><i><em class="'+(dt.kcal>g.kcal?'over':'')+'" style="width:'+w+'%"></em></i></button>'}
  let eat=0,plan=0;for(let i=0;i<7;i++){const d=addD(mon,i),c=tot(dayItems(d)).kcal;if(d<=td)eat+=c;else plan+=c}
  const wb=g.kcal*7,wo=eat+plan>wb,isFut=k>td;
  const label=k===td?'Vandaag':k===addD(td,1)?'Morgen':k===addD(td,-1)?'Gisteren':DAYL[pk(k).getDay()];
  const mac=[['Eiwit','p'],['Koolhydraten','c'],['Vet','f'],['Vezels','vz']].map(([n,x])=>
    '<div class="mrow"><span>'+n+'</span><span class="v">'+n0(t[x])+' / '+n0(g[x])+' g</span><div class="bar"><i style="width:'+Math.min(100,t[x]/g[x]*100)+'%;background:'+MC[x]+'"></i></div></div>').join('');
  const selOn=st.sel&&st.sel.date===k;
  const slots=SLOTS.map(([s,name])=>{
    const its=items.filter(i=>i.slot===s),sm=tot(its);
    if(!its.length){if(selOn)return '';const pv=dayItems(prev).filter(i=>i.slot===s);
      return '<div class="eslot"><button class="ea" data-add="'+s+'"><span class="add">'+I.plus+'</span>'+name+(isFut?'<small>plannen</small>':'')+'</button>'+(pv.length?'<button class="again" data-again="'+s+'" aria-label="'+name+' zoals '+(k===td?'gisteren':'de dag ervoor')+' ('+n0(tot(pv).kcal)+' kcal)">'+I.copy+(k===td?'Zoals gisteren':'Zoals dag ervoor')+'</button>':'')+'</div>'}
    return '<section class="slot"><div class="slot-h"><div class="tt"><h3>'+name+'<span class="k">'+n0(sm.kcal)+' kcal</span></h3><span class="slot-m">'+macDots(sm)+'</span></div>'+
    (selOn?'':'<button class="add" data-add="'+s+'" aria-label="'+name+' toevoegen">'+I.plus+'</button>')+'</div>'+
    '<ul class="items">'+its.map(i=>{const on=selOn&&st.sel.ids.has(i.id);return '<li class="'+(on?'on':'')+'">'+(selOn?'<button class="ckb" data-tsel="'+esc(i.id)+'" aria-label="Selecteer '+esc(i.name)+'">'+ck(on)+'</button>':'')+'<button class="e" data-entry="'+esc(i.id)+'"><span class="n">'+esc(i.name)+'<small>'+esc(i.amt||'')+'</small></span><span class="kc">'+n0(i.kcal)+'</span></button></li>'}).join('')+'</ul></section>'}).join('');
  const ins=insights(k),rv=latestUnseen(),bw=S.body[k]&&S.body[k].w;
  const nAll=Object.values(S.days).reduce((a,d)=>a+((d&&d.items)||[]).length,0);
  return '<section class="hero"><div class="wrap">'+
   '<div class="dayline"><button class="icon-btn" data-nav="-1" aria-label="Vorige dag">'+I.l+'</button><h2>'+label+'<small>'+pk(k).getDate()+' '+MONL[pk(k).getMonth()]+'</small>'+(isFut?'<span class="tag">Gepland</span>':'')+(ci?'<button class="cyc" data-cycinfo aria-label="Cyclus: dag '+ci.day+', '+ci.P.n+'"><i style="background:'+ci.P.kleur+'"></i>Dag '+ci.day+'</button>':'')+'</h2>'+(k!==td?'<button class="pill-on" data-today>Vandaag</button>':'')+'<button class="icon-btn" data-nav="1" aria-label="Volgende dag">'+I.r+'</button></div>'+
   '<div class="strip">'+strip+'</div>'+
   '<div class="sumcard"><button class="ring'+(over?' over':'')+'" style="--v:'+pct+'" data-goals aria-label="'+n0(Math.abs(rem))+' kcal '+(over?'te veel':'over')+'. Doelen openen"><div><strong>'+n0(Math.abs(rem))+'</strong><span>kcal '+(over?'te veel':'over')+'</span><small>'+n0(t.kcal)+' van '+n0(g.kcal)+'</small></div></button><div class="macros">'+mac+'</div>'+
   '<button class="wkline" data-gotab="week"><span>Week</span><span class="bbar'+(wo?' over':'')+'"><i class="eat" style="width:'+Math.min(100,eat/wb*100)+'%"></i><i class="plan" style="width:'+Math.max(0,Math.min(100-eat/wb*100,plan/wb*100))+'%"></i></span><span class="v">'+(wo?n0(eat+plan-wb)+' kcal te veel':'nog '+n0(wb-eat-plan)+' kcal')+'</span></button></div>'+
  '</div></section>'+
  '<main class="wrap">'+slots+
  (items.length&&!selOn&&nAll<40?'<p class="hint">Tik op een item om het te wijzigen. Veeg naar links om te verwijderen. Houd ingedrukt om er meerdere te kiezen.</p>':'')+
  (selOn?'':'<div class="mini">'+
   (rv?'<button class="mrow2" data-review="'+rv+'"><span class="ico new">'+I.spark+'</span><span class="tx">Je weekoverzicht staat klaar<small>Week van '+esc(nice(rv))+'</small></span><span class="chev">'+I.r+'</span></button>':'')+
   '<details><summary class="mrow2"><span class="ico">'+I.bolt+'</span><span class="tx">Inzichten<small>'+ins.length+' tips · tik om te openen</small></span><span class="chev">'+I.down+'</span></summary><ul>'+ins.map(x=>'<li><span>'+esc(x)+'</span></li>').join('')+'</ul></details>'+
   (k===td?'<form class="mrow2" id="wform"><span class="ico">'+I.scale+'</span><span class="tx">Gewicht<small>'+(bw?'Vandaag genoteerd':'Liefst \'s ochtends')+'</small></span><span class="wform"><input type="number" id="wq" inputmode="decimal" step="0.1" placeholder="kg" aria-label="Gewicht in kg" value="'+(bw?esc(bw):'')+'"><button class="btn sm pri">'+(bw?'Wijzig':'Bewaar')+'</button></span></form>':'')+
  '</div><div class="actions">'+(items.length?'<button class="btn sm" data-copy>'+I.copy+'Dag kopiëren</button>':'')+'<button class="btn sm" data-copyfrom>Kopieer van andere dag</button></div>')+'</main>';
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
$('#selMeal').onclick=()=>{const its=selItems().flatMap(i=>i.parts?i.parts:[{name:i.name,brand:i.brand||'',pid:i.pid,g:i.g,amt:i.amt,kcal:i.kcal,p:i.p,c:i.c,f:i.f,vz:i.vz||0}]);mealDraft={id:null,name:'',items:its};drawMealForm()};
let lp=null,lpFired=false,sw=null,swFired=false;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.items button.e');if(!b||st.sel)return;
  lpFired=false;const x=e.clientX,y=e.clientY;sw={b,li:b.parentNode,x,y,dx:0,on:false};
  lp={x,y,t:setTimeout(()=>{if(sw&&sw.on)return;lpFired=true;sw=null;st.sel={date:st.date,ids:new Set([b.dataset.entry])};buzz();render()},450)}});
const lpCancel=()=>{if(lp){clearTimeout(lp.t);lp=null}};
document.addEventListener('pointermove',e=>{
  if(lp&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>10)lpCancel();
  if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;
  if(!sw.on){if(dx<-12&&Math.abs(dx)>Math.abs(dy)*1.3){sw.on=true;sw.li.classList.add('drag')}else if(Math.abs(dy)>12){sw=null;return}}
  if(sw&&sw.on){sw.dx=Math.max(-200,Math.min(0,dx));sw.b.style.transform='translateX('+sw.dx+'px)'}});
document.addEventListener('pointerup',()=>{lpCancel();if(lpFired)setTimeout(()=>{lpFired=false},0);
  if(sw&&sw.on){const {b,li,dx}=sw;swFired=true;setTimeout(()=>{swFired=false},0);li.classList.remove('drag');
    if(dx<-90){b.style.transform='translateX(-110%)';buzz();setTimeout(()=>delEntry(b.dataset.entry),160)}else b.style.transform=''}
  sw=null});
document.addEventListener('pointercancel',()=>{lpCancel();if(sw&&sw.on){sw.li.classList.remove('drag');sw.b.style.transform=''}sw=null});
document.addEventListener('contextmenu',e=>{if(e.target.closest('.items'))e.preventDefault()});

/* ---------- Toevoegen ---------- */
let addCtx=null;
function openAdd(slot){
  addCtx={slot,date:st.date,tab:usage().rec.length?'recent':'alles',q:'',sel:new Map(),multi:false,added:[],online:null,onlineQ:''};
  sheet('Toevoegen aan '+slotName(slot).toLowerCase(),
   '<input type="search" id="q" placeholder="Zoek product, merk of maaltijd" autocomplete="off" aria-label="Zoeken">'+
   '<div class="tools"><button class="btn acc" id="tScan">'+I.scan+'Barcode</button><button class="btn" id="tLabel">'+I.cam+'Foto etiket</button></div>'+
   '<div class="seg" id="addtabs" style="margin:12px 0 0"></div>'+
   '<div class="linkrow"><span class="note" id="addtip"></span><button class="linkb" id="multi"></button></div>'+
   '<ul class="res" id="res"></ul>'+
   '<div class="actions"><button class="btn" id="tNew">'+I.plus+'Nieuw product</button><button class="btn" id="tQuick">'+I.bolt+'Snel calorieën</button></div>'+
   '<div class="sticky-add hid" id="addbar"><span id="addcount" style="flex:1;font-weight:700"></span><button class="btn pri" id="addgo"></button></div>',nice(st.date));
  fillRes();
  $('#q').addEventListener('input',e=>{addCtx.q=e.target.value;fillRes()});
  $('#tScan').onclick=()=>openScan();
  $('#tLabel').onclick=()=>openLabel(pid=>openAmount(pid));
  $('#tNew').onclick=()=>openProductForm(null,pid=>openAmount(pid));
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
  else{const p=prod(k.slice(2));if(!p)return;const a=defAmt(p);it=entryP(p,a.g,a.u,a.q,addCtx.slot)}
  setDay(addCtx.date,[...dayItems(addCtx.date),it]);addCtx.added.push({k,id:it.id,kcal:it.kcal});buzz();fillRes();
}
function rowHTML(k,extra){
  const on=addCtx.sel.has(k),done=addCtx.added.some(x=>x.k===k),multi=addCtx.multi;
  let name,kc,sub;
  if(k[0]==='m'){const m=S.meals[k.slice(2)];if(!m)return '';name=m.name;kc=tot(m.items).kcal;sub='Maaltijd · '+m.items.length+' producten'}
  else{const p=prod(k.slice(2));if(!p)return '';const a=defAmt(p);name=p.name;kc=p.kcal*a.g/100;
    sub=(p.brand?esc(p.brand)+' · ':'')+esc(entryP(p,a.g,a.u,a.q,'o').amt)+(S.fridge[p.id]?' · in je koelkast':'')}
  const lbl=esc(name);
  return '<li>'+(multi?'<button class="ckb" data-asel="'+esc(k)+'" aria-label="Kies '+lbl+'">'+ck(on)+'</button>':'')+
   '<button class="r" '+(multi?'data-asel':'data-apick')+'="'+esc(k)+'"><span class="nm">'+lbl+'</span><span class="kc">'+n0(kc)+' kcal</span><small>'+sub+(extra||'')+'</small></button>'+
   (multi?'':'<button class="qadd'+(done?' done':'')+'" data-qadd="'+esc(k)+'" aria-label="'+(done?'Toegevoegd. Tik om ongedaan te maken: ':'Meteen toevoegen: ')+lbl+'">'+(done?I.ok:I.plus)+'</button>')+'</li>';
}
function byCat(list,fn){const g={};list.forEach(p=>{(g[p.cat||'overig']=g[p.cat||'overig']||[]).push(p)});return CATS.filter(([c])=>g[c]).map(([c,n])=>'<li class="grp">'+n+'</li>'+g[c].sort((a,b)=>a.name.localeCompare(b.name)).map(fn).join('')).join('')}
function fillRes(){
  const q=addCtx.q.trim().toLowerCase(),u=usage();
  const tabs=[['recent','Recent'],['vaak','Vaak'],['maaltijden','Maaltijden'],['alles','Alles']];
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
      if(addCtx.online&&addCtx.onlineQ===q){h+='<li class="grp">Online gevonden (Open Food Facts België)</li>'+(addCtx.online.length?addCtx.online.map((p,i)=>'<li>'+(addCtx.multi?'<button class="ckb" data-osel="'+i+'" aria-label="Kies '+esc(p.name)+'">'+ck(false)+'</button>':'')+'<button class="r" data-opick="'+i+'"><span class="nm">'+esc(p.name)+'</span><span class="kc">'+n0(p.kcal)+' kcal/100 g</span><small>'+(p.brand?esc(p.brand)+' · ':'')+'per 100 g</small></button>'+(addCtx.multi?'':'<button class="qadd" data-oq="'+i+'" aria-label="Meteen toevoegen: '+esc(p.name)+'">'+I.plus+'</button>')+'</li>').join(''):'<li class="grp">Geen resultaten online.</li>')}
      else h+='<li style="border:0"><button class="btn" id="online" style="margin-top:10px">Zoek online: “'+esc(addCtx.q.trim())+'”</button></li>';
    }
  }else if(addCtx.tab==='recent'){h=u.rec.length?u.rec.map(k=>rowHTML(k)).join(''):'<li class="grp">Wat je toevoegt, verschijnt hier.</li>'}
  else if(addCtx.tab==='vaak'){h=u.freq.length?u.freq.map(k=>rowHTML(k,' · '+u.cnt[k]+'×')).join(''):'<li class="grp">Je meest gebruikte producten verschijnen hier.</li>'}
  else if(addCtx.tab==='maaltijden'){const ks=Object.keys(S.meals).sort((a,b)=>S.meals[a].name.localeCompare(S.meals[b].name));h=ks.length?ks.map(id=>rowHTML('m:'+id)).join(''):'<li class="grp">Nog geen eigen maaltijden. Houd items op een dag ingedrukt en kies "Als maaltijd", of maak er een via Meer.</li>'}
  else h=byCat(prods(),p=>rowHTML('p:'+p.id));
  $('#res').innerHTML=h;
  const ob=$('#online');if(ob)ob.onclick=searchOnline;
  const multi=addCtx.multi,n=multi?addCtx.sel.size:addCtx.added.length;
  $('#multi').textContent=multi?'Stoppen met kiezen':'Meerdere kiezen';
  $('#addtip').textContent=multi?'Tik de producten aan en kies daarna de hoeveelheden.':'Tik ＋ om meteen toe te voegen.';
  $('#addbar').classList.toggle('hid',!n);
  $('#addcount').textContent=multi?n+' gekozen':n+' toegevoegd · '+n0(addCtx.added.reduce((a,x)=>a+x.kcal,0))+' kcal';
  $('#addgo').textContent=multi?'Verder':'Klaar';
}
/* Open Food Facts, met België als land */
const OFF_FIELDS='code,product_name,product_name_nl,product_name_fr,brands,nutriments,serving_quantity,categories_tags';
async function searchOnline(){
  const q=addCtx.q.trim();$('#online').textContent='Zoeken…';$('#online').disabled=true;
  try{const r=await fetch('https://be.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&lc=nl&page_size=25&fields='+OFF_FIELDS);
    const j=await r.json();addCtx.online=(j.products||[]).map(p=>offToProd(p,p.code)).filter(Boolean);addCtx.onlineQ=q.toLowerCase();fillRes()}
  catch(e){toast('Online zoeken lukte niet. Heb je internet?');const ob=$('#online');if(ob){ob.disabled=false;ob.textContent='Opnieuw proberen'}}
}
function offCat(tags){tags=tags||[];const m=[['fruit',['en:fruits','en:fresh-fruits','en:berries']],['groente',['en:vegetables','en:fresh-vegetables','en:salads']],['zuivel',['en:dairies','en:cheeses','en:yogurts','en:milks','en:eggs','en:fermented-milk-products']],['eiwit',['en:meats','en:fishes','en:seafood','en:meat-alternatives','en:poultries','en:legumes','en:hams','en:prepared-meats']],['granen',['en:breads','en:cereals-and-potatoes','en:pastas','en:breakfast-cereals','en:rices','en:cereals-and-their-products']],['noten',['en:nuts','en:spreads','en:seeds','en:nut-butters','en:peanut-butters']],['snack',['en:snacks','en:sweet-snacks','en:chocolates','en:biscuits','en:confectioneries','en:desserts','en:salty-snacks']],['saus',['en:sauces','en:condiments','en:fats','en:vegetable-oils','en:dressings']],['drank',['en:beverages','en:waters','en:coffees','en:teas']]];
  for(const [c,l] of m)if(l.some(x=>tags.includes(x)))return c;return 'overig'}
function offToProd(p,code){
  if(!p)return null;const n=p.nutriments||{};let kcal=n['energy-kcal_100g'];
  if(kcal==null&&n.energy_100g!=null)kcal=n.energy_100g/4.184;if(kcal==null)return null;
  const name=(p.product_name_nl||p.product_name_fr||p.product_name||'').trim();if(!name)return null;
  const sq=+p.serving_quantity,por=sq>0&&sq<2000?[{n:'1 portie',g:sq},{n:'100 g',g:100}]:[{n:'100 g',g:100}];
  const tags=[];const ct=p.categories_tags||[];if(ct.some(x=>/dair|chees|yogurt|milk/.test(x)))tags.push('lact');if(ct.some(x=>/meat|poultr|ham/.test(x)))tags.push('vlees');if(ct.some(x=>/fish|seafood/.test(x)))tags.push('vis');
  return {name,brand:String(p.brands||'').split(',')[0].trim(),kcal:r1(kcal),p:r1(n.proteins_100g),c:r1(n.carbohydrates_100g),f:r1(n.fat_100g),vz:r1(n.fiber_100g),por,code:String(code||''),src:'off',cat:offCat(ct),tags};
}
function saveOff(p){const id=p.code?'off'+p.code:'u'+uid();if(!S.products[id])put('products',id,p);return id}
function lastAmount(pid){const u=usage().last['p:'+pid];return u&&u.u!=null?{u:u.u,q:u.q}:u&&u.g?{u:'g',q:u.g}:null}

function openReview(){
  const rows=[...addCtx.sel.keys()].map(k=>{if(k[0]==='m'){const m=S.meals[k.slice(2)];return m?{k,type:'m',m,q:1}:null}
    const p=prod(k.slice(2));if(!p)return null;const la=lastAmount(p.id);let u=la?la.u:0,q=la?la.q:1;if(u!=='g'&&!p.por[+u]){u=0;q=1}return {k,type:'p',p,u,q}}).filter(Boolean);
  const grams=r=>r.type==='p'?(r.u==='g'?num(r.q):num(r.q)*r.p.por[+r.u].g):0;
  const mac=r=>r.type==='p'?forG(r.p,grams(r)):(t=>({kcal:t.kcal*num(r.q),p:t.p*num(r.q),c:t.c*num(r.q),f:t.f*num(r.q),vz:t.vz*num(r.q)}))(tot(r.m.items));
  sheet(nItems(rows.length)+' toevoegen',
   '<ul class="list" id="rv">'+rows.map((r,i)=>'<li style="flex-wrap:wrap"><span class="t" style="flex:1 1 100%"><b>'+esc(r.type==='p'?r.p.name:r.m.name)+'</b><small>'+esc(r.type==='p'?brandOf(r.p):'Maaltijd')+' · <span id="rk'+i+'"></span></small></span>'+
     '<div class="frow" style="flex:1;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr)"><input type="number" inputmode="decimal" step="any" data-rq="'+i+'" value="'+r.q+'" aria-label="Hoeveelheid">'+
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
  return {id:id||uid(),name:p.name,brand:p.brand||'',amt,g,u,q,pid:p.id,slot,...forG(p,g)};
}
function entryM(m,mid,x,slot,id){const t=tot(m.items);return {id:id||uid(),name:m.name,amt:x===1?'1 portie':n1(x)+' porties',x,mid,parts:m.items,slot,kcal:t.kcal*x,p:t.p*x,c:t.c*x,f:t.f*x,vz:t.vz*x}}

function openAmount(pid,entry){
  const p0=prod(pid);if(!p0)return;
  const p={...p0,por:p0.por.map(x=>({...x}))};
  const ctx=entry?{slot:entry.slot,date:st.date}:{slot:addCtx?addCtx.slot:defSlot(),date:addCtx?addCtx.date:st.date};
  let editVals=false,detOpen=false;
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
     '<div class="qchips" id="qc">'+choices().map(c=>'<button data-c=\''+JSON.stringify({u:c.u,q:c.q})+'\'>'+esc(c.l)+'</button>').join('')+'</div>'+
     '<div class="qty"><button id="qm" aria-label="Minder">−</button><input type="number" id="qty" inputmode="decimal" min="0" step="any" aria-label="Hoeveelheid"><button id="qp" aria-label="Meer">+</button></div>'+
     '<select id="unit" class="unitsel" aria-label="Eenheid"><option value="g">gram</option>'+p.por.map((x,i)=>'<option value="'+i+'">'+esc(x.n)+' ('+n0(x.g)+' g)</option>').join('')+'</select>'+
     '<div class="actions"><button class="btn pri big" id="ok">'+(entry?'Opslaan':'Toevoegen aan '+slotName(slot).toLowerCase())+'</button></div>'+
     (entry?'<div class="actions" style="padding-top:0"><button class="btn" id="cpy">'+I.copy+'Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button></div>':'')+
     momentSel('slotSel',slot)+
     '<details class="more" id="det"'+(detOpen?' open':'')+'><summary><span>Meer details</span><small>per 100 g, waarden, eigen portie</small><i class="chev">'+I.down+'</i></summary>'+
     '<table class="per"><thead><tr><th></th><th>kcal</th><th>Eiwit</th><th>Koolh.</th><th>Vet</th><th>Vezels</th></tr></thead><tbody><tr id="perrow"></tr><tr id="pvrow"></tr></tbody></table>'+
     (editVals?'<div class="frow" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,96px),1fr))">'+[['kcal','Calorieën'],['p','Eiwit (g)'],['c','Koolh. (g)'],['f','Vet (g)'],['vz','Vezels (g)']].map(([k,l])=>'<div><label class="f" for="v_'+k+'">'+l+' /100 g</label><input type="number" inputmode="decimal" id="v_'+k+'" value="'+esc(p[k])+'"></div>').join('')+'</div><label style="display:flex;gap:8px;align-items:center;font-size:14px;min-height:40px"><input type="checkbox" id="keepv" checked style="width:20px;height:20px"> Bewaar deze waarden voor dit product</label>':'<button class="linkb" id="editv">Calorieën en macro\'s aanpassen</button>')+
     '<p class="f" style="font-weight:700;margin:12px 0 0">Eigen portie (bijv. 1 eetlepel = 15 g)</p>'+
     '<div class="frow" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) auto;align-items:end"><div><label class="f" for="pn2">Naam</label><input type="text" id="pn2" placeholder="1 eetlepel"></div><div><label class="f" for="pg2">Gram</label><input type="number" id="pg2" inputmode="decimal"></div><button class="btn" id="addpor">Bewaar</button></div>'+
     (p.por.length>1?'<p class="note">Je porties: '+p.por.map((x,i)=>esc(x.n)+' = '+n0(x.g)+' g'+(i?' <button class="fr" data-delpor="'+i+'" style="min-height:32px;margin:2px">weg</button>':'')).join(' · ')+'</p>':'')+'</details>',p.brand||'');
    $('#unit').value=String(cur.u);$('#qty').value=cur.q;upd();
    $('#det').addEventListener('toggle',e=>{detOpen=e.target.open});
    $('#slotSel').addEventListener('change',e=>{if(!entry)$('#ok').textContent='Toevoegen aan '+slotName(e.target.value).toLowerCase()});
    $('#qc').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const c=JSON.parse(b.dataset.c);cur.u=c.u;cur.q=c.q;$('#unit').value=String(cur.u);$('#qty').value=cur.q;upd()};
    const bump=d=>{const s=step();cur.q=Math.max(0,Math.round((num(cur.q)+d*s)/s)*s);cur.q=Math.round(cur.q*100)/100;$('#qty').value=cur.q;upd()};
    $('#qm').onclick=()=>bump(-1);$('#qp').onclick=()=>bump(1);
    $('#qty').addEventListener('input',()=>{cur.q=$('#qty').value;upd()});
    $('#unit').addEventListener('change',()=>{const nu=$('#unit').value,g=grams();cur.u=nu==='g'?'g':+nu;cur.q=cur.u==='g'?Math.round(g):(Math.round(g/p.por[cur.u].g*2)/2||1);$('#qty').value=cur.q;upd()});
    if(editVals)['kcal','p','c','f','vz'].forEach(k=>$('#v_'+k).addEventListener('input',e=>{p[k]=num(e.target.value);upd()}));
    else $('#editv').onclick=()=>{editVals=true;detOpen=true;draw()};
    $('#addpor').onclick=()=>{const n=$('#pn2').value.trim(),g=num($('#pg2').value);if(!n||!(g>0)){toast('Vul een naam en het gewicht in gram in');return}
      p.por.push({n,g});saveProd();cur.u=p.por.length-1;cur.q=1;draw();toast('Portie "'+n+'" bewaard')};
    $('#sh').querySelectorAll('[data-delpor]').forEach(b=>b.onclick=()=>{p.por.splice(+b.dataset.delpor,1);saveProd();cur.u='g';cur.q=Math.round(grams())||100;draw()});
    $('#ok').onclick=()=>{const g=grams();if(!(g>0)){toast('Vul een hoeveelheid in');return}
      if(editVals&&$('#keepv').checked)saveProd();
      const it=entryP(p,g,cur.u,num(cur.q),$('#slotSel').value,entry&&entry.id);
      const items=dayItems(ctx.date).slice(),ix=items.findIndex(x=>x.id===it.id);if(ix>=0)items[ix]=it;else items.push(it);
      setDay(ctx.date,items);buzz();closeSheet();if(!entry)toast(p.name+' toegevoegd')};
    if(entry){$('#rm').onclick=()=>removeEntry(entry.id);$('#cpy').onclick=()=>openCopyTo([entry],p.name,false)}
  };
  draw();
}
function openMealAmount(mid,entry){
  const m=S.meals[mid]||(entry&&{name:entry.name,items:entry.parts||[]});if(!m)return;
  const t=tot(m.items),ctx=entry?{slot:entry.slot,date:st.date}:{slot:addCtx?addCtx.slot:defSlot(),date:addCtx?addCtx.date:st.date};
  sheet(m.name,'<ul class="note" style="padding-left:18px">'+m.items.map(i=>'<li>'+esc(i.name)+(i.brand?' ('+esc(i.brand)+')':'')+' – '+esc(i.amt)+'</li>').join('')+'</ul>'+
   '<label class="f" for="mx">Aantal porties</label><input type="number" id="mx" inputmode="decimal" min="0.5" step="0.5" value="'+(entry?entry.x||1:1)+'">'+
   momentSel('slotSel',ctx.slot)+
   '<div class="preview" id="pv"></div><div class="actions"><button class="btn pri" id="ok">'+(entry?'Opslaan':'Toevoegen')+'</button>'+(entry?'<button class="btn" id="cpy">Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>','Maaltijd');
  const upd=()=>{const x=num($('#mx').value);$('#pv').innerHTML=pvHTML({kcal:t.kcal*x,p:t.p*x,c:t.c*x,f:t.f*x,vz:t.vz*x})};
  upd();$('#mx').addEventListener('input',upd);
  $('#ok').onclick=()=>{const x=num($('#mx').value);if(!(x>0))return;
    const it=entryM(m,mid,x,$('#slotSel').value,entry&&entry.id);
    const items=dayItems(ctx.date).slice(),ix=items.findIndex(y=>y.id===it.id);if(ix>=0)items[ix]=it;else items.push(it);
    setDay(ctx.date,items);buzz();closeSheet();if(!entry)toast(m.name+' toegevoegd')};
  if(entry){$('#rm').onclick=()=>removeEntry(entry.id);$('#cpy').onclick=()=>openCopyTo([entry],m.name,false)}
}
function openQuick(entry){
  const e=entry&&entry.quick?entry:null;
  sheet(e?'Snel invullen':'Snel calorieën invullen','<p class="note" style="margin-top:0">Voor als je niet precies weet wat erin zit, bijvoorbeeld op restaurant.</p>'+
   '<label class="f" for="qn">Omschrijving</label><input type="text" id="qn" value="'+esc(e?e.name:'')+'" placeholder="bijv. Pasta op restaurant">'+
   '<div class="frow"><div><label class="f" for="qk">Calorieën</label><input type="number" id="qk" inputmode="numeric" value="'+(e?Math.round(e.kcal):'')+'"></div><div><label class="f" for="qp">Eiwit (g)</label><input type="number" id="qp" inputmode="decimal" value="'+(e?r1(e.p):'')+'"></div><div><label class="f" for="qc">Koolh. (g)</label><input type="number" id="qc" inputmode="decimal" value="'+(e?r1(e.c):'')+'"></div><div><label class="f" for="qf">Vet (g)</label><input type="number" id="qf" inputmode="decimal" value="'+(e?r1(e.f):'')+'"></div><div><label class="f" for="qv">Vezels (g)</label><input type="number" id="qv" inputmode="decimal" value="'+(e?r1(e.vz):'')+'"></div></div>'+
   momentSel('slotSel',e?e.slot:(addCtx?addCtx.slot:defSlot()))+
   '<div class="actions"><button class="btn pri" id="ok">'+(e?'Opslaan':'Toevoegen')+'</button>'+(e?'<button class="btn" id="cpy">Kopiëren</button><button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>');
  const date=e?st.date:(addCtx?addCtx.date:st.date);
  $('#ok').onclick=()=>{const k=num($('#qk').value);if(!(k>0)){toast('Vul de calorieën in');return}
    const it={id:e?e.id:uid(),quick:true,name:$('#qn').value.trim()||'Snel ingevuld',amt:'snel ingevuld',slot:$('#slotSel').value,kcal:k,p:num($('#qp').value),c:num($('#qc').value),f:num($('#qf').value),vz:num($('#qv').value)};
    const items=dayItems(date).slice(),ix=items.findIndex(y=>y.id===it.id);if(ix>=0)items[ix]=it;else items.push(it);setDay(date,items);buzz();closeSheet();if(!e)toast('Toegevoegd')};
  if(e){$('#rm').onclick=()=>removeEntry(e.id);$('#cpy').onclick=()=>openCopyTo([e],e.name,false)}
}
function removeEntry(id){closeSheet();delEntry(id)}
function delEntry(id){
  const date=st.date,items=dayItems(date),old=items.find(i=>i.id===id);if(!old)return;
  setDay(date,items.filter(i=>i.id!==id));toast(old.name+' verwijderd','Ongedaan maken',()=>setDay(date,[...dayItems(date),old]));
}
function openEntry(id){
  const e=dayItems(st.date).find(i=>i.id===id);if(!e)return;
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
   '<label class="f" for="code">Of typ de cijfers onder de barcode</label><div style="display:flex;gap:8px"><input type="text" id="code" inputmode="numeric" autocomplete="off"><button class="btn" id="find">Zoek</button></div>'+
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
  $('#shot').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;$('#scanMsg').textContent='Barcode lezen…';
    try{const c=await decodeFile(f);if(c)found(c);else $('#scanMsg').textContent='Geen barcode gevonden op de foto. Probeer dichterbij en scherper, of typ de cijfers.'}
    catch(err){$('#scanMsg').textContent='Lezen lukte niet. Typ de cijfers onder de barcode.'}};
}
async function decodeFile(file){
  const {Z,h}=await zxing(),img=await loadImg(file),reader=new Z.BrowserMultiFormatReader(h);
  for(const max of [1400,900,2000]){const cv=toCanvas(img,max);try{const r=await reader.decodeFromImageUrl(cv.toDataURL('image/png'));if(r)return r.getText()}catch(e){}}
  return null;
}
const loadImg=file=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file)});
function toCanvas(img,max){const sc=Math.min(1,max/Math.max(img.width,img.height)),cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);return cv}
async function lookCode(c,onFound){
  c=String(c||'').trim();if(!c)return;
  const p=prods().find(x=>x.code&&x.code===c);
  if(p){toast('Gevonden: '+p.name);onFound(p.id);return}
  sheet('Product opzoeken','<p>Barcode <b>'+esc(c)+'</b> wordt opgezocht in Open Food Facts…</p>');
  try{
    const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+encodeURIComponent(c)+'.json?lc=nl&fields='+OFF_FIELDS);
    const j=r.ok?await r.json():null,np=j&&j.status===1?offToProd(j.product,c):null;
    if(np){const id=saveOff(np);toast('Gevonden: '+np.name+(np.brand?' ('+np.brand+')':''));onFound(id);return}
  }catch(e){toast('Online opzoeken lukte niet. Vul het product zelf in.')}
  openProductForm(null,onFound,{code:c});
}

/* ---------- Foto van het etiket: tekst lezen en waarden invullen ---------- */
let ocrWorker=null;
async function ocrText(file,prog){
  await loadScript('vendor/ocr/tesseract.min.js');
  if(!ocrWorker){const base=new URL('vendor/ocr/',location.href).href;
    ocrWorker=await Tesseract.createWorker('nld',1,{workerPath:base+'worker.min.js',corePath:base,langPath:base+'lang',gzip:true,logger:m=>{if(m.status==='recognizing text'&&prog)prog(m.progress)}})}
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
function openLabel(onDone){
  sheet('Foto van het etiket','<p style="margin-top:0">Maak een foto van de tabel met voedingswaarden (per 100 g). De app leest de calorieën en macro\'s en vult ze voor je in. Je kunt alles daarna nog aanpassen.</p>'+
   '<label class="btn acc filebtn wide" style="min-height:56px">'+I.cam+'Foto maken of kiezen<input type="file" id="lbl" accept="image/*" capture="environment"></label>'+
   '<p class="note" id="lmsg">Tip: houd de telefoon recht boven het etiket, met goed licht en zonder schittering.</p><div class="prog hid" id="lprog"><i></i></div>');
  $('#lbl').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
    $('#lmsg').textContent='Etiket lezen… De eerste keer duurt dit wat langer (de tekstlezer wordt geladen).';$('#lprog').classList.remove('hid');
    try{const txt=await ocrText(f,p=>{const b=$('#lprog i');if(b)b.style.width=Math.round(p*100)+'%'});const v=parseLabel(txt);
      const n=['kcal','p','c','f','vz'].filter(k=>v[k]!=null).length;
      if(!n){$('#lmsg').textContent='Ik kon geen voedingswaarden lezen. Probeer een scherpere foto, of vul ze zelf in.';$('#lprog').classList.add('hid');
        $('#sh').insertAdjacentHTML('beforeend','<div class="actions"><button class="btn" id="lman">Zelf invullen</button></div>');$('#lman').onclick=()=>openProductForm(null,onDone);return}
      openProductForm(null,onDone,{...v,fromLabel:n});
    }catch(err){$('#lmsg').textContent='Lezen lukte niet ('+(err&&err.message||'onbekende fout')+'). Vul de waarden zelf in.';$('#lprog').classList.add('hid')}};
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
    if(!its.length){toast('Er is niets om te kopiëren');return}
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

/* ---------- Kalender ---------- */
function openCal(m0){
  const m=m0||st.date.slice(0,8)+'01',g=goals(),td=today();
  const first=pk(m),off=(first.getDay()+6)%7,days=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
  let h=['ma','di','wo','do','vr','za','zo'].map(x=>'<span class="wd">'+x+'</span>').join('')+'<span></span>'.repeat(off),ok=0,bad=0;
  for(let i=1;i<=days;i++){const d=key(new Date(first.getFullYear(),first.getMonth(),i)),its=dayItems(d),k=tot(its).kcal,ci=cycInfo(d);let c='',lab='niets ingevuld';
    if(its.length&&d<=td){if(k<=g.kcal){c='ok';ok++;lab='binnen je doel'}else{c='bad';bad++;lab='boven je doel'}}else if(its.length){c='pl';lab='gepland'}
    const cyc=ci?'<u class="'+(ci.pred||d>td?'pred':'')+'" style="background:'+(ci.ph==='men'?'var(--men)':ci.ph==='ov'?'var(--ov)':'transparent')+'"></u>':'';
    h+='<button data-cald="'+d+'" class="'+(d===td?'td ':'')+(d===st.date?'sel':'')+'" aria-label="'+nice(d)+': '+lab+(ci?', '+ci.P.n:'')+'">'+i+'<i class="'+c+'"></i>'+cyc+'</button>'}
  sheet('Kalender','<div class="weeknav"><button class="icon-btn" id="calP" aria-label="Vorige maand">'+I.l+'</button><h3 style="flex:1;text-align:center;margin:0;font-size:19px">'+MONL[first.getMonth()]+' '+first.getFullYear()+'</h3><button class="icon-btn" id="calN" aria-label="Volgende maand">'+I.r+'</button></div>'+
   '<div class="cal">'+h+'</div><p class="note" style="display:flex;gap:6px 14px;flex-wrap:wrap;margin-top:12px"><span><span class="dot" style="background:var(--ok)"></span>Op of onder je doel ('+ok+')</span><span><span class="dot" style="background:var(--bad)"></span>Boven je doel ('+bad+')</span><span><span class="dot" style="box-shadow:inset 0 0 0 2px var(--mut)"></span>Gepland</span>'+(goals().cyc.on?'<span><span class="dot" style="background:var(--men)"></span>Menstruatie</span><span><span class="dot" style="background:var(--ov)"></span>Eisprong (lichter = verwacht)</span>':'')+'</p>');
  const mv=n=>openCal(key(new Date(first.getFullYear(),first.getMonth()+n,1)));
  $('#calP').onclick=()=>mv(-1);$('#calN').onclick=()=>mv(1);
  $('#sh').querySelectorAll('[data-cald]').forEach(b=>b.onclick=()=>{st.date=b.dataset.cald;st.tab='dag';st.sel=null;closeSheet();render();scrollTo(0,0)});
}

/* ---------- Producten ---------- */
function openProductForm(id,onSaved,pre){
  pre=pre||{};
  const p=id?prod(id):{name:'',brand:'',kcal:pre.kcal??'',p:pre.p??'',c:pre.c??'',f:pre.f??'',vz:pre.vz??'',por:[{n:'1 portie',g:100}],code:pre.code||'',cat:'overig'};
  const cat=id&&p.isCat;
  sheet(id?'Product bewerken':'Nieuw product',
   (pre.code&&!id&&!pre.fromLabel?'<p class="calc" style="margin-top:0">Barcode <b>'+esc(pre.code)+'</b> is niet gevonden. Vul de waarden één keer in, of maak een foto van het etiket: daarna herkent de app hem meteen.</p>':'')+
   (pre.fromLabel?'<p class="okbox" style="margin-top:0">'+pre.fromLabel+' van de 5 waarden gelezen van je foto. Controleer ze even met het etiket en vul aan wat ontbreekt.</p>':'')+
   '<label class="f" for="pn">Wat is het?</label><input type="text" id="pn" value="'+esc(p.name)+'" placeholder="bijv. Griekse yoghurt">'+
   '<div class="frow"><div><label class="f" for="pb">Merk</label><input type="text" id="pb" value="'+esc(p.brand||'')+'" placeholder="mag leeg"></div><div><label class="f" for="pcat">Categorie</label>'+catSel('pcat',p.cat)+'</div></div>'+
   '<div style="display:flex;align-items:center;gap:10px;margin-top:14px"><p class="note" style="margin:0;flex:1">Voedingswaarden per 100 gram</p>'+(id?'':'<button class="btn" id="plbl" style="min-height:40px">'+I.cam+'Lees etiket</button>')+'</div>'+
   '<div class="frow"><div><label class="f" for="pk">Calorieën</label><input type="number" id="pk" inputmode="decimal" value="'+esc(p.kcal)+'"></div><div><label class="f" for="pp">Eiwit (g)</label><input type="number" id="pp" inputmode="decimal" value="'+esc(p.p)+'"></div><div><label class="f" for="pc">Koolh. (g)</label><input type="number" id="pc" inputmode="decimal" value="'+esc(p.c)+'"></div><div><label class="f" for="pf">Vet (g)</label><input type="number" id="pf" inputmode="decimal" value="'+esc(p.f)+'"></div><div><label class="f" for="pvz">Vezels (g)</label><input type="number" id="pvz" inputmode="decimal" value="'+esc(p.vz)+'"></div></div>'+
   '<div class="frow"><div><label class="f" for="ppl">Standaardportie heet</label><input type="text" id="ppl" value="'+esc(p.por[0].n)+'"></div><div><label class="f" for="ppg">Die weegt (gram)</label><input type="number" id="ppg" inputmode="decimal" value="'+esc(p.por[0].g)+'"></div></div>'+
   '<label class="f" for="pcode">Barcode (mag leeg)</label><input type="text" id="pcode" inputmode="numeric" value="'+esc(p.code||'')+'">'+
   '<div class="actions"><button class="btn pri" id="ok">Opslaan</button>'+(id&&!cat?'<button class="btn danger" id="rm">Verwijderen</button>':'')+(cat&&p.edited?'<button class="btn" id="reset">Standaardwaarden terug</button>':'')+'</div>');
  const pl=$('#plbl');if(pl)pl.onclick=()=>{const keep={name:$('#pn').value,brand:$('#pb').value,code:$('#pcode').value};openLabel(onSaved);onLabelKeep=keep};
  if(onLabelKeep&&!id){$('#pn').value=$('#pn').value||onLabelKeep.name;$('#pb').value=$('#pb').value||onLabelKeep.brand;$('#pcode').value=$('#pcode').value||onLabelKeep.code;onLabelKeep=null}
  $('#ok').onclick=()=>{const v=s=>num($(s).value),name=$('#pn').value.trim();if(!name){toast('Geef het product een naam');$('#pn').focus();return}
    const por=p.por.slice();por[0]={n:$('#ppl').value.trim()||'1 portie',g:v('#ppg')||100};
    const np={name,brand:$('#pb').value.trim(),cat:$('#pcat').value,kcal:v('#pk'),p:v('#pp'),c:v('#pc'),f:v('#pf'),vz:v('#pvz'),por,code:$('#pcode').value.trim()};if(p.side)np.side=true;if(p.tags&&p.tags.length)np.tags=p.tags;
    const nid=id||'u'+uid();put('products',nid,np);toast(name+' opgeslagen');if(onSaved)onSaved(nid);else closeSheet()};
  if(id&&!cat)$('#rm').onclick=()=>{const old=S.products[id];del('products',id);closeSheet();toast(old.name+' verwijderd','Ongedaan maken',()=>put('products',id,old))};
  if(cat&&p.edited)$('#reset').onclick=()=>{del('products',id);closeSheet();toast('Standaardwaarden hersteld')};
}
let onLabelKeep=null;
/* Product kiezen (koelkast, boodschappen): zoeken, categorieën, barcode, etiket */
function openPicker(title,onPick,isOn){
  sheet(title,'<input type="search" id="fq" placeholder="Zoek product of merk" aria-label="Zoek product"><div class="tools"><button class="btn acc" id="pkScan">'+I.scan+'Barcode</button><button class="btn" id="pkLbl">'+I.cam+'Foto etiket</button></div><ul class="list" id="fl" style="margin-top:6px"></ul><div class="actions"><button class="btn" id="pkNew">'+I.plus+'Nieuw product</button></div>');
  const fill=()=>{const q=$('#fq').value.toLowerCase();const ps=prods().filter(p=>!q||(p.name+' '+(p.brand||'')).toLowerCase().includes(q));
    $('#fl').innerHTML=byCat(ps,p=>'<li><span class="t">'+esc(p.name)+'<small>'+esc(brandOf(p))+'</small></span><button class="fr'+(isOn&&isOn(p.id)?' on':'')+'" data-tf="'+esc(p.id)+'">'+(isOn&&isOn(p.id)?'Toegevoegd':'Toevoegen')+'</button></li>')};
  fill();$('#fq').addEventListener('input',fill);
  const back=pid=>{onPick(pid);openPicker(title,onPick,isOn)};
  $('#pkScan').onclick=()=>openScan(back);$('#pkLbl').onclick=()=>openLabel(back);$('#pkNew').onclick=()=>openProductForm(null,back);
  $('#fl').onclick=e=>{const b=e.target.closest('[data-tf]');if(!b)return;onPick(b.dataset.tf);const on=isOn&&isOn(b.dataset.tf);b.classList.toggle('on',!!on);b.textContent=on?'Toegevoegd':'Toevoegen'};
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
  '<div class="frow"><div><label class="f" for="gsex">Geslacht</label><select id="gsex"><option value="v">Vrouw</option><option value="m">Man</option></select></div><div><label class="f" for="gage">Leeftijd</label><input type="number" id="gage" inputmode="numeric" value="'+g.age+'"></div><div><label class="f" for="gh">Lengte (cm)</label><input type="number" id="gh" inputmode="numeric" value="'+g.h+'"></div><div><label class="f" for="gw">Gewicht (kg)</label><input type="number" id="gw" inputmode="decimal" value="'+g.w+'"></div><div><label class="f" for="gst">Streefgewicht (kg)</label><input type="number" id="gst" inputmode="decimal" value="'+esc(g.streef)+'" placeholder="mag leeg"></div></div>'+
  '<label class="f" for="gact">Hoe actief ben je?</label><select id="gact">'+ACTS.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select>'+
  '<div class="calc" id="calcbox"></div><button class="btn" id="take">Advies overnemen</button>'+
  '<h3 style="margin:24px 0 4px">Dagdoel</h3>'+
  '<div class="frow"><div><label class="f" for="gk">Calorieën per dag</label><input type="number" id="gk" inputmode="numeric" value="'+g.kcal+'"></div><div><label class="f" for="gvz">Vezels (g)</label><input type="number" id="gvz" inputmode="numeric" value="'+g.vz+'"></div></div>'+
  '<label class="f">Verdeling van je calorieën (samen 100%)</label><div class="seg" id="pres" style="margin:4px 0 6px">'+PRESETS.map((p,i)=>'<button data-pre="'+i+'">'+p[0]+'</button>').join('')+'</div>'+
  [['pp','Eiwit',g.pp],['pc','Koolhydraten',g.pc],['pf','Vet',g.pf]].map(([k,l,v])=>'<div class="pctrow"><span><b>'+l+'</b><br><small class="note" id="'+k+'g"></small></span><input type="range" id="'+k+'r" min="5" max="70" step="1" value="'+v+'" aria-label="'+l+' procent"><span class="num"><input type="number" id="'+k+'" inputmode="numeric" value="'+v+'" aria-label="'+l+' procent">%</span></div>').join('')+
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
  show();check();
  $('#ok').onclick=()=>{saveSet({...prof(),kcal:num($('#gk').value),pp:num($('#pp').value),pc:num($('#pc').value),pf:num($('#pf').value),vz:num($('#gvz').value)||30});closeSheet();toast('Doelen opgeslagen')};
}

/* ---------- Quiz ---------- */
function openQuiz(i,ans){
  i=i||0;ans=ans||{...(quiz())};
  if(i>=QUIZ.length){saveSet({quiz:ans});showQuizResult(ans);return}
  const Q=QUIZ[i],cur=ans[Q.k];
  sheet('Mijn eetgewoontes','<div class="prog"><i style="width:'+Math.round(i/QUIZ.length*100)+'%"></i></div><p class="note">Vraag '+(i+1)+' van '+QUIZ.length+'</p><h3 style="font-size:20px;margin:6px 0 10px">'+esc(Q.q)+'</h3>'+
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
  sheet('Dank je!','<p style="margin-top:0">Dit heeft de app over jou geleerd:</p><ul>'+quizSummary(a).map(x=>'<li style="margin:6px 0">'+esc(x)+'</li>').join('')+'</ul><div class="actions"><button class="btn pri" data-close>Klaar</button><button class="btn" id="qagain">Opnieuw invullen</button></div>');
  $('#qagain').onclick=()=>openQuiz(0,{});
}

/* ---------- Cyclus ---------- */
function openCycle(){
  const g=goals(),c=g.cyc,s=cycStarts().slice().reverse(),ci=cycInfo(today()),np=nextPeriod(today());
  sheet('Mijn cyclus','<label style="display:flex;gap:10px;align-items:center;min-height:48px;font-weight:700"><input type="checkbox" id="con" '+(c.on?'checked':'')+' style="width:22px;height:22px"> Cyclus bijhouden en gebruiken in tips</label>'+
   '<div class="frow"><div><label class="f" for="clen">Gemiddelde cyclus (dagen)</label><input type="number" id="clen" inputmode="numeric" value="'+c.len+'"></div><div><label class="f" for="cpl">Menstruatie duurt (dagen)</label><input type="number" id="cpl" inputmode="numeric" value="'+c.plen+'"></div></div>'+
   '<label class="f" for="cst">Eerste dag van je menstruatie</label><div style="display:flex;gap:8px"><input type="date" id="cst" value="'+today()+'"><button class="btn pri" id="cadd">Toevoegen</button></div>'+
   (ci?'<p class="calc">Vandaag: dag '+ci.day+', '+ci.P.n.toLowerCase()+(np?'. Volgende menstruatie verwacht rond '+nice(np):'')+'. Op basis van '+(s.length>1?'je laatste '+Math.min(6,s.length-1)+' cycli: gemiddeld '+cycLen()+' dagen.':'je ingestelde lengte.')+'</p>':'')+
   (s.length?'<h3 style="margin:16px 0 4px;font-size:17px">Vorige startdagen</h3><ul class="list">'+s.slice(0,12).map(d=>'<li><span class="t">'+nice(d)+' '+pk(d).getFullYear()+'</span><button class="icon-btn" data-cdel="'+d+'" aria-label="Verwijder">'+I.x+'</button></li>').join('')+'</ul>':'')+
   '<div class="actions"><button class="btn pri" id="cok">Opslaan</button></div><p class="note">De fases zijn een schatting op basis van je cyclus. Tips zijn algemene voedingsinformatie, geen medisch advies.</p>');
  const save=()=>saveSet({cyc:{on:$('#con').checked,len:num($('#clen').value)||28,plen:num($('#cpl').value)||5}});
  $('#cadd').onclick=()=>{const d=$('#cst').value;if(!d)return;save();put('cycle',d,{start:d});toast('Toegevoegd');openCycle()};
  $('#sh').querySelectorAll('[data-cdel]').forEach(b=>b.onclick=()=>{del('cycle',b.dataset.cdel);openCycle()});
  $('#cok').onclick=()=>{save();closeSheet();toast('Opgeslagen')};
}
function openPhase(){
  const ci=cycInfo(st.date);if(!ci)return openCycle();const P=ci.P;
  sheet(P.n,'<div class="phase" style="background:color-mix(in srgb,'+P.kleur+' 28%,var(--surf))"><h3>Dag '+ci.day+' van ongeveer '+ci.L+'</h3><p style="margin:0">'+esc(P.tip)+(ci.late?' Je menstruatie komt eraan: veel vrouwen hebben nu meer trek en houden meer vocht vast.':'')+'</p></div>'+
   '<h3 style="margin:18px 0 4px">Waar je lichaam nu baat bij heeft</h3><ul>'+P.need.map(x=>'<li style="margin:6px 0">'+esc(x)+'</li>').join('')+'</ul>'+
   '<h3 style="margin:18px 0 4px">Probeer te beperken</h3><ul>'+P.avoid.map(x=>'<li style="margin:6px 0">'+esc(x)+'</li>').join('')+'</ul>'+
   '<div class="actions"><button class="btn pri" id="ph1">Ideeën voor deze fase</button><button class="btn" id="ph2">Menstruatie begon vandaag</button><button class="btn" id="ph3">Instellingen</button></div><p class="note">Algemene voedingsinformatie, geen medisch advies.</p>');
  $('#ph1').onclick=()=>{closeSheet();st.tab='ideeen';render();scrollTo(0,0)};
  $('#ph2').onclick=()=>{put('cycle',today(),{start:today()});closeSheet();toast('Genoteerd: dag 1')};
  $('#ph3').onclick=openCycle;
}

/* ---------- WEEK ---------- */
function weekData(mon){const td=today();return Array.from({length:7},(_,i)=>{const d=addD(mon,i);return {d,t:tot(dayItems(d)),n:dayItems(d).length,fut:d>td,items:dayItems(d)}})}
function viewWeek(){
  ensureReviews();
  const g=goals(),mon=st.week,wd=weekData(mon),done=wd.filter(x=>!x.fut&&x.n),max=Math.max(g.kcal*1.3,...wd.map(x=>x.t.kcal)),sum=wd.reduce((a,x)=>a+x.t.kcal,0),cur=mon===monday(today());
  const avg=done.length?tot(done.map(x=>x.t)):null;if(avg)for(const k in avg)avg[k]/=done.length;
  const bars=wd.map(x=>'<div class="wb"><span>'+DAYS[pk(x.d).getDay()]+' '+pk(x.d).getDate()+'</span><div class="tr"><i class="'+(x.fut?'plan':x.t.kcal>g.kcal?'over':'')+'" style="width:'+(x.t.kcal/max*100)+'%"></i><u style="left:'+(g.kcal/max*100)+'%"></u></div><span class="v">'+(x.n?n0(x.t.kcal):'–')+'</span></div>').join('');
  const mb=avg?[['Eiwit','p'],['Koolhydraten','c'],['Vet','f'],['Vezels','vz']].map(([n,k])=>'<div class="wb" style="grid-template-columns:7.5em minmax(0,1fr) 7em"><span>'+n+'</span><div class="tr"><i style="width:'+Math.min(100,avg[k]/g[k]/1.3*100)+'%;background:'+MC[k]+'"></i><u style="left:'+(100/1.3)+'%"></u></div><span class="v">'+n0(avg[k])+' / '+n0(g[k])+' g</span></div>').join(''):'';
  const rv=S.reviews[mon];
  return '<section class="hero"><div class="wrap"><div class="datebar"><button class="icon-btn" data-wnav="-7" aria-label="Vorige week">'+I.l+'</button><h2>'+(cur?'Deze week':'Week van '+esc(nice(mon)))+'<small>'+esc(nice(mon))+' – '+esc(nice(addD(mon,6)))+'</small></h2><button class="icon-btn" data-wnav="7" aria-label="Volgende week">'+I.r+'</button></div>'+
   '<div class="kpis"><div class="kpi"><b>'+(avg?n0(avg.kcal):'–')+'</b><span>kcal per dag gemiddeld · doel '+n0(g.kcal)+'</span></div><div class="kpi"><b>'+n0(sum)+'</b><span>van '+n0(g.kcal*7)+' kcal weekbudget</span></div><div class="kpi"><b>'+done.length+' / 7</b><span>dagen ingevuld</span></div></div>'+
   '<div class="budget"><div class="bbar'+(sum>g.kcal*7?' over':'')+'" style="margin:2px 0"><i class="eat" style="width:'+Math.min(100,sum/(g.kcal*7)*100)+'%"></i></div></div>'+
  '</div></section><main class="wrap">'+
  '<button class="banner" '+(rv?'data-review="'+mon+'"':'data-gopv')+' style="background:var(--soft);color:var(--ink)">'+I.spark+'<span>'+(rv?'Je weekoverzicht van deze week bekijken':cur?'Je weekoverzicht verschijnt zondagavond':'Nog geen weekoverzicht voor deze week')+'</span>'+I.r+'</button>'+
  '<h2 class="sec" style="margin-top:8px">Calorieën per dag</h2><p class="lead">Het oranje streepje is je dagdoel. Rood = boven je doel, gestreept = gepland.</p><div class="wbars">'+bars+'</div>'+
  (avg?'<h2 class="sec">Macro\'s gemiddeld</h2><div class="wbars">'+mb+'</div><p class="note">Eiwit '+n0(avg.p*4/avg.kcal*100)+'% · koolhydraten '+n0(avg.c*4/avg.kcal*100)+'% · vet '+n0(avg.f*9/avg.kcal*100)+'% van je calorieën (doel '+g.pp+' / '+g.pc+' / '+g.pf+'%).</p>':'')+
  '<div class="actions"><button class="btn" data-goals>Mijn doelen</button><button class="btn" data-copyweek>Kopieer week naar volgende week</button></div></main>';
}
function copyWeek(){const mon=st.week;let c=0;
  for(let i=0;i<7;i++){const src=addD(mon,i),dst=addD(mon,i+7),its=dayItems(src);if(its.length){c+=its.length;setDay(dst,[...dayItems(dst),...its.map(x=>({...x,id:uid()}))])}}
  toast(c?nItems(c)+' gekopieerd naar volgende week':'Deze week is nog leeg',c?'Bekijk':'',()=>{st.week=addD(mon,7);render()})}

/* ---------- Weekoverzicht (elke zondagavond) ---------- */
function bodyAvg(m,from,to){const v=Object.keys(S.body).filter(d=>d>=from&&d<=to&&S.body[d][m]!=null).map(d=>+S.body[d][m]);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
function buildReview(mon){
  const g=goals(),wd=weekData(mon).map(x=>({...x,fut:false})),done=wd.filter(x=>x.n);if(!done.length)return null;
  const n=done.length,avg={kcal:0,p:0,c:0,f:0,vz:0};done.forEach(x=>{for(const k in avg)avg[k]+=x.t[k]/n});
  const good=[],bad=[],notice=[],dev=avg.kcal/g.kcal-1,onT=done.filter(x=>x.t.kcal<=g.kcal).length,overD=done.filter(x=>x.t.kcal>g.kcal*1.1),fatSh=avg.kcal?avg.f*9/avg.kcal:0,q=g.quiz||{};
  const cut=g.doel==='afvallen'||g.doel==='recomp';
  if(n>=6)good.push('Je hebt '+n+' van de 7 dagen bijgehouden. Daardoor kloppen de cijfers: sterk volgehouden.');
  if(Math.abs(dev)<=.07)good.push('Je gemiddelde van '+n0(avg.kcal)+' kcal lag dicht bij je doel van '+n0(g.kcal)+' kcal.');
  else if(cut&&dev<0&&dev>-.2)good.push('Je bleef gemiddeld '+n0(-dev*g.kcal)+' kcal per dag onder je doel.');
  else if(g.doel==='aankomen'&&dev>0&&dev<.15)good.push('Je at gemiddeld iets boven je doel, passend bij aankomen.');
  if(onT>0&&onT>=Math.ceil(n/2))good.push(onT+' van de '+n+' dagen bleef je op of onder je calorieën.');
  if(avg.p>=g.p*.9)good.push('Eiwit zat op niveau ('+n0(avg.p)+' g per dag).');
  else bad.push('Eiwit was gemiddeld '+n0(avg.p)+' g, je doel is '+n0(g.p)+' g. Voeg per dag ongeveer '+n0(g.p-avg.p)+' g toe, bijvoorbeeld een bakje magere kwark (± 20 g) of skyr bij je ontbijt.');
  if(avg.vz>=g.vz*.9)good.push('Je at genoeg vezels ('+n0(avg.vz)+' g per dag).');
  else bad.push('Vezels waren gemiddeld '+n0(avg.vz)+' g van '+n0(g.vz)+' g. Kies volkoren brood of havermout, eet groente bij elke maaltijd en een paar keer per week peulvruchten.');
  if(dev>.05&&g.doel!=='aankomen')bad.push('Je zat gemiddeld '+n0(dev*g.kcal)+' kcal per dag boven je doel.'+(overD.length?' Uitschieters: '+overD.map(x=>DAYL[pk(x.d).getDay()]).join(', ')+'. Plan die dagen volgende week vooruit.':''));
  else if(overD.length&&g.doel!=='aankomen')bad.push('Op '+overD.map(x=>DAYL[pk(x.d).getDay()]).join(', ')+' ging je ruim over je doel. Plan zulke dagen vooruit.');
  if(dev<-.2&&g.doel!=='aankomen')bad.push('Je at gemiddeld '+n0(-dev*g.kcal)+' kcal minder dan je doel. Zo weinig houd je slecht vol: voeg een vaste, eiwitrijke snack toe.');
  if(g.doel==='aankomen'&&dev<0)bad.push('Voor aankomen at je te weinig: gemiddeld '+n0(-dev*g.kcal)+' kcal onder je doel.');
  if(fatSh>.38)bad.push('Vet leverde '+n0(fatSh*100)+'% van je calorieën. Kies vaker magere varianten en meet olie en sauzen af.');
  if(n<5)bad.push('Je hebt '+n+' van de 7 dagen ingevuld. Probeer elke dag iets in te vullen, ook op mindere dagen.');
  // wat valt op
  const sl={};done.forEach(x=>x.items.forEach(i=>{sl[i.slot]=(sl[i.slot]||0)+(+i.kcal||0)}));const totK=done.reduce((a,x)=>a+x.t.kcal,0);
  const topS=Object.entries(sl).sort((a,b)=>b[1]-a[1])[0];if(topS&&totK)notice.push(SLOTS.find(s=>s[0]===topS[0])[1]+' leverde de meeste calorieën ('+n0(topS[1]/totK*100)+'%).');
  if(sl.t&&totK&&sl.t/totK>.25)notice.push('Tussendoortjes waren goed voor '+n0(sl.t/totK*100)+'% van je calorieën. Plan ze vooraf in.');
  const we=done.filter(x=>[0,6].includes(pk(x.d).getDay())),wk=done.filter(x=>![0,6].includes(pk(x.d).getDay()));
  if(we.length&&wk.length){const a=we.reduce((s,x)=>s+x.t.kcal,0)/we.length,b=wk.reduce((s,x)=>s+x.t.kcal,0)/wk.length;if(Math.abs(a-b)>250)notice.push('In het weekend at je gemiddeld '+n0(Math.abs(a-b))+' kcal '+(a>b?'meer':'minder')+' dan op weekdagen.')}
  const ob=done.map(x=>tot(x.items.filter(i=>i.slot==='o'))).filter(t=>t.kcal>0);if(ob.length>=3){const p=ob.reduce((s,t)=>s+t.p,0)/ob.length;if(p<15)notice.push('Je ontbijt bevatte gemiddeld maar '+n0(p)+' g eiwit. Een eiwitrijk ontbijt houdt je langer verzadigd.')}
  const cnt={};done.forEach(x=>x.items.forEach(i=>{cnt[i.name]=(cnt[i.name]||0)+1}));const fav=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(fav&&fav[1]>=3)notice.push('Je at het vaakst: '+fav[0]+' ('+fav[1]+'×).');
  // lichaam
  const body=[];const prevMon=addD(mon,-7),end=addD(mon,6);
  MEASURES.forEach(([m,nm,u])=>{const a=bodyAvg(m,mon,end),b=bodyAvg(m,prevMon,addD(mon,-1));if(a!=null){body.push({m,nm,u,a,b});}});
  const bw=body.find(x=>x.m==='w');
  if(bw&&bw.b!=null){const ch=bw.a-bw.b;notice.push('Je gemiddelde gewicht ging van '+n1(bw.b)+' naar '+n1(bw.a)+' kg ('+(ch>0?'+':'')+n1(ch)+' kg).');
    if(g.doel==='afvallen'&&ch<0)good.push('Je weekgemiddelde daalde met '+n1(-ch)+' kg.');
    if(g.doel==='recomp'&&Math.abs(ch)<.4)good.push('Je gewicht bleef stabiel, zoals bedoeld bij recompositie.')}
  const tw=body.find(x=>x.m==='taille');if(tw&&tw.b!=null&&Math.abs(tw.a-tw.b)>=.5){notice.push('Je taille ging van '+n1(tw.b)+' naar '+n1(tw.a)+' cm.');if(tw.a<tw.b&&(g.doel==='recomp'||g.doel==='afvallen'))good.push('Je taille werd '+n1(tw.b-tw.a)+' cm kleiner.')}
  ['armL','armR','dijL','dijR','heup','buik','vet'].forEach(m=>{const x=body.find(y=>y.m===m);if(x&&x.b!=null&&Math.abs(x.a-x.b)>=.5)notice.push(x.nm+': '+(x.a>x.b?'+':'')+n1(x.a-x.b)+' '+x.u+'.')});
  // cyclus
  const cy=done.map(x=>({x,c:cycInfo(x.d)})).filter(y=>y.c);
  if(cy.length){const ph=[...new Set(cy.map(y=>y.c.P.n.toLowerCase()))];notice.push('Deze week zat je in je '+ph.join(' en ')+'.');
    const lut=cy.filter(y=>y.c.ph==='lut'),oth=cy.filter(y=>y.c.ph!=='lut');if(lut.length&&oth.length){const a=lut.reduce((s,y)=>s+y.x.t.kcal,0)/lut.length,b=oth.reduce((s,y)=>s+y.x.t.kcal,0)/oth.length;if(a-b>150)notice.push('In je luteale fase at je gemiddeld '+n0(a-b)+' kcal meer: dat is normaal. Plan volgende keer een extra snack in.')}}
  if((q.moeilijk||[]).includes('groente')&&avg.vz<g.vz)bad.push('Je gaf aan dat groente lastig is: probeer bij lunch én diner een handje groente (rauwkost telt ook).');
  if(!good.length)good.push('Je bent begonnen met bijhouden: dat is de belangrijkste eerste stap.');
  if(!bad.length)bad.push('Weinig te verbeteren. Houd dit ritme vast en kopieer je beste dagen naar volgende week.');
  return {mon,made:new Date().toISOString(),n,avg,goal:{kcal:g.kcal,p:g.p,c:g.c,f:g.f,vz:g.vz},kcalDays:wd.map(x=>Math.round(x.t.kcal)),good,bad:bad.slice(0,3),notice:notice.slice(0,6),body:body.map(x=>({m:x.m,nm:x.nm,u:x.u,a:r1(x.a),b:x.b==null?null:r1(x.b)})),seen:false};
}
let ensuring=false;
function ensureReviews(){
  if(ensuring)return;ensuring=true;
  try{const cm=monday(today()),now=new Date();
    for(let i=12;i>=0;i--){const m=addD(cm,-7*i);if(S.reviews[m])continue;
      const ready=m<cm||(now.getDay()===0&&now.getHours()>=18);if(!ready)continue;
      const r=buildReview(m);if(r){if(m<addD(cm,-7))r.seen=true;put('reviews',m,r)}}}
  finally{ensuring=false}
}
function latestUnseen(){const ks=Object.keys(S.reviews).sort().reverse();return ks.find(k=>!S.reviews[k].seen)}
function reviewHTML(r){
  const days=r.kcalDays||[],max=Math.max(r.goal.kcal*1.3,...days);
  return '<div class="kpis" style="margin:0 0 12px"><div class="kpi" style="background:var(--soft)"><b>'+n0(r.avg.kcal)+'</b><span style="color:var(--mut)">kcal gemiddeld (doel '+n0(r.goal.kcal)+')</span></div><div class="kpi" style="background:var(--soft)"><b>'+n0(r.avg.p)+' g</b><span style="color:var(--mut)">eiwit gemiddeld</span></div><div class="kpi" style="background:var(--soft)"><b>'+r.n+' / 7</b><span style="color:var(--mut)">dagen ingevuld</span></div></div>'+
   '<div class="wbars">'+days.map((k,i)=>'<div class="wb"><span>'+DAYS[(i+1)%7]+'</span><div class="tr"><i class="'+(k>r.goal.kcal?'over':'')+'" style="width:'+(k/max*100)+'%"></i><u style="left:'+(r.goal.kcal/max*100)+'%"></u></div><span class="v">'+(k?n0(k):'–')+'</span></div>').join('')+'</div>'+
   (r.notice.length?'<div class="card eval" style="margin-top:12px"><h3>Wat mij opvalt</h3><ul>'+r.notice.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'')+
   '<div class="card eval"><h3>Wat ging goed</h3><ul>'+r.good.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
   '<div class="card eval"><h3>Verbeterpunten voor volgende week</h3><ul>'+r.bad.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
   (r.body&&r.body.length?'<div class="card eval"><h3>Lichaam deze week</h3>'+r.body.map(x=>'<div class="wk"><span>'+esc(x.nm)+'</span><b>'+n1(x.a)+' '+x.u+'</b><span class="'+(x.b==null?'':'note')+'">'+(x.b==null?'':(x.a-x.b>0?'+':'')+n1(x.a-x.b))+'</span></div>').join('')+'</div>':'');
}
function openReviewSheet(mon){const r=S.reviews[mon];if(!r)return;if(!r.seen)put('reviews',mon,{...r,seen:true});sheet('Weekoverzicht',reviewHTML(r),'Week van '+nice(mon)+' – '+nice(addD(mon,6)))}

/* ---------- VOORTGANG ---------- */
function bodyRows(m){return Object.keys(S.body).sort().map(d=>({d,v:S.body[d][m]})).filter(x=>x.v!=null&&x.v!=='')}
function weekAvgs(){const by={};bodyRows('w').forEach(x=>{const w=monday(x.d);(by[w]=by[w]||[]).push(+x.v)});
  return Object.keys(by).sort().map(w=>({w,avg:by[w].reduce((a,b)=>a+b,0)/by[w].length,n:by[w].length}))}
function trendRate(){const wa=weekAvgs().slice(-6);if(wa.length<2)return null;const xs=wa.map(x=>diffD(x.w,wa[0].w)/7),ys=wa.map(x=>x.avg);
  const mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;let nu=0,de=0;xs.forEach((x,i)=>{nu+=(x-mx)*(ys[i]-my);de+=(x-mx)**2});return de?nu/de:null}
function weightAdvice(){
  const g=goals(),wa=weekAvgs();
  if(wa.length<2)return {txt:'Weeg je een paar keer per week, liefst \'s ochtends na het toilet en voor het ontbijt. Vanaf twee weken met metingen krijg je hier advies op basis van je weekgemiddelde.',delta:0};
  const a=wa[wa.length-2],b=wa[wa.length-1],ch=b.avg-a.avg,pct=ch/a.avg*100;
  let txt='Je weekgemiddelde ging van '+n1(a.avg)+' naar '+n1(b.avg)+' kg ('+(ch>0?'+':'')+n1(ch)+' kg, '+(pct>0?'+':'')+n1(pct)+'%). ',delta=0;
  if(g.doel==='afvallen'){
    if(pct>-0.2){txt+='Je valt (nog) nauwelijks af. Gezond tempo is 0,5–1% per week. Vul je echt alles in? Dan kun je je dagdoel met ongeveer 150 kcal verlagen of iets meer bewegen.';delta=-150}
    else if(pct<-1){txt+='Je valt sneller af dan 1% per week. Dat kost vaak spiermassa en energie. Verhoog je dagdoel met ongeveer 150 kcal en let op je eiwit.';delta=150}
    else txt+='Mooi tempo: tussen 0,2 en 1% per week. Ga zo door.';
  }else if(g.doel==='recomp'){
    const tw=bodyRows('taille');const td=tw.length>=2?tw[tw.length-1].v-tw[Math.max(0,tw.length-5)].v:null;
    if(Math.abs(pct)<=0.4)txt+='Je gewicht blijft stabiel, zoals bedoeld bij recompositie.'+(td!=null?' Je taille veranderde '+(td>0?'+':'')+n1(td)+' cm: '+(td<0?'mooi, je verliest vet.':'blijf je meten, dat zegt meer dan de weegschaal.'):' Meet ook je taille: die zegt meer dan de weegschaal.');
    else if(pct>0.4){txt+='Je komt aan. Verlaag je dagdoel met ongeveer 100 kcal.';delta=-100}
    else{txt+='Je valt vrij snel af voor recompositie. Verhoog je dagdoel met ongeveer 100 kcal om spieren te sparen.';delta=100}
  }else if(g.doel==='aankomen'){
    if(pct<0.1){txt+='Je komt (nog) nauwelijks aan. Verhoog je dagdoel met ongeveer 150 kcal.';delta=150}
    else if(pct>0.6){txt+='Je komt sneller aan dan 0,5% per week. Verlaag je dagdoel met ongeveer 100 kcal.';delta=-100}
    else txt+='Goed tempo om aan te komen. Combineer het met krachttraining.';
  }else{
    if(pct>0.3){txt+='Je komt wat aan. Verlaag je dagdoel met ongeveer 100 kcal.';delta=-100}
    else if(pct<-0.3){txt+='Je valt wat af. Verhoog je dagdoel met ongeveer 100 kcal.';delta=100}
    else txt+='Je gewicht is stabiel: precies wat je wilt.';
  }
  const ci=cycInfo(today());if(ci&&(ci.ph==='lut'||ci.ph==='men'))txt+=' Let op: rond je menstruatie houd je vaak tijdelijk 0,5–2 kg vocht vast. Kijk daarom naar meerdere weken.';
  return {txt,delta};
}
const pvEff=()=>st.pv==='afm'?st.pm:st.pv;
function viewProgress(){
  const v=pvEff(),head='<section class="hero"><div class="wrap"><div class="datebar"><h2>Voortgang<small>Overzichten, gewicht en afmetingen</small></h2><button class="btn sm pri" data-bodyadd>'+I.plus+'Meting</button></div><div class="seg">'+[['overzicht','Overzicht'],['w','Gewicht'],['afm','Afmetingen'],['cyclus','Cyclus']].map(([k,n])=>'<button data-pv="'+k+'" class="'+(st.pv===k?'sel':'')+'">'+n+'</button>').join('')+'</div>'+
   (st.pv==='afm'?'<div class="chips">'+VIEWS.filter(([k])=>!['overzicht','w','cyclus'].includes(k)).map(([k,n])=>'<button data-pm="'+k+'" class="'+(st.pm===k?'sel':'')+'">'+n+'</button>').join('')+'</div>':'');
  if(v==='overzicht'){ensureReviews();const ks=Object.keys(S.reviews).sort().reverse(),last=ks[0];
    if(last&&!S.reviews[last].seen)setTimeout(()=>put('reviews',last,{...S.reviews[last],seen:true}),1500);
    return head+'</div></section><main class="wrap">'+(last?'<h2 class="sec" style="margin-top:0">Week van '+esc(nice(last))+'</h2><p class="lead">Je weekoverzicht verschijnt elke zondagavond.</p>'+reviewHTML(S.reviews[last])+
      (ks.length>1?'<h2 class="sec">Eerdere overzichten</h2><div class="revlist">'+ks.slice(1).map(k=>{const r=S.reviews[k];return '<button data-review="'+k+'"><span>Week van '+esc(nice(k))+'<small>'+n0(r.avg.kcal)+' kcal gemiddeld · '+r.n+' dagen ingevuld</small></span>'+I.r+'</button>'}).join('')+'</div>':''):
      '<div class="card"><b>Je eerste weekoverzicht verschijnt zondagavond.</b><p class="note" style="margin:4px 0 0">Daarin: je gemiddelden, wat mij opvalt, wat goed ging en verbeterpunten. Al je overzichten blijven hier bewaard.</p></div>')+'</main>'}
  if(v==='cyclus'){const ci=cycInfo(today()),g=goals();
    return head+(ci?'<p style="margin:0">Vandaag: dag '+ci.day+' · '+ci.P.n+'</p>':'')+'</div></section><main class="wrap">'+
      (g.cyc.on&&ci?'<div class="phase" style="background:color-mix(in srgb,'+ci.P.kleur+' 28%,var(--surf))"><h3>'+ci.P.n+' · '+ci.P.kort+'</h3><p style="margin:0">'+esc(ci.P.tip)+'</p></div><div class="actions"><button class="btn pri" data-cycinfo>Wat heeft mijn lichaam nu nodig?</button><button class="btn" data-cycset>Instellingen en startdagen</button></div>'+
      '<h2 class="sec">De vier fases</h2><div class="grid2">'+Object.values(PHASES).map(P=>'<div class="card"><h3 style="margin:0 0 4px"><span class="dot" style="background:'+P.kleur+'"></span>'+P.n+'</h3><p class="note" style="margin:0">'+esc(P.tip)+'</p></div>').join('')+'</div>':
      '<div class="card"><b>Cyclus bijhouden</b><p style="margin:6px 0 0">Vul de eerste dag van je menstruatie in. De app toont dan je fase op het eerste scherm en in de kalender, en stemt tips en suggesties af op wat je lichaam in die fase kan gebruiken.</p><div class="actions"><button class="btn pri" data-cycset>Instellen</button></div></div>')+'</main>'}
  const g=goals(),pair=v==='armen'?['armL','armR']:v==='dijen'?['dijL','dijR']:[v],M=pair.map(m=>MEASURES.find(x=>x[0]===m)),rows=bodyRows(pair[0]);
  let top='';
  if(v==='w'){const all=bodyRows('w'),start=all[0],lastW=all[all.length-1],wa=weekAvgs(),cur=wa.length?wa[wa.length-1].avg:lastW?+lastW.v:null;
    if(start&&cur!=null){const goal=g.streef?+g.streef:null,ch=cur-start.v;
      let bar='';if(goal!=null&&goal!==+start.v){const prog=Math.max(0,Math.min(100,(start.v-cur)/(start.v-goal)*100));bar='<div class="goalbar"><div class="tr"><i style="width:'+prog+'%"></i><b style="left:'+prog+'%"></b></div><div class="lbl"><span>Start '+n1(start.v)+' kg</span><span>Nu '+n1(cur)+' kg</span><span>Doel '+n1(goal)+' kg</span></div></div>'}
      const rate=trendRate(),rest=goal!=null?goal-cur:null;let eta='';
      if(rest!=null&&Math.abs(rest)>=.3){const dir=Math.sign(rest);let r=rate&&Math.sign(rate)===dir&&Math.abs(rate)>=.05?Math.abs(rate):null,src='je huidige tempo';
        if(!r){r=g.doel==='afvallen'?.5:g.doel==='aankomen'?.25:g.doel==='recomp'?.2:null;src='het geplande tempo'}
        if(r){const wks=Math.ceil(Math.abs(rest)/r);eta='Met '+src+' ('+n1(r)+' kg per week) ben je er over ongeveer <b>'+wks+' weken</b>, rond '+esc(nice(addD(today(),wks*7)))+'.'}}
      else if(rest!=null)eta='Je zit op je streefgewicht!';
      top='<div class="kpis"><div class="kpi"><b>'+n1(cur)+' kg</b><span>weekgemiddelde nu</span></div><div class="kpi"><b>'+(ch>0?'+':'')+n1(ch)+' kg</b><span>'+(ch<=0?'afgevallen':'bijgekomen')+' sinds '+esc(nice(start.d))+'</span></div><div class="kpi"><b>'+(goal!=null?n1(Math.abs(goal-cur))+' kg':'–')+'</b><span>'+(goal!=null?'nog tot je doel':'stel een streefgewicht in bij je doelen')+'</span></div></div>'+bar+(eta?'<p style="margin:10px 0 0;opacity:.9">'+eta+'</p>':'')}}
  else if(rows.length){top='<div class="kpis">'+M.map(([m,n,u])=>{const r=bodyRows(m);if(!r.length)return '';const l=r[r.length-1],f=r[0];return '<div class="kpi"><b>'+n1(l.v)+' '+u+'</b><span>'+esc(n)+' · '+(r.length>1?(l.v-f.v>0?'+':'')+n1(l.v-f.v)+' sinds start':'eerste meting')+'</span></div>'}).join('')+'</div>'}
  const adv=v==='w'?weightAdvice():null;
  return head+top+'</div></section><main class="wrap">'+
   (rows.length?'<div class="chips scroll" style="margin-top:0">'+[['14','2 weken'],['30','1 maand'],['90','3 maanden'],['180','6 maanden'],['365','1 jaar'],['all','Vanaf start']].map(([k,n])=>'<button data-per="'+k+'" class="'+(st.per===k?'sel':'')+'">'+n+'</button>').join('')+'</div><div class="card" style="padding:12px 8px 4px"><svg class="chart" id="chart" role="img" aria-label="Grafiek"></svg></div><p class="note">'+(v==='w'?'Grijze punten = metingen, koraal lijn = weekgemiddelde'+(g.streef?', stippellijn = streefgewicht':'')+'.':pair.length>1?'Pruim = links, koraal = rechts.':'')+'</p>':'<div class="card"><b>Nog geen metingen van '+esc(M.map(x=>x[1].toLowerCase()).join(' en '))+'.</b><p class="note" style="margin:4px 0 0">Tik op "Meting" bovenaan.</p></div>')+
   (adv?'<h2 class="sec">Advies op basis van je weekgemiddelde</h2><div class="card"><p style="margin:0">'+esc(adv.txt)+'</p>'+(adv.delta?'<div class="actions" style="padding-bottom:0"><button class="btn pri" data-adjust="'+adv.delta+'">Pas mijn dagdoel aan ('+(adv.delta>0?'+':'')+adv.delta+' kcal → '+n0(g.kcal+adv.delta)+')</button></div>':'')+'</div>':'')+
   (v==='w'&&weekAvgs().length?'<h2 class="sec">Weekgemiddelden</h2><div class="card" style="padding:4px 16px">'+weekAvgs().slice(-10).reverse().map((x,i,arr)=>{const prev=arr[i+1],d=prev?x.avg-prev.avg:null,good=d==null?'':((g.doel==='aankomen'?d>0:d<0)?'good':Math.abs(d)<.1?'':'badc');return '<div class="wk"><span>Week van '+nice(x.w)+' <small class="note">('+x.n+'×)</small></span><b>'+n1(x.avg)+' kg</b><span class="'+good+'">'+(d==null?'':(d>0?'+':'')+n1(d))+'</span></div>'}).join('')+'</div>':'')+
   (rows.length?'<h2 class="sec">Metingen</h2><div class="card" style="padding:4px 12px"><ul class="list">'+bodyRows(pair[0]).concat(pair[1]?bodyRows(pair[1]).filter(x=>!bodyRows(pair[0]).some(y=>y.d===x.d)):[]).sort((a,b)=>b.d.localeCompare(a.d)).slice(0,30).map(x=>'<li><button class="row" data-bodyedit="'+x.d+'">'+nice(x.d)+' '+pk(x.d).getFullYear()+'<small>'+M.map(([m,n,u])=>S.body[x.d][m]!=null?n+' '+n1(S.body[x.d][m])+' '+u:'').filter(Boolean).join(' · ')+'</small></button></li>').join('')+'</ul></div>':'')+
   (v==='w'&&bodyRows('w').length&&Math.abs(bodyRows('w').slice(-1)[0].v-g.w)>=1?'<div class="calc">Je laatste gewicht ('+n1(bodyRows('w').slice(-1)[0].v)+' kg) wijkt af van het gewicht in je doelen ('+n1(g.w)+' kg). <button class="linkb" data-syncw="'+bodyRows('w').slice(-1)[0].v+'">Gewicht in mijn doelen bijwerken</button></div>':'')+
  '</main>';
}
function openBody(d0){
  const d=d0||today(),cur={...(S.body[d]||{})};if(cur.arm!=null&&cur.armL==null)cur.armL=cur.arm;if(cur.dij!=null&&cur.dijL==null)cur.dijL=cur.dij;
  sheet(d0?'Meting bewerken':'Meting toevoegen','<label class="f" for="bd">Datum</label><input type="date" id="bd" value="'+d+'">'+
   '<div class="frow">'+MEASURES.map(([k,n,u])=>'<div><label class="f" for="b_'+k+'">'+n+' ('+u+')</label><input type="number" inputmode="decimal" step="0.1" id="b_'+k+'" value="'+esc(cur[k]??'')+'"></div>').join('')+'</div>'+
   '<p class="note">Vul alleen in wat je wilt. Meet altijd op dezelfde plek en hetzelfde moment van de dag, bijvoorbeeld de taille ter hoogte van je navel.</p>'+
   '<div class="actions"><button class="btn pri" id="ok">Opslaan</button>'+(d0?'<button class="btn danger" id="rm">Verwijderen</button>':'')+'</div>');
  $('#ok').onclick=()=>{const date=$('#bd').value;if(!date)return;const o={};MEASURES.forEach(([k])=>{const v=$('#b_'+k).value;if(v!=='')o[k]=num(v)});
    if(!Object.keys(o).length){toast('Vul minstens één waarde in');return}
    if(d0&&date!==d0)del('body',d0);put('body',date,{...(date!==d0?S.body[date]||{}:{}),...o});closeSheet();toast('Meting opgeslagen')};
  if(d0)$('#rm').onclick=()=>{const old=S.body[d0];del('body',d0);closeSheet();toast('Meting verwijderd','Ongedaan maken',()=>put('body',d0,old))};
}
let chartRO=null;
function drawChart(){
  const svg=document.getElementById('chart');if(chartRO)chartRO.disconnect();if(!svg)return;
  const v=pvEff(),pair=v==='armen'?['armL','armR']:v==='dijen'?['dijL','dijR']:[v],g=goals();
  const draw=()=>{const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;
    const fromK=st.per==='all'?'0000':addD(today(),-+st.per);
    const series=pair.map(m=>bodyRows(m).filter(x=>x.d>=fromK).map(x=>({t:pk(x.d).getTime(),v:+x.v})));
    const pts=series.flat();if(!pts.length){svg.innerHTML='<text x="10" y="30">Geen metingen in deze periode</text>';return}
    const avg=v==='w'?weekAvgs().filter(x=>addD(x.w,6)>=fromK).map(x=>({t:pk(x.w).getTime()+3*864e5,v:x.avg})):[];
    const all=[...pts,...avg];if(v==='w'&&g.streef)all.push({t:pts[0].t,v:+g.streef});
    let t0=Math.min(...all.map(x=>x.t)),t1=Math.max(...all.map(x=>x.t),pts[pts.length-1].t);if(t1-t0<6*864e5){t0-=3*864e5;t1+=3*864e5}
    let v0=Math.min(...all.map(x=>x.v)),v1=Math.max(...all.map(x=>x.v));const pad=Math.max(.5,(v1-v0)*.15);v0-=pad;v1+=pad;
    const L=42,R=12,Tp=12,B=26,X=t=>L+(t-t0)/(t1-t0)*(W-L-R),Y=y=>Tp+(1-(y-v0)/(v1-v0))*(H-Tp-B);
    let s='';for(let i=0;i<=4;i++){const y=v0+(v1-v0)*i/4;s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(y)+'" y2="'+Y(y)+'" stroke="var(--line)"/><text x="'+(L-6)+'" y="'+(Y(y)+4)+'" text-anchor="end">'+n1(y)+'</text>'}
    const ticks=Math.min(5,Math.max(2,Math.floor((W-L)/90)));for(let i=0;i<=ticks;i++){const t=t0+(t1-t0)*i/ticks,d=new Date(t);s+='<text x="'+X(t)+'" y="'+(H-6)+'" text-anchor="'+(i===0?'start':i===ticks?'end':'middle')+'">'+d.getDate()+' '+MON[d.getMonth()]+'</text>'}
    if(v==='w'&&g.streef)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(g.streef)+'" y2="'+Y(g.streef)+'" stroke="var(--acc)" stroke-dasharray="5 5"/><text x="'+(W-R)+'" y="'+(Y(g.streef)-6)+'" text-anchor="end" style="fill:var(--acct)">streef</text>';
    const cols=v==='w'?['var(--mut)']:pair.length>1?['var(--plum2)','var(--acc)']:['var(--acc)'];
    series.forEach((ser,i)=>{if(!ser.length)return;const c=cols[i];s+='<polyline fill="none" stroke="'+c+'" stroke-opacity="'+(v==='w'?.45:1)+'" stroke-width="'+(v==='w'?1.5:3)+'" stroke-linejoin="round" points="'+ser.map(r=>X(r.t)+','+Y(r.v)).join(' ')+'"/>'+ser.map(r=>'<circle cx="'+X(r.t)+'" cy="'+Y(r.v)+'" r="'+(v==='w'?3:4)+'" fill="'+(v==='w'?'var(--surf)':c)+'" stroke="'+c+'" stroke-width="2"/>').join('')});
    if(avg.length)s+='<polyline fill="none" stroke="var(--acc)" stroke-width="3.5" stroke-linejoin="round" points="'+avg.map(r=>X(r.t)+','+Y(r.v)).join(' ')+'"/>'+avg.map(r=>'<circle cx="'+X(r.t)+'" cy="'+Y(r.v)+'" r="4.5" fill="var(--acc)"/>').join('');
    svg.innerHTML=s};
  chartRO=new ResizeObserver(draw);chartRO.observe(svg);draw();
}

/* ---------- KOELKAST: ideeën ---------- */
function remaining(k){const g=goals(),t=tot(dayItems(k));return {kcal:g.kcal-t.kcal,p:g.p-t.p,c:g.c-t.c,f:g.f-t.f,vz:g.vz-t.vz}}
function target(rem,want){
  if(want==='snack')return Math.max(120,Math.min(300,rem.kcal>0?rem.kcal:150));
  if(want==='maaltijd')return Math.max(350,Math.min(650,rem.kcal>0?rem.kcal:400));
  return rem.kcal>900?600:rem.kcal>450?Math.round(rem.kcal*.7/10)*10:Math.max(120,rem.kcal);
}
function wantShares(rem){let a=Math.max(rem.p,0)*4,b=Math.max(rem.c,0)*4,c=Math.max(rem.f,0)*9,s=a+b+c;if(s<50){a=.3;b=.4;c=.3;s=1}return [a/s,b/s,c/s]}
function scoreM(m,T,w,rem){const k=m.kcal||1,sh=[m.p*4/k,m.c*4/k,m.f*9/k];return Math.abs(m.kcal-T)/T*1.4+Math.abs(sh[0]-w[0])*1.6+Math.abs(sh[1]-w[1])+Math.abs(sh[2]-w[2])-(rem.vz>3?Math.min(m.vz,rem.vz)/rem.vz*.3:0)}
/* ingrediënten schalen naar het doel, met realistische hoeveelheden */
function scaleParts(list,T){
  const base=list.map(([id,g])=>({p:prod(id),g})).filter(x=>x.p);
  const fixedK=base.filter(x=>FIXED.includes(x.p.id)).reduce((a,x)=>a+x.p.kcal*x.g/100,0),flexK=base.filter(x=>!FIXED.includes(x.p.id)).reduce((a,x)=>a+x.p.kcal*x.g/100,0);
  const s=flexK>0?Math.min(1.6,Math.max(.6,(T-fixedK)/flexK)):1;
  const parts=base.map(x=>{const g=FIXED.includes(x.p.id)?x.g:roundReal(x.p,x.g*s);return {name:x.p.name,brand:x.p.brand||'',pid:x.p.id,g,amt:amtText(x.p,g),tags:x.p.tags||[],...forG(x.p,g)}});
  return {parts,m:tot(parts)};
}
function cycBonus(parts,ci){if(!ci)return 0;const hit=parts.filter(x=>(x.tags||[]).some(t=>ci.P.tags.includes(t))).length;return hit>=2?Math.min(.25,hit*.08):0}
function moodOk(moods,type){const want=st.want,mood=st.mood;if(want&&type!==want)return false;if(mood&&!moods.includes(mood))return false;return true}
function tasteBonus(moods){const q=quiz();return q.smaak==='zoet'&&moods.includes('zoet')?.1:q.smaak==='hartig'&&moods.includes('hartig')?.1:0}
function fridgeIdeas(rem,ci){
  const T=target(rem,st.want),w=wantShares(rem),have=new Set(Object.keys(S.fridge).filter(id=>allowed(prod(id)))),out=[];
  for(const tp of TEMPLATES){const moods=tp.moods.split(' ');if(!moodOk(moods,tp.type))continue;
    const opts=tp.slots.map(([role,ids,g,req])=>{const a=ids.filter(id=>have.has(id));return req?a:[null,...a]});
    if(opts.some(o=>!o.length))continue;
    let combos=[[]];for(const o of opts){const nx=[];for(const c of combos)for(const x of o){if(x&&c.some(y=>y&&NOGO.some(([a,b])=>(a===x&&b===y)||(a===y&&b===x))))continue;nx.push([...c,x])}combos=nx.slice(0,300)}
    let best=null;
    for(const c of combos){const list=c.map((id,i)=>id?[id,tp.slots[i][2]||prod(id).por[0].g]:null).filter(Boolean);const r=scaleParts(list,T);
      const sc=scoreM(r.m,T,w,rem)-cycBonus(r.parts,ci)-tasteBonus(moods);if(!best||sc<best.sc){const names=c.map(id=>id?prod(id).name.toLowerCase():'');
        const name=tp.t.replace(/\{(\d)(\?([^}]*))?\}/g,(_,i,o,pre)=>names[+i]?(o?pre:'')+(+i===0&&!tp.t.startsWith('{0}')?names[+i]:names[+i]):'').replace(/^./,x=>x.toUpperCase());
        best={name,parts:r.parts,m:r.m,miss:[],sc,moods,type:tp.type,cyc:cycBonus(r.parts,ci)>0}}}
    if(best)out.push(best)}
  return out.sort((a,b)=>a.sc-b.sc);
}
function recipeIdeas(rem,ci){
  const T=target(rem,st.want),w=wantShares(rem),q=quiz();
  return RECIPES.filter(r=>moodOk(r.moods,r.type)&&r.ing.every(([id])=>allowed(prod(id)))).map(r=>{
    const sc0=scaleParts(r.ing,T);const miss=r.ing.filter(([id])=>!S.fridge[id]).map(([id])=>({id,name:prod(id).name}));
    let sc=scoreM(sc0.m,T,w,rem)-cycBonus(sc0.parts,ci)-tasteBonus(r.moods)+(q.tijd==='15'&&r.min>15?.3:0)+(sc0.m.kcal>Math.max(rem.kcal,150)+80?1.5:0);
    return {name:r.name,base:r.name,parts:sc0.parts,m:sc0.m,miss,sc,min:r.min,moods:r.moods,cyc:cycBonus(sc0.parts,ci)>0}}).sort((a,b)=>a.sc-b.sc);
}
let sugCache=[],sugCyc=false;
function sugCard(s,i){
  sugCache[i]=s;
  const cy=s.cyc&&!sugCyc;if(cy)sugCyc=true;
  const bd=(s.min?'<span class="badge">'+s.min+' min</span>':'')+(cy?'<span class="badge acc">Past bij je cyclus</span>':'')+(!s.miss.length?'<span class="badge">Alles in huis</span>':'');
  return '<article class="card sug"><div class="top"><h4>'+esc(s.name)+'</h4><b>'+n0(s.m.kcal)+' kcal</b></div>'+
  '<p class="ing">'+s.parts.map(p=>esc(p.name.toLowerCase())+' '+esc(p.amt)).join(' · ')+'</p>'+
  '<div class="mac">'+macDots(s.m)+'</div>'+(bd?'<div class="bdg">'+bd+'</div>':'')+
  (s.miss.length?'<p class="need">Nog nodig: '+esc(s.miss.map(x=>x.name.toLowerCase()).join(', '))+'</p>':'')+
  '<div class="actions"><button class="btn pri sm" data-sug="'+i+'">'+I.plus+'Toevoegen</button>'+(s.miss.length?'<button class="btn sm" data-sugshop="'+i+'">'+I.cart+'Op mijn lijst</button>':'')+'</div></article>';
}
function viewIdeas(){
  const k=st.date,rem=remaining(k),ci=cycInfo(k),fr=Object.keys(S.fridge).filter(id=>prod(id));sugCache=[];sugCyc=false;
  const A=fr.length?fridgeIdeas(rem,ci).slice(0,6):[],B=recipeIdeas(rem,ci),inHouse=B.filter(r=>!r.miss.length),N=st.moreIdeas?6:3;
  const Aall=[...A,...inHouse.filter(r=>!A.some(a=>a.name===r.name))].sort((a,b)=>a.sc-b.sc);
  const other=B.filter(r=>r.miss.length&&r.miss.length<=3);
  let i=0;const q=goals().quiz,more=Aall.length>3||other.length>3;
  return '<section class="hero"><div class="wrap"><div class="dayline"><button class="icon-btn" data-nav="-1" aria-label="Vorige dag">'+I.l+'</button><h2>Waar heb je zin in?<small>'+(rem.kcal>0?'nog '+n0(rem.kcal)+' kcal over':'je zit op je doel')+' · '+esc(nice(k))+'</small></h2><button class="icon-btn" data-nav="1" aria-label="Volgende dag">'+I.r+'</button></div>'+
  '<div class="big2"><button data-want="snack" class="'+(st.want==='snack'?'sel':'')+'">Snack<small>klein tussendoortje</small></button><button data-want="maaltijd" class="'+(st.want==='maaltijd'?'sel':'')+'">Maaltijd<small>ontbijt, lunch of diner</small></button></div>'+
  '<div class="chips scroll">'+[['','Alles'],['zoet','Zoet'],['hartig','Hartig'],['licht','Licht en fris'],['warm','Warm'],['snel','Snel klaar']].map(([v,n])=>'<button data-mood="'+v+'" class="'+(st.mood===v?'sel':'')+'">'+n+'</button>').join('')+'</div>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn sm" data-fridgeopen>Mijn koelkast · '+fr.length+'</button>'+(ci?'<button class="cyc" data-cycinfo><i style="background:'+ci.P.kleur+'"></i>'+ci.P.n+'</button>':'')+'</div></div></section>'+
  '<main class="wrap">'+(q?'':'<button class="banner" data-quiz>'+I.spark+'<span>Doe de korte quiz, dan worden de ideeën persoonlijker</span>'+I.r+'</button>')+
  '<h2 class="sec" style="margin-top:4px">Met wat je in huis hebt</h2>'+
  (fr.length?(Aall.length?'<div class="grid2">'+Aall.slice(0,N).map(s=>sugCard(s,i++)).join('')+'</div>':'<div class="card">Met wat er nu in je koelkast staat, vind ik niets dat past'+(st.want||st.mood?' bij je keuze':'')+'.</div>'):'<div class="card"><b>Je koelkast is nog leeg.</b><p class="note" style="margin:4px 0 8px">Zet erin wat je in huis hebt, dan stel ik er gerechten mee samen.</p><button class="btn pri" data-fridgeopen>Koelkast vullen</button></div>')+
  '<h2 class="sec">Met andere producten</h2><p class="lead">Wat je mist, zet je met één tik op je boodschappenlijst.</p>'+
  (other.length?'<div class="grid2">'+other.slice(0,N).map(s=>sugCard(s,i++)).join('')+'</div>':'<div class="card">Geen extra ideeën voor deze keuze.</div>')+
  (more?'<div class="actions"><button class="btn wide" data-moreideas>'+(st.moreIdeas?'Minder ideeën tonen':'Meer ideeën tonen')+'</button></div>':'')+
  '<p class="note">Hoeveelheden zijn afgerond op hele sneden, stuks of 5 gram. Voedingswaarden zijn gemiddelden.</p></main>';
}
function addSug(ix){
  const s=sugCache[ix];if(!s)return;
  sheet('Toevoegen','<p style="margin-top:0"><b>'+esc(s.name)+'</b></p><ul class="note">'+s.parts.map(p=>'<li>'+esc(p.name)+' – '+esc(p.amt)+'</li>').join('')+'</ul>'+momentSel('slotSel',st.want==='snack'?'t':st.ks)+'<div class="actions"><button class="btn pri" id="ok">Zet op '+esc(nice(st.date))+'</button><button class="btn" id="asmeal">En bewaar als maaltijd</button></div>');
  const go=asMeal=>{const slot=$('#slotSel').value;st.ks=slot;const parts=s.parts.map(({tags,...x})=>x);const it={id:uid(),name:s.name,amt:s.parts.length+' producten',x:1,parts,slot,kcal:s.m.kcal,p:s.m.p,c:s.m.c,f:s.m.f,vz:s.m.vz};
    if(asMeal){const mid='m'+uid();put('meals',mid,{name:s.name,items:parts});it.mid=mid}
    setDay(st.date,[...dayItems(st.date),it]);buzz();closeSheet();toast('Toegevoegd aan '+nice(st.date),'Bekijk dag',()=>{st.tab='dag';render()})};
  $('#ok').onclick=()=>go(false);$('#asmeal').onclick=()=>go(true);
}
function openFridge(){
  const fr=Object.keys(S.fridge).map(prod).filter(Boolean);
  sheet('Mijn koelkast',(fr.length?'<ul class="list">'+byCat(fr,p=>'<li><span class="t">'+esc(p.name)+'<small>'+esc(brandOf(p))+'</small></span><button class="icon-btn" data-unf="'+esc(p.id)+'" aria-label="'+esc(p.name)+' uit koelkast halen">'+I.x+'</button></li>')+'</ul>':'<p class="note">Nog leeg.</p>')+
   '<div class="tools"><button class="btn pri" id="fAdd">'+I.plus+'Toevoegen</button><button class="btn acc" id="fScan">'+I.scan+'Barcode</button></div>'+(fr.length?'':'<div class="actions"><button class="btn" id="fBasic">Vul met basisproducten</button></div>'),fr.length+' producten');
  $('#sh').onclick=e=>{const b=e.target.closest('[data-unf]');if(b){del('fridge',b.dataset.unf);openFridge()}};
  const back=pid=>{put('fridge',pid,{at:Date.now()});toast((prod(pid)||{}).name+' in je koelkast');openFridge()};
  $('#fAdd').onclick=()=>openPicker('Wat heb je in huis?',pid=>{if(S.fridge[pid])del('fridge',pid);else put('fridge',pid,{at:Date.now()})},pid=>!!S.fridge[pid]);
  $('#fScan').onclick=()=>openScan(back);
  const fb=$('#fBasic');if(fb)fb.onclick=()=>{['kwark','ei','banaan','appel','framboos','pinda','kip','brood','tomaat','komkommer','kaas','havermout','melk','broccoli','rijst','hummus','paprika'].forEach(id=>put('fridge',id,{at:Date.now()}));openFridge()};
}

/* ---------- Boodschappenlijst (per week) ---------- */
function shopWeekCheck(){
  const cm=monday(today()),g=goals();if(g.shopWeek===cm)return;
  const its=Object.entries(S.shop);if(its.length){its.forEach(([id,x])=>{if(x.done&&!x.rep)del('shop',id);else if(x.rep&&x.done)put('shop',id,{...x,done:false})})}
  saveSet({shopWeek:cm});
}
function shopAdd(o){const text=String(o.text||'').trim();if(!text)return;
  const ex=Object.entries(S.shop).find(([,x])=>!x.done&&x.text.toLowerCase()===text.toLowerCase());
  if(ex){put('shop',ex[0],{...ex[1],q:(ex[1].q||1)+(o.q||1)});return}
  const p=o.pid?prod(o.pid):null;put('shop','s'+uid(),{text,pid:o.pid||'',cat:o.cat||(p?p.cat:'overig'),q:o.q||1,rep:!!o.rep,note:o.note||'',done:false,at:Date.now()})}
function viewShop(){
  shopWeekCheck();
  const its=Object.entries(S.shop),open=its.filter(([,x])=>!x.done),done=its.filter(([,x])=>x.done);
  const groups={};open.forEach(e=>{(groups[e[1].cat||'overig']=groups[e[1].cat||'overig']||[]).push(e)});
  const row=([id,x])=>'<li class="'+(x.done?'done':'')+'"><button class="ckb" data-shop="'+esc(id)+'" aria-label="'+esc(x.text)+(x.done?' niet afgevinkt':' afvinken')+'">'+ck(x.done)+'</button><span class="t">'+esc(x.text)+(x.note?'<small>'+esc(x.note)+'</small>':'')+'</span>'+
    (x.done?'':'<span class="stepper"><button data-sq="'+esc(id)+'" data-d="-1" aria-label="Minder">−</button><b>'+(x.q||1)+'</b><button data-sq="'+esc(id)+'" data-d="1" aria-label="Meer">+</button></span>')+
    '<button class="rep'+(x.rep?' on':'')+'" data-srep="'+esc(id)+'" aria-label="Elke week herhalen" aria-pressed="'+!!x.rep+'">'+I.rep+'</button><button class="icon-btn" data-shopdel="'+esc(id)+'" aria-label="'+esc(x.text)+' verwijderen" style="color:var(--mut);width:36px">'+I.x+'</button></li>';
  return '<section class="hero"><div class="wrap"><div class="datebar"><h2>Boodschappen<small>Week van '+esc(nice(monday(today())))+' · '+open.length+' nog te halen</small></h2></div>'+
   '<form id="shopf" style="display:flex;gap:8px"><input type="text" id="shopin" placeholder="Wat heb je nodig?" aria-label="Nieuw item" autocomplete="off"><button class="btn pri" aria-label="Toevoegen" style="width:52px;padding:0">'+I.plus+'</button></form>'+
   '<div class="chips scroll" style="margin-top:10px"><button data-shoppick>'+I.plus.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-2px"')+' Uit producten</button><button data-shopscan>Barcode</button><button data-shoplbl>Foto etiket</button><button data-shopmeal>Gerecht erop</button></div></div></section>'+
  '<main class="wrap">'+(its.length?'<p class="note" style="margin-top:0">Tik op '+I.rep.replace('<svg','<svg style="width:15px;height:15px;vertical-align:-3px"')+' om een product elke week automatisch op je lijst te zetten. Op maandag start een nieuwe lijst: afgevinkte items verdwijnen, herhalingen komen terug.</p>'+
   CATS.filter(([c])=>groups[c]).map(([c,n])=>'<h3 style="margin:16px 0 2px;font-size:16px">'+n+'</h3><div class="card" style="padding:0 8px"><ul class="list">'+groups[c].sort((a,b)=>a[1].text.localeCompare(b[1].text)).map(row).join('')+'</ul></div>').join('')+
   (done.length?'<h3 style="margin:20px 0 2px;font-size:16px;color:var(--mut)">In je kar ('+done.length+')</h3><div class="card" style="padding:0 8px"><ul class="list">'+done.map(row).join('')+'</ul></div><div class="actions"><button class="btn" data-shopclear>Afgevinkte weghalen</button>'+(done.some(([,x])=>x.pid)?'<button class="btn" data-shopfridge>Afgevinkte in koelkast zetten</button>':'')+'</div>':''):
   '<div class="card"><b>Je lijst voor deze week is leeg.</b><p class="note" style="margin:4px 0 0">Typ wat je nodig hebt, scan een barcode, of zet een gerecht dat je wilt proberen erop: dan komen alle ingrediënten op je lijst.</p></div>')+'</main>';
}
function openShopMeal(){
  const ms=Object.entries(S.meals);
  sheet('Gerecht op je lijst','<p class="note" style="margin-top:0">Kies een recept of eigen maaltijd. Alle ingrediënten komen op je lijst; wat al in je koelkast staat, laat ik weg.</p>'+
   '<h3 style="margin:10px 0 0;font-size:17px">Recepten om te proberen</h3><ul class="list">'+RECIPES.filter(r=>r.ing.every(([id])=>allowed(prod(id)))).map(r=>'<li><span class="t">'+esc(r.name)+'<small>'+r.ing.map(([id])=>prod(id).name).join(', ')+'</small></span><button class="fr" data-shr="'+esc(r.name)+'">Op lijst</button></li>').join('')+'</ul>'+
   (ms.length?'<h3 style="margin:16px 0 0;font-size:17px">Mijn maaltijden</h3><ul class="list">'+ms.map(([id,m])=>'<li><span class="t">'+esc(m.name)+'<small>'+m.items.map(i=>esc(i.name)).join(', ')+'</small></span><button class="fr" data-shm="'+esc(id)+'">Op lijst</button></li>').join('')+'</ul>':''));
  $('#sh').onclick=e=>{const a=e.target.closest('[data-shr]'),b=e.target.closest('[data-shm]');
    if(a){const r=RECIPES.find(x=>x.name===a.dataset.shr);let n=0;r.ing.forEach(([id])=>{if(!S.fridge[id]){shopAdd({text:prod(id).name,pid:id,note:r.name});n++}});a.textContent=n?'Toegevoegd':'Alles in huis';a.classList.add('on')}
    if(b){const m=S.meals[b.dataset.shm];let n=0;m.items.forEach(i=>{if(!(i.pid&&S.fridge[i.pid])){shopAdd({text:i.name+(i.brand?' ('+i.brand+')':''),pid:i.pid,note:m.name});n++}});b.textContent=n?'Toegevoegd':'Alles in huis';b.classList.add('on')}};
}

/* ---------- MEER ---------- */
function viewMore(){
  const seg=st.mseg;let body='';
  if(seg==='maaltijden'){const ms=Object.entries(S.meals).sort((a,b)=>a[1].name.localeCompare(b[1].name));
    body='<p class="lead">Producten die je vaak samen eet, in één keer toevoegen. Tip: houd items op een dag ingedrukt en kies "Als maaltijd".</p><div class="actions" style="padding-top:0"><button class="btn pri" data-newmeal>'+I.plus+'Nieuwe maaltijd</button></div>'+
    (ms.length?'<div class="card" style="padding:0 12px"><ul class="list">'+ms.map(([id,m])=>{const t=tot(m.items);return '<li><button class="row" data-editmeal="'+esc(id)+'"><b>'+esc(m.name)+'</b><small>'+m.items.map(i=>esc(i.name)).join(', ')+'</small><small>'+n0(t.kcal)+' kcal · '+macLine(t)+'</small></button><button class="fr" data-usemeal="'+esc(id)+'">+ Dag</button></li>'}).join('')+'</ul></div>':'<div class="card"><b>Nog geen eigen maaltijden.</b><p class="note" style="margin:4px 0 0">Bijvoorbeeld je vaste ontbijt: havermout, melk en frambozen.</p></div>');
  }else if(seg==='producten'){
    const q=(st.pq||'').toLowerCase(),ps=prods().filter(p=>!q||(p.name+' '+(p.brand||'')).toLowerCase().includes(q));
    body='<p class="lead">Tik op een product om de naam, het merk, de categorie, de waarden per 100 g of de portie te wijzigen.</p><div style="display:flex;gap:8px"><input type="search" id="pq" placeholder="Zoek product of merk" value="'+esc(st.pq||'')+'" aria-label="Zoek product"><button class="btn pri" data-newprod>'+I.plus+'Nieuw</button></div>'+
     '<ul class="list" style="margin-top:4px">'+byCat(ps,p=>'<li><button class="row" data-editprod="'+esc(p.id)+'"><b>'+esc(p.name)+'</b><small>'+esc(brandOf(p))+(p.edited?' · aangepast':'')+'</small><small>Per 100 g: '+n0(p.kcal)+' kcal · '+macLine(p)+'</small></button><button class="fr'+(S.fridge[p.id]?' on':'')+'" data-tf2="'+esc(p.id)+'">'+(S.fridge[p.id]?'In koelkast':'Koelkast +')+'</button></li>')+'</ul>';
  }else{
    const c=Sync.cfg,q=goals().quiz;
    body='<div class="revlist"><button data-goals><span><b>Mijn doelen</b><small>'+esc((DOELEN.find(d=>d[0]===goals().doel)||[])[1])+' · '+n0(goals().kcal)+' kcal · '+goals().pp+'/'+goals().pc+'/'+goals().pf+'%</small></span>'+I.r+'</button>'+
     '<button data-quiz><span><b>Quiz: mijn eetgewoontes</b><small>'+(q?'Ingevuld · tik om te bekijken of opnieuw te doen':'Nog niet ingevuld · 2 minuten')+'</small></span>'+I.r+'</button>'+
     '<button data-cycset><span><b>Mijn cyclus</b><small>'+(goals().cyc.on?'Aan':'Uit')+'</small></span>'+I.r+'</button></div>'+
     '<div class="card" style="margin-top:6px"><h3 style="margin:0 0 6px">Synchroniseren tussen telefoon en computer</h3>'+
     (!c?'<p style="margin:0 0 8px">Nu staat alles alleen op dit toestel. Koppel een gratis Supabase-project om overal dezelfde gegevens te zien (stappen in de handleiding).</p><label class="f" for="sburl">Project URL</label><input type="url" id="sburl" placeholder="https://xxxx.supabase.co" autocomplete="off"><label class="f" for="sbkey">Publieke sleutel (anon / publishable key)</label><input type="text" id="sbkey" autocomplete="off"><div class="actions"><button class="btn pri" id="sbconnect">Koppelen</button></div><details><summary class="linkb" style="list-style:none;cursor:pointer">Code voor de SQL Editor van Supabase</summary><div class="actions" style="padding-top:4px"><button class="btn" id="copysql">Kopieer code</button></div><pre class="sql">'+esc(SQL)+'</pre></details>'
     :!Sync.user?'<p style="margin:0 0 8px">Gekoppeld aan <b>'+esc(c.url.replace('https://',''))+'</b>. Log in met hetzelfde e-mailadres en wachtwoord op al je toestellen.</p><label class="f" for="sbem">E-mailadres</label><input type="email" id="sbem" autocomplete="email"><label class="f" for="sbpw">Wachtwoord</label><input type="password" id="sbpw" autocomplete="current-password"><div class="actions"><button class="btn pri" id="sbin">Inloggen</button><button class="btn" id="sbup">Account aanmaken</button><button class="btn" id="sbforget">Ontkoppelen</button></div><p class="note" id="sbmsg"></p>'
     :'<p style="margin:0">Ingelogd als <b>'+esc(Sync.user.email||'')+'</b>. '+(Sync.err?esc(Sync.err):Sync.last?'Laatst gesynchroniseerd om '+Sync.last.toLocaleTimeString('nl-BE',{hour:'2-digit',minute:'2-digit'})+'.':'')+'</p><div class="actions"><button class="btn pri" id="sbnow">Nu synchroniseren</button><button class="btn" id="sbout">Uitloggen</button></div>')+
     '</div><div class="card"><h3 style="margin:0 0 6px">Back-up</h3><p style="margin:0 0 8px">Bewaar af en toe een kopie van al je gegevens als bestand, of zet een kopie terug.</p><div class="actions" style="padding:0"><button class="btn" id="bkdown">Back-up downloaden</button><label class="btn filebtn">Back-up terugzetten<input type="file" id="bkup" accept="application/json,.json"></label></div></div>'+
     '<div class="card"><h3 style="margin:0 0 6px">Installeren als app</h3><p style="margin:0">iPhone: open in Safari, tik op Delen en kies "Zet op beginscherm". Android: tik in Chrome op ⋮ en kies "App installeren".</p></div>'+
     '<p class="note" style="margin-top:14px">Productgegevens van scans komen van Open Food Facts (openfoodfacts.org, België), een open database van vrijwilligers. Controleer de waarden met de verpakking.</p>';
  }
  return '<main class="wrap"><h2 class="sec" style="margin-top:4px">Meer</h2><div class="seg">'+[['instellingen','Instellingen'],['maaltijden','Mijn maaltijden'],['producten','Producten']].map(([v,n])=>'<button data-mseg="'+v+'" class="'+(seg===v?'sel':'')+'">'+n+'</button>').join('')+'</div>'+body+'</main>';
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
  b('#bkdown',()=>{const blob=new Blob([JSON.stringify({app:'mijn-voeding',versie:2,datum:new Date().toISOString(),S},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mijn-voeding-backup-'+today()+'.json';document.body.appendChild(a);a.click();a.remove()});
  const up=$('#bkup');if(up)up.onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());if(!j.S)throw 0;let n=0;KINDS.forEach(k=>Object.entries(j.S[k]||{}).forEach(([id,v])=>{put(k,id,v);n++}));toast(n+' onderdelen teruggezet')}catch(x){toast('Dit is geen geldige back-up')}e.target.value=''};
}

/* ---------- Klikken ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t||t.closest('#sh'))return;
  const d=t.dataset;
  if(d.tab||d.gotab){st.tab=d.tab||d.gotab;st.sel=null;if(st.tab==='week')st.week=monday(st.date);render();scrollTo(0,0);return}
  if(t.id==='btnMore'){st.tab='meer';st.sel=null;render();scrollTo(0,0);return}
  if(d.again){const src=dayItems(addD(st.date,-1)).filter(i=>i.slot===d.again);if(src.length){const date=st.date,cp=src.map(i=>({...i,id:uid()})),ids=new Set(cp.map(i=>i.id));setDay(date,[...dayItems(date),...cp]);buzz();toast(slotName(d.again)+' gekopieerd ('+n0(tot(cp).kcal)+' kcal)','Ongedaan maken',()=>setDay(date,dayItems(date).filter(i=>!ids.has(i.id))))}return}
  if('moreideas' in d){st.moreIdeas=!st.moreIdeas;render();return}
  if(d.pm){st.pm=d.pm;render();return}
  if(d.date){st.date=d.date;st.sel=null;render();return}
  if(d.nav){st.date=addD(st.date,+d.nav);st.sel=null;render();return}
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
  if(d.per){st.per=d.per;render();return}
  if('bodyadd' in d){openBody();return}
  if(d.bodyedit){openBody(d.bodyedit);return}
  if(d.adjust){const g=goals();saveSet({kcal:g.kcal+ +d.adjust});toast('Dagdoel is nu '+n0(g.kcal+ +d.adjust)+' kcal');return}
  if(d.syncw){saveSet({w:+d.syncw});toast('Gewicht bijgewerkt. Kijk bij je doelen of je het advies wilt overnemen.','Doelen',openGoals);return}
  if(d.want!=null){st.want=st.want===d.want?null:d.want;render();return}
  if(d.mood!=null){st.mood=d.mood;render();return}
  if('fridgeopen' in d){openFridge();return}
  if(d.sug){addSug(+d.sug);return}
  if(d.sugshop){const s=sugCache[+d.sugshop];if(s){s.miss.forEach(x=>shopAdd({text:x.name,pid:x.id,note:s.base||s.name}));toast(nItems(s.miss.length)+' op je boodschappenlijst','Bekijk',()=>{st.tab='lijst';render();scrollTo(0,0)})}return}
  if(d.shop){const x=S.shop[d.shop];if(x)put('shop',d.shop,{...x,done:!x.done});return}
  if(d.sq){const x=S.shop[d.sq];if(x){const q=(x.q||1)+ +d.d;if(q<1)return;put('shop',d.sq,{...x,q})}return}
  if(d.srep){const x=S.shop[d.srep];if(x){put('shop',d.srep,{...x,rep:!x.rep});toast(x.rep?'Niet meer herhalen':'Komt elke week terug op je lijst')}return}
  if(d.shopdel){const id=d.shopdel,old=S.shop[id];del('shop',id);toast(old.text+' verwijderd','Ongedaan maken',()=>put('shop',id,old));return}
  if('shopclear' in d){const old=Object.entries(S.shop).filter(([,x])=>x.done);old.forEach(([id,x])=>{if(x.rep)put('shop',id,{...x,done:false});else del('shop',id)});toast(nItems(old.length)+' weggehaald');return}
  if('shopfridge' in d){let n=0;Object.values(S.shop).forEach(x=>{if(x.done&&x.pid&&prod(x.pid)&&!S.fridge[x.pid]){put('fridge',x.pid,{at:Date.now()});n++}});toast(n+' producten in je koelkast gezet');return}
  if('shopmeal' in d){openShopMeal();return}
  if('shoppick' in d){openPicker('Op je boodschappenlijst',pid=>{const p=prod(pid);shopAdd({text:p.name+(p.brand?' ('+p.brand+')':''),pid});toast(p.name+' op je lijst')});return}
  if('shopscan' in d){openScan(pid=>{const p=prod(pid);shopAdd({text:p.name+(p.brand?' ('+p.brand+')':''),pid});closeSheet();toast(p.name+' op je lijst')});return}
  if('shoplbl' in d){openLabel(pid=>{const p=prod(pid);shopAdd({text:p.name+(p.brand?' ('+p.brand+')':''),pid});closeSheet();toast(p.name+' op je lijst')});return}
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
  if(d.oq){const id=saveOff(addCtx.online[+d.oq]);quickAdd('p:'+id);return}
  if(d.osel){const id=saveOff(addCtx.online[+d.osel]);addCtx.sel.set('p:'+id,1);fillRes();return}
  if(d.opick){openAmount(saveOff(addCtx.online[+d.opick]));return}
});
document.addEventListener('submit',e=>{if(e.target.id==='wform'){e.preventDefault();const v=num($('#wq').value);if(!(v>25&&v<350)){toast('Vul je gewicht in kilo in, bijvoorbeeld 68,4');return}put('body',today(),{...(S.body[today()]||{}),w:r1(v)});buzz();toast('Gewicht '+n1(v)+' kg bewaard','Bekijk',()=>{st.tab='voortgang';st.pv='w';render();scrollTo(0,0)});return}
  if(e.target.id==='shopf'){e.preventDefault();const v=$('#shopin').value;if(v.trim()){const p=prods().find(x=>x.name.toLowerCase()===v.trim().toLowerCase());shopAdd({text:v,pid:p?p.id:''});setTimeout(()=>{const i=$('#shopin');if(i)i.focus()},60)}}});

/* ---------- Opstarten ---------- */
loadStore();
// oude metingen: één arm/dij → links
Object.entries(S.body).forEach(([d,b])=>{if((b.arm!=null&&b.armL==null)||(b.dij!=null&&b.dijL==null)){const n={...b};if(b.arm!=null){n.armL=b.arm;delete n.arm}if(b.dij!=null){n.dijL=b.dij;delete n.dij}put('body',d,n)}});
render();setStatus();Sync.init().then(()=>{if(st.tab==='meer')render()});
setInterval(()=>{if(document.visibilityState==='visible'&&st.date<today()&&st.tab==='dag'&&!dlg.open&&new Date().getHours()<4)render()},600000);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
