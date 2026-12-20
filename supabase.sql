create table if not exists public.docs (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  kind text not null,
  id text not null,
  data jsonb,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);
alter table public.docs enable row level security;
create policy "eigen data lezen" on public.docs for select using (auth.uid() = user_id);
create policy "eigen data toevoegen" on public.docs for insert with check (auth.uid() = user_id);
create policy "eigen data wijzigen" on public.docs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "eigen data verwijderen" on public.docs for delete using (auth.uid() = user_id);
create index if not exists docs_user_updated on public.docs (user_id, updated_at);
