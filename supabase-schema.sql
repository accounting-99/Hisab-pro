-- HisabPro cloud schema for Supabase (PostgreSQL)
-- Run this entire file in Supabase Dashboard > SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.shops (
  id uuid primary key default gen_random_uuid(),
  dokan_code text not null unique default ('DK-' || upper(substr(encode(gen_random_bytes(5),'hex'),1,8))),
  name text not null,
  category text not null default 'Other',
  owner_id uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists public.shop_members (
  shop_id uuid not null references public.shops(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('admin','staff')),
  display_name text not null default '',
  joined_at timestamptz not null default now(),
  primary key (shop_id,user_id)
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  title text not null,
  amount numeric(14,2) not null check (amount >= 0),
  type text not null check (type in ('income','expense')),
  category text not null default 'Other',
  transaction_date date not null default current_date,
  added_by uuid not null default auth.uid() references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists transactions_shop_date_idx on public.transactions(shop_id, transaction_date desc);

create or replace function public.is_shop_member(target_shop uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.shop_members m where m.shop_id=target_shop and m.user_id=auth.uid()) $$;

create or replace function public.is_shop_admin(target_shop uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.shop_members m where m.shop_id=target_shop and m.user_id=auth.uid() and m.role='admin') $$;

create or replace function public.create_shop(shop_name text, shop_category text, owner_name text)
returns jsonb language plpgsql security definer set search_path=public
as $$
declare new_shop public.shops;
begin
  if auth.uid() is null then raise exception 'Login required'; end if;
  if length(trim(shop_name)) < 2 then raise exception 'Shop name is required'; end if;
  if exists(select 1 from public.shop_members where user_id=auth.uid() and role='admin') then
    raise exception 'This account already owns a shop';
  end if;
  insert into public.shops(name,category,owner_id) values(trim(shop_name),coalesce(nullif(trim(shop_category),''),'Other'),auth.uid()) returning * into new_shop;
  insert into public.shop_members(shop_id,user_id,role,display_name) values(new_shop.id,auth.uid(),'admin',coalesce(trim(owner_name),''));
  return jsonb_build_object('shop_id',new_shop.id,'dokan_code',new_shop.dokan_code,'name',new_shop.name,'category',new_shop.category);
end $$;

create or replace function public.join_shop_by_code(input_code text, staff_name text)
returns jsonb language plpgsql security definer set search_path=public
as $$
declare found_shop public.shops;
begin
  if auth.uid() is null then raise exception 'Login required'; end if;
  select * into found_shop from public.shops where upper(dokan_code)=upper(trim(input_code));
  if not found then raise exception 'Invalid Dokan Code'; end if;
  insert into public.shop_members(shop_id,user_id,role,display_name)
  values(found_shop.id,auth.uid(),'staff',coalesce(trim(staff_name),''))
  on conflict(shop_id,user_id) do update set display_name=excluded.display_name;
  return jsonb_build_object('shop_id',found_shop.id,'dokan_code',found_shop.dokan_code,'name',found_shop.name,'category',found_shop.category,'role','staff');
end $$;

alter table public.shops enable row level security;
alter table public.shop_members enable row level security;
alter table public.transactions enable row level security;

drop policy if exists shops_member_read on public.shops;
create policy shops_member_read on public.shops for select to authenticated using (public.is_shop_member(id));
drop policy if exists shops_admin_update on public.shops;
create policy shops_admin_update on public.shops for update to authenticated using (public.is_shop_admin(id)) with check (public.is_shop_admin(id));
drop policy if exists members_read_self_or_admin on public.shop_members;
create policy members_read_self_or_admin on public.shop_members for select to authenticated using (user_id=auth.uid() or public.is_shop_admin(shop_id));
drop policy if exists members_admin_delete on public.shop_members;
create policy members_admin_delete on public.shop_members for delete to authenticated using (public.is_shop_admin(shop_id) and role='staff');
drop policy if exists tx_member_read on public.transactions;
create policy tx_member_read on public.transactions for select to authenticated using (public.is_shop_member(shop_id));
drop policy if exists tx_member_insert on public.transactions;
create policy tx_member_insert on public.transactions for insert to authenticated with check (public.is_shop_member(shop_id) and added_by=auth.uid());
drop policy if exists tx_member_update on public.transactions;
create policy tx_member_update on public.transactions for update to authenticated using (public.is_shop_member(shop_id)) with check (public.is_shop_member(shop_id));
drop policy if exists tx_admin_delete on public.transactions;
create policy tx_admin_delete on public.transactions for delete to authenticated using (public.is_shop_admin(shop_id));

grant execute on function public.create_shop(text,text,text) to authenticated;
grant execute on function public.join_shop_by_code(text,text) to authenticated;
grant execute on function public.is_shop_member(uuid) to authenticated;
grant execute on function public.is_shop_admin(uuid) to authenticated;
