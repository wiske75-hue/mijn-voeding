-- Mijn voeding: opslag voor synchronisatie. Je mag deze code gerust opnieuw uitvoeren; je gegevens blijven staan.
create table if not exists public.docs (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null,
  id text not null,
  data jsonb,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);
create index if not exists docs_user_updated on public.docs (user_id, updated_at);

-- Slot op de tabel: zonder regel hieronder kan niemand iets lezen of wijzigen.
alter table public.docs enable row level security;
alter table public.docs force row level security;

-- Oude regels weg, zodat er geen te ruime regel kan achterblijven.
do $$ declare r record; begin
  for r in select policyname from pg_policies where schemaname = 'public' and tablename = 'docs' loop
    execute format('drop policy %I on public.docs', r.policyname);
  end loop;
end $$;

-- Wie niet ingelogd is, mag niets. Wie ingelogd is, enkel lezen, toevoegen, wijzigen en verwijderen.
revoke all on public.docs from public, anon, authenticated;
grant select, insert, update, delete on public.docs to authenticated;

-- Je ziet en wijzigt enkel je eigen rijen.
create policy "eigen data lezen" on public.docs for select to authenticated using ((select auth.uid()) = user_id);
create policy "eigen data toevoegen" on public.docs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "eigen data wijzigen" on public.docs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "eigen data verwijderen" on public.docs for delete to authenticated using ((select auth.uid()) = user_id);

-- Enkel wat de app kent, en niets dat onredelijk groot is.
alter table public.docs drop constraint if exists docs_geldig;
alter table public.docs add constraint docs_geldig check (
  kind in ('days','products','meals','fridge','settings','shop','body','reviews','cycle','recipes')
  and length(id) between 1 and 200
  and (data is null or (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 1000000))
) not valid;
