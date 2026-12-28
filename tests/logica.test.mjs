/* Snelle controles zonder browser: node --test tests/ */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const lees = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const app = lees('app.js'), sw = lees('sw.js'), html = lees('index.html'), store = lees('store.js');

test('versie in sw.js en app.js is gelijk', () => assert.equal(/VERSIE='mijn-voeding-v(\d+)'/.exec(sw)[1], /const APPV=(\d+);/.exec(app)[1]));
test('alles wat de app zonder internet nodig heeft, bestaat en staat in de lijst', () => {
  const lijst = [.../BESTANDEN=\[(.*?)\]/s.exec(sw)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
  for (const f of lijst) if (f !== './') assert.ok(existsSync(new URL('../' + f, import.meta.url)), f);
  for (const [, f] of html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|woff2|webmanifest|png))"/g)) assert.ok(lijst.includes(f), f + ' ontbreekt in sw.js');
});
test('enkel onze eigen caches worden opgeruimd', () => assert.match(sw, /k\.startsWith\('mijn-voeding-'\)&&k!==VERSIE&&k!==HULP/));
test('gegevens gaan enkel via store.js', () => assert.doesNotMatch(app, /mijnvoeding:data|delete S[.[]/));
test('vastleggen heet overal opslaan', () => assert.doesNotMatch(app, />(En b|B)ewaar[^<]*<\/button>|toast\('[^']*\bbewaard\b/));
test('geen vage knoppen', () => {
  const vaag = /^(Nieuw|Zoek|OK|Voeg toe|Instellen|Foto weg|Alles opnieuw|Op lijst|\+ Dag)$/;
  const fout = [...app.matchAll(/>([^<>']{1,40})<\/button>/g)].map(m => m[1].trim()).filter(t => vaag.test(t));
  assert.deepEqual(fout, []);
});
test('uitleg bij een lege opslag: nooit stil leeg beginnen na de verhuis', () => assert.match(store, /if\(verhuisd\)throw e;/));

/* ideeën (v40) */
const I = new Function(lees('data.js') + lees('ideeen.js') + lees('tips.js') + ';return {CAT,RECIPES,TEMPLATES,kort,TIPS,WAAROM}')();
const SAUS = /saus|dressing|room|pesto|tomblok|passata|tzatziki|hummus|mayo|mosterd|teriyaki|kokos|tartaar|cocktail|ketchup|salsa|balsamico|citroen|yoghurt|currypasta|zoetzuur|kruidenkaas|bouillon|jus|olie|boter|satesaus/;
test('elk idee heeft bestaande producten, stappen en een unieke naam', () => {
  const ids = new Set(I.CAT.map(c => c.id)); assert.ok(I.RECIPES.length >= 100);
  assert.equal(new Set(I.RECIPES.map(r => r.name)).size, I.RECIPES.length);
  for (const r of I.RECIPES) { assert.ok(r.steps.length >= 1, r.name); for (const [id, g] of r.ing) assert.ok(ids.has(id) && g > 0, r.name + ': ' + id); }
  for (const t of I.TEMPLATES) for (const [o] of t.vak) for (const id of o.split(' ')) assert.ok(ids.has(id), t.t + ': ' + id);
});
test('geen droge pasta, rijst of frietjes: er hoort saus of iets smeuïgs bij', () => {
  const droog = I.RECIPES.filter(r => r.ing.some(([id]) => /^(pasta|pastawit|rijst|rijstwit|noedels|frieten|gnocchi)$/.test(id)) && !SAUS.test(r.name.toLowerCase() + ' ' + r.ing.map(x => x[0]).join(' ') + ' ' + r.extra.join(' ') + ' ' + r.steps.join(' ')));
  assert.deepEqual(droog.map(r => r.name), []);
});
test('rassen: elk dier bestaat, unieke namen, tuxedo gratis, elke tekening is geldig', () => {
  const { RAS, dierSVG } = new Function(lees('dieren.js') + ';return {RAS,dierSVG}')(), dieren = ['kat', 'egel', 'eend', 'konijn', 'hond', 'vos', 'cavia', 'schildpad'];
  assert.equal(RAS.tuxedo[2], 0); assert.equal(RAS.shihtzu[0], 'hond'); assert.equal(new Set(Object.values(RAS).map(r => r[1])).size, Object.keys(RAS).length);
  for (const [id, r] of [...Object.entries(RAS), ...dieren.map(d => ['', [d, d, 0, '#c99a6a']])]) for (const ev of [false, true]) {
    assert.ok(dieren.includes(r[0]) && /^#[0-9a-f]{6}$/.test(r[3]), id);
    const t = dierSVG({ pet: r[0], ras: id, ev, fur: r[3], vul: r[3], mix: c => c, clip: () => 'x' }); assert.ok(t.svg.length > 300 && t.kop.r > 5, id); assert.doesNotMatch(t.svg, /NaN|undefined|\[object/, id);
    assert.equal((t.svg.match(/<g/g) || []).length, (t.svg.match(/<\/g>/g) || []).length, id);
  }
});
test('zaadjes worden nooit minder waard dan vroeger', () => {
  const z = new Function('return ' + /const ZA=(\{.*?\});/.exec(app)[1])();
  assert.ok(z.mom >= 2 && z.dag >= 4 && z.eiwit >= 4 && z.water >= 3 && z.reeks <= 3 && z.reeksB >= 10 && z.week >= 25);
  const n = new Function('return ' + /const ZN=(\{.*?\}),ZVAN='2026-12-29'/.exec(app)[1])();
  assert.ok(n.dag >= 2 && n.eiwit >= 2 && n.water >= 1 && n.gf >= 1 && n.reeks <= 5 && n.reeksB >= 5 && n.week >= 10);
});

/* beveiliging (v43) */
test('geen sleutels of wachtwoorden in de code', () => {
  const re = /eyJ[\w-]{20,}\.[\w-]{10,}|sb_(secret|publishable)_[\w-]{10,}|sk-[\w-]{20,}|AIza[\w-]{30,}|gh[pousr]_\w{30,}|github_pat_|-----BEGIN|[a-z0-9]{20}\.supabase\.co/;
  for (const f of ['app.js', 'store.js', 'data.js', 'ideeen.js', 'tips.js', 'gerechten.js', 'dieren.js', 'sw.js', 'index.html', 'README.md', 'supabase.sql']) assert.doesNotMatch(lees(f), re, f);
});
test('de databasecode in de app is dezelfde als supabase.sql', () => {
  assert.equal(/const SQL=`([\s\S]*?)`;/.exec(store)[1].trim(), lees('supabase.sql').trim());
  assert.match(store, /enable row level security/); assert.match(store, /revoke all on public\.docs from public, anon/);
});
test('streng beleid: enkel eigen scripts, geen code in de html', () => {
  assert.match(html, /Content-Security-Policy" content="default-src 'none'; script-src 'self' 'wasm-unsafe-eval';/);
  assert.doesNotMatch(app + html, /\son(click|change|input|error|load|submit)=\\?["']/); assert.doesNotMatch(app + store, /\beval\(|new Function\(|document\.write/);
});
test('tips: unieke id\'s, bestaande producten en uitleg, genoeg voor twee maanden', () => {
  const ids = new Set(I.CAT.map(c => c.id)), SOORT = ['', 'kracht', 'duur', 'plan', 'eiwit', 'vezel', 'water', 'ontbijt', 'weekend', 'lut', 'men'];
  assert.ok(I.TIPS.length >= 60); assert.equal(new Set(I.TIPS.map(t => t[0])).size, I.TIPS.length); assert.equal(new Set(I.TIPS.map(t => t[2])).size, I.TIPS.length);
  for (const [id, w, tekst, uitleg, pids] of I.TIPS) { assert.ok(SOORT.includes(w), id); assert.ok(tekst.length > 30 && tekst.length < 220, id); if (uitleg) assert.ok(I.WAAROM[uitleg], id); (pids || []).forEach(x => assert.ok(ids.has(x), id + ' ' + x)); }
});
test('elke uitleg noemt een bron en hoe stevig het bewijs is', () => {
  for (const [k, w] of Object.entries(I.WAAROM)) { assert.ok(['stevig', 'redelijk', 'beperkt'].includes(w.n), k); assert.match(w.b, /\d{4}|latere/, k); if (w.u) assert.match(w.u, /^https:\/\//, k); }
  for (const [, k] of app.matchAll(/push\(w\('(\w+)'/g)) assert.ok(I.WAAROM[k], k);
});
