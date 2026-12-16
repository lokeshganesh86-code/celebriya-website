-- Apply this migration to an existing Celebriya v4.5 Supabase project.
-- All 24 reveal experiences are now free. Row ownership and admin protection remain.
drop policy if exists "greetings owner insert" on public.greetings;
drop policy if exists "greetings owner update" on public.greetings;
revoke all on function public.get_my_wishverse_plan() from public, anon, authenticated;
drop function if exists public.is_wishverse_pro();

create policy "greetings owner insert" on public.greetings
for insert to authenticated
with check (owner_id = auth.uid());

create policy "greetings owner update" on public.greetings
for update to authenticated
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

-- The wishverse_subscriptions table is retained with RLS and no client write grants.
-- No payment provider, checkout endpoint or payment activation is enabled.
