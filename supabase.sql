-- Mijn voeding: opslag voor synchronisatie.
-- Plak alles in Supabase bij SQL Editor en klik op Run. Opnieuw uitvoeren mag altijd: je gegevens blijven staan.

-- 1. De tabel: elk onderdeel van de app is één rij van één gebruiker.
create table if not exists public.docs (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null,
  id text not null,
  data jsonb,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);

-- 2. Volgnummer van de server. Zo mist een toestel nooit iets, ook niet als een ander toestel lang offline was.
create sequence if not exists public.docs_seq as bigint;
alter table public.docs add column if not exists seq bigint not null default nextval('public.docs_seq');
alter table public.docs alter column seq drop default;
create unique index if not exists docs_user_seq on public.docs (user_id, seq);
drop index if exists public.docs_user_updated;

-- 3. De nieuwste wijziging wint: een oudere versie overschrijft nooit een nieuwere.
create or replace function public.docs_bewaak() returns trigger language plpgsql set search_path = '' as $$
begin
  -- Eén toestel tegelijk per gebruiker, zodat volgnummers altijd in de juiste volgorde zichtbaar worden.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.user_id::text, 0));
  if tg_op = 'UPDATE' and new.updated_at < old.updated_at then
    return null;
  end if;
  new.seq := pg_catalog.nextval('public.docs_seq');
  return new;
end $$;
revoke all on function public.docs_bewaak() from public, anon, authenticated;
drop trigger if exists docs_bewaak on public.docs;
create trigger docs_bewaak before insert or update on public.docs for each row execute function public.docs_bewaak();

-- 4. Slot op de tabel (Row Level Security): zonder regel hieronder kan niemand iets lezen of wijzigen.
alter table public.docs enable row level security;
alter table public.docs force row level security;

-- Oude regels weg, zodat er geen te ruime regel kan achterblijven.
do $$ declare r record; begin
  for r in select policyname from pg_policies where schemaname = 'public' and tablename = 'docs' loop
    execute format('drop policy %I on public.docs', r.policyname);
  end loop;
end $$;

-- Wie niet ingelogd is, mag niets. Wie ingelogd is: lezen, toevoegen en wijzigen. Echt verwijderen doet de app nooit.
revoke all on public.docs from public, anon, authenticated;
revoke all on sequence public.docs_seq from public, anon, authenticated;
grant select, insert, update on public.docs to authenticated;
grant usage on sequence public.docs_seq to authenticated;

-- Je ziet en wijzigt enkel je eigen rijen.
create policy "eigen data lezen" on public.docs for select to authenticated using ((select auth.uid()) = user_id);
create policy "eigen data toevoegen" on public.docs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "eigen data wijzigen" on public.docs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- 5. Enkel wat de app kent, en niets dat onredelijk groot is.
alter table public.docs drop constraint if exists docs_geldig;
alter table public.docs add constraint docs_geldig check (
  kind in ('days','products','meals','fridge','settings','shop','body','reviews','cycle','recipes')
  and length(id) between 1 and 200
  and (data is null or (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 1000000))
) not valid;

-- 6. Controle: hieronder verschijnt of alles goed staat.
select case when c.relrowsecurity and c.relforcerowsecurity
    and (select count(*) from pg_policies where schemaname = 'public' and tablename = 'docs') = 3
    and not has_table_privilege('anon', 'public.docs', 'select, insert, update, delete')
    and exists (select 1 from pg_trigger where tgrelid = c.oid and tgname = 'docs_bewaak' and tgenabled <> 'D')
  then 'Klaar. Alles staat goed en je gegevens zijn afgeschermd.'
  else 'Er ging iets mis. Voer de code nog eens helemaal uit.' end as resultaat
from pg_class c where c.oid = 'public.docs'::regclass;
