-- AmaByte white-label platform — Supabase schema (run once in the Supabase SQL Editor).
--
-- What this sets up:
--   * public.orders  — every order placed in the app (customer, items, totals, status)
--   * public.admins  — e-mails allowed to open admin.html and manage all orders
--   * Row Level Security: customers only ever see / create / cancel their own orders;
--     admins (rows in public.admins) see every order and can move it through the status flow.
--
-- After running this file:
--   1. Create the owner's login (in the app: Sign Up, or Supabase Dashboard → Authentication → Users → Add user,
--      with "Auto Confirm User" ticked).
--   2. Register that e-mail as an admin (replace the e-mail):
--        insert into public.admins (email, name) values ('owner@example.com', 'Glorious Kitchen') on conflict (email) do nothing;
--   3. In Authentication → Providers → Email turn OFF "Confirm email" so customers can order right after Sign Up.
--   4. Put the Project URL + anon public key into clients/<slug>.js → window.BACKEND and rebuild.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- tables
create table if not exists public.admins (
  email      text primary key,
  name       text,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id              uuid primary key default gen_random_uuid(),
  code            text unique,
  client_id       text not null default 'glorious-kitchen',
  user_id         uuid references auth.users (id) on delete set null,
  customer_name   text not null default '',
  customer_email  text,
  customer_phone  text not null default '',
  address         text not null default '',
  note            text,
  payment_method  text,
  items           jsonb not null default '[]'::jsonb,
  subtotal        integer not null default 0,
  vat             integer not null default 0,
  delivery        integer not null default 0,
  total           integer not null default 0,
  status          text not null default 'new'
                  check (status in ('new', 'preparing', 'on_the_way', 'delivered', 'cancelled')),
  cancel_reason   text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists orders_client_created_idx on public.orders (client_id, created_at desc);
create index if not exists orders_user_created_idx on public.orders (user_id, created_at desc);

-- ---------------------------------------------------------------- order code + updated_at
create sequence if not exists public.order_code_seq start 1000;

create or replace function public.orders_before_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.code is null or new.code = '' then
    new.code := upper(left(regexp_replace(coalesce(nullif(new.client_id, ''), 'ORD'), '[^a-zA-Z]', '', 'g'), 3))
             || '-' || lpad(nextval('public.order_code_seq')::text, 5, '0');
  end if;
  return new;
end;
$$;

drop trigger if exists orders_before_insert on public.orders;
create trigger orders_before_insert
  before insert on public.orders
  for each row execute function public.orders_before_insert();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists orders_touch_updated_at on public.orders;
create trigger orders_touch_updated_at
  before update on public.orders
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- helpers
-- True when the signed-in user's e-mail is listed in public.admins.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Lets a customer permanently delete their own login. Past orders stay with the restaurant
-- (orders.user_id is set to null by the foreign key), so sales records are never lost.
create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

-- ---------------------------------------------------------------- row level security
alter table public.admins enable row level security;
alter table public.orders enable row level security;

drop policy if exists "read own admin row" on public.admins;
create policy "read own admin row" on public.admins
  for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

drop policy if exists "customers insert own orders" on public.orders;
create policy "customers insert own orders" on public.orders
  for insert to authenticated
  with check (user_id = auth.uid());

drop policy if exists "customers read own orders" on public.orders;
create policy "customers read own orders" on public.orders
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "customers cancel own pending orders" on public.orders;
create policy "customers cancel own pending orders" on public.orders
  for update to authenticated
  using (user_id = auth.uid() and status in ('new', 'preparing'))
  with check (user_id = auth.uid() and status = 'cancelled');

drop policy if exists "admins read all orders" on public.orders;
create policy "admins read all orders" on public.orders
  for select to authenticated
  using (public.is_admin());

drop policy if exists "admins update all orders" on public.orders;
create policy "admins update all orders" on public.orders
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------- privileges
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.orders to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to authenticated;
revoke all on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
