-- VaultNote stores one encrypted snapshot per authenticated user.
-- The database never needs access to plaintext note/task content.
create table if not exists public.vault_snapshots (
  user_id uuid primary key references auth.users(id) on delete cascade,
  salt text not null,
  iv text not null,
  ciphertext text not null,
  schema_version integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.vault_snapshots enable row level security;

drop policy if exists "Users can read their own encrypted vault" on public.vault_snapshots;
create policy "Users can read their own encrypted vault"
  on public.vault_snapshots for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can create their own encrypted vault" on public.vault_snapshots;
create policy "Users can create their own encrypted vault"
  on public.vault_snapshots for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own encrypted vault" on public.vault_snapshots;
create policy "Users can update their own encrypted vault"
  on public.vault_snapshots for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- No public or anonymous access is granted. Do not add a service-role key to the client.
