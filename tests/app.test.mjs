/* Controles in een echte browser. Nodig: Playwright met Chromium; ontbreekt dat, dan worden ze overgeslagen. */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
let pw = null; try { pw = createRequire(import.meta.url)('playwright'); } catch { }
const skip = pw ? false : 'Playwright ontbreekt', R = fileURLToPath(new URL('../', import.meta.url));
const TYPE = { js: 'text/javascript', css: 'text/css', html: 'text/html', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
let srv, basis, b, extra = '';   // extra: doet alsof er een nieuwe versie online staat
before(async () => {
  if (!pw) return;
  srv = createServer((q, a) => { let f = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; if (f.includes('..') || !existsSync(R + f) || !statSync(R + f).isFile()) { a.writeHead(404); return a.end(); } let d = readFileSync(R + f); if (f === 'sw.js' && extra) d = String(d).replace(/mijn-voeding-v\d+'/, "mijn-voeding-v999'"); if (f === 'store.js' && extra) d = String(d) + '\nwindow.nieuweVersie=1;'; a.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); a.end(d); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); basis = `http://localhost:${srv.address().port}/`; b = await pw.chromium.launch();
});
after(async () => { if (b) await b.close(); if (srv) { srv.closeAllConnections(); srv.close(); } });
const DAG = '2026-01-05', eten = (id, name) => ({ id, name, quick: true, amt: '1', slot: 'o', kcal: 100, p: 5, c: 10, f: 2, vz: 1 });
const OUD = { S: { days: { [DAG]: { items: [eten('a', 'Oude havermout')] } }, settings: { main: { recSeed: true } }, recipes: {} }, M: { days: { [DAG]: 1000 }, settings: { main: 1000 } }, T: { products: { weg1: 900 } } };
async function open(ctx, wacht = true) { const p = await ctx.newPage(); p.fouten = []; p.on('pageerror', e => p.fouten.push(e.message)); await p.goto(basis); if (wacht) await p.waitForFunction(() => geladen); return p; }
const nieuw = async (ls, sw = 'block') => { const c = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: sw }); await c.route(u => u.hostname !== 'localhost', r => r.abort()); if (ls) { const p = await c.newPage(); await p.goto(basis + 'manifest.webmanifest'); await p.evaluate(ls => { for (const k in ls) localStorage.setItem(k, ls[k]); }, ls); await p.close(); } return c; };
const inDb = (p, kind, id) => p.evaluate(([k, i]) => dbTx(['docs'], 'readonly', t => t.objectStore('docs').get([k, i])), [kind, id]);

test('verhuis: alles komt mee, de oude kopie blijft staan', { skip }, async () => {
  const c = await nieuw({ 'mijnvoeding:data': JSON.stringify(OUD) }), p = await open(c);
  assert.equal(await p.evaluate(d => S.days[d].items[0].name, DAG), 'Oude havermout'); assert.equal((await inDb(p, 'days', DAG)).m, 1000); assert.equal((await inDb(p, 'products', 'weg1')).t, 900);
  assert.equal(await p.evaluate(() => localStorage.getItem('mijnvoeding:data')), JSON.stringify(OUD)); assert.ok(await p.evaluate(() => +localStorage.getItem('mijnvoeding:opslag') > 0)); assert.deepEqual(p.fouten, []);
  /* aanpassen en meteen herladen: de nieuwe toestand wint van de oude kopie */
  await p.evaluate(d => put('days', d, { items: [] , note: 'nieuw' }), DAG); await p.reload(); await p.waitForFunction(() => geladen); assert.equal(await p.evaluate(d => S.days[d].note, DAG), 'nieuw');
  /* verwijderd blijft verwijderd */
  await p.evaluate(d => del('days', d), DAG); await p.reload(); await p.waitForFunction(() => geladen); assert.equal(await p.evaluate(d => d in S.days, DAG), false);
  /* na 30 dagen mag de kopie weg, de gegevens niet */
  await p.evaluate(() => { put('products', 'px', { name: 'Brood' }); localStorage.setItem('mijnvoeding:opslag', String(Date.now() - 31 * 864e5)); }); await p.reload(); await p.waitForFunction(() => geladen);
  assert.equal(await p.evaluate(() => localStorage.getItem('mijnvoeding:data')), null); assert.equal(await p.evaluate(() => S.products.px.name), 'Brood'); await c.close();
});
test('opslag gaat niet open na de verhuis: niets leeg of overschreven', { skip }, async () => {
  const c = await nieuw({ 'mijnvoeding:data': JSON.stringify(OUD), 'mijnvoeding:opslag': '5' }); await c.addInitScript(() => { IDBFactory.prototype.open = () => { throw new Error('stuk'); }; });
  const p = await open(c, false); await p.waitForSelector('#opnieuw'); assert.equal(await p.evaluate(() => localStorage.getItem('mijnvoeding:data')), JSON.stringify(OUD)); await c.close();
});
test('toestel zonder IndexedDB werkt zoals vroeger', { skip }, async () => {
  const c = await nieuw({ 'mijnvoeding:data': JSON.stringify(OUD) }); await c.addInitScript(() => { IDBFactory.prototype.open = () => { throw new Error('stuk'); }; });
  const p = await open(c); await p.evaluate(() => put('products', 'px', { name: 'Brood' })); await p.waitForTimeout(50); await p.reload(); await p.waitForFunction(() => geladen); assert.deepEqual(await p.evaluate(d => [S.products.px.name, S.days[d].items.length], DAG), ['Brood', 1]); await c.close();
});
test('mislukt opslaan wordt gemeld en opnieuw geprobeerd', { skip }, async () => {
  const c = await nieuw(), p = await open(c); await p.waitForTimeout(100);
  await p.evaluate(() => { window.__tx = IDBDatabase.prototype.transaction; IDBDatabase.prototype.transaction = function (s, m) { if (m === 'readwrite') throw new Error('vol'); return window.__tx.apply(this, arguments); }; put('products', 'px', { name: 'Brood' }); });
  await p.waitForFunction(() => /Opslaan op dit toestel lukte niet/.test(document.querySelector('#toastMsg').textContent)); await p.evaluate(() => { IDBDatabase.prototype.transaction = window.__tx; }); await p.waitForTimeout(3600); assert.equal((await inDb(p, 'products', 'px')).data.name, 'Brood'); await c.close();
});
const LC = { 'mijnvoeding:sync': JSON.stringify({ url: 'https://voorbeeld.supabase.co', key: 'x', pulled: '2026-01-01T00:00:00Z' }) };
/* de app zet zelf elke week shopWeek in de instellingen: dat telt hier niet mee */
const rij = p => p.evaluate(() => queue.filter(x => x[0] !== 'settings'));
/* nagebootste online kant: onthoudt wat verstuurd wordt en antwoordt traag */
const nepSync = p => p.evaluate(() => { window.verstuurd = []; Sync.user = { id: 'u', email: '' }; const q = { select: () => q, gt: () => q, eq: () => q, order: () => q, limit: async () => ({ data: [] }) }; Sync.sb = { from: () => ({ ...q, upsert: async r => { window.verstuurd.push(JSON.parse(JSON.stringify(r))); await new Promise(f => setTimeout(f, 300)); return {}; } }) }; });
test('synchroniseren: de verhuis duwt niets ouds online, wat nog wachtte wel', { skip }, async () => {
  const c = await nieuw({ ...LC, 'mijnvoeding:data': JSON.stringify(OUD) }), p = await open(c); assert.deepEqual(await rij(p), []); await c.close();
  const d = await nieuw({ ...LC, 'mijnvoeding:data': JSON.stringify(OUD), 'mijnvoeding:queue': JSON.stringify([['days', DAG]]) }), q = await open(d); assert.deepEqual(await rij(q), [['days', DAG]]); await d.close();
});
test('synchroniseren: een wijziging tijdens het versturen gaat de volgende keer mee', { skip }, async () => {
  const c = await nieuw({ ...LC, 'mijnvoeding:data': JSON.stringify(OUD) }), p = await open(c); await p.waitForTimeout(200); await nepSync(p);
  await p.evaluate(async () => { put('products', 'px', { name: 'een' }); const s = Sync.now(); await new Promise(f => setTimeout(f, 100)); put('products', 'px', { name: 'twee' }); await s; });
  assert.deepEqual(await rij(p), [['products', 'px']]); await p.evaluate(() => Sync.now()); assert.equal(await p.evaluate(() => verstuurd.at(-1)[0].data.name), 'twee'); assert.deepEqual(await rij(p), []); await c.close();
});
test('synchroniseren: het andere venster vergeet de wachtrij niet', { skip }, async () => {
  const c = await nieuw({ ...LC, 'mijnvoeding:data': JSON.stringify(OUD) }), p = await open(c), q = await open(c); await p.evaluate(() => put('products', 'px', { name: 'x' })); await q.waitForFunction(() => S.products.px); await q.evaluate(() => put('products', 'py', { name: 'y' })); await p.waitForFunction(() => S.products.py); await p.close(); await q.close();
  const r = await open(c); assert.deepEqual((await rij(r)).map(x => x[1]).sort(), ['px', 'py']); await c.close();
});
test('onleesbare oude gegevens: foutscherm, niets gewist', { skip }, async () => {
  const c = await nieuw({ 'mijnvoeding:data': '{kapot' }), p = await open(c, false); await p.waitForSelector('#opnieuw'); assert.equal(await p.evaluate(() => localStorage.getItem('mijnvoeding:data')), '{kapot'); await c.close();
});
test('klok die achterloopt: de laatste wijziging blijft', { skip }, async () => {
  const x = structuredClone(OUD); x.M.days[DAG] = Date.now() + 864e5; const c = await nieuw({ 'mijnvoeding:data': JSON.stringify(x) }), p = await open(c); await p.evaluate(d => del('days', d), DAG); await p.waitForTimeout(100); await p.reload(); await p.waitForFunction(() => geladen); assert.equal(await p.evaluate(d => d in S.days, DAG), false); await c.close();
});
test('twee vensters nemen elkaars wijzigingen over', { skip }, async () => {
  const c = await nieuw(), p = await open(c), q = await open(c); await p.evaluate(() => put('products', 'px', { name: 'Brood' })); await q.waitForFunction(() => S.products.px); await q.evaluate(() => put('products', 'py', { name: 'Kaas' })); await p.waitForFunction(() => S.products.py); assert.ok(await inDb(p, 'products', 'px')); await c.close();
});
test('back-up terugzetten kan ongedaan, ook na herladen', { skip }, async () => {
  const c = await nieuw({ 'mijnvoeding:data': JSON.stringify(OUD) }), p = await open(c); await p.click('#btnMore');
  await p.setInputFiles('#bkup', { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'mijn-voeding', S: { ...OUD.S, days: {}, products: { p9: { name: 'Uit back-up', por: [] } } }, M: {} })) });
  await p.click('[data-imp=replace]'); await p.waitForFunction(() => S.products.p9 && !Object.keys(S.days).length); await p.waitForTimeout(400); await p.reload(); await p.waitForFunction(() => geladen); assert.equal(await p.evaluate(() => S.products.p9.name), 'Uit back-up');
  await p.click('#btnMore'); await p.click('#bkundo'); await p.waitForFunction(d => S.days[d], DAG); await p.waitForTimeout(100); assert.equal(await p.$('#bkundo'), null); assert.deepEqual(p.fouten, []); await c.close();
});
test('dubbel tikken op Toevoegen telt één keer', { skip }, async () => {
  const c = await nieuw(), p = await open(c); await p.click('[data-add], .add >> nth=0'); await p.click('#fQuick, #tQuick, [data-quick] >> nth=0').catch(() => { }); await p.waitForSelector('#qk'); await p.fill('#qk', '200'); await p.waitForTimeout(600);
  const r = await p.locator('#ok').boundingBox(); await p.mouse.dblclick(r.x + r.width / 2, r.y + r.height / 2, { delay: 40 }); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => Object.values(S.days).flatMap(d => d.items || []).length), 1); await c.close();
});
test('opent zonder internet, en vraagt het bij een nieuwe versie', { skip }, async () => {
  const c = await nieuw(null, 'allow'), p = await open(c); await p.waitForFunction(() => navigator.serviceWorker.controller); await p.evaluate(() => put('products', 'px', { name: 'Brood' }));
  await c.setOffline(true); await p.reload(); await p.waitForFunction(() => geladen); assert.equal(await p.evaluate(() => S.products.px.name), 'Brood'); await c.setOffline(false);
  extra = 1; await p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())); await p.waitForFunction(() => /nieuwe versie/.test(document.querySelector('#toastMsg').textContent), null, { timeout: 15000 });
  assert.equal(await p.evaluate(() => window.nieuweVersie), undefined);
  /* lukt opslaan niet, dan niet vernieuwen: anders is de laatste wijziging weg */
  await p.evaluate(() => { window.__tx = IDBDatabase.prototype.transaction; IDBDatabase.prototype.transaction = function (s, m) { if (m === 'readwrite') throw new Error('vol'); return window.__tx.apply(this, arguments); }; S.products.px = { name: 'Kaas' }; M.products.px = Date.now(); markeer('products', 'px'); });
  await p.click('#toastBtn'); await p.waitForTimeout(400); assert.equal(await p.evaluate(() => window.nieuweVersie), undefined); assert.match(await p.textContent('#toastMsg'), /[Oo]p(ge)?sla/); assert.ok(await p.isVisible('#toastMsg'));
  await p.evaluate(() => { IDBDatabase.prototype.transaction = window.__tx; }); await p.waitForFunction(() => /nieuwe versie/.test(document.querySelector('#toastMsg').textContent), null, { timeout: 15000 }); await p.click('#toastBtn'); await p.waitForFunction(() => window.nieuweVersie && geladen); assert.equal(await p.evaluate(() => S.products.px.name), 'Kaas'); extra = ''; await c.close();
});
test('de vijf tabbladen openen zonder fouten', { skip }, async () => {
  const c = await nieuw(), p = await open(c); for (const t of ['week', 'ideeen', 'lijst', 'voortgang', 'dag']) { await p.click(`nav [data-tab=${t}]`); await p.waitForTimeout(80); assert.ok(await p.evaluate(() => document.querySelector('#view').textContent.length > 40), t); } assert.deepEqual(p.fouten, []); await c.close();
});

test('nieuw product: kladje overleeft sluiten en is weg na opslaan', { skip }, async () => {
  const c = await nieuw({}), p = await open(c); await p.evaluate(() => put('settings', 'main', { ...(S.settings.main || {}), tourDone: true }));
  const naarForm = async () => { await p.evaluate(() => { document.querySelector('nav [data-tab=ideeen]').click(); }); await p.click('[data-iseg=ideeen]'); await p.locator('[data-fridgeopen]').first().click(); await p.fill('#kq', 'zzkoek'); await p.click('[data-knew]'); };
  await naarForm(); assert.equal(await p.inputValue('#pn'), 'zzkoek'); await p.fill('#pk', '450'); await p.reload(); await p.waitForFunction(() => geladen);
  await naarForm(); assert.equal(await p.inputValue('#pk'), '450'); await p.click('#ok'); await p.waitForFunction(() => !localStorage.getItem('mijnvoeding:productklad'));
  /* zoeken in de koelkast vindt het en haalt het eruit */
  await p.fill('#kq', 'zzkoek'); await p.click('[data-unf]'); assert.equal(await p.evaluate(() => Object.keys(S.fridge).length), 0); await p.waitForSelector('[data-inf]');
  assert.deepEqual(p.fouten, []); await c.close();
});
test('hoeveelheid in een maaltijd precies intikken', { skip }, async () => {
  const c = await nieuw({}), p = await open(c);
  await p.evaluate(() => { put('settings', 'main', { ...(S.settings.main || {}), tourDone: true }); const i = { pid: 'chia', name: 'Chiazaad', g: 25, amt: '25 g', kcal: 1, p: 1, c: 1, f: 1, vz: 1 }, k = new Date().toLocaleDateString('sv');
    put('days', k, { items: [{ id: 'mm', name: 'Pudding', slot: 'o', x: 1, amt: '1 portie', parts: [i, { ...i, pid: '', name: 'Los', kcal: 100 }], kcal: 101, p: 2, c: 2, f: 2, vz: 2 }] }); });
  await p.reload(); await p.waitForFunction(() => geladen); await p.getByText('Pudding').first().click();
  await p.fill('[data-mpg="1"]', '37,5'); await p.fill('[data-mpg="0"]', ''); await p.fill('#mxq', '1,25'); await p.click('#ok');
  const r = await p.evaluate(() => Object.values(S.days)[0].items[0]); assert.equal(r.x, 1.25); assert.equal(r.parts[1].g, 37.5); assert.equal(Math.round(r.parts[1].kcal), 150); assert.equal(r.parts[0].g, 25);
  assert.deepEqual(p.fouten, []); await c.close();
});
test('recept: hoeveelheden precies aanpassen, in eigen maat of in gram', { skip }, async () => {
  const c = await nieuw({}), p = await open(c);
  await p.evaluate(() => { put('settings', 'main', { ...(S.settings.main || {}), tourDone: true, recSeed: true });
    put('recipes', 'rt', { name: 'Testpasta', cat: 'd', por: 2, tags: [], tools: [], steps: ['Kook.'], map: {}, at: 1, ing: [{ t: '200 g pasta', name: 'pasta', q: 200, u: 'g', g: 200, pid: 'pasta' }, { t: '1 ui, gesnipperd', name: 'ui, gesnipperd', q: 1, u: '', g: 110, pid: 'ui' }, { t: 'zout', name: 'zout', q: null, u: '', g: null, pid: '-' }] }); });
  await p.click('nav [data-tab=ideeen]'); await p.click('[data-rec=rt]'); await p.click('[data-ringe]');
  await p.fill('[data-ieq="0"]', '175,5'); await p.fill('[data-ieq="1"]', '1,5'); await p.click('#ieok');
  let r = await p.evaluate(() => S.recipes.rt.ing); assert.deepEqual([r[0].g, r[0].t], [175.5, '175,5 g pasta']); assert.deepEqual([r[1].g, r[1].t, r[1].pid], [165, '1,5 ui, gesnipperd', 'ui']); assert.equal(r[2].t, 'zout');
  await p.click('[data-ringe]'); await p.selectOption('[data-ieu="1"]', 'g'); await p.fill('[data-ieq="1"]', '82'); await p.click('#ieok');
  r = await p.evaluate(() => S.recipes.rt.ing); assert.deepEqual([r[1].g, r[1].u, r[1].pid], [82, 'g', 'ui']);
  /* bewerken leest hetzelfde terug */
  await p.click('[data-redit]'); await p.click('#rok'); r = await p.evaluate(() => S.recipes.rt.ing); assert.deepEqual(r.map(i => i.g), [175.5, 82, null]);
  /* op mijn dag: enkel voor deze keer */
  await p.click('[data-rday]'); await p.fill('#tdq', '1,25'); await p.click('#tdparts'); await p.fill('[data-mpg="0"]', '60'); await p.click('#ok');
  const it = await p.evaluate(() => Object.values(S.days).flatMap(d => d.items)[0]); assert.deepEqual([it.x, it.parts[0].g, it.rid], [1.25, 60, 'rt']); assert.equal(await p.evaluate(() => S.recipes.rt.ing[0].g), 175.5);
  assert.deepEqual(p.fouten, []); await c.close();
});
test('nieuw product staat bovenaan, voor de lange lijst', { skip }, async () => {
  const c = await nieuw({}), p = await open(c); await p.evaluate(() => put('settings', 'main', { ...(S.settings.main || {}), tourDone: true }));
  await p.click('nav [data-tab=ideeen]'); await p.click('[data-iseg=ideeen]'); await p.locator('[data-fridgeopen]').first().click(); await p.click('#fAdd'); await p.waitForTimeout(500);
  const y = (await p.locator('#pkNew').boundingBox()).y; assert.ok(y < 420, 'Nieuw product staat op ' + y); assert.deepEqual(p.fouten, []); await c.close();
});
test('vervalste back-up: geen code, geen vastloper, en een gewone back-up blijft exact gelijk', { skip }, async () => {
  const c = await nieuw({}), p = await open(c);
  const r = await p.evaluate(async () => {
    const X = '"><img src=x onerror="window.__fout=1">', k = '2026-01-05';
    const goed = { days: { [k]: { items: [{ id: 'a', name: "Kaas & <3 ei", pid: 'ei', g: 55, u: 0, q: 1.5, amt: '1 ei', slot: 'o', kcal: 77.5, p: 7, c: 0, f: 5, vz: 0, t: 5 }, { id: 'b', name: 'M', mid: 'm1', x: 1, amt: '1', slot: 'd', parts: [{ name: 'Ei', pid: 'ei', g: 55, kcal: 1, p: 1, c: 0, f: 0, vz: 0 }], kcal: 1, p: 1, c: 0, f: 0, vz: 0 }], water: [{ ml: 250, t: 1 }], note: 'dag "1"', dt: 'train' } },
      products: { u1: { name: 'L\'Eigen', brand: 'A&B', cat: 'saus', kcal: 10, p: 1, c: 1, f: 0, vz: 0, por: [{ n: '1 el', g: 15 }], code: '5410000000001', tags: ['lact'] } },
      recipes: { r1: { name: 'R', cat: 'd', por: 2, time: 20, url: 'https://a.be/x?y=1&z=2', tags: ['Snel'], ing: [{ t: '2 el "olie"', name: '"olie"', q: 2, u: 'el', g: 30, pid: 'olie' }, { t: 'zout', name: 'zout', q: null, u: '', g: null, pid: '-' }], map: { '2 el "olie"': 'olie' }, tools: ['Pan'], steps: ['Bak op < 100 °C'], tips: [], img: '', photo: false, at: 1 } },
      shop: { s1: { text: 'melk', pid: '', cat: 'zuivel', q: 2, rep: false, note: '', src: "b:Stoofvlees met frietjes", done: false, at: 3 } }, body: { [k]: { w: 70.5, taille: 80 } }, settings: { main: { kcal: 1800, pp: 25, taste: { 'Pasta "x"': 2 }, fav: ['p:ei'], recur: [{ id: 'r1', slot: 'o', item: { name: 'Ei', pid: 'ei', g: 55, amt: '1 ei', kcal: 77, p: 7, c: 0, f: 5, vz: 0 }, days: 'all', from: k }, { id: 'r2', slot: 'l', item: { name: 'Brood', pid: 'brood', g: 35, amt: '1 snee', kcal: 80, p: 3, c: 14, f: 1, vz: 2 }, days: 'wk', from: k }], quiz: { niet: ['vis'] } } } };
    const f = o => new File([JSON.stringify({ app: 'mijn-voeding', S: o, M: {} })], 'b.json'), gelijk = [];
    for (const kd in goed) for (const id in goed[kd]) { const a = schoon(kd, id, goed[kd][id]), s = o => JSON.stringify(o, (_, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v); if (s(a) !== s(goed[kd][id])) gelijk.push(kd + ': ' + s(a)); }
    const slecht = JSON.parse(JSON.stringify(goed)); slecht.settings.main.pp = '25' + X; slecht.settings.main.h = X; slecht.shop.s1.q = '2' + X; slecht.recipes.r1.url = 'javascript:window.__fout=1'; slecht.recipes.r1.por = X; slecht.days['x' + X] = slecht.days[k]; slecht.days['2026-01-06'] = { items: 'kapot', water: 3 }; slecht.meals = { m: { items: 5 } }; slecht.products['p' + X] = goed.products.u1; slecht.hack = { a: 1 };
    const ruw = JSON.stringify({ app: 'mijn-voeding', S: slecht, fotos: { r1: 'https://spion.example/x' } }).replace('"u1":', '"__proto__":{"name":"P"},"u1":');
    return { gelijk, ruw };
  });
  assert.deepEqual(r.gelijk, []); let spion = 0; p.on('request', q => { if (q.url().includes('spion')) spion++; });
  await p.click('#btnMore'); await p.setInputFiles('#bkup', { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(r.ruw) }); await p.click('[data-imp=replace]'); await p.waitForFunction(() => 'u1' in S.products);
  Object.assign(r, await p.evaluate(() => ({ dagen: Object.keys(S.days).sort(), prod: Object.keys(S.products), url: S.recipes.r1.url, pp: S.settings.main.pp, por: S.recipes.r1.por, proto: ({}).name, protoP: S.products.name })));
  assert.equal(spion, 0); assert.equal(r.protoP, undefined); assert.deepEqual(r.dagen, ['2026-01-05', '2026-01-06']); assert.deepEqual(r.prod, ['u1']); assert.equal(r.url, ''); assert.equal(r.pp, undefined); assert.equal(r.por, 1); assert.equal(r.proto, undefined);
  for (const t of ['week', 'ideeen', 'lijst', 'voortgang', 'dag']) await p.click(`nav [data-tab=${t}]`);
  assert.equal(await p.evaluate(() => window.__fout), undefined); assert.deepEqual(p.fouten, []); await c.close();
});
test('geheime sleutel wordt geweigerd, publieke niet', { skip }, async () => {
  const c = await nieuw({}), p = await open(c);
  assert.deepEqual(await p.evaluate(() => { const j = r => 'eyJhbGciOiJIUzI1NiJ9.' + btoa(JSON.stringify({ role: r })).replace(/=/g, '') + '.abc'; return [sleutelFout(j('anon')), sleutelFout(j('service_role')), sleutelFout('sb_' + 'secret_abcdefghijklmnop'), sleutelFout('sb_' + 'publishable_abcdefghijklmnop'), sleutelFout('x'), projectURL('https://abc.supabase.co/'), projectURL('javascript:1'), projectURL('http://abc.co')]; }), ['', 'geheim', 'geheim', '', 'vorm', 'https://abc.supabase.co', '', '']); await c.close();
});
test('twee accounts op één toestel: gegevens mengen nooit vanzelf', { skip }, async () => {
  const c = await nieuw({}), p = await open(c);
  const nep = () => { window.__rijen = JSON.parse(localStorage.getItem('test:rijen') || '[]'); let cb = null, ses = JSON.parse(localStorage.getItem('test:ses') || 'null');
    const q = () => { const f = []; const o = { eq: (k, v) => (f.push(r => r[k] === v), o), gt: (k, v) => (f.push(r => r[k] > v), o), order: () => o, limit: async n => ({ data: window.__rijen.filter(r => f.every(x => x(r))).sort((a, b) => a.seq - b.seq).slice(0, n) }) }; return o; };
    window.supabase = { createClient: () => ({ auth: { getSession: async () => ({ data: { session: ses } }), onAuthStateChange: f => { cb = f; }, signOut: async () => { ses = null; localStorage.removeItem('test:ses'); cb('SIGNED_OUT', null); }, signInWithPassword: async ({ email }) => { ses = { user: { id: email[0], email } }; localStorage.setItem('test:ses', JSON.stringify(ses)); cb('SIGNED_IN', ses); return {}; } },
      from: () => ({ upsert: async rows => { rows.forEach(r => { window.__rijen = window.__rijen.filter(x => !(x.user_id === r.user_id && x.kind === r.kind && x.id === r.id)); window.__rijen.push({ ...r, seq: 1 + Math.max(0, ...window.__rijen.map(x => x.seq)) }); }); localStorage.setItem('test:rijen', JSON.stringify(window.__rijen)); return {}; }, select: q }) }) }; };
  await c.addInitScript(nep); await p.reload(); await p.waitForFunction(() => geladen);
  const wacht = () => p.waitForFunction(() => !Sync.busy); const van = u => p.evaluate(x => JSON.parse(localStorage.getItem('test:rijen') || '[]').filter(r => r.user_id === x && r.kind === 'meals').map(r => r.id), u);
  await p.evaluate(async () => { put('meals', 'vanA', { name: 'A', items: [] }); await Sync.connect('https://abc.supabase.co', 'sb_' + 'publishable_abcdefghijklmnop'); await Sync.signIn('a@x.be', 'x'); }); await p.waitForFunction(() => Sync.last && !Sync.busy); assert.deepEqual(await van('a'), ['vanA']);
  await p.click('#btnMore'); assert.equal(await p.locator('[data-copysql]').count(), 1, 'databasecode ook bereikbaar als je al gekoppeld bent');
  await p.evaluate(async () => { __rijen.push({ user_id: 'b', kind: 'meals', id: 'vanB', data: { name: 'B', items: [] }, deleted: false, updated_at: '2025-01-01T00:00:00Z', seq: 999 }); localStorage.setItem('test:rijen', JSON.stringify(__rijen)); await Sync.signOut(); await Sync.signIn('b@x.be', 'x'); await new Promise(r => setTimeout(r, 100)); await Sync.now(); }); await wacht();
  assert.equal(await p.evaluate(() => Sync.ander), true); assert.deepEqual(await van('b'), ['vanB']); assert.equal(await p.evaluate(() => 'vanB' in S.meals), false);
  await p.click('#btnMore'); await p.click('#sbwis'); assert.ok(await p.evaluate(() => 'vanA' in S.meals)); await p.click('#sbwis'); await p.waitForTimeout(800); await p.waitForFunction(() => geladen && Sync.last && !Sync.busy);
  assert.deepEqual(await p.evaluate(() => Object.keys(S.meals)), ['vanB']); assert.deepEqual(await van('b'), ['vanB']); assert.deepEqual(await van('a'), ['vanA']);
  /* link met andermans inlogtokens doet niets */
  await p.goto(basis + '#access_token=x&refresh_token=y'); await p.reload(); await p.waitForFunction(() => geladen); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => location.hash), '');
  assert.deepEqual(p.fouten, []); await c.close();
});
test('snel én juist: onthouden rekenwerk is altijd gelijk aan opnieuw rekenen', { skip }, async () => {
  const c = await nieuw({});
  /* enkel hier: het blok rond app.js weg, zodat de test bij de binnenkant kan */
  await c.route('**/app.js', r => r.fulfill({ contentType: 'text/javascript', body: readFileSync(R + 'app.js', 'utf8').replace(/^\{$/m, '').replace(/\}\s*$/, '') }));
  const p = await open(c);
  const r = await p.evaluate(() => {
    let z = 11; const R = n => { z = (z * 1103515245 + 12345) & 0x7fffffff; return z % n; }, td = today(), dag = () => addD(td, -R(40));
    const item = () => { const q = prod(['kip', 'ei', 'appel', 'broccoli', 'eigen1'][R(5)]) || prod('kip'), g = 20 + R(200); return { id: 'i' + R(1e9), name: q.name, pid: q.id, g, u: 'g', q: g, amt: g + ' g', slot: ['o', 'l', 'd', 't'][R(4)], ...(R(6) ? {} : { rid: 'r1' }), ...forG(q, g) }; };
    const foto = () => JSON.stringify([dstats(), usage(), streakInfo(), goals(), prods(), recList(), dayTot(td), [0, 1, 2, 3].map(i => dayTot(addD(td, -i))), canMake().map(x => [x.id, x.N, x.hv])], (k, v) => v instanceof Set ? [...v] : v);
    put('recipes', 'r1', { name: 'Kip', cat: 'd', por: 2, ing: [{ t: '200 g kip', name: 'kip', q: 200, u: 'g', g: 200, pid: 'kip' }, { t: '1 x', name: 'x', q: 50, u: 'g', g: 50, pid: 'eigen1' }], tags: [], steps: [], at: 1 });
    const doe = [() => setDay(dag(), [item(), item(), item()]), () => { const d = dag(); setDay(d, dayItems(d).slice(1)); }, () => setWater(dag(), [{ id: 'w', ml: 500 + R(2000) }]), () => put('products', 'eigen1', { name: 'Eigen ' + R(5), cat: ['groente', 'fruit', 'eiwit'][R(3)], kcal: 50 + R(300), p: R(30), c: 5, f: 5, vz: 1, por: [{ n: '1', g: 50 }] }), () => put('products', 'kip', { name: 'Kip ' + R(4), kcal: 100 + R(50), p: 20 + R(9), c: 0, f: 2, vz: 0 }), () => del('products', ['kip', 'eigen1'][R(2)]), () => saveSet({ kcal: 1500 + R(900), wGoal: 1000 + R(1500), train: { on: !!R(2), days: [R(7)], extra: 250 } }), () => put('fridge', 'kip', { at: 1 }), () => del('fridge', 'kip'), () => put('recipes', 'r1', { ...S.recipes.r1, por: 1 + R(4), name: 'Kip ' + R(9) }), () => put('body', td, { w: 60 + R(20) })];
    const fout = []; for (let i = 0; i < 250; i++) { const n = R(doe.length); doe[n](); const a = foto(); leegCaches(); dgC = new WeakMap(); riC = new WeakMap(); gC = null; Object.keys(S.days).forEach(k => { S.days[k] = { ...S.days[k], items: dayItems(k).slice() }; }); if (foto() !== a) fout.push(i + ':' + n); }
    return fout.slice(0, 5);
  });
  assert.deepEqual(r, []); assert.deepEqual(p.fouten, []); await c.close();
});
test('alle recepttekeningen verschijnen, met unieke verwijzingen', { skip }, async () => {
  const c = await nieuw({}), p = await open(c);
  await p.evaluate(() => { for (let i = 0; i < 24; i++) put('recipes', 'x' + i, { name: 'Pasta ' + (i % 5), cat: 'd', por: 1, ing: [{ t: 'pasta', name: 'pasta', q: 1, u: '', g: 80, pid: 'pasta' }], tags: [], steps: [], at: i + 1 }); });
  await p.click('nav [data-tab=ideeen]'); await p.waitForFunction(() => document.querySelectorAll('.rcard svg.dish').length === document.querySelectorAll('.rcard').length && document.querySelectorAll('.rcard').length >= 24);
  assert.equal(await p.evaluate(() => { const i = [...document.querySelectorAll('#view [id]')].map(x => x.id); return i.length - new Set(i).size; }), 0);
  assert.deepEqual(p.fouten, []); await c.close();
});
test('lange productlijst: een rij verspringt niet als je erop tikt', { skip }, async () => {
  const c = await nieuw({}), p = await open(c); await p.setViewportSize({ width: 360, height: 740 });
  await p.evaluate(() => { for (let i = 0; i < 80; i++) put('products', 'lang' + i, { name: 'Een heel lange productnaam die over meerdere regels loopt ' + i, cat: 'granen', kcal: 100, p: 11.5, c: 22, f: 13, vz: 14, por: [{ n: '1', g: 50 }] }); });
  await p.click('#btnMore'); await p.click('[data-mseg=producten]'); await p.waitForTimeout(300); await p.evaluate(() => scrollTo(0, 12000)); await p.waitForTimeout(400);
  const top = () => p.evaluate(() => { window.__id = window.__id || [...document.querySelectorAll('[data-tf2]')].find(e => e.getBoundingClientRect().top > 250).dataset.tf2; return document.querySelector(`[data-tf2="${window.__id}"]`).getBoundingClientRect().top; });
  const a = await top(); await p.evaluate(() => document.querySelector(`[data-tf2="${window.__id}"]`).click()); await p.waitForTimeout(400); const z = await top();
  assert.ok(Math.abs(a - z) < 2, a + ' → ' + z); await p.evaluate(() => document.querySelector(`[data-tf2="${window.__id}"]`).click()); await p.waitForTimeout(400); assert.ok(Math.abs(a - await top()) < 2);
  assert.deepEqual(p.fouten, []); await c.close();
});
/* enkel in de test: het blok rond app.js weg, zodat we bij de binnenkant kunnen */
const openBinnen = async c => { await c.route('**/app.js', r => r.fulfill({ contentType: 'text/javascript', body: readFileSync(R + 'app.js', 'utf8').replace(/^\{$/m, '').replace(/\}\s*$/, '') })); return open(c); };
const REC = { name: 'Kip met rijst', cat: 'd', por: 2, ing: [{ t: '200 g kip', name: 'kip', q: 200, u: 'g', g: 200, pid: 'kip' }], map: {}, tags: [], tools: [], steps: ['Bak de kip.', 'Kook de rijst.'], tips: [], at: 1 };
test('sterren: halve sterren tikken, bewaren, blijven na bewerken, herladen en back-up', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c); await p.setViewportSize({ width: 320, height: 740 });
  await p.evaluate(x => { put('recipes', 'k1', x); openRecipe('k1'); }, REC); await p.locator('#ster').scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
  const tik = async deel => { const b = await p.locator('#ster').boundingBox(); await p.mouse.click(b.x + b.width * deel, b.y + b.height / 2); return p.evaluate(() => S.recipes.k1.stars); };
  assert.equal(await tik(.68), 3.5); assert.equal(await tik(.88), 4.5); assert.equal(await tik(.99), 5); assert.equal(await tik(.02), 1, 'minstens 1 ster');
  await p.focus('#ster'); await p.keyboard.press('ArrowRight'); assert.equal(await p.evaluate(() => S.recipes.k1.stars), 1.5); assert.equal(await tik(.88), 4.5); assert.match(await p.textContent('#stert'), /4,5 van 5/);
  await p.click('[data-redit]'); await p.fill('#rn', 'Kip met zilvervliesrijst'); await p.click('#rok'); assert.deepEqual(await p.evaluate(() => [S.recipes.k1.name, S.recipes.k1.stars]), ['Kip met zilvervliesrijst', 4.5]);
  await p.waitForTimeout(300); await p.reload(); await p.waitForFunction(() => geladen); assert.equal(await p.evaluate(() => S.recipes.k1.stars), 4.5);
  assert.deepEqual(await p.evaluate(() => [schoon('recipes', 'k1', S.recipes.k1).stars, ...[0, .5, 6, 'x', null, '<b>'].map(v => 'stars' in schoon('recipes', 'k1', { ...S.recipes.k1, stars: v })), schoon('recipes', 'k1', { ...S.recipes.k1, stars: 3.3 }).stars, schoon('settings', 'main', { stars: { a: 4.5, b: 9, c: 'x' } }).stars]), [4.5, false, false, false, false, false, false, 3.5, { a: 4.5 }]);
  await p.evaluate(() => openRecipe('k1')); await p.click('#sterx'); assert.equal(await p.evaluate(() => 'stars' in S.recipes.k1), false); assert.deepEqual(p.fouten, []); await c.close();
});
test('dagboek: tik op een recept opent het stappenplan, hoeveelheid blijft aanpasbaar', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c);
  await p.evaluate(x => { put('recipes', 'k1', x); const n = RECIPES[0], P = scaleParts(n.ing, 400), kop = (id, o) => ({ ...entryM({ name: 'x', items: P.parts.map(({ tags, ...y }) => y) }, null, 1, 'd', id), ...o });
    setDay(today(), [kop('e1', { name: 'Kip met rijst', rid: 'k1' }), kop('e2', { name: n.name }), kop('e3', { name: 'Weg recept', rid: 'bestaatniet' }), kop('e4', { name: 'Eigen mengsel' })]); render(); }, REC);
  const tik = async id => { await p.evaluate(() => dlg.open && dlg.close()); await p.click(`[data-entry="${id}"]`); await p.waitForTimeout(250); return p.evaluate(() => [$('#sh h3').textContent, $$ster(), document.querySelectorAll('#sh .rsteps li').length]); };
  await p.evaluate(() => { window.$$ster = () => !!document.querySelector('#ster'); });
  let r = await tik('e1'); assert.ok(/Kip met rijst/.test(r[0])); assert.deepEqual(r.slice(1), [true, 2]);
  await p.click('[data-rstap]'); await p.waitForTimeout(700); assert.ok(await p.evaluate(() => { const y = document.querySelector('#rstap').getBoundingClientRect(); return y.top >= 0 && y.bottom < innerHeight; }), 'stappenplan in beeld');
  await p.click('[data-rp="1"]'); await p.click('[data-rvan]'); await p.fill('#mxq', '2'); await p.click('#ok'); await p.waitForTimeout(300);
  assert.deepEqual(await p.evaluate(() => { const e = dayItems(today()).find(i => i.id === 'e1'); return [e.x, e.rid, dayItems(today()).length]; }), [2, 'k1', 4]);
  r = await tik('e2'); assert.equal(r[1], true); assert.ok(r[2] > 0, 'idee toont zijn stappen');
  await p.evaluate(() => document.querySelector('#ster').scrollIntoView({ block: 'center' })); const b = await p.locator('#ster').boundingBox(); await p.mouse.click(b.x + b.width * .88, b.y + 20);
  assert.deepEqual(await p.evaluate(() => [goals().stars[RECIPES[0].name], Object.keys(S.recipes).filter(k => S.recipes[k].name === RECIPES[0].name).length]), [4.5, 0]);
  await p.click('[data-isave]'); assert.equal(await p.evaluate(() => Object.values(S.recipes).find(x => x.name === RECIPES[0].name).stars), 4.5, 'score gaat mee naar je boek');
  r = await tik('e3'); assert.equal(r[1], false); assert.equal(await p.locator('#mxq').count(), 1); r = await tik('e4'); assert.equal(r[1], false);
  assert.deepEqual(p.fouten, []); await c.close();
});
test('sterren sturen de suggesties: hoog komt vaker, laag bijna niet', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c);
  const r = await p.evaluate(x => { ['a', 'b', 'c'].forEach(k => put('recipes', k, { ...x, name: 'Kip ' + k })); const plek = () => { const P = { a: 0, b: 0, c: 0 }; for (let i = 0; i < 60; i++) { const L = pickPool(today(), 'maaltijd').filter(y => P[y.rid] != null).map(y => y.rid); L.forEach((k, j) => { P[k] += j; }); } return P; };
    const n = RECIPES.find(y => y.type !== 'snack').name, rang = () => recipeIdeas(remaining(today()), null).findIndex(y => y.name === n), voor = rang();
    put('recipes', 'a', { ...S.recipes.a, stars: 5 }); put('recipes', 'c', { ...S.recipes.c, stars: 1 }); saveSet({ stars: { [n]: 1 } }); const na = rang(); st.rster = true; const lijst = recList().map(y => y.id); st.rster = false; return { P: plek(), voor, na, lijst }; }, REC);
  assert.ok(r.P.a < r.P.b && r.P.b < r.P.c, JSON.stringify(r.P)); assert.equal(r.P.c, 120); assert.ok(r.na > r.voor); assert.deepEqual(r.lijst, ['a', 'c']); assert.deepEqual(p.fouten, []); await c.close();
});
test('training loggen: type, duur, intensiteit en notitie, wijzigen, verwijderen en herladen', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c); await p.setViewportSize({ width: 320, height: 740 }); const log = () => p.evaluate(() => trVan(today()).map(({ id, t, ...x }) => x)), budget = () => p.evaluate(() => gDay(today()).kcal), voor = await budget();
  await p.click('[data-trgo]'); await p.waitForTimeout(400); await p.click('[data-trnew]'); await p.fill('#trm', '0'); await p.click('#trform .btn.pri'); assert.equal(await p.locator('#trform').count(), 1, 'zonder duur wordt niets opgeslagen');
  await p.click('[data-trm="60"]'); await p.click('[data-trin="3"]'); await p.fill('#trno', 'Benen & <b>squat</b>'); await p.click('#trform .btn.pri'); await p.waitForTimeout(300);
  assert.deepEqual(await log(), [{ type: 'kracht', min: 60, int: 3, note: 'Benen & <b>squat</b>' }]); assert.equal(await budget(), voor, 'loggen verandert je budget niet'); assert.match(await p.textContent('.trl'), /Benen & <b>squat<\/b>/);
  await p.click('[data-trnew]'); await p.click('[data-trty="ander"]'); await p.fill('#trn', 'Klimmen'); await p.click('#trform .btn.pri'); await p.waitForTimeout(300); assert.equal((await log())[1].naam, 'Klimmen');
  await p.click('.trl li:nth-child(1) button'); await p.click('[data-trty="wandelen"]'); await p.click('#trform .btn.pri'); await p.waitForTimeout(300); assert.deepEqual((await log()).map(x => x.type), ['wandelen', 'ander']);
  await p.reload(); await p.waitForFunction(() => geladen); await p.waitForTimeout(200); assert.equal((await log()).length, 2);
  await p.click('.trl li:nth-child(1) button'); await p.click('[data-trdel]'); await p.waitForTimeout(200); assert.equal((await log()).length, 1); await p.click('#toastBtn'); await p.waitForTimeout(200); assert.equal((await log()).length, 2);
  await p.evaluate(() => { st.tab = 'week'; render(); }); assert.match(await p.textContent('.trw'), /Wandelen · 60 min · zwaar/); assert.match(await p.evaluate(() => exportFiles('0000', { days: true })[0].text), /Wandelen \(zwaar\).*Klimmen/);
  await p.evaluate(() => setDag(today(), { tr: [] })); assert.equal(await p.evaluate(() => today() in S.days), false, 'een lege dag blijft niet achter'); assert.deepEqual(p.fouten, []); await c.close();
});
test('extra calorieën enkel als je ze zelf aanzet', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c), b = () => p.evaluate(() => [gDay(st.date).kcal, Math.round((gDay(st.date).p + gDay(st.date).c) * 4 + gDay(st.date).f * 9), S.days[st.date] && S.days[st.date].ex]);
  await p.evaluate(() => { const n = goals().train; saveSet({ train: { ...n, on: true, days: [0, 1, 2, 3, 4, 5, 6], extra: 350, van: '2000-01-01' } }); }); await p.waitForTimeout(200); const [kc, kh] = await b();
  assert.equal(kc, await p.evaluate(() => goals().kcal), 'ook op een vaste trainingsdag niets vanzelf'); assert.equal(await p.locator('.trmore').count(), 1);
  await p.check('#trkc'); await p.waitForTimeout(200); assert.deepEqual(await b(), [kc + 350, kh + 350, 350]); await p.click('[data-exs="-50"]'); await p.waitForTimeout(200); assert.deepEqual(await b(), [kc + 300, kh + 300, 300]);
  assert.equal(await p.evaluate(() => weekBudget(monday(today())) - goals().kcal * 7), 300, 'telt één keer mee in het weekbudget'); assert.match(await p.textContent('.somr'), /\+ 300 =/);
  await p.uncheck('#trkc'); await p.waitForTimeout(200); assert.deepEqual(await b(), [kc, kh, undefined]);
  await p.click('[data-trrust]'); await p.waitForTimeout(200); assert.equal(await p.locator('.trmore').count(), 0); assert.deepEqual(p.fouten, []); await c.close();
});
test('dagen van vóór de nieuwe regel houden hun budget', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c);
  const r = await p.evaluate(async () => { const td = today(), g = addD(td, -1), v = addD(td, -2), dow = x => pk(x).getDay(); put('days', v, { items: [], dt: 'train' });
    saveSet({ train: { on: true, days: [dow(g), dow(td)], extra: 200 } }); const oud = [gDay(v).kcal, gDay(g).kcal]; render(); const na = [gDay(v).kcal, gDay(g).kcal], nu = gDay(td).kcal, kc = goals().kcal;
    saveSet({ train: { ...goals().train, on: false, days: [], extra: 500 } }); setDag(g, { tr: [{ id: 'a', type: 'kracht', min: 30, int: 2 }] }); st.date = g; render(); return { oud, na, later: [gDay(v).kcal, gDay(g).kcal], nu: nu - kc, kc, knop: !!document.querySelector('#trkc,[data-exv]'), van: goals().train.van === td }; });
  assert.deepEqual(r.oud, [r.kc + 200, r.kc + 200]); assert.deepEqual(r.na, r.oud); assert.deepEqual(r.later, r.oud); assert.equal(r.nu, 0); assert.equal(r.knop, false); assert.equal(r.van, true); assert.deepEqual(p.fouten, []); await c.close();
});
test('nu voor jou: training, sterren en koelkast sturen samen, hooguit twee dingen tekort', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c); await p.setViewportSize({ width: 320, height: 740 });
  const r = await p.evaluate(x => { const ing = l => l.map(q => ({ t: q, name: prod(q).name, q: 100, u: 'g', g: 100, pid: q })), rec = (n, l, o) => ({ ...x, name: n, por: 1, ing: ing(l), ...o });
    ['kip', 'rijst', 'broccoli', 'pasta', 'tomblok', 'kwark'].forEach(i => put('fridge', i, { at: 1 })); put('recipes', 'vlees', rec('Kip en broccoli', ['kip', 'broccoli', 'kip'])); put('recipes', 'koolh', rec('Rijst met pasta', ['rijst', 'pasta'])); put('recipes', 'veel', rec('Veel tekort', ['kip', 'zalm', 'feta', 'avocado'], { stars: 5 })); put('recipes', 'een', rec('Een tekort', ['kip', 'broccoli', 'feta'], { stars: 5 }));
    const td = today(), plek = n => pickPool(td, undefined, true).findIndex(y => y.name === n), zet = tr => { setDag(td, { tr }); return { v: plek('Kip en broccoli'), k: plek('Rijst met pasta') }; };
    const kracht = zet([{ id: 'a', type: 'kracht', min: 60, int: 3 }]), nu = nuPicks(td).map(y => [y.name, y.miss]), html = nuHTML(td), duur = zet([{ id: 'a', type: 'lopen', min: 60, int: 3 }]), licht = trFocus(td) && (setDag(td, { tr: [{ id: 'a', type: 'yoga', min: 60, int: 1 }] }), trFocus(td));
    const zelfde = JSON.stringify(nuPicks(td).map(y => y.name)) === JSON.stringify(nuPicks(td).map(y => y.name)); setDag(td, { tr: [{ id: 'a', type: 'kracht', min: 60, int: 3 }] }); st.tab = 'ideeen'; st.iseg = 'ideeen'; render(); return { kracht, duur, nu, html, licht, zelfde, tekort: nuL.findIndex(y => y.miss) }; }, REC);
  assert.ok(r.kracht.v < r.duur.v || r.duur.k < r.kracht.k, JSON.stringify(r)); assert.ok(r.duur.k <= r.kracht.k && r.kracht.v <= r.duur.v, JSON.stringify([r.kracht, r.duur])); assert.equal(r.licht, null); assert.equal(r.zelfde, true, 'lijst verspringt niet');
  assert.equal(r.nu.length, 3); assert.ok(r.nu.every(x => x[1] <= 2)); assert.ok(!r.nu.some(x => x[0] === 'Veel tekort')); assert.ok(r.nu.some(x => x[0] === 'Een tekort'), JSON.stringify(r.nu)); assert.match(r.html, /goed na je krachttraining/); assert.match(r.html, /Jij gaf dit 5 sterren/); assert.match(r.html, /Waarom\?/);
  assert.ok(r.tekort >= 0); await p.click('[data-nushop]'); assert.ok(await p.evaluate(() => Object.keys(S.shop).length) >= 1); assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await p.click('[data-nu="0"]'); await p.waitForTimeout(300); assert.equal(await p.locator('#ster').count(), 1); assert.deepEqual(p.fouten, []); await c.close();
});
test('tip van de dag: blijft een dag staan en herhaalt niet', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c);
  const r = await p.evaluate(() => { const a = document.querySelector('.dtip p').textContent; render(); const b = document.querySelector('.dtip p').textContent, seen = [], uit = []; let d = today();
    for (let i = 0; i < 60; i++) { d = addD(d, 1); const x = kiesTip(d, seen); uit.push(x[0]); seen.push(x[0]); }
    const alles = TIPS.map(x => x[0]), oud = kiesTip(d, alles)[0]; saveSet({ quiz: { dieet: 'vegan' } }); const vegan = []; for (let i = 0; i < 60; i++) { const x = kiesTip(d, vegan); vegan.push(x[0]); }
    setDag(today(), { tr: [{ id: 'a', type: 'kracht', min: 60, int: 3 }] }); return { zelfde: a === b, uniek: new Set(uit).size, oud: !!oud, vegan: vegan.some(x => ['al30', 'al31', 'ei2', 'ei4'].includes(x)), kracht: kiesTip(today(), ['al1'])[1] }; });
  assert.deepEqual(r, { zelfde: true, uniek: 60, oud: true, vegan: false, kracht: 'kracht' });
  const voor = await p.textContent('.dtip p'); await p.click('[data-tipnieuw]'); await p.waitForTimeout(200); const na = await p.textContent('.dtip p'); assert.notEqual(na, voor); await p.reload(); await p.waitForFunction(() => geladen); await p.waitForTimeout(200); assert.equal(await p.textContent('.dtip p'), na, 'zelfde tip na herladen'); assert.deepEqual(p.fouten, []); await c.close();
});
test('weekoverzicht: noemt dag, maaltijd en training, met uitleg en bron', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c);
  const r = await p.evaluate(() => { const mon = monday(addD(today(), -7)), it = (s, kcal, pr) => ({ id: uid(), name: 'Iets', slot: s, kcal, p: pr, c: 50, f: 20, vz: 3, amt: '1', t: 1 });
    for (let i = 0; i < 5; i++) setDay(addD(mon, i), [it('o', 400, i === 2 ? 1 : 5), it('l', 600, 20), it('d', 800, 30)]); setDag(addD(mon, 1), { tr: [{ id: 'a', type: 'kracht', min: 60, int: 3 }] }); setDag(addD(mon, 6), { tr: [{ id: 'b', type: 'lopen', min: 80, int: 3 }] });
    const v = buildReview(mon); put('reviews', mon, v); openReviewSheet(mon); return { ...v, html: $('#sh').innerHTML, heel: JSON.stringify(schoon('reviews', mon, v)) === JSON.stringify(v), n2: document.querySelectorAll('#sh .why a[href^="https://"]').length, oud: reviewHTML({ ...v, goodW: undefined, badW: undefined, noticeW: undefined }).includes('Waarom?') }; });
  assert.match(r.bad.join(' '), /Het laagst op woensdag/); assert.match(r.bad.join(' '), /Je ontbijt leverde het minst/); assert.match(r.notice.join(' '), /Je trainde 2 keer, samen 140 minuten/); assert.match(r.good.join(' '), /160 minuten matige inspanning/);
  assert.equal(r.badW.length, r.bad.length); assert.equal(r.badW[0], 'eiwit'); assert.ok(r.n2 >= 3); assert.equal(r.heel, true); assert.equal(r.oud, false); assert.deepEqual(p.fouten, []); await c.close();
});
test('gewicht per week: volle weken, gaten eerlijk verdeeld, lopende week apart', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c); await p.setViewportSize({ width: 320, height: 740 });
  const r = await p.evaluate(() => { const M = monday(today()), wis = () => Object.keys(S.body).forEach(d => del('body', d)), week = (n, v, x = 3) => { for (let i = 0; i < x; i++) put('body', addD(M, -7 * n + i * 2), { w: v + (i - (x - 1) / 2) * .4 }); }, eet = (n, kcal) => { for (let i = 0; i < 7; i++) setDay(addD(M, -7 * n + i), [{ id: uid(), name: 'Iets', slot: 'o', kcal, p: 20, c: 20, f: 10, vz: 3, amt: '1', t: 1 }]); };
    saveSet({ doel: 'afvallen', kcal: 1800, sex: 'v', streef: 65, w: 70 }); const uit = {}, rond = t => t && [Math.round(t.kg * 1000) / 1000, t.wk];
    wis(); uit.leeg = [gewTempo(), gewichtHTML(), weightAdvice().delta];
    week(2, 70); uit.een = [gewTempo(), weightAdvice().txt]; week(1, 69.5); put('body', M, { w: 75 }); uit.twee = rond(gewTempo()); uit.wacht = weightAdvice().delta; uit.lopend = weekAvgs().filter(x => x.open).length;
    wis(); week(4, 72); week(3, 71.6); week(1, 70.5); uit.gat = rond(gewTempo()); uit.gatCh = gewWeken().map(x => weekCh(x, gewWeken())).map(x => x == null ? null : Math.round(x * 10) / 10);
    wis(); [6, 5, 4, 3, 2, 1].forEach(n => week(n, n === 6 ? 90 : 70)); uit.venster = rond(gewTempo()); uit.geenDagboek = weightAdvice().delta;
    [5, 4, 3, 2, 1].forEach(n => eet(n, 1790)); uit.traag = weightAdvice().delta; [5, 4, 3, 2, 1].forEach(n => eet(n, 2300)); uit.boven = [weightAdvice().delta, /boven je doel/.test(weightAdvice().txt)];
    [5, 4, 3, 2, 1].forEach(n => eet(n, 1290)); saveSet({ kcal: 1300 }); [5, 4, 3, 2, 1].forEach(n => put('days', addD(M, -7 * n), S.days[addD(M, -7 * n)])); uit.vloer = [weightAdvice().delta, /lager raad ik niet aan/.test(weightAdvice().txt)];
    saveSet({ kcal: 1800 }); [5, 4, 3, 2, 1].forEach(n => eet(n, 1790)); wis(); [5, 4, 3, 2, 1].forEach(n => week(n, 65 + n)); uit.snel = weightAdvice().delta;
    wis(); [12, 11, 10].forEach(n => week(n, 70)); uit.oud = [gewTempo().oud, weightAdvice().delta];
    wis(); [3, 2, 1].forEach(n => week(n, 70, 1)); uit.dun = [gewTempo().dun, weightAdvice().delta];
    wis(); [4, 3, 2, 1].forEach(n => week(n, 68 + n * .4)); put('body', M, { w: 70 }); st.tab = 'voortgang'; st.pv = 'lichaam'; st.pm = 'w'; render(); const m = $('main').innerHTML; uit.kaart = [m.includes('−0,4 kg'), m.includes('Over 3 weken'), m.includes('Laatste volle week'), m.includes('Waarom?')]; uit.breed = document.documentElement.scrollWidth <= innerWidth;
    const rev = buildReview(addD(M, -7)); uit.rev = [rev.notice[0], rev.noticeW[0]]; return uit; });
  assert.deepEqual(r.leeg, [null, '', 0]); assert.equal(r.een[0], null); assert.match(r.een[1], /Nog één volle week/);
  assert.deepEqual(r.twee, [-.5, 1], 'de lopende week telt niet mee'); assert.equal(r.wacht, 0); assert.equal(r.lopend, 1);
  assert.deepEqual(r.gat, [-.5, 3]); assert.deepEqual(r.gatCh, [null, -.4, null]); assert.deepEqual(r.venster, [0, 4]); assert.equal(r.geenDagboek, 0);
  assert.equal(r.traag, -150); assert.deepEqual(r.boven, [0, true]); assert.deepEqual(r.vloer, [0, true]); assert.equal(r.snel, 150); assert.deepEqual(r.oud, [true, 0]); assert.deepEqual(r.dun, [true, 0]);
  assert.deepEqual(r.kaart, [true, true, true, true]); assert.equal(r.breed, true); assert.match(r.rev[0], /Je gemiddelde gewicht ging van 68,8 naar 68,4 kg \(−0,4 kg/); assert.equal(r.rev[1], 'weeggem');
  await p.clock.setFixedTime(new Date('2027-01-06T12:00:00')); const wo = () => p.evaluate(() => weekAvgs().map(x => x.open));
  await p.evaluate(() => { Object.keys(S.body).forEach(d => del('body', d)); put('body', '2027-01-04', { w: 70 }); }); assert.deepEqual(await wo(), [true]);
  await p.clock.setFixedTime(new Date('2027-01-10T12:00:00')); assert.deepEqual(await wo(), [true]); await p.evaluate(() => put('body', '2027-01-10', { w: 70 })); assert.deepEqual(await wo(), [false], 'zondag telt mee na wegen');
  await p.clock.setFixedTime(new Date('2027-01-11T12:00:00')); assert.deepEqual(await wo(), [false]); assert.deepEqual(p.fouten, []); await c.close();
});
test('voorstel uit je training: gewoon doel, erbij en totaal, enkel na een tik', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c); await p.setViewportSize({ width: 320, height: 740 });
  const r = await p.evaluate(() => { const td = today(), T = (type, min, int) => ({ id: uid(), type, min, int, t: 1 }), zet = (act, ...L) => { saveSet({ act, w: 70, kcal: 2000, pp: 25, pc: 45, pf: 30, doel: 'houden' }); setDag(td, { tr: L, ex: 0, exm: null }); return exVoorstel(td); }, som = v => Math.round(v.plus.p * 4 + v.plus.c * 4 + v.plus.f * 9);
    const u = {}; const loop = zet(1.2, T('lopen', 60, 2)); u.loop = [Math.round(loop.bruto), loop.ex, loop.m, som(loop)]; u.actief = zet(1.55, T('lopen', 60, 2)).ex; u.yoga = zet(1.375, T('yoga', 30, 1)).ex; const kr = zet(1.375, T('kracht', 60, 3)); u.kr = [kr.ex, kr.m];
    saveSet({ pp: 15, pc: 55 }); u.krLaag = exVoorstel(td).m; const mix = zet(1.2, T('lopen', 60, 2), T('kracht', 60, 2)); u.mix = mix.m.reduce((a, b) => a + b, 0) === 100 && mix.m[1] < 80 && mix.m[1] > 70; u.lang = zet(1.2, T('fietsen', 900, 3)).ex; u.geen = zet(1.2);
    zet(1.2, T('lopen', 60, 2)); st.tab = 'dag'; st.date = td; render(); u.voor = [gDay(td).kcal, !!document.querySelector('.somr'), document.querySelectorAll('.exv').length]; return u; });
  assert.deepEqual(r.loop, [511, 350, [15, 80, 5], 350]); assert.ok(r.actief < 350); assert.equal(r.yoga, 0); assert.deepEqual(r.kr, [150, [15, 70, 15]]); assert.deepEqual(r.krLaag, [30, 55, 15]); assert.ok(r.mix); assert.equal(r.lang, 1500); assert.equal(r.geen, null);
  assert.deepEqual(r.voor, [2000, false, 1], 'niets vanzelf');
  await p.click('.exv .btn[data-exv]'); await p.waitForTimeout(250); assert.match(await p.textContent('.somr'), /2\.000 \+ 350 = 2\.350 kcal/); assert.equal(await p.locator('main table, .hero table').count(), 0); await p.click('.somr'); const t = await p.textContent('#sh'); assert.match(t, /2\.000 \+ 350 = 2\.350 kcal/); assert.match(t, /Eiwit125 \+ 13 = 138 g/); assert.match(t, /Koolhydraten225 \+ 70 = 295 g/); await p.click('#sh .icon-btn[data-close]'); await p.waitForTimeout(400);
  const na = await p.evaluate(() => { const td = today(), g = gDay(td), oud = '2020-01-01'; put('days', oud, { items: [], ex: 200 }); const o = gDay(oud), v = JSON.stringify(schoon('days', td, S.days[td])) === JSON.stringify(S.days[td]); const slecht = schoon('days', td, { ...S.days[td], exm: [90, 90, 'x'] }); return { b: g.basis.kcal, k: g.kcal, oudC: o.c - goals().c, oudP: o.p - goals().p, v, slecht: slecht.exm, breed: document.documentElement.scrollWidth <= innerWidth }; });
  assert.deepEqual(na, { b: 2000, k: 2350, oudC: 50, oudP: 0, v: true, slecht: undefined, breed: true });
  await p.click('[data-exs="50"]'); await p.waitForTimeout(200); await p.click('.somr'); assert.match(await p.textContent('#sh'), /Voorstel overnemen \(\+350 kcal\)/); await p.click('#sh [data-exv]'); await p.waitForTimeout(500); assert.equal(await p.evaluate(() => S.days[today()].ex), 350);
  await p.click('#toastBtn'); await p.waitForTimeout(200); assert.equal(await p.evaluate(() => S.days[today()].ex), 400, 'ongedaan maken'); await p.uncheck('#trkc'); await p.waitForTimeout(200); assert.deepEqual(await p.evaluate(() => [gDay(today()).kcal, 'exm' in S.days[today()]]), [2000, false]);
  await p.click('[data-trnew]'); await p.click('[data-trty="lopen"]'); await p.click('#trform .btn.pri'); await p.waitForTimeout(300); assert.match(await p.textContent('#toast'), /Voorstel: \+\d+ kcal/); assert.deepEqual(p.fouten, []); await c.close();
});
test('eigen verbrande calorieën (horloge) gaan voor op de schatting', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c); await p.setViewportSize({ width: 320, height: 740 }); await p.evaluate(() => saveSet({ act: 1.2, w: 60, kcal: 2000, pp: 25, pc: 45, pf: 30 }));
  await p.click('[data-trnew]'); await p.click('[data-trty="ander"]'); await p.fill('#trn', 'Padel'); await p.fill('#trm', '50'); assert.match(await p.textContent('#trku'), /schat ik ongeveer \d+ kcal/);
  await p.fill('#trk', '9999'); await p.click('#trform .btn.pri'); assert.equal(await p.evaluate(() => trVan(today()).length), 0, 'onzin wordt geweigerd'); await p.fill('#trk', '450'); assert.match(await p.textContent('#trku'), /Ik reken met dit cijfer/); await p.click('#trform .btn.pri'); await p.waitForTimeout(500);
  const r = await p.evaluate(() => { const x = trVan(today())[0], v = exVoorstel(today()); return [x.naam, x.min, x.kcal, v.bruto, v.ex, schoon('days', today(), S.days[today()]).tr[0].kcal, schoon('days', today(), { items: [], tr: [{ ...x, kcal: '<b>' }] }).tr[0].kcal]; }); assert.deepEqual(r, ['Padel', 50, 450, 400, 300, 450, undefined]);
  assert.match(await p.textContent('.trl'), /Padel50 min · \w+ · 450 kcal/); await p.click('.exv [data-exuitleg]'); assert.match(await p.textContent('.plh'), /Padel, 50 min450 kcal/); assert.ok(await p.evaluate(() => { const s = document.querySelector('#sh'); return s.scrollWidth <= s.clientWidth; })); await p.click('#sh [data-exv]'); await p.waitForTimeout(500);
  assert.equal(await p.evaluate(() => gDay(today()).kcal), 2300); await p.click('[data-tredit]'); assert.equal(await p.inputValue('#trk'), '450'); await p.fill('#trk', ''); await p.click('#trform .btn.pri'); await p.waitForTimeout(500); assert.deepEqual(await p.evaluate(() => ['kcal' in trVan(today())[0], S.days[today()].ex]), [false, 300], 'je dag verandert niet vanzelf');
  await p.click('[data-trnew]'); assert.equal(await p.inputValue('#trk'), '', 'vorige calorieën niet overnemen'); assert.deepEqual(p.fouten, []); await c.close();
});
test('zaadjes: oude dagen houden hun waarde, nieuwe dagen gaan rustiger', { skip }, async () => {
  const c = await nieuw({}), p = (await c.clock.setFixedTime(new Date('2027-01-20T12:00:00')), await openBinnen(c));
  const r = await p.evaluate(() => { put('settings', 'main', { ...(S.settings.main || {}), kcal: 2000, pp: 25, pc: 45, pf: 30, wgoal: 2 });
    const g = goals(), it = (slot, pid) => ({ id: uid(), name: 'x', pid, amt: '1', slot, kcal: 1000, p: g.p / 2 + 1, c: 100, f: 20, vz: 5 }), gr = CAT.find(x => x.cat === 'groente').id, fr = CAT.find(x => x.cat === 'fruit').id;
    const vol = k => put('days', k, { items: [it('o', fr), it('d', gr), it('l'), it('t')], water: [{ ml: 9000, t: 1 }] }), u = {};
    const e0 = seeds().earned; ['2026-12-26', '2026-12-27', '2026-12-28'].forEach(vol); u.oud = seeds().earned - e0; for (let i = 0; i < 7; i++) vol(addD('2026-12-29', i)); u.nieuw = seeds().earned - e0 - u.oud; u.dag = dagStat('2026-12-30', wGoal()).x; u.over = seeds().toBonus; return u; });
  assert.equal(r.dag, 6); assert.equal(r.nieuw, 7 * 6 + 5); assert.ok(r.oud >= 3 * 17 + 10, String(r.oud)); assert.equal(r.over, 3); assert.deepEqual(p.fouten, []); await c.close();
});
test('maatje: rassen, spaardoel, kamer en één hoed tegelijk; alles overleeft bewaren', { skip }, async () => {
  const c = await nieuw({}), p = await openBinnen(c); await p.setViewportSize({ width: 320, height: 740 }); await p.evaluate(() => { openMaatje('pet'); });
  await p.click('.mttabs [data-mttab="pet"]'); assert.equal(await p.locator('.mtras button').count(), 8); await p.click('[data-mtras="tuxedo"]'); assert.deepEqual(await p.evaluate(() => mtState().ras), { kat: 'tuxedo' }, 'tuxedo is gratis');
  await p.click('[data-mtras="mainecoon"]'); assert.deepEqual(await p.evaluate(() => mtState().ras), { kat: 'tuxedo' }, 'enkel passen'); await p.click('[data-mtspaar="mainecoon"]'); assert.match(await p.textContent('.mtdoel'), /maine coon\d+\/30/);
  const r = await p.evaluate(() => { const u = {}; mtSave({ own: ['muts', 'cap', 'zee', 'bergen'] }); let o = mtAan(mtState().on, mtItem('muts')); o = mtAan(o, mtItem('cap')); u.hoed = o.acc; o = mtAan(mtAan(o, mtItem('zee')), mtItem('bergen')); u.zicht = o.room; u.puur = mtState().on.acc.length;
    mtSave({ on: o, look: { ...mtState().look, muur: '#dfe8dc', behang: 'baan' } }); const v = JSON.stringify(S.settings.main); u.zelfde = JSON.stringify(schoon('settings', 'main', JSON.parse(v))) === v;
    const slecht = schoon('settings', 'main', { maatje: { ras: { kat: { a: 1 } }, doel: 5, look: { muur: ['"><script>'] } } }); put('settings', 'main', { ...S.settings.main, maatje: { ...slecht.maatje, ras: { kat: '"><img>' }, look: { muur: '"><img src=x>', behang: 'x' } } }); openMaatje('pet'); u.veilig = !document.querySelector('#sh img') && !mtState().ras.kat && mtState().look.muur === '';
    /* elk item laat zich tekenen */
    u.teken = Object.keys(MT).flatMap(cat => MT[cat].map(x => [x[0], mtThumb(cat, x[0], mtState())])).filter(([, s]) => /NaN|undefined/.test(s) || s.length < 200).map(x => x[0]); const ids = Object.values(MT).flat().map(x => x[0]); u.uniek = new Set(ids).size === ids.length; u.breed = document.documentElement.scrollWidth <= innerWidth && document.querySelector('#sh').scrollWidth <= document.querySelector('#sh').clientWidth; return u; });
  assert.deepEqual(r, { hoed: ['cap'], zicht: ['plant', 'bergen'], puur: 0, zelfde: true, veilig: true, teken: [], uniek: true, breed: true }); assert.deepEqual(p.fouten, []); await c.close();
});
test('kalender toont per dag welke doelen gehaald zijn; stempels zijn weg', { skip }, async () => {
  const c = await nieuw({}), p = (await c.clock.setFixedTime(new Date('2027-01-20T20:30:00')), await openBinnen(c)); await p.setViewportSize({ width: 320, height: 740 });
  await p.evaluate(() => { put('settings', 'main', { ...(S.settings.main || {}), tourDone: true, kcal: 2000, pp: 25, pc: 45, pf: 30 }); const d = (k, kcal, pr, ml) => put('days', k, { items: [{ id: uid(), name: 'x', amt: '1', slot: 'o', kcal, p: pr, c: 50, f: 20, vz: 5 }], water: ml ? [{ ml, t: 1 }] : [] });
    d('2027-01-04', 2000, 200, 9000); d('2027-01-05', 3500, 200, 0); d('2027-01-06', 700, 10, 0); d('2027-01-20', 700, 10, 0); d('2027-01-25', 700, 10, 0); st.tab = 'dag'; st.date = today(); render(); });
  assert.equal(await p.locator('.dk').count(), 0); await p.evaluate(() => openCal()); const lab = d => p.getAttribute('[data-cald="2027-01-' + d + '"]', 'aria-label');
  assert.match(await lab('04'), /alle doelen gehaald/); assert.match(await lab('05'), /calorieën erboven, eiwit gehaald, water niet gehaald/); assert.match(await lab('06'), /calorieën niet gehaald, eiwit niet/); assert.match(await lab('25'), /gepland/); assert.match(await lab('07'), /niets ingevuld/);
  assert.equal(await p.locator('.cal .vol').count(), 1); assert.match(await p.textContent('.calsum'), /1×Calorieën2×Eiwit1×Water/); assert.ok(await p.evaluate(() => [...document.querySelectorAll('.cal button')].every(b => b.scrollWidth <= b.clientWidth && b.offsetHeight >= 44)));
  await p.click('[data-cald="2027-01-04"]'); assert.equal(await p.evaluate(() => st.date), '2027-01-04'); assert.deepEqual(p.fouten, []); await c.close();
});
