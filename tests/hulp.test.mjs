/* Typen in gewone woorden, tijdslimiet van 6 seconden, gescande producten en de tegels bij Ideeën (v60). In een echte browser. */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
let pw = null; try { pw = createRequire(import.meta.url)('playwright'); } catch { }
const skip = pw ? false : 'Playwright ontbreekt', R = fileURLToPath(new URL('../', import.meta.url));
const TYPE = { js: 'text/javascript', css: 'text/css', html: 'text/html' };
let srv, basis, b;
before(async () => {
  if (!pw) return;
  srv = createServer((q, a) => { const f = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; if (f.includes('..') || !existsSync(R + f) || !statSync(R + f).isFile()) { a.writeHead(404); return a.end(); }
    let d = readFileSync(R + f); if (f === 'app.js') d = d.toString().replace(/^\{$/m, '').replace(/\}\s*$/, ''); a.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); a.end(d); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); basis = `http://localhost:${srv.address().port}/`; b = await pw.chromium.launch();
});
after(async () => { if (b) await b.close(); if (srv) { srv.closeAllConnections(); srv.close(); } });
/* net: wat een dienst antwoordt. 'hang' = nooit een antwoord */
const open = async (net = {}) => { const c = await b.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await c.route(u => u.hostname !== 'localhost', r => { const u = r.request().url(), k = Object.keys(net).find(x => u.includes(x)); if (!k) return r.abort(); (net.gevraagd ||= []).push(u); if (net[k] === 'hang') return; return r.fulfill({ headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, ...net[k] }); });
  const p = await c.newPage(); p.fouten = []; p.on('pageerror', e => p.fouten.push(e.message)); await p.goto(basis); await p.waitForFunction(() => geladen); return p; };
const klaar = async p => { assert.deepEqual(p.fouten, []); await p.context().close(); };
const OFF = (o = {}) => ({ json: { status: 1, product: { product_name_nl: 'Testkoek', brands: 'Merk', nutriments: { 'energy-kcal_100g': 400, proteins_100g: 5, carbohydrates_100g: 60, fat_100g: 15 }, ...o } } });

test('typen: een hele maaltijd in één zin wordt losse items', { skip }, async () => {
  const p = await open(), P = z => p.evaluate(z => { const r = parseNL(z); return r && { i: r.ok.map(x => [x.p.id, Math.round(x.g)]), m: r.miss, w: r.water }; }, z), is = async (z, i, m = [], w = 0) => assert.deepEqual(await P(z), { i, m, w }, z);
  await is('2 boterhammen met jonge kaas, 1 appel en een koffie met melk', [['brood', 70], ['kaas', 40], ['appel', 150], ['koffie', 150], ['melk', 30]]);
  await is('2 boterhammen jonge kaas een appel', [['brood', 70], ['kaas', 40], ['appel', 150]]);
  await is('twee boterhammen met choco en een glas melk', [['brood', 70], ['chocop', 30], ['melk', 200]]);
  await is('pistolet met américain', [['pistolet', 60], ['americain', 30]]);
  await is('smos kaas en hesp', [['stokbrood', 125], ['sla', 30], ['tomaat', 90], ['mayo', 15], ['kaas', 60], ['ham', 60]]);
  await is('sla tomaat en komkommer', [['sla', 50], ['tomaat', 100], ['komkommer', 150]]);
  await is('1,5 l water en ½ avocado', [['avocado', 70]], [], 1500);
  await is('200 g kipfilet 100 g rijst', [['kip', 200], ['rijstwit', 100]]); await is('2 kipfilets van 150 g', [['kip', 300]]);
  await is('koffie zonder suiker en 1 koekje', [['koffie', 150], ['speculoos', 8]]);
  await is('omelet met 3 eieren', [['ei', 165]]); await is('soep met flubberdeflub', [['soep', 250]], ['flubberdeflub']);
  assert.equal(await P('jonge kaas'), null); assert.equal(await P('peper en zout'), null); assert.equal((await P('99999999999 appels')), null);
  /* eigen producten met "en" of "met" in de naam blijven heel, en een eigen product dat je vaker neemt gaat voor */
  await p.evaluate(() => { const f = (name, o) => ({ name, kcal: 100, p: 1, c: 1, f: 1, vz: 1, por: [{ n: '1 portie', g: 90 }], cat: 'overig', ...o }); put('products', 'u1', f('Muesli met noten en rozijnen')); put('products', 'u2', f('Choco van Merkje')); setDay(today(), [entryP(prod('u2'), 20, 'g', 20, 'o')]); });
  await is('muesli met noten en rozijnen, 1 appel', [['u1', 90], ['appel', 150]]); assert.deepEqual((await P('boterham met choco')).i, [['brood', 35], ['u2', 15]]);
  assert.deepEqual(await p.evaluate(() => NLW.map(x => x[1]).concat(Object.keys(BELEG), Object.keys(INKOFFIE), [...OPBROOD]).filter(id => !prod(id))), []);
  await klaar(p);
});
test('typen: één tik zet alles erop, en wat onbekend is staat klaar om te zoeken', { skip }, async () => {
  const p = await open(); await p.evaluate(() => { setDay(today(), []); openAdd('o'); }); await p.fill('#q', '2 boterhammen met kaas, een glas water en flubberdeflub'); await p.click('[data-nladd]');
  assert.deepEqual(await p.evaluate(() => [dayItems(today()).map(i => i.pid), wSum(today())]), [['brood', 'kaas'], 200]); assert.equal(await p.inputValue('#q'), 'flubberdeflub');
  await p.fill('#q', '<img src=x onerror=alert(1)> en 1 appel'); assert.equal(await p.locator('#parse img').count(), 0); await klaar(p);
});
test('barcode: bewaard, je verbetering blijft, en de volgende keer zonder internet', { skip }, async () => {
  const net = { 'world.openfoodfacts.org': OFF() }, p = await open(net); await p.evaluate(() => lookCode('0123456789012', id => openAmount(id))); await p.waitForSelector('#offfix');
  assert.equal(await p.evaluate(() => S.products.off0123456789012.kcal), 400);
  await p.click('#offfix'); await p.fill('#v_kcal', '380'); await p.click('#ok'); await p.waitForFunction(() => !dlg.open);
  await p.context().setOffline(true); await p.evaluate(() => lookCode('123456789012', id => openAmount(id))); await p.waitForSelector('#ak'); assert.equal(await p.locator('#offfix').count(), 0);
  assert.deepEqual(await p.evaluate(() => [vindCode('123456789012').kcal, Object.keys(S.products).filter(k => k.startsWith('off')).length]), [380, 1]); assert.equal(net.gevraagd.length, 1);
  /* via online zoeken komt dezelfde code nooit over je eigen waarden heen */
  assert.equal(await p.evaluate(() => { const id = saveOff({ name: 'Ander', code: '0123456789012', kcal: 1, por: [{ n: 'x', g: 1 }] }); return prod(id).kcal; }), 380); await klaar(p);
});
test('barcode: geen antwoord na 6 seconden of geen internet → meteen zelf invullen', { skip }, async () => {
  const p = await open({ 'world.openfoodfacts.org': 'hang' }); const t = Date.now(); await p.evaluate(() => { lookCode('5410000000017', id => openAmount(id)); }); await p.waitForSelector('#pweer', { timeout: 9000 });
  const ms = Date.now() - t; assert.ok(ms > 5500 && ms < 7000, ms + ' ms'); assert.equal(await p.inputValue('#pcode'), '5410000000017'); assert.match(await p.textContent('#sh'), /antwoordt nu niet/);
  /* niet willen wachten, en venster dicht: er springt later niets open */
  await p.click('#pweer'); await p.click('#offzelf'); assert.equal(await p.inputValue('#pcode'), '5410000000017');
  await p.context().setOffline(true); await p.evaluate(() => lookCode('5410000000024', id => openAmount(id))); assert.match(await p.textContent('#sh'), /geen internet/); await klaar(p);
});
test('barcode: product zonder waarden krijgt zijn naam al mee, sluiten stopt het zoeken', { skip }, async () => {
  const p = await open({ 5410000000031: OFF({ nutriments: {} }), 5410000000048: 'hang' }); await p.evaluate(() => { lookCode('5410000000031', id => openAmount(id)); }); await p.waitForSelector('#pn'); assert.equal(await p.inputValue('#pn'), 'Testkoek');
  await p.evaluate(() => { lookCode('5410000000048', id => openAmount(id)); closeSheet(); }); await p.waitForTimeout(6400); assert.equal(await p.evaluate(() => dlg.open), false); await klaar(p);
});
test('online zoeken: na 6 seconden een uitweg', { skip }, async () => {
  const p = await open({ 'be.openfoodfacts.org': 'hang' }); await p.evaluate(() => openAdd('o')); await p.fill('#q', 'zeldzaam ding'); await p.click('#online'); await p.click('#offzelf', { timeout: 7500 }); assert.equal(await p.inputValue('#pn'), 'zeldzaam ding'); await klaar(p);
});
const LANG = '<html><body><h1>Tomatensoep</h1><h2>Ingrediënten</h2><ul><li>500 g tomaten</li><li>1 ui</li></ul><h2>Bereiding</h2><p>Snijd de tomaten en de ui in stukken.</p><p>Kook alles 20 minuten en mix de soep.</p></body></html>' + ' '.repeat(400);
test('recept via link: hooguit 6 seconden, dan het tekstveld met de link bewaard; tekst plakken werkt meteen', { skip }, async () => {
  for (const url of ['https://www.voorbeeld.be/tomatensoep-van-oma', 'https://www.tiktok.com/@a/video/1']) {
    const p = await open({ 'r.jina.ai': 'hang', 'voorbeeld.be': 'hang' }); await p.evaluate(() => openRecipeForm()); await p.fill('#rimp', url); const t = Date.now(); await p.click('#rimpgo'); await p.waitForSelector('.mis', { timeout: 9000 });
    const ms = Date.now() - t; assert.ok(ms > 5500 && ms < 7200, ms + ' ms'); assert.equal(await p.inputValue('#rur'), url); assert.equal(await p.evaluate(() => document.activeElement.id), 'rimp'); assert.equal(await p.locator('.skelrec').count(), 0);
    await p.fill('#rimp', 'Tomatensoep\nIngrediënten\n500 g tomaten\n1 ui\nBereiding\nKook alles 20 minuten.'); await p.click('#rimpgo'); await p.waitForFunction(() => recDraft.ingT.includes('tomaten')); assert.equal(await p.inputValue('#rur'), url); assert.equal(await p.locator('.mis').count(), 0); await klaar(p); }
});
test('recept via link: blijven proberen blokkeert niets en overschrijft nooit wat je zelf invulde', { skip }, async () => {
  for (const zelf of [false, true]) {
    const net = { 'r.jina.ai': { status: 503, body: '' } }, p = await open(net); await p.evaluate(() => openRecipeForm()); await p.fill('#rimp', 'https://www.voorbeeld.be/soep'); await p.click('#rimpgo'); await p.waitForSelector('.mis');
    net['r.jina.ai'] = { body: LANG, contentType: 'text/html' }; if (zelf) await p.fill('#ring', '1 eigen wortel'); await p.click('#rimpweer');
    if (zelf) { await p.waitForFunction(() => !document.querySelector('#rimpweer').disabled); assert.equal(await p.inputValue('#ring'), '1 eigen wortel'); }
    else { await p.waitForFunction(() => recDraft.ingT.includes('500 g tomaten')); assert.equal(await p.locator('.mis').count(), 0); } await klaar(p); }
});
test('recept in het Engels: vertaaldienst traag → recept staat er toch, met een knop om opnieuw te vertalen', { skip }, async () => {
  const EN = '<html><body><h1>Tomato soup</h1><h2>Ingredients</h2><ul><li>500 g tomatoes</li><li>1 large onion, chopped</li><li>2 cups of water</li></ul><h2>Instructions</h2><p>Add the onion and the tomatoes to the pan and cook for 20 minutes.</p><p>Stir in the salt and pepper, then serve with the bread.</p></body></html>' + ' '.repeat(400);
  const p = await open({ 'r.jina.ai': { body: EN, contentType: 'text/html' }, mymemory: 'hang' }); await p.evaluate(() => openRecipeForm()); await p.fill('#rimp', 'https://www.voorbeeld.com/soup'); await p.click('#rimpgo'); await p.waitForSelector('#rtrgo', { timeout: 9000 }); assert.match(await p.inputValue('#ring'), /tomatoes/); await klaar(p);
});
test('ideeën: vier tegels, weekmenu ook bij Week, quiz enkel zolang ze niet is ingevuld', { skip }, async () => {
  const p = await open(); await p.evaluate(() => { saveSet({ quiz: null }); st.tab = 'ideeen'; st.iseg = 'ideeen'; render(); });
  assert.deepEqual(await p.$$eval('.ptiles [data-pick]', L => L.map(x => x.querySelector('b').textContent)), ['Wat eten we?', 'Verras me', 'Maak mijn dag af', 'Weekmenu']); assert.equal(await p.locator('#view [data-quiz]').count(), 1);
  await p.click('[data-pick="swipe"]'); assert.ok(await p.locator('.pstack .pk').count()); await p.evaluate(() => closeSheet()); await p.click('[data-pick="finish"]'); assert.match(await p.textContent('#sh h3'), /Maak mijn dag af/); await p.evaluate(() => closeSheet());
  await p.click('[data-pick="slot"]'); assert.equal(await p.locator('.slp').count(), 3); await p.evaluate(() => closeSheet()); await p.click('.ptiles [data-pick="week"]'); assert.equal(await p.locator('.wkr').count(), 7); await p.evaluate(() => closeSheet());
  await p.click('[data-want="snack"]'); assert.equal(await p.evaluate(() => st.want), 'snack'); await p.click('[data-want="snack"]'); assert.equal(await p.evaluate(() => st.want), null);
  await p.click('#view [data-quiz]'); for (let i = 0; i < 15 && await p.locator('.qz').count(); i++) { const n = await p.locator('#qn').count(); await p.locator('.qz button').first().click(); if (n) await p.click('#qn'); }
  await p.evaluate(() => closeSheet()); await p.waitForFunction(() => !document.querySelector('#view [data-quiz]')); await p.reload(); await p.waitForFunction(() => geladen); await p.evaluate(() => { st.tab = 'ideeen'; st.iseg = 'ideeen'; render(); }); assert.equal(await p.locator('#view [data-quiz]').count(), 0);
  await p.evaluate(() => { st.tab = 'meer'; st.mseg = 'instellingen'; render(); }); await p.click('#view [data-quiz]'); await p.click('#qagain'); assert.equal(await p.locator('.qz').count(), 1);
  await p.evaluate(() => { closeSheet(); st.tab = 'week'; render(); }); await p.click('#view [data-pick="week"]'); assert.equal(await p.locator('.wkr').count(), 7); await klaar(p);
});
/* gerechten.js houdt zijn namen binnen een eigen functie en telt dus niet mee */
test('geen dubbele namen tussen de bestanden: anders overschrijft het ene stuk code het andere', () => {
  const N = {}; for (const f of ['data', 'ideeen', 'tips', 'store', 'dieren', 'app']) for (const m of readFileSync(R + f + '.js', 'utf8').matchAll(/^(?:async )?(?:function|const|let|var) ([\w$]+)/gm)) (N[m[1]] ||= new Set()).add(f);
  assert.deepEqual(Object.entries(N).filter(([, s]) => s.size > 1).map(([n, s]) => n + ': ' + [...s]), []);
});
test('gewicht: start is de allereerste meting, tempo en weken uit alle weekgemiddelden', { skip }, async () => {
  const p = await open(), zet = (L, o = {}) => p.evaluate(([L, o]) => { Object.keys(S.body).forEach(d => del('body', d)); const M = monday(today()); L.forEach(([w, d, v]) => put('body', addD(M, -7 * w + d), { w: v })); saveSet({ doel: 'recomp', streef: 74, ...o }); st.tab = 'voortgang'; st.pv = 'lichaam'; st.pm = 'w'; render(); return [document.querySelector('.goalbar .lbl').textContent, document.querySelector('.hero').textContent, gewLijn() && Math.round(gewLijn().kg * 1000) / 1000]; }, [L, o]);
  await p.clock.setFixedTime(new Date('2026-12-30T12:00:00'));
  let r = await zet([[1, 1, 80.3], [1, 3, 79.8], [1, 5, 79.3], [0, 0, 79.6], [0, 1, 79.6], [0, 2, 79.6]]);
  assert.match(r[0], /Start 80,3 kgNu 79,8 kgDoel 74 kg/); assert.equal(r[2], -.2); assert.match(r[1], /−0,5 kgsinds 22 dec/); assert.match(r[1], /verliest gemiddeld 0,2 kg per week, berekend uit al je 2 weekgemiddelden\. Zo ben je er over ongeveer 29 weken, rond .* 2027/);
  /* vijf weken: alle weken tellen, ook die langer geleden dan vier weken */
  r = await zet([8, 7, 6, 5, 4, 3, 2, 1].flatMap(w => [0, 2, 4].map(d => [w, d, 78 + w * .4]))); assert.equal(r[2], -.4); assert.match(r[1], /al je 8 weekgemiddelden/); assert.doesNotMatch(r[1], /vroege schatting/);
  r = await zet([[2, 1, 79], [1, 1, 79.5]]); assert.match(r[1], /weg van je doel\. Daarmee kan ik nog geen aantal weken geven/);
  r = await zet([[2, 1, 79], [1, 1, 79]]); assert.match(r[1], /ongeveer gelijk/);
  r = await zet([[0, 1, 79]]); assert.match(r[1], /geplande tempo.*tweede week/); assert.equal(r[2], null);
  r = await zet([[2, 1, 70], [1, 1, 70.5]], { doel: 'aankomen' }); assert.match(r[1], /komt gemiddeld 0,5 kg per week bij/); await klaar(p);
});
test('startgewicht aanpassen: vroegere meting erbij, voorstel uit doelen, ongedaan maken', { skip }, async () => {
  const p = await open(); await p.setViewportSize({ width: 320, height: 740 }); await p.clock.setFixedTime(new Date('2026-12-30T12:00:00'));
  await p.evaluate(() => { Object.keys(S.body).forEach(d => del('body', d)); put('body', '2026-12-22', { w: 79.8, taille: 80 }); put('body', '2026-12-28', { w: 79.6 }); saveSet({ doel: 'recomp', streef: 74, w: 80.6 }); st.tab = 'voortgang'; st.pv = 'lichaam'; st.pm = 'w'; render(); });
  const lbl = () => p.locator('.goalbar .lbl').textContent(); await p.waitForTimeout(80); assert.match(await lbl(), /Start 79,8/);
  assert.ok((await p.locator('[data-startw]').boundingBox()).height >= 44);
  await p.click('[data-startw]'); await p.click('#swh'); await p.click('#ok'); await p.waitForTimeout(80); assert.match(await lbl(), /Start 80,6/);
  assert.deepEqual(await p.evaluate(() => S.body['2026-12-21']), { w: 80.6 }); await p.click('#toast button'); await p.waitForTimeout(80); assert.match(await lbl(), /Start 79,8/);
  await p.click('[data-startw]'); await p.fill('#sw', '80,2'); await p.fill('#sd', '2026-12-25'); await p.click('#ok'); assert.equal(await p.evaluate(() => S.body['2026-12-25']), undefined);
  await p.fill('#sd', '2026-12-22'); await p.click('#ok'); await p.waitForTimeout(80); assert.match(await lbl(), /Start 80,2/); assert.equal(await p.evaluate(() => S.body['2026-12-22'].taille), 80); await klaar(p);
});
