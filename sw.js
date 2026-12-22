/* Zorgt dat de app ook zonder internet opent. Verhoog VERSIE bij elke nieuwe versie. */
const VERSIE='mijn-voeding-v38';
const BESTANDEN=['./','index.html','style.css','data.js','store.js','gerechten.js','app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','vendor/zxing.min.js','fonts/manrope-latin.woff2','fonts/young-serif-latin.woff2','fonts/young-serif-latin-ext.woff2','fonts/manrope-latin-ext.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSIE).then(c=>c.addAll(BESTANDEN)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mijn-voeding-')&&k!==VERSIE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // Open Food Facts en Supabase altijd via internet
  // eerst internet (zodat je updates krijgt), anders de bewaarde kopie
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const k=r.clone();caches.open(VERSIE).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
