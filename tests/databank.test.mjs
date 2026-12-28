/* De SQL-code en het synchroniseren op een echte Postgres. Overgeslagen zonder PGTEST, bv. PGTEST="-h /tmp/pg -p 5432 -U postgres". */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const PG = process.env.PGTEST, skip = PG ? false : 'geen PGTEST', R = fileURLToPath(new URL('../', import.meta.url)), DB = 'mv_test_' + process.pid;
const A = '00000000-0000-0000-0000-00000000000a', B = '00000000-0000-0000-0000-00000000000b';
const psql = (sql, db = DB) => { try { return execFileSync('psql', [...PG.split(' '), '-X', '-q', '-t', '-A', '-v', 'ON_ERROR_STOP=1', '-v', 'VERBOSITY=verbose', '-d', db], { input: sql, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim(); } catch (e) { const m = String(e.stderr); throw Object.assign(new Error(m), { code: (/ERROR:\s+(\w{5}):/.exec(m) || [])[1] }); } };
const als = (uid, sql) => psql(`set role ${uid ? 'authenticated' : 'anon'}; set request.jwt.claim.sub='${uid || ''}'; ${sql}`);
const lit = v => v === null ? 'null' : "'" + String(v).replace(/'/g, "''") + "'";
const upsert = (uid, rows) => als(uid, 'insert into public.docs(user_id,kind,id,data,deleted,updated_at) values ' + rows.map(r => `(${lit(r.user_id)},${lit(r.kind)},${lit(r.id)},${r.data == null ? 'null' : lit(JSON.stringify(r.data))},${!!r.deleted},${lit(r.updated_at)})`).join(',') + ' on conflict(user_id,kind,id) do update set data=excluded.data,deleted=excluded.deleted,updated_at=excluded.updated_at;');
const haal = (uid, na, n) => JSON.parse(als(uid, `select coalesce(json_agg(x order by seq),'[]') from (select kind,id,data,deleted,updated_at,seq from public.docs where user_id='${uid}' and seq>${+na} order by seq limit ${+n}) x;`));
const doc = (o = {}) => ({ user_id: A, kind: 'days', id: '2026-01-01', data: { items: [] }, updated_at: '2026-01-01T10:00:00Z', ...o });
const weigert = (f, code) => assert.throws(f, e => e.code === code, code);
let srv, basis, b;
before(async () => { if (!PG) return;
  psql(`create database ${DB}`, 'postgres'); psql("do $$ begin create role anon; exception when duplicate_object then null; end $$; do $$ begin create role authenticated; exception when duplicate_object then null; end $$;");
  psql(`create schema auth; create table auth.users(id uuid primary key); create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$; grant usage on schema auth,public to anon,authenticated; alter default privileges in schema public grant all on tables to anon,authenticated; insert into auth.users values('${A}'),('${B}');`);
  const sql = readFileSync(R + 'supabase.sql', 'utf8'); assert.match(psql(sql), /Klaar\./); assert.match(psql(sql), /Klaar\./, 'opnieuw uitvoeren mag');
  let pw = null; try { pw = createRequire(import.meta.url)('playwright'); } catch { } if (!pw) return;
  const TYPE = { js: 'text/javascript', css: 'text/css', html: 'text/html' }; srv = createServer((q, a) => { const f = q.url.split('?')[0].slice(1) || 'index.html'; if (f.includes('..') || !existsSync(R + f) || !statSync(R + f).isFile()) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); a.end(readFileSync(R + f)); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); basis = `http://localhost:${srv.address().port}/`; b = await pw.chromium.launch(); });
after(async () => { if (b) await b.close(); if (srv) { srv.closeAllConnections(); srv.close(); } if (PG) psql(`drop database if exists ${DB}`, 'postgres'); });

test('afscherming: niemand ziet of wijzigt rijen van een ander', { skip }, () => {
  upsert(A, [doc()]); assert.equal(als(B, 'select count(*) from public.docs;'), '0'); assert.equal(als(A, 'select count(*) from public.docs;'), '1');
  weigert(() => upsert(B, [doc()]), '42501'); als(B, "update public.docs set data='{}';"); assert.equal(als(A, "select data->>'items' from public.docs;"), '[]');
  weigert(() => als(A, `update public.docs set user_id='${B}';`), '42501'); for (const s of ['select * from public.docs;', "insert into public.docs(user_id,kind,id) values('" + A + "','days','x');"]) weigert(() => als('', s), '42501');
  weigert(() => als(A, 'delete from public.docs;'), '42501'); weigert(() => als(A, 'truncate public.docs;'), '42501'); weigert(() => als(A, 'alter table public.docs disable trigger docs_bewaak;'), '42501');
});
test('een te ruime oude regel verdwijnt bij opnieuw uitvoeren', { skip }, () => {
  psql("create policy lek on public.docs for select to public using (true); grant select on public.docs to anon;"); assert.match(psql(readFileSync(R + 'supabase.sql', 'utf8')), /Klaar\./); assert.equal(als(B, 'select count(*) from public.docs;'), '0'); weigert(() => als('', 'select * from public.docs;'), '42501');
});
test('de nieuwste wint, en een late oude wijziging krijgt toch een nieuw volgnummer', { skip }, () => {
  upsert(A, [doc({ data: { v: 11 }, updated_at: '2026-01-01T11:00:00Z' })]); const na = haal(A, 0, 9).at(-1).seq; upsert(A, [doc({ data: { v: 10 }, updated_at: '2026-01-01T10:30:00Z' })]);
  assert.equal(haal(A, 0, 9).at(-1).data.v, 11); assert.deepEqual(haal(A, na, 9), []); upsert(A, [doc({ id: '2026-01-02', updated_at: '2020-01-01T00:00:00Z' })]); assert.equal(haal(A, na, 9)[0].id, '2026-01-02');
  weigert(() => upsert(A, [doc({ kind: 'hack' })]), '23514'); weigert(() => upsert(A, [doc({ id: 'groot', data: { x: 'a'.repeat(1000001) } })]), '23514');
});
test('twee toestellen: offline wijzigingen komen overal aan, niets ouds overschrijft', { skip }, async t => {
  if (!b) return t.skip('Playwright ontbreekt'); psql('truncate public.docs;');
  const toestel = async () => { const c = await b.newContext({ serviceWorkers: 'block' }); await c.route(u => u.hostname !== 'localhost', r => r.abort()); const p = await c.newPage(); await p.goto(basis); await p.waitForFunction(() => geladen);
    const vang = f => (...a) => { try { return { data: f(...a) }; } catch (e) { return { error: { code: e.code, message: e.message } }; } }; await p.exposeFunction('pgHaal', vang(haal)); await p.exposeFunction('pgZet', vang(upsert));
    await p.evaluate(u => { localStorage.setItem('mijnvoeding:sync', '{}'); Sync.cfg = { url: 'https://x.supabase.co', key: 'k', seq: null }; Sync.allesInRij(); Sync.sb = { from: () => { let na = 0; const q = { select: () => q, eq: () => q, gt: (_, x) => { na = x; return q; }, order: () => q, limit: n => pgHaal(u, na, Math.min(n, 7)), upsert: r => pgZet(u, r) }; return q; } }; Sync.soon = () => { }; Sync.user = { id: u }; }, A);
    return { zet: (k, v) => p.evaluate(([k, v]) => { put('meals', k, { name: v, items: [] }); }, [k, v]), weg: k => p.evaluate(k => { del('meals', k); }, k), sync: async () => { await p.evaluate(() => Sync.now()); return p.evaluate(() => Sync.err); }, lees: () => p.evaluate(() => Object.fromEntries(Object.entries(S.meals).map(([k, v]) => [k, v.name]).sort())), p, c }; };
  const [x, y] = await Promise.all([toestel(), toestel()]); assert.equal(await x.sync(), ''); assert.equal(await y.sync(), '');
  await x.zet('laat', 'van x'); await x.p.waitForTimeout(20); await y.zet('vroeg', 'van y'); await y.zet('laat', 'nieuwer van y'); await y.sync(); await x.sync(); await y.sync();
  assert.deepEqual(await x.lees(), { laat: 'nieuwer van y', vroeg: 'van y' }); assert.deepEqual(await y.lees(), await x.lees());
  /* x wijzigt offline, y synchroniseert later iets anders, dan pas komt x online: y moet het nog krijgen */
  await x.zet('offline', 'van x'); await x.p.waitForTimeout(20); await y.zet('tussen', 'van y'); await y.sync(); await x.sync(); await y.sync(); assert.equal((await y.lees()).offline, 'van x'); await x.weg('vroeg'); await x.sync(); await y.sync(); assert.equal('vroeg' in await y.lees(), false);
  /* iets dat te groot is, houdt de rest niet tegen */
  await x.p.evaluate(() => { put('meals', 'reus', { name: 'a'.repeat(1000100), items: [] }); put('meals', 'klein', { name: 'ok', items: [] }); }); assert.match(await x.sync(), /1 onderdeel is te groot/); await y.sync(); assert.equal((await y.lees()).klein, 'ok'); assert.deepEqual(await x.p.evaluate(() => queue), [['meals', 'reus']]);
  /* databank met de vorige code: duidelijke melding, wachtrij blijft */
  psql('alter table public.docs rename column seq to seq_oud;'); await y.zet('wacht', 'w'); assert.match(await y.sync(), /SQL-code/); assert.equal((await y.p.evaluate(() => queue)).length, 1); await x.c.close(); await y.c.close();
});
