/* Beveiliging: vervalste gegevens, beschadigde opslag en het slot op vreemde code. Nodig: Playwright met Chromium; ontbreekt dat, dan worden ze overgeslagen. */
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
async function open(ctx, wacht = true) { const p = await ctx.newPage(); p.fouten = []; p.on('pageerror', e => p.fouten.push(e.message)); await p.goto(basis); if (wacht) await p.waitForFunction(() => geladen); return p; }
const nieuw = async (ls, sw = 'block') => { const c = await b.newContext({ viewport: { width: 390, height: 800 }, serviceWorkers: sw }); await c.route(u => u.hostname !== 'localhost', r => r.abort()); if (ls) { const p = await c.newPage(); await p.goto(basis + 'manifest.webmanifest'); await p.evaluate(ls => { for (const k in ls) localStorage.setItem(k, ls[k]); }, ls); await p.close(); } return c; };
const inDb = (p, kind, id) => p.evaluate(([k, i]) => dbTx(['docs'], 'readonly', t => t.objectStore('docs').get([k, i])), [kind, id]);

const BIN = 'let addCtx=null;';   // geeft de controles toegang tot de binnenkant van app.js
const binnen = async (ctx, slot) => { await ctx.route('**/app.js', async r => r.fulfill({ contentType: 'text/javascript', body: readFileSync(R + 'app.js', 'utf8').replace(BIN, BIN + 'window.__e=c=>eval(c);') }));
  if (!slot) await ctx.route(basis, async r => r.fulfill({ contentType: 'text/html', body: readFileSync(R + 'index.html', 'utf8').replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '') })); };
const doe = (p, f, a) => p.evaluate(([s, a]) => window.__e('(' + s + ')')(a), [f.toString(), a]);
const KWAAD = '"\'><xss data-xss></xss>';
/* een voorbeeld van elk soort gegeven, zoals de app het zelf opslaat */
const GOED = d => { const it = (id, o) => ({ id, name: 'Brood', slot: 'o', kcal: 100, p: 5, c: 10, f: 2, vz: 1, amt: '1 snee', t: 1, ...o }), pi = { type: 'p', pid: 'px', u: 'g', q: 100, g: 100 };
  return { days: { [d.t]: { items: [it('a', pi), it('b', { quick: true, slot: 'l' }), it('c', { mid: 'mx', x: 1, parts: [it('d', { pid: 'px', g: 50, u: 0, q: 1 })] })], water: [{ id: 'w', ml: 250, t: 1 }], recDone: ['r1'], dt: 'train', tt: 'a', ex: 250, exm: [15, 80, 5], tr: [{ id: 'tr1', type: 'ander', naam: 'Klimmen', min: 45, kcal: 320, int: 2, note: 'rustig', t: 1 }] }, [d.g]: { items: [it('e', {})] } },
    products: { px: { name: 'Eigen', brand: 'Merk', kcal: 100, p: 1, c: 1, f: 1, vz: 1, por: [{ n: '1 portie', g: 50 }], code: '123', cat: 'granen', src: 'off', tags: ['lact'], un: ['stuk', 'stuks'], uw: 10, st: 1 } }, meals: { mx: { name: 'Maaltijd', items: [it('z', pi)] } }, fridge: { px: { at: 1, sid: 's' } },
    shop: { s1: { text: 'melk', pid: 'px', cat: 'zuivel', q: 2, rep: true, note: 'nota', src: 'm:mx', done: false, at: 1, pl: d.t }, s2: { text: 'x', pid: '', cat: 'overig', q: 1, done: true, at: 2 } }, body: { [d.t]: { w: 70, armL: 30, taille: 70 }, [d.w]: { w: 71 } }, cycle: { [d.w]: { start: d.w } },
    reviews: { [d.w]: { mon: d.w, made: 'x', n: 1, avg: { kcal: 1, p: 1, c: 1, f: 1, vz: 1 }, goal: { kcal: 1, p: 1, c: 1, f: 1, vz: 1 }, kcalDays: [1, 2], good: ['a'], bad: ['b'], notice: ['c'], goodW: ['eiwit'], badW: ['vezel'], noticeW: [''], ph: 1, wh: 1, body: [{ m: 'w', nm: 'Gewicht', u: 'kg', a: 1, b: null }], seen: true } },
    recipes: { rx: { name: 'Recept', cat: 'd', por: 2, time: 20, url: 'https://a.be/x', tags: ['eiwitrijk'], ing: [{ t: '100 g rijst', name: 'rijst', pid: 'px', q: 100, u: 'g', g: 100 }, { t: 'zout', name: 'zout', q: null, u: '', g: null, pid: '-' }], map: { '100 g rijst': 'px' }, tools: ['pan'], steps: ['kook'], tips: ['tip'], img: '', photo: false, at: 1 } },
    settings: { main: { recSeed: true, tourDone: true, shopWeek: d.w, kcal: 2000, w: 70, streef: '', wGoal: null, fav: ['p:px', 'm:mx'], quiz: { ontbijt: 'soms', niet: ['vis'], moeilijk: ['groente'] }, wch: { [d.w]: 'x' }, taste: { Soep: 1 }, cyc: { on: true, len: 28, plen: 5 }, train: { on: true, days: [1], extra: 250, tt: 'a', van: d.w, oud: { on: true, days: [1], extra: 250 } }, stars: { Soep: 4.5 }, recur: [{ id: 'r1', slot: 'o', item: it('r', pi), days: 'all', from: d.t }],
      maatje: { own: ['trui'], col: { trui: '#aabbcc' }, on: { out: 'trui', acc: [], pet: 'kat', room: ['plant'], pacc: [] }, look: { skin: '#f8e1cf', hair: '#c8642e', style: 'knot' }, petName: 'Mia', msSeen: ['a'] } } } }; };
/* alle schermen openen; geeft terug waar vreemde code in de pagina kwam of een hoofdscherm vastliep */
const RONDE = ({ GOEDs, KWAAD, delen, deel, controle }) => { const t = today(), d = { t, g: addD(t, -1), w: monday(addD(t, -7)) }, basis = (0, eval)('(' + GOEDs + ')')(d), kopie = x => JSON.parse(JSON.stringify(x));
  window.saveNow = () => Promise.resolve(); window.saveStore = () => { };
  const tabs = ['dag', 'week', 'voortgang', 'lijst', 'meer'].map(x => [x, () => { st.tab = x; render(); }]).concat([['ideeen', () => { st.tab = 'ideeen'; st.iseg = 'ideeen'; render(); }], ['recepten', () => { st.tab = 'ideeen'; st.iseg = 'recepten'; render(); }]]), hoofd = tabs.map(x => x[0]);
  const alle = [...tabs, ...Object.entries({ add: () => openAdd('o'), recept: () => openRecipe('rx'), receptform: () => openRecipeForm('rx'), koelkast: () => openFridge(), maaltijd: () => openMealForm('mx'), product: () => openProductForm('px'), aantal: () => openAmount('px'), maalaantal: () => openMealAmount('mx'), item: () => openEntry('c'), training: () => openTraining(t, 'tr1'), meting: () => openBody(t), cyclus: () => openCycle(), water: () => openWater(), vast: () => openRecurList(), doelen: () => openGoals(), review: () => openReviewSheet(d.w), maatje: () => openMaatje(), uiterlijk: () => openMaatje('look'), weekmenu: () => openWeekMenu(), coach: () => openCoachRep(14), ing: () => openIngEdit(S.recipes.rx, () => { }), kalender: () => openCal() })];
  /* wat na de vormcontrole hetzelfde overhoudt, moet maar één keer getest worden */
  const paden = [], loop = (o, pad) => Object.keys(o).forEach(k => { paden.push([...pad, k]); if (o[k] && typeof o[k] === 'object') loop(o[k], [...pad, k]); }); Object.keys(basis).forEach(k => loop(basis[k], [k]));
  const lek = [], stuk = []; let n = 0; const gezien = new Set(); const probeer = (data, naam) => { let lijst = alle; if (controle) { const s = JSON.stringify(KINDS.map(k => Object.entries(data[k]).map(([id, v]) => [id, schoon(k, id, kopie(v))]).filter(x => x[1]))); if (gezien.has(s)) return; gezien.add(s); /* zonder vreemde tekst erin telt enkel of de hoofdschermen blijven werken */ if (!s.includes('xss') && naam !== 'goed') lijst = tabs; } lijst.forEach(([sc, f]) => { KINDS.forEach(k => { S[k] = {}; Object.keys(data[k]).forEach(id => { const x = kopie(data[k][id]), y = controle ? schoon(k, id, x) : x; if (y) S[k][id] = y; }); }); uC = null; document.querySelectorAll('xss').forEach(x => x.remove()); try { f(); } catch (e) { if (hoofd.includes(sc) || naam === 'goed') stuk.push(naam + ' @ ' + sc + ': ' + e.message); } if (document.querySelector('xss')) lek.push(naam + ' @ ' + sc); }); };
  if (!deel) probeer(basis, 'goed');
  paden.forEach((pad, i) => { if (i % delen !== deel) return; for (const w of controle ? [KWAAD, 7, null, [], {}, [KWAAD], { name: KWAAD }] : [KWAAD]) { n++; const b = kopie(basis); let q = b; pad.slice(0, -1).forEach(k => q = q[k]); q[pad.at(-1)] = w; probeer(b, pad.join('.') + '=' + JSON.stringify(w)); }
    if (pad.length === 2) { const b = kopie(basis), o = b[pad[0]]; o[pad[1] + KWAAD] = o[pad[1]]; probeer(b, pad.join('.') + ' (naam)'); } });
  return { n, lek, stuk: controle ? stuk : stuk.filter(x => x.startsWith('goed')) }; };

test('vormcontrole laat eigen gegevens ongemoeid', { skip }, async () => {
  const c = await nieuw(), p = await open(c); const r = await p.evaluate(s => { const g = (0, eval)('(' + s + ')')({ t: '2026-01-05', g: '2026-01-04', w: '2025-12-29' }), fout = [], orde = x => JSON.stringify(x, (k, v) => isObj(v) ? Object.fromEntries(Object.entries(v).sort()) : v);
    KINDS.forEach(k => { for (const bron of [g[k], S[k]]) Object.entries(bron).forEach(([id, v]) => { if (orde(schoon(k, id, v)) !== orde(k === 'recipes' ? { img: '', ...v } : v)) fout.push(k + '/' + id); }); }); return { fout, n: Object.keys(S.recipes).length }; }, GOED.toString());
  assert.deepEqual(r.fout, []); assert.ok(r.n > 0); await c.close();
});
for (const controle of [true, false]) test(controle ? 'vervalste velden: geen vreemde code en geen scherm dat vastloopt' : 'ook zonder vormcontrole komt vreemde code niet op het scherm', { skip }, async () => {
  const delen = 4, uit = await Promise.all(Array.from({ length: delen }, async (_, deel) => { const c = await nieuw(); await binnen(c); const p = await open(c), r = await doe(p, RONDE, { GOEDs: GOED.toString(), KWAAD, delen, deel, controle }); await c.close(); return r; }));
  assert.ok(uit.reduce((a, x) => a + x.n, 0) > 150); assert.deepEqual(uit.flatMap(x => x.lek), []); assert.deepEqual(uit.flatMap(x => x.stuk).slice(0, 40), []);
});
test('al beschadigde opslag: de app opent toch', { skip }, async () => {
  const c = await nieuw(), p = await open(c); await p.evaluate(d => dbTx(['docs'], 'readwrite', t => { t.objectStore('docs').put({ kind: 'days', id: d, data: { items: 'x' }, m: 5 }); t.objectStore('docs').put({ kind: 'settings', id: 'main', data: { recur: 'x', fav: 3, train: 1 }, m: 5 }); }), DAG);
  await p.reload(); await p.waitForFunction(() => geladen); await p.waitForSelector('#view main .day, #view main'); assert.equal(await p.locator('#opnieuw').count(), 0); await p.waitForFunction(() => /beschadigd/.test(document.querySelector('#toastMsg').textContent)); for (const t of ['week', 'ideeen', 'lijst', 'voortgang', 'dag']) await p.click(`nav [data-tab=${t}]`); assert.deepEqual((await inDb(p, 'days', DAG)).data, { items: 'x' }); assert.deepEqual(p.fouten, []); await c.close();
});
test('slot: vreemde code draait niet, onze eigen onderdelen wel', { skip }, async () => {
  const c = await nieuw(), p = await open(c); assert.equal(await p.evaluate(async () => { const d = document.createElement('div'); d.innerHTML = '<img src="x:y" onerror="window.LEK=1">'; document.body.append(d); const s = document.createElement('script'); s.textContent = 'window.LEK=2'; document.body.append(s); await new Promise(r => setTimeout(r, 300)); return window.LEK; }), undefined);
  assert.equal(await p.evaluate(async () => { await loadScript('vendor/supabase.js'); await loadScript('vendor/zxing.min.js'); return typeof supabase.createClient + typeof ZXing; }), 'functionobject');
  const t = await p.evaluate(async () => { await loadScript('vendor/ocr/tesseract.min.js'); const b = new URL('vendor/ocr/', location.href).href, w = await Tesseract.createWorker('nld', 1, { workerBlobURL: false, workerPath: b + 'worker.min.js', corePath: b, langPath: b + 'lang', gzip: true }), v = document.createElement('canvas'); v.width = 500; v.height = 100; const x = v.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 500, 100); x.fillStyle = '#000'; x.font = '48px sans-serif'; x.fillText('Energie 250 kcal', 20, 65); const r = await w.recognize(v); await w.terminate(); return r.data.text; }); assert.match(t, /250/);
  assert.deepEqual(p.fouten, []); await c.close();
});
test('moment kiezen past de titel aan', { skip }, async () => {
  const c = await nieuw(); await binnen(c, true); const p = await open(c); await doe(p, () => openAmount('brood')); await p.click('#sh details.more summary >> nth=0'); await p.selectOption('#slotSel', 'd'); assert.match(await p.locator('#sh details:has(#slotSel) summary b').textContent(), /diner|avond/i); assert.deepEqual(p.fouten, []); await c.close();
});
/* nagebootste online kant, enkel voor account A */
const nieuwToestel = async (rijen, voor) => { const c = await nieuw({}), p = await open(c); await p.waitForTimeout(150); const r = await p.evaluate(async ([rijen, voor]) => {
  let nr = 0, rows = rijen.map(r => ({ ...r, seq: ++nr })); const sb = { from: () => { let s = ''; const q = { select: () => q, eq: () => q, gt: (_, x) => { s = x; return q; }, order: () => q, limit: async n => ({ data: rows.filter(r => r.seq > s).sort((a, b) => a.seq - b.seq).slice(0, n) }), upsert: async n => { n.forEach(r => { rows = rows.filter(x => x.kind + x.id !== r.kind + r.id); rows.push({ ...JSON.parse(JSON.stringify(r)), seq: ++nr }); }); return {}; } }; return q; } };
  if (voor) (0, eval)(voor); localStorage.setItem('mijnvoeding:sync', '{}'); Sync.cfg = { url: 'https://x.supabase.co', key: 'k', pulled: null }; Sync.allesInRij(); Sync.sb = sb; Sync.user = { id: 'A', email: 'a' }; await Sync.now();
  const on = (k, id) => rows.find(r => r.kind === k && r.id === id); return { err: Sync.err, hier: S.settings.main, online: on('settings', 'main').data, ex1: S.recipes.ex1 && S.recipes.ex1.name, ex1on: on('recipes', 'ex1'), ex2: 'ex2' in S.recipes, eigen: !!on('products', 'px'), rij: queue.length }; }, [rijen, voor]); assert.deepEqual(p.fouten, []); await c.close(); return r; };
const ON = (kind, id, data, deleted = false) => ({ user_id: 'A', kind, id, data, deleted, updated_at: '2026-01-01T00:00:00.000Z' });
test('nieuw toestel: doelen, aangepaste en verwijderde voorbeeldrecepten online blijven', { skip }, async () => {
  const r = await nieuwToestel([ON('settings', 'main', { kcal: 1650, recSeed: true }), ON('recipes', 'ex1', { name: 'Mijn versie', cat: 'o', por: 1, ing: [], ex: true }), ON('recipes', 'ex2', null, true)], "put('products','px',{name:'Van dit toestel'})");
  assert.equal(r.err, ''); assert.equal(r.hier.kcal, 1650); assert.equal(r.online.kcal, 1650); assert.equal(r.ex1, 'Mijn versie'); assert.equal(r.ex1on.data.name, 'Mijn versie'); assert.equal(r.ex2, false); assert.equal(r.eigen, true); assert.equal(r.rij, 0);
});
test('eerste keer koppelen: wat je hier zelf het laatst instelde, wint en gaat online', { skip }, async () => {
  const r = await nieuwToestel([ON('settings', 'main', { kcal: 1650 })], "put('settings','main',{...S.settings.main,kcal:1800})"); assert.equal(r.err, ''); assert.equal(r.hier.kcal, 1800); assert.equal(r.online.kcal, 1800);
  const l = await nieuwToestel([]); assert.equal(l.err, ''); assert.ok(l.online.recSeed); assert.ok(l.ex1on);
});
