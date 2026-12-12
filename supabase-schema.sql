-- नयाँ Supabase project को SQL Editor मा पूरै Run गर्नुहोस्
create table public.shops(id uuid primary key default gen_random_uuid(),
  dokan_code text unique not null default 'DK-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,10)),
  name text not null, category text not null, owner_id uuid not null unique references auth.users on delete cascade);
create table public.shop_members(shop_id uuid references public.shops on delete cascade, user_id uuid unique references auth.users on delete cascade,
  role text not null check(role in('admin','staff')), status text not null check(status in('pending','approved')),
  display_name text not null default '', primary key(shop_id,user_id));
create table public.recs(shop_id uuid references public.shops on delete cascade, kind text check(kind in('tx','m')), id text, data jsonb not null, primary key(shop_id,kind,id));

create function public.role_in(s uuid) returns text language sql stable security definer set search_path=public as
$$ select role from shop_members where shop_id=s and user_id=auth.uid() and status='approved' $$;
create function public.create_shop(shop_name text, shop_category text, owner_name text) returns void language plpgsql security definer set search_path=public as
$$ declare s uuid; begin
  insert into shops(name,category,owner_id) values(shop_name,shop_category,auth.uid()) returning id into s;
  insert into shop_members values(s,auth.uid(),'admin','approved',owner_name);
end $$;
create function public.join_shop(input_code text, staff_name text) returns void language plpgsql security definer set search_path=public as
$$ declare s uuid; begin
  select id into s from shops where dokan_code=upper(trim(input_code));
  if s is null then raise exception 'Dokan Code मिलेन'; end if;
  insert into shop_members values(s,auth.uid(),'staff','pending',staff_name);
end $$;
revoke execute on function public.create_shop(text,text,text), public.join_shop(text,text) from public, anon;
grant execute on function public.create_shop(text,text,text), public.join_shop(text,text) to authenticated;

alter table public.shops enable row level security;
alter table public.shop_members enable row level security;
alter table public.recs enable row level security;
grant select on public.shops to authenticated;
grant select,update,delete on public.shop_members to authenticated;
grant select,insert,update,delete on public.recs to authenticated;
create policy s_read on public.shops for select using(role_in(id) is not null);
create policy m_read on public.shop_members for select using(user_id=auth.uid() or role_in(shop_id)='admin');
create policy m_upd on public.shop_members for update using(role_in(shop_id)='admin' and role='staff') with check(role='staff');
create policy m_del on public.shop_members for delete using(role_in(shop_id)='admin' and role='staff');
create policy r_read on public.recs for select using(role_in(shop_id) is not null);
create policy r_ins on public.recs for insert with check(role_in(shop_id) is not null);
create policy r_upd on public.recs for update using(role_in(shop_id) is not null) with check(role_in(shop_id) is not null);
create policy r_del on public.recs for delete using(role_in(shop_id)='admin');
