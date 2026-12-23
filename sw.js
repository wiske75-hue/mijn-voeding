/* Zorgt dat de app meteen en ook zonder internet opent. Verhoog VERSIE (en APPV in app.js) bij elke nieuwe versie.
   Op hetzelfde adres (…github.io) staan nog apps: enkel caches die met "mijn-voeding-" beginnen, zijn van ons. */
const VERSIE='mijn-voeding-v40',HULP='mijn-voeding-hulp-1';
const BESTANDEN=['./','style.css','data.js','ideeen.js','store.js','gerechten.js','app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','vendor/zxing.min.js','fonts/manrope-latin.woff2','fonts/young-serif-latin.woff2','fonts/young-serif-latin-ext.woff2','fonts/manrope-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(BESTANDEN.map(b=>new Request(b,{cache:'reload'})))).then(()=>caches.keys())
  /* t.e.m. v38 vroeg de app niets: die ene keer meteen overnemen. Daarna beslis je zelf met "Vernieuwen". */
  .then(ks=>{const v=ks.filter(k=>k!==VERSIE).map(k=>+(/^mijn-voeding-v(\d+)$/.exec(k)||[])[1]).filter(Boolean);if(v.length&&Math.max(...v)<39)return self.skipWaiting()}))});
self.addEventListener('message',e=>{if(e.data==='vernieuw')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mijn-voeding-')&&k!==VERSIE&&k!==HULP).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return; // Open Food Facts en Supabase altijd via internet
  const eerst=(naam,vraag,bewaar)=>caches.open(naam).then(c=>c.match(vraag,{ignoreSearch:true}).then(h=>h||fetch(e.request).then(r=>{if(bewaar&&r.ok){const k=r.clone();c.put(e.request,k).catch(()=>{})}return r})));
  // de etiketlezer en Supabase zijn groot en veranderen niet: één keer ophalen en over versies heen houden
  if(u.pathname.includes('/vendor/')&&!u.pathname.endsWith('zxing.min.js')){e.respondWith(eerst(HULP,e.request,true));return}
  // al de rest staat al op je toestel
  e.respondWith(eerst(VERSIE,e.request.mode==='navigate'?'./':e.request,false));
});
