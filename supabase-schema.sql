create extension if not exists "pgcrypto";

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  medium_price numeric(10,2) not null check (medium_price >= 0),
  large_price numeric(10,2) not null check (large_price >= 0),
  single_price boolean not null default false,
  description text,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.menu_items
add column if not exists single_price boolean not null default false;

create table if not exists public.menu_analytics (
  id bigint generated always as identity primary key,
  menu_item_id uuid references public.menu_items(id) on delete cascade,
  item_name text not null,
  event_type text not null default 'view',
  created_at timestamptz not null default now()
);

insert into storage.buckets (id, name, public)
values ('menu-images', 'menu-images', true)
on conflict (id) do nothing;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists menu_items_set_updated_at on public.menu_items;
create trigger menu_items_set_updated_at
before update on public.menu_items
for each row
execute function public.set_updated_at();

alter table public.menu_items enable row level security;
alter table public.menu_analytics enable row level security;

drop policy if exists "public can read menu items" on public.menu_items;
create policy "public can read menu items"
on public.menu_items
for select
to anon, authenticated
using (true);

drop policy if exists "authenticated can manage menu items" on public.menu_items;
create policy "authenticated can manage menu items"
on public.menu_items
for all
to authenticated
using (true)
with check (true);

drop policy if exists "public can insert analytics" on public.menu_analytics;
create policy "public can insert analytics"
on public.menu_analytics
for insert
to anon, authenticated
with check (true);

drop policy if exists "authenticated can read analytics" on public.menu_analytics;
create policy "authenticated can read analytics"
on public.menu_analytics
for select
to authenticated
using (true);

drop policy if exists "public can read menu images" on storage.objects;
create policy "public can read menu images"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'menu-images');

drop policy if exists "authenticated can upload menu images" on storage.objects;
create policy "authenticated can upload menu images"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'menu-images');

drop policy if exists "authenticated can update menu images" on storage.objects;
create policy "authenticated can update menu images"
on storage.objects
for update
to authenticated
using (bucket_id = 'menu-images')
with check (bucket_id = 'menu-images');

drop policy if exists "authenticated can delete menu images" on storage.objects;
create policy "authenticated can delete menu images"
on storage.objects
for delete
to authenticated
using (bucket_id = 'menu-images');

insert into public.menu_items (name, category, medium_price, large_price, single_price, description, image_url)
values
  ('Brown Sugar Milk Tea', 'Milk Tea', 95, 115, false, 'Creamy milk tea with brown sugar pearls.', ''),
  ('Matcha Frappe', 'Frappes', 120, 140, false, 'Blended matcha with whipped top.', ''),
  ('Caramel Latte', 'Coffee', 110, 130, false, 'Balanced espresso with caramel notes.', '')
on conflict do nothing;

-- In Supabase:
-- 1. Enable Realtime for public.menu_items.
-- 2. Create at least one admin user in Supabase Auth.
