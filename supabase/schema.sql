-- Celebriya Cloud schema (Supabase PostgreSQL)
-- Run this once in Supabase SQL Editor. Keep Row Level Security enabled.

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Celebriya user',
  role text not null default 'user',
  created_at timestamptz not null default now(),
  constraint user_profiles_role_check check (role in ('user','admin','owner'))
);

-- Safe migration for projects created by an earlier WishVerse version.
alter table public.user_profiles drop constraint if exists user_profiles_role_check;
alter table public.user_profiles add constraint user_profiles_role_check check (role in ('user','admin','owner'));

create table if not exists public.admin_access_requests (
  id uuid primary key default extensions.gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reason text not null check (char_length(btrim(reason)) between 10 and 500),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null
);
create index if not exists admin_access_requests_status_created_idx on public.admin_access_requests(status, created_at desc);
create unique index if not exists admin_access_requests_one_pending_per_user on public.admin_access_requests(user_id) where status = 'pending';

create or replace function public.handle_new_wishverse_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.user_profiles (id, display_name, role)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'display_name',''), nullif(split_part(coalesce(new.email,''),'@',1),''), 'Celebriya user'),
    'user'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_wishverse_auth_user_created on auth.users;
create trigger on_wishverse_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_wishverse_user();
revoke all on function public.handle_new_wishverse_user() from public, anon, authenticated;

create table if not exists public.greetings (
  id text primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  payload jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists greetings_owner_updated_idx on public.greetings(owner_id, updated_at desc);

create table if not exists public.site_settings (
  id text primary key check (id = 'global'),
  settings jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);


create table if not exists public.greeting_templates (
  id text primary key,
  title text not null,
  category text not null,
  emoji text not null default '✨',
  description text not null default '',
  glow text not null default '#9b87ff',
  message text not null,
  headline text not null,
  experience text not null default 'gift' check (experience in ('gift','birthday','envelope','cinematic','starlight','confetti','fireworks','hearts','solar-eclipse','wish-catcher','aurora-paint','planet-dive','cassette-deck','heart-lock','pop-up-book','quill-letter','balloon-bouquet','domino-run','cupid-shot','prism-rainbow','red-string','message-bottle','sparkler-draw','lantern-bridge')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- v3.6 migration: expand the experience catalog for all interactive reveal scenes.
-- Safe to re-run; existing rows use values that remain in this allowlist.
alter table public.greeting_templates drop constraint if exists greeting_templates_experience_check;
alter table public.greeting_templates add constraint greeting_templates_experience_check
  check (experience in ('gift','birthday','envelope','cinematic','starlight','confetti','fireworks','hearts','solar-eclipse','wish-catcher','aurora-paint','planet-dive','cassette-deck','heart-lock','pop-up-book','quill-letter','balloon-bouquet','domino-run','cupid-shot','prism-rainbow','red-string','message-bottle','sparkler-draw','lantern-bridge'));

create table if not exists public.theme_catalog (
  id text primary key,
  name text not null,
  description text not null default '',
  config jsonb not null,
  is_special boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.theme_codes (
  id uuid primary key default extensions.gen_random_uuid(),
  code_hash text not null unique,
  theme_id text not null references public.theme_catalog(id),
  max_redemptions integer not null default 1 check (max_redemptions between 1 and 500),
  redemption_count integer not null default 0 check (redemption_count >= 0),
  expires_at timestamptz,
  is_active boolean not null default true,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.theme_redemptions (
  id uuid primary key default extensions.gen_random_uuid(),
  code_id uuid not null references public.theme_codes(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  theme_id text not null references public.theme_catalog(id),
  redeemed_at timestamptz not null default now(),
  unique (code_id, user_id)
);

-- Public share records use opaque tokens; table reads stay owner-only and public reads use an exact-token RPC.
create table if not exists public.shared_greetings (
  token text primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  payload jsonb not null,
  media_path text,
  is_active boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.shared_greetings add column if not exists media_path text;
create index if not exists shared_greetings_owner_idx on public.shared_greetings(owner_id, created_at desc);

-- Private media bucket. Public access is granted only through per-share signed URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('wishverse-media', 'wishverse-media', false, 1200000, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- The first folder segment is the authenticated user's UUID.
drop policy if exists "WishVerse media upload own folder" on storage.objects;
create policy "WishVerse media upload own folder" on storage.objects
for insert to authenticated
with check (bucket_id = 'wishverse-media' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "WishVerse media read own folder" on storage.objects;
create policy "WishVerse media read own folder" on storage.objects
for select to authenticated
using (bucket_id = 'wishverse-media' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "WishVerse media delete own folder" on storage.objects;
create policy "WishVerse media delete own folder" on storage.objects
for delete to authenticated
using (bucket_id = 'wishverse-media' and (storage.foldername(name))[1] = auth.uid()::text);

create or replace function public.is_wishverse_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.user_profiles p
    where p.id = auth.uid() and p.role = 'owner'
  );
$$;
revoke all on function public.is_wishverse_owner() from public, anon, authenticated;
grant execute on function public.is_wishverse_owner() to authenticated;

create or replace function public.is_wishverse_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.user_profiles p
    where p.id = auth.uid() and p.role in ('admin','owner')
  );
$$;
revoke all on function public.is_wishverse_admin() from public, anon, authenticated;
grant execute on function public.is_wishverse_admin() to authenticated;

-- Ordinary users may request access, but cannot set their own role or inspect other requests.
create or replace function public.request_wishverse_admin_access(p_reason text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_request_id uuid;
  v_role text;
begin
  if v_user_id is null then raise exception 'Sign in before requesting administrator access'; end if;
  if p_reason is null or char_length(btrim(p_reason)) < 10 or char_length(btrim(p_reason)) > 500 then
    raise exception 'Explain your request in 10 to 500 characters';
  end if;
  select p.role into v_role from public.user_profiles p where p.id = v_user_id;
  if v_role is distinct from 'user' then raise exception 'Only ordinary user accounts may request administrator access'; end if;
  select r.id into v_request_id from public.admin_access_requests r where r.user_id = v_user_id and r.status = 'pending' limit 1;
  if v_request_id is not null then return v_request_id; end if;
  insert into public.admin_access_requests(user_id, reason) values (v_user_id, btrim(p_reason)) returning id into v_request_id;
  return v_request_id;
exception when unique_violation then
  select r.id into v_request_id from public.admin_access_requests r where r.user_id = auth.uid() and r.status = 'pending' limit 1;
  return v_request_id;
end;
$$;
revoke all on function public.request_wishverse_admin_access(text) from public, anon, authenticated;
grant execute on function public.request_wishverse_admin_access(text) to authenticated;

-- Only the designated owner can list pending requests and decide who becomes an admin.
create or replace function public.owner_list_wishverse_admin_requests()
returns table(request_id uuid, user_id uuid, email text, display_name text, reason text, created_at timestamptz)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not public.is_wishverse_owner() then raise exception 'Owner permission required'; end if;
  return query
    select r.id, r.user_id, u.email::text, p.display_name, r.reason, r.created_at
    from public.admin_access_requests r
    join auth.users u on u.id = r.user_id
    left join public.user_profiles p on p.id = r.user_id
    where r.status = 'pending'
    order by r.created_at asc;
end;
$$;
revoke all on function public.owner_list_wishverse_admin_requests() from public, anon, authenticated;
grant execute on function public.owner_list_wishverse_admin_requests() to authenticated;

create or replace function public.owner_review_wishverse_admin_request(p_request_id uuid, p_approve boolean)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid;
  v_status text;
begin
  if auth.uid() is null or not public.is_wishverse_owner() then raise exception 'Only the website owner can approve administrator access'; end if;
  select r.user_id, r.status into v_user_id, v_status
  from public.admin_access_requests r where r.id = p_request_id for update;
  if not found or v_status <> 'pending' then return false; end if;
  if p_approve then
    update public.user_profiles set role = 'admin' where id = v_user_id and role = 'user';
    if not found then raise exception 'The selected account is no longer an ordinary user'; end if;
    update public.admin_access_requests set status = 'approved', reviewed_at = now(), reviewed_by = auth.uid() where id = p_request_id;
  else
    update public.admin_access_requests set status = 'rejected', reviewed_at = now(), reviewed_by = auth.uid() where id = p_request_id;
  end if;
  return true;
end;
$$;
revoke all on function public.owner_review_wishverse_admin_request(uuid, boolean) from public, anon, authenticated;
grant execute on function public.owner_review_wishverse_admin_request(uuid, boolean) to authenticated;

alter table public.user_profiles enable row level security;
alter table public.greetings enable row level security;
alter table public.site_settings enable row level security;
alter table public.theme_catalog enable row level security;
alter table public.greeting_templates enable row level security;
alter table public.theme_codes enable row level security;
alter table public.theme_redemptions enable row level security;
alter table public.shared_greetings enable row level security;
alter table public.admin_access_requests enable row level security;

drop policy if exists "profile read own" on public.user_profiles;
create policy "profile read own" on public.user_profiles for select to authenticated using (id = auth.uid());
drop policy if exists "admin requests read own" on public.admin_access_requests;
create policy "admin requests read own" on public.admin_access_requests for select to authenticated using (user_id = auth.uid());
-- No client-side role update policy: only trusted SQL/admin processes can promote an administrator.

drop policy if exists "greetings owner select" on public.greetings;
create policy "greetings owner select" on public.greetings for select to authenticated using (owner_id = auth.uid());
drop policy if exists "greetings owner insert" on public.greetings;
create policy "greetings owner insert" on public.greetings for insert to authenticated with check (owner_id = auth.uid());
create policy "greetings owner update" on public.greetings for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
drop policy if exists "greetings owner delete" on public.greetings;
create policy "greetings owner delete" on public.greetings for delete to authenticated using (owner_id = auth.uid());

drop policy if exists "global settings public read" on public.site_settings;
create policy "global settings public read" on public.site_settings for select to anon, authenticated using (id = 'global');
drop policy if exists "admin settings insert" on public.site_settings;
create policy "admin settings insert" on public.site_settings for insert to authenticated with check (id = 'global' and public.is_wishverse_admin());
drop policy if exists "admin settings update" on public.site_settings;
create policy "admin settings update" on public.site_settings for update to authenticated using (id = 'global' and public.is_wishverse_admin()) with check (id = 'global' and public.is_wishverse_admin());


drop policy if exists "active greeting templates public read" on public.greeting_templates;
create policy "active greeting templates public read" on public.greeting_templates for select to anon, authenticated using (is_active = true);
drop policy if exists "admin greeting templates all" on public.greeting_templates;
create policy "admin greeting templates all" on public.greeting_templates for all to authenticated using (public.is_wishverse_admin()) with check (public.is_wishverse_admin());

drop policy if exists "active theme catalog read" on public.theme_catalog;
create policy "active theme catalog read" on public.theme_catalog for select to anon, authenticated using (is_active = true);
drop policy if exists "admin theme catalog all" on public.theme_catalog;
create policy "admin theme catalog all" on public.theme_catalog for all to authenticated using (public.is_wishverse_admin()) with check (public.is_wishverse_admin());

-- Codes remain inaccessible to direct table queries; only the guarded RPCs below can use them.
revoke all on public.theme_codes from anon, authenticated;
drop policy if exists "user reads own theme redemptions" on public.theme_redemptions;
create policy "user reads own theme redemptions" on public.theme_redemptions for select to authenticated using (user_id = auth.uid());

drop policy if exists "owner inserts shared greeting" on public.shared_greetings;
create policy "owner inserts shared greeting" on public.shared_greetings for insert to authenticated with check (owner_id = auth.uid());
drop policy if exists "owner manages shared greeting" on public.shared_greetings;
create policy "owner manages shared greeting" on public.shared_greetings for all to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
drop policy if exists "public reads active shared greeting" on public.shared_greetings;

-- Public visitors can fetch only one exact, unexpired token through this RPC;
-- they cannot list all active shared greetings through the table REST endpoint.
create or replace function public.get_shared_greeting(p_token text)
returns table(payload jsonb, expires_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  select s.payload, s.expires_at
  from public.shared_greetings s
  where p_token ~ '^[0-9a-f]{36}$'
    and s.token = lower(p_token)
    and s.is_active = true
    and (s.expires_at is null or s.expires_at > now())
  limit 1;
$$;
revoke all on function public.get_shared_greeting(text) from public, anon, authenticated;
grant execute on function public.get_shared_greeting(text) to anon, authenticated;

create or replace function public.admin_create_theme_code(
  p_theme_id text,
  p_max_redemptions integer default 1,
  p_expires_at timestamptz default null
)
returns table(code text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code text;
begin
  if auth.uid() is null or not public.is_wishverse_admin() then
    raise exception 'Administrator permission required';
  end if;
  if p_max_redemptions is null or p_max_redemptions < 1 or p_max_redemptions > 500 then
    raise exception 'Maximum redemptions must be from 1 to 500';
  end if;
  if p_expires_at is not null and p_expires_at <= now() then
    raise exception 'Expiry date must be in the future';
  end if;
  if not exists (select 1 from public.theme_catalog t where t.id = p_theme_id and t.is_active = true and t.is_special = true) then
    raise exception 'Theme is not an active special theme';
  end if;
  v_code := 'WV-' || upper(encode(extensions.gen_random_bytes(5), 'hex')) || '-' || upper(encode(extensions.gen_random_bytes(3), 'hex'));
  insert into public.theme_codes(code_hash, theme_id, max_redemptions, expires_at, created_by)
  values (encode(extensions.digest(upper(v_code), 'sha256'), 'hex'), p_theme_id, p_max_redemptions, p_expires_at, auth.uid());
  return query select v_code;
end;
$$;

create or replace function public.redeem_theme_code(p_code text)
returns table(theme_id text, name text, description text, config jsonb)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code public.theme_codes%rowtype;
begin
  if auth.uid() is null then raise exception 'Sign in to redeem a theme code'; end if;
  if p_code is null or length(trim(p_code)) < 6 or length(trim(p_code)) > 40 then raise exception 'Invalid theme code'; end if;
  select * into v_code
  from public.theme_codes c
  where c.code_hash = encode(extensions.digest(upper(trim(p_code)), 'sha256'), 'hex')
  for update;
  if not found or not v_code.is_active then raise exception 'This theme code is invalid or inactive'; end if;
  if v_code.expires_at is not null and v_code.expires_at <= now() then raise exception 'This theme code has expired'; end if;
  if v_code.redemption_count >= v_code.max_redemptions then raise exception 'This theme code has reached its redemption limit'; end if;
  if not exists (select 1 from public.theme_catalog t where t.id = v_code.theme_id and t.is_active = true) then
    raise exception 'The theme linked to this code is no longer available';
  end if;
  if exists (select 1 from public.theme_redemptions r where r.code_id = v_code.id and r.user_id = auth.uid()) then
    raise exception 'You have already redeemed this code';
  end if;
  update public.theme_codes set redemption_count = redemption_count + 1 where id = v_code.id;
  insert into public.theme_redemptions(code_id, user_id, theme_id) values (v_code.id, auth.uid(), v_code.theme_id);
  return query select t.id, t.name, t.description, t.config from public.theme_catalog t where t.id = v_code.theme_id and t.is_active = true;
end;
$$;

revoke all on function public.admin_create_theme_code(text, integer, timestamptz) from public, anon, authenticated;
revoke all on function public.redeem_theme_code(text) from public, anon, authenticated;
grant execute on function public.admin_create_theme_code(text, integer, timestamptz) to authenticated;
grant execute on function public.redeem_theme_code(text) to authenticated;

-- Seed the curated theme vault. Admins can edit these records later in Supabase.
insert into public.theme_catalog(id,name,description,config,is_special,is_active) values
('starlight','Starlight Dream','A luminous midnight sky with violet and electric-blue highlights.', '{"name":"Starlight Dream","colors":{"background":"#080b20","surface":"#141936","surfaceAlt":"#20284b","text":"#f6f7ff","muted":"#b3bddb","accent":"#b69cff","accent2":"#67dfff","border":"#b7c9ff2c"},"style":{"radius":26,"cardStyle":"glass","font":"Space Grotesk","motion":"energetic","background":"aurora"}}'::jsonb,true,true),
('aurora','Aurora Dream','Flowing aurora colors and energetic ambient motion.', '{"name":"Aurora Dream","colors":{"background":"#070b1d","surface":"#111a31","surfaceAlt":"#182541","text":"#f4f7ff","muted":"#a9b8d0","accent":"#9b87ff","accent2":"#54d9e8","border":"#ffffff24"},"style":{"radius":24,"cardStyle":"glass","font":"Manrope","motion":"energetic","background":"aurora"}}'::jsonb,true,true),
('obsidian','Obsidian Gold','Warm metallic accents against a rich dark surface.', '{"name":"Obsidian Gold","colors":{"background":"#100e0b","surface":"#211b14","surfaceAlt":"#30261a","text":"#fff8e9","muted":"#c6b899","accent":"#e4b85f","accent2":"#f2dfad","border":"#f5dca52b"},"style":{"radius":18,"cardStyle":"solid","font":"Georgia","motion":"calm","background":"sunset"}}'::jsonb,true,true),
('sakura','Sakura Glow','Soft blossom pinks and lavender light.', '{"name":"Sakura Glow","colors":{"background":"#1a0d1b","surface":"#2c1830","surfaceAlt":"#402346","text":"#fff4fc","muted":"#d7b5ce","accent":"#ff8ec7","accent2":"#c4a2ff","border":"#ffd8f12b"},"style":{"radius":28,"cardStyle":"glass","font":"Manrope","motion":"balanced","background":"rose"}}'::jsonb,true,true),
('nebula','Nebula Prism','Iridescent violet and mint accents for a dreamy cosmic style.', '{"name":"Nebula Prism","colors":{"background":"#100923","surface":"#21163a","surfaceAlt":"#34204d","text":"#fff5ff","muted":"#c6acd7","accent":"#d18cff","accent2":"#65e3d0","border":"#efc4ff30"},"style":{"radius":28,"cardStyle":"glass","font":"Bricolage Grotesque","motion":"energetic","background":"rose"}}'::jsonb,true,true),
('crimson','Crimson Velvet','Rich crimson tones with an editorial display font.', '{"name":"Crimson Velvet","colors":{"background":"#17090f","surface":"#2b121d","surfaceAlt":"#411a2b","text":"#fff5f7","muted":"#d8b7c2","accent":"#ff718e","accent2":"#e6a66d","border":"#ff9cac32"},"style":{"radius":18,"cardStyle":"solid","font":"Playfair Display","motion":"balanced","background":"sunset"}}'::jsonb,true,true),
('pearl','Pearl Radiance','A soft pearl and sea-glass palette with calm motion.', '{"name":"Pearl Radiance","colors":{"background":"#11131c","surface":"#202331","surfaceAlt":"#30364a","text":"#fffdf6","muted":"#c8c7d0","accent":"#e8d7b5","accent2":"#a8dce5","border":"#fff0d333"},"style":{"radius":24,"cardStyle":"soft","font":"Cormorant Garamond","motion":"calm","background":"ocean"}}'::jsonb,true,true),
('ocean','Deep Ocean','Cool aqua and blue layers for a tranquil atmosphere.', '{"name":"Ocean Lights","colors":{"background":"#07131d","surface":"#102432","surfaceAlt":"#173548","text":"#effbff","muted":"#a8c6d3","accent":"#5ed5e8","accent2":"#7f9cff","border":"#b5efff25"},"style":{"radius":24,"cardStyle":"glass","font":"Manrope","motion":"balanced","background":"ocean"}}'::jsonb,true,true),
('emerald','Emerald Luxe','A refined green-and-gold palette.', '{"name":"Emerald Luxe","colors":{"background":"#071510","surface":"#10251b","surfaceAlt":"#193628","text":"#f1fff6","muted":"#a8c8b4","accent":"#69d9a0","accent2":"#d9c477","border":"#c8ffe022"},"style":{"radius":22,"cardStyle":"solid","font":"Manrope","motion":"balanced","background":"emerald"}}'::jsonb,true,true),
('cyber','Cyber Neon','High-energy neon accents and sharp surfaces.', '{"name":"Cyber Neon","colors":{"background":"#080916","surface":"#14172b","surfaceAlt":"#20213d","text":"#f5f7ff","muted":"#a8b0d4","accent":"#a4ff4f","accent2":"#43d9ff","border":"#a4ff4f2b"},"style":{"radius":16,"cardStyle":"solid","font":"DM Sans","motion":"energetic","background":"midnight"}}'::jsonb,true,true),
('lavender','Lavender Haze','A soft lavender and blush atmosphere.', '{"name":"Lavender Haze","colors":{"background":"#100d20","surface":"#211b38","surfaceAlt":"#30284c","text":"#faf6ff","muted":"#c3b5d9","accent":"#b7a1ff","accent2":"#f09dcb","border":"#e5d8ff2c"},"style":{"radius":30,"cardStyle":"glass","font":"Outfit","motion":"balanced","background":"rose"}}'::jsonb,true,true),
('mint','Mint Reverie','A calm mint and sea-glass colour story.', '{"name":"Mint Reverie","colors":{"background":"#071a18","surface":"#102c28","surfaceAlt":"#1a4038","text":"#f0fff9","muted":"#a9cec0","accent":"#79e0bb","accent2":"#87d9ee","border":"#a8ffe22c"},"style":{"radius":22,"cardStyle":"soft","font":"DM Sans","motion":"calm","background":"emerald"}}'::jsonb,true,true),
('twilight','Twilight Bloom','A blue-violet night with a rose accent.', '{"name":"Twilight Bloom","colors":{"background":"#0d1022","surface":"#1a2040","surfaceAlt":"#252d50","text":"#f5f5ff","muted":"#b1b9dc","accent":"#8d9dff","accent2":"#e39bd9","border":"#c1caff2a"},"style":{"radius":24,"cardStyle":"glass","font":"Space Grotesk","motion":"balanced","background":"midnight"}}'::jsonb,true,true),
('solar','Solar Flare','Warm amber and coral light for celebratory moments.', '{"name":"Solar Flare","colors":{"background":"#1a1009","surface":"#302014","surfaceAlt":"#49301c","text":"#fff7e9","muted":"#d8bd9b","accent":"#ffb84c","accent2":"#ff7c68","border":"#ffd59b35"},"style":{"radius":22,"cardStyle":"glass","font":"Outfit","motion":"energetic","background":"sunset"}}'::jsonb,true,true),
('arctic','Arctic Glass','Cool aqua surfaces and pale violet highlights.', '{"name":"Arctic Glass","colors":{"background":"#071522","surface":"#112a3b","surfaceAlt":"#1c3b52","text":"#f2fbff","muted":"#a9c8d7","accent":"#73d9ef","accent2":"#b5a7ff","border":"#b8efff33"},"style":{"radius":28,"cardStyle":"glass","font":"Space Grotesk","motion":"calm","background":"ocean"}}'::jsonb,true,true),
('cobalt','Cobalt Night','Deep blue surfaces with bright blue and aqua accents.', '{"name":"Cobalt Night","colors":{"background":"#080f27","surface":"#111d3c","surfaceAlt":"#1b2c54","text":"#f2f6ff","muted":"#aebee2","accent":"#6497ff","accent2":"#63d5eb","border":"#9dbaff32"},"style":{"radius":20,"cardStyle":"solid","font":"DM Sans","motion":"balanced","background":"midnight"}}'::jsonb,true,true),
('candy','Candy Nebula','A playful mix of pink and violet light.', '{"name":"Candy Nebula","colors":{"background":"#1a0d27","surface":"#2c1740","surfaceAlt":"#432058","text":"#fff4ff","muted":"#d2b7db","accent":"#ff8cd5","accent2":"#a58cff","border":"#ffc6f633"},"style":{"radius":30,"cardStyle":"glass","font":"Bricolage Grotesque","motion":"energetic","background":"rose"}}'::jsonb,true,true)

,('roseGold','Rose Gold','A warm rose and champagne metallic atmosphere.', '{"name":"Rose Gold","colors":{"background":"#1a1017","surface":"#2b1b27","surfaceAlt":"#41283a","text":"#fff6fb","muted":"#d9bacb","accent":"#e7a5bd","accent2":"#d9b77e","border":"#f5cad52e"},"style":{"radius":26,"cardStyle":"glass","font":"Playfair Display","motion":"balanced","background":"rose"}}'::jsonb,true,true)
,('noir','Midnight Noir','A sleek graphite palette with quiet silver accents.', '{"name":"Midnight Noir","colors":{"background":"#08090e","surface":"#151923","surfaceAlt":"#222936","text":"#f5f7fb","muted":"#aeb7c4","accent":"#a5b6d3","accent2":"#7e8ca4","border":"#d6e0f01e"},"style":{"radius":16,"cardStyle":"solid","font":"Space Grotesk","motion":"calm","background":"midnight"}}'::jsonb,true,true)
,('tropical','Tropical Bloom','Fresh green and warm sunlight for a lively celebratory look.', '{"name":"Tropical Bloom","colors":{"background":"#071a19","surface":"#102c2a","surfaceAlt":"#19423e","text":"#f0fff8","muted":"#a9d3c3","accent":"#55d9b2","accent2":"#f1c36c","border":"#a4ffe22e"},"style":{"radius":28,"cardStyle":"glass","font":"Outfit","motion":"energetic","background":"emerald"}}'::jsonb,true,true)
,('glacier','Glacier Glow','Cool glacial blues with a soft ice-violet highlight.', '{"name":"Glacier Glow","colors":{"background":"#071725","surface":"#102b40","surfaceAlt":"#1a405a","text":"#f2fbff","muted":"#aac8d8","accent":"#7ed8ef","accent2":"#b7c3ff","border":"#bceeff32"},"style":{"radius":30,"cardStyle":"glass","font":"DM Sans","motion":"calm","background":"ocean"}}'::jsonb,true,true)
,('monochrome','Monochrome Luxe','A restrained silver-on-charcoal editorial theme.', '{"name":"Monochrome Luxe","colors":{"background":"#101114","surface":"#1d2025","surfaceAlt":"#2a2e35","text":"#f7f7f7","muted":"#b9bdc4","accent":"#e0e3e8","accent2":"#929aa6","border":"#ffffff22"},"style":{"radius":14,"cardStyle":"solid","font":"Bricolage Grotesque","motion":"balanced","background":"midnight"}}'::jsonb,true,true)
on conflict (id) do update set name=excluded.name, description=excluded.description, config=excluded.config, is_active=true;
update public.theme_catalog set is_special = (id not in ('aurora','emerald','ocean','lavender','mint','twilight'));



-- Curated online greeting inspiration library. Administrators can add, edit, or disable entries.
insert into public.greeting_templates(id,title,category,emoji,description,glow,message,headline,experience,is_active) values
('template-birthday-sparkle','Birthday sparkle','Birthday','🎂','A bright, joyful celebration.','#f2a4d4','May your day sparkle with laughter, wonderful surprises and all the little things that make you happy. Here’s to a beautiful year ahead!','Make a wish!','gift',true),
('template-secret-note','A secret for you','Friendship','💌','A thoughtful note, wrapped in mystery.','#9b83ff','Just a little reminder that you make ordinary days brighter. Thank you for being exactly who you are. Sending you lots of good energy!','A note from the heart','envelope',true),
('template-golden-moments','Golden moments','Anniversary','🥂','Celebrate a memory worth keeping.','#e9bf79','Here’s to the memories made, the smiles shared and all the wonderful moments still waiting ahead. Wishing you many more reasons to celebrate!','To beautiful moments','cinematic',true),
('template-you-did-it','You did it!','Congratulations','🏆','A little celebration for a big achievement.','#80d5e9','Your hard work and determination brought you here. Take a moment to celebrate how far you have come. This is only the beginning!','So proud of you!','fireworks',true),
('template-gratitude','With gratitude','Thank You','🌷','Say thank you in a personal way.','#eda6b7','Thank you for your kindness and for making a difference. It means more than words can say, and I truly appreciate you.','Thank you, truly','envelope',true),
('template-light','A day of joy','Festival','🪔','Send warm wishes for the celebration.','#f1ba72','May this special celebration bring warmth to your home, happiness to your heart and bright new beginnings to your days. Wishing you joy and peace!','Celebrate the light','confetti',true),
('template-sunshine','Sending sunshine','Get Well Soon','☀️','A gentle note full of encouragement.','#f0c46c','Sending you sunshine, calm moments and kind thoughts. Take things one step at a time and know that people are wishing you well.','A little sunshine','starlight',true),
('template-new-chapter','Until the next chapter','Farewell','🕊️','A warm wish for the road ahead.','#8ed5d0','Every ending opens a door to something new. Wishing you confidence, exciting opportunities and many wonderful moments on the journey ahead.','Until the next chapter','cinematic',true),
('template-starlight','Starlight wishes','Birthday','🌌','A dreamy note under a sky full of stars.','#9f9cff','May this new chapter bring bright ideas, kind people and moments that make you feel truly alive. Keep shining in your own wonderful way.','Your own constellation','starlight',true),
('template-confetti','Confetti of joy','Congratulations','🎊','A bright celebration for a milestone.','#f4b66e','Here is to the effort, courage and care that brought you here. Celebrate this moment — you have earned every bit of joy in it!','A reason to celebrate','confetti',true),
('template-heart-note','A little heart note','Friendship','💖','A warm surprise for someone special.','#f08cba','Some people make an ordinary day feel a little lighter. Thank you for being one of those people. Sending a little happiness your way.','A little heart note','hearts',true),
('template-sunrise','Golden sunrise','Good Morning','🌅','Start the day with a hopeful message.','#e9bd77','May your morning begin with calm, your day fill with purpose, and your evening end with something worth smiling about.','A fresh beginning','fireworks',true),
('template-quiet-encouragement','Quiet encouragement','Just Because','✨','A gentle reminder to keep going.','#85cde3','You do not need to have everything figured out today. Take one good step at a time and give yourself credit for the progress you make.','Keep your light','starlight',true),
('template-new-year-possibilities','A year of possibilities','New Year','🎇','A hopeful note for a fresh chapter.','#f3c46e','May the year ahead bring good discoveries, meaningful friendships, steady progress and plenty of little moments worth celebrating. Here is to new possibilities!','Hello, new beginnings','fireworks',true),
('template-new-job','A bright new role','New Job','🌟','Celebrate a new professional chapter.','#78d5d1','Wishing you confidence as you begin this new chapter. May your ideas be welcomed, your efforts appreciated and each new challenge teach you something valuable.','Your next chapter starts now','confetti',true),
('template-home-sweet-home','Home, sweet home','New Home','🏡','Warm wishes for a new place to call home.','#e9b87e','May your new home be filled with peaceful mornings, shared meals, laughter, warm welcomes and memories that make every corner feel special.','A place for new memories','hearts',true),
('template-tiny-wonder','Tiny wonder','Baby Shower','🧸','A gentle celebration for a growing family.','#e8a8cf','Wishing your family a season full of wonder, tenderness and happy little moments. May this new chapter be surrounded by love and caring support.','A little wonder is on the way','starlight',true),
('template-teacher-inspiring','For an inspiring teacher','Teacher Appreciation','📚','Say thank you to someone who helps others grow.','#9d9af4','Thank you for sharing your knowledge, patience and encouragement. The care you put into helping others learn makes a difference that lasts.','Thank you for helping us grow','envelope',true),
('template-exam-courage','One step at a time','Exam Success','📖','Encouragement before a big study milestone.','#81cde3','Take a steady breath, trust the preparation you have done and focus on one question at a time. Your effort matters, whatever the result.','You have got this','starlight',true),
('template-small-thanks','A small thank-you','Thank You','💐','A thoughtful note for everyday kindness.','#eca6bd','Your thoughtfulness made an ordinary moment feel brighter. Thank you for showing care in a way that means more than you may realize.','A little gratitude, just for you','hearts',true),
('template-friendship-postcard','A friendship postcard','Friendship','💌','Celebrate the everyday magic of friendship.','#d18bd7','Here is to the conversations, shared jokes and ordinary days that become good memories. I am glad our paths crossed.','Glad to know you','envelope',true),
('template-peaceful-evening','A peaceful evening','Good Night','🌙','A calm message to close the day.','#8c9ee6','May tonight give you room to pause, rest and let the busy parts of the day settle. Wishing you a peaceful evening.','A little calm for tonight','starlight',true),
('template-festival-of-light','A festival of light','Festival','🪔','A warm message for festive gatherings.','#f2c078','May your celebration be filled with kind company, bright moments and a sense of togetherness. Sending warm wishes to you and your family.','Let the good moments glow','fireworks',true),
('template-brave-beginning','A brave new beginning','Farewell','🕊️','Good wishes for a new journey.','#84d8cf','As you move toward something new, may you carry the best memories with you and find fresh opportunities, kind people and reasons to feel proud.','On to new horizons','cinematic',true),
('template-birthday-memorable','A day worth remembering','Birthday','🎂','A personalized birthday moment.','#ef9fc8','May this birthday bring you laughter that lasts, surprises that delight and time with people who make you feel appreciated. Enjoy your special day!','Today is all about you','confetti',true),
('template-together-seasons','Together in every season','Anniversary','🌷','Celebrate a meaningful shared milestone.','#e5a5c8','Wishing you more days of teamwork, kindness, shared discoveries and simple happiness. May the memories you make together keep growing.','Here is to your journey','hearts',true),
('template-little-courage','A little courage','Just Because','🦋','A supportive message for a new challenge.','#8acbdc','New things can take time. Keep asking questions, keep learning and remember that small steps are still progress. You deserve patience as you grow.','Keep moving at your pace','starlight',true),
('template-warm-welcome','A warm welcome','New Home','🪴','A friendly note for a fresh address.','#9dd3a5','Wishing you comfort in every room, good neighbours, cozy corners and many moments that turn this new house into a home.','Welcome home','gift',true),
('template-bright-idea','A bright idea','Congratulations','💡','Celebrate effort, learning and creative thinking.','#e5c06f','Your curiosity and persistence have brought you to a new milestone. Keep exploring, keep creating and enjoy what you have achieved.','An idea turned into a milestone','fireworks',true),
('template-welcome-morning','A beautiful morning','Good Morning','🌤️','A gentle start to a new day.','#efc47d','May the day ahead offer a fresh perspective, a kind interaction and one small thing that makes you smile. Have a lovely morning.','A fresh page begins','starlight',true),
('template-just-because','Just because','Just Because','🌌','No occasion needed to make someone smile.','#8c9cf4','No special reason, no big occasion. I just wanted to send a little happiness your way and remind you that you matter.','A little joy for today','cinematic',true),
('template-beautiful-beginning','A beautiful beginning','Wedding','💍','Warm wishes for a new chapter.','#eab9d9','Wishing you a lifetime of laughter, friendship, kindness and adventures together. May every new chapter bring you closer and fill your days with joy.','To your forever','gift',true),
('template-brighter-morning','A brighter morning','Good Morning','☀️','Start the day with a little positivity.','#efc17f','May today bring fresh energy, kind people and small moments that make you smile. Take a deep breath and make this day your own!','A fresh new day','envelope',true),
('template-rest-recharge','Rest & recharge','Good Night','🌙','Send a peaceful thought before sleep.','#8e9de8','Let the day settle, leave the worries behind and give yourself time to rest. Wishing you a peaceful night and a gentle tomorrow.','Sleep peacefully','cinematic',true),
('template-thinking-of-you','Thinking of you','Get Well Soon','🌻','A little encouragement and care.','#b6d88d','Sending warm thoughts your way. Take things one step at a time, be gentle with yourself and remember that you are cared for. Wishing you brighter days ahead.','Sending sunshine','envelope',true),
('template-new-adventures','New adventures','Farewell','🕊️','A warm wish for the road ahead.','#8ed5d0','Every ending opens a door to something new. Wishing you confidence, exciting opportunities and many wonderful moments on the journey ahead.','Until the next chapter','cinematic',true),
('template-note-appreciation','A note of appreciation','Teacher Appreciation','✏️','Recognize patience and thoughtful guidance.','#9b9bf2','Thank you for making room for questions, encouraging effort and helping learning feel possible. Your guidance is appreciated.','You make learning brighter','envelope',true)
on conflict (id) do update set title=excluded.title, category=excluded.category, emoji=excluded.emoji, description=excluded.description, glow=excluded.glow, message=excluded.message, headline=excluded.headline, experience=excluded.experience, is_active=true;


-- Remove Supabase default table privileges first, then grant only the exact
-- operations required below. RLS policies remain the row-level authorization boundary.
revoke all on all tables in schema public from anon, authenticated;

grant select on public.user_profiles to authenticated;
grant select, insert, update, delete on public.greetings to authenticated;
grant select on public.site_settings to anon, authenticated;
grant insert, update on public.site_settings to authenticated;
grant select on public.theme_catalog, public.greeting_templates to anon, authenticated;
grant insert, update, delete on public.theme_catalog, public.greeting_templates to authenticated;
grant select on public.theme_redemptions to authenticated;
grant select on public.admin_access_requests to authenticated;
grant select, insert, update, delete on public.shared_greetings to authenticated;
-- theme_codes deliberately has no direct table privileges; guarded RPCs only.

-- Initial OWNER provisioning (run once, manually, after signing up):
-- Replace the email with the exact verified owner account email. Run this only
-- from the trusted Supabase SQL Editor. Never expose role updates to the browser.
-- update public.user_profiles
-- set role = 'owner'
-- where id = (select id from auth.users where lower(email) = lower('YOUR_OWNER_EMAIL'));
--
-- After owner provisioning, all additional admin roles must be approved by this
-- owner through owner_review_wishverse_admin_request(). Do not grant SQL editor
-- or Supabase project-owner access to ordinary WishVerse administrators.


-- Celebriya v4.5: private product feedback and server-owned subscription entitlements.
-- Client users can submit feedback through an RPC, but cannot write subscription rows.
create table if not exists public.wishverse_feedback (
  id uuid primary key default extensions.gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('Feature request','New tool idea','UI/UX suggestion','Bug report','Accessibility','Security concern','General feedback','Review')),
  message text not null check (char_length(message) between 10 and 1800),
  rating smallint check (rating between 1 and 5),
  contact_email text check (contact_email is null or char_length(contact_email) <= 180),
  status text not null default 'New' check (status in ('New','Reviewing','Planned','In progress','Resolved','Closed')),
  created_at timestamptz not null default now()
);
create index if not exists wishverse_feedback_created_idx on public.wishverse_feedback(created_at desc);
create index if not exists wishverse_feedback_user_idx on public.wishverse_feedback(user_id, created_at desc);

create table if not exists public.wishverse_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan_key text not null default 'pro' check (plan_key in ('pro')),
  status text not null check (status in ('trialing','active','past_due','canceled','expired')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  provider text not null,
  provider_subscription_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (provider_subscription_id is null or char_length(provider_subscription_id) <= 220)
);

alter table public.wishverse_feedback enable row level security;
alter table public.wishverse_subscriptions enable row level security;
revoke all on public.wishverse_feedback from anon, authenticated;
revoke all on public.wishverse_subscriptions from anon, authenticated;
grant select on public.wishverse_feedback to authenticated;
grant select on public.wishverse_subscriptions to authenticated;
drop policy if exists "feedback user reads own" on public.wishverse_feedback;
create policy "feedback user reads own" on public.wishverse_feedback for select to authenticated using (user_id = auth.uid());
drop policy if exists "owner reads all feedback" on public.wishverse_feedback;
create policy "owner reads all feedback" on public.wishverse_feedback for select to authenticated using (public.is_wishverse_owner());
drop policy if exists "subscription user reads own" on public.wishverse_subscriptions;
create policy "subscription user reads own" on public.wishverse_subscriptions for select to authenticated using (user_id = auth.uid());

create or replace function public.get_my_wishverse_plan()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case when exists (
    select 1 from public.wishverse_subscriptions s
    where s.user_id = auth.uid()
      and s.plan_key = 'pro'
      and s.status in ('active','trialing')
      and (s.current_period_end is null or s.current_period_end > now())
  ) then 'pro' else 'free' end;
$$;
revoke all on function public.get_my_wishverse_plan() from public, anon, authenticated;
grant execute on function public.get_my_wishverse_plan() to authenticated;

create or replace function public.submit_wishverse_feedback(
  p_kind text,
  p_message text,
  p_rating smallint default null,
  p_contact_email text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
  v_message text := btrim(coalesce(p_message,''));
  v_email text := nullif(btrim(coalesce(p_contact_email,'')),'');
begin
  if auth.uid() is null then raise exception 'Sign in before sending feedback'; end if;
  if p_kind not in ('Feature request','New tool idea','UI/UX suggestion','Bug report','Accessibility','Security concern','General feedback','Review') then raise exception 'Unsupported feedback category'; end if;
  if char_length(v_message) < 10 or char_length(v_message) > 1800 then raise exception 'Feedback must be between 10 and 1800 characters'; end if;
  if p_rating is not null and p_rating not between 1 and 5 then raise exception 'Rating must be between 1 and 5'; end if;
  if v_email is not null and (char_length(v_email) > 180 or v_email !~* '^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$') then raise exception 'Enter a valid contact email'; end if;
  if exists(select 1 from public.wishverse_feedback f where f.user_id = auth.uid() and f.created_at > now() - interval '30 seconds') then
    raise exception 'Please wait before sending another feedback message';
  end if;
  insert into public.wishverse_feedback(user_id,kind,message,rating,contact_email)
  values(auth.uid(),p_kind,v_message,p_rating,v_email)
  returning id into v_id;
  return v_id;
end;
$$;
revoke all on function public.submit_wishverse_feedback(text,text,smallint,text) from public, anon, authenticated;
grant execute on function public.submit_wishverse_feedback(text,text,smallint,text) to authenticated;

create or replace function public.owner_list_wishverse_feedback()
returns table(id uuid,user_id uuid,kind text,message text,rating smallint,contact_email text,status text,created_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not public.is_wishverse_owner() then raise exception 'Only the website owner can view product feedback'; end if;
  return query select f.id,f.user_id,f.kind,f.message,f.rating,f.contact_email,f.status,f.created_at
    from public.wishverse_feedback f order by f.created_at desc limit 150;
end;
$$;
revoke all on function public.owner_list_wishverse_feedback() from public, anon, authenticated;
grant execute on function public.owner_list_wishverse_feedback() to authenticated;

-- Subscription rows are intentionally writable only by the verified payment webhook
-- running with the service role. Never grant browser users insert/update/delete rights.
revoke all on public.wishverse_subscriptions from anon, authenticated;
grant select on public.wishverse_subscriptions to authenticated;
grant all on public.wishverse_subscriptions to service_role;


-- Celebriya v4.6: all currently available greeting experiences are free.
-- Owner-only admin controls remain protected by the separate admin RLS policies.
-- Subscription storage is retained but inert for a possible future release; there
-- is no checkout provider or browser-facing subscription activation in this build.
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
