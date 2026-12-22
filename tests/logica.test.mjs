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
