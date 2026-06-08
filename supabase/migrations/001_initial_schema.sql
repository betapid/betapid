-- ============================================================
-- BetaPID - Full Supabase Schema
-- Migrated from Laravel / MySQL
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- 1. EXTENSIONS
-- ─────────────────────────────────────────────────────────────
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────────────────────────
-- 2. PROFILES  (extends auth.users)
-- ─────────────────────────────────────────────────────────────
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null default '',
  email       text not null default '',
  role        text not null default 'user' check (role in ('user', 'admin')),
  avatar      text,
  provider    text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can read/update their own profile
create policy "profiles: owner read"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles: owner update"
  on public.profiles for update
  using (auth.uid() = id);

-- Admins can read all profiles
create policy "profiles: admin read all"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, name, email, role, avatar, provider)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    'user',
    null,
    coalesce(new.raw_app_meta_data->>'provider', 'email')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- 3. PRODUCTS
-- ─────────────────────────────────────────────────────────────
create table public.products (
  id              bigserial primary key,
  name            text not null,
  description     text,
  price           numeric(10, 2) not null,
  image           text,
  is_featured     boolean not null default true,
  is_best_seller  boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table public.products enable row level security;

-- Public read
create policy "products: public read"
  on public.products for select
  using (true);

-- Admin write
create policy "products: admin insert"
  on public.products for insert
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "products: admin update"
  on public.products for update
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "products: admin delete"
  on public.products for delete
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create trigger products_updated_at
  before update on public.products
  for each row execute procedure public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- 4. ORDERS
-- ─────────────────────────────────────────────────────────────
create table public.orders (
  id          bigserial primary key,
  user_id     uuid not null references public.profiles(id) on delete restrict,
  name        text not null,
  phone       text not null,
  address     text not null,
  total       numeric(10, 2) not null,
  status      text not null default 'pending'
                check (status in ('pending', 'paid', 'failed', 'cancelled')),
  tran_id     text unique,   -- SSLCommerz transaction id (order id cast to text)
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.orders enable row level security;

-- Users see their own orders
create policy "orders: owner read"
  on public.orders for select
  using (auth.uid() = user_id);

create policy "orders: owner insert"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- Admins see all orders
create policy "orders: admin all"
  on public.orders for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create trigger orders_updated_at
  before update on public.orders
  for each row execute procedure public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- 5. ORDER ITEMS
-- ─────────────────────────────────────────────────────────────
create table public.order_items (
  id          bigserial primary key,
  order_id    bigint not null references public.orders(id) on delete cascade,
  product_id  bigint not null references public.products(id) on delete restrict,
  price       numeric(10, 2) not null,  -- price at time of order
  qty         integer not null check (qty > 0),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.order_items enable row level security;

create policy "order_items: owner read"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid()
    )
  );

create policy "order_items: owner insert"
  on public.order_items for insert
  with check (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid()
    )
  );

create policy "order_items: admin all"
  on public.order_items for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create trigger order_items_updated_at
  before update on public.order_items
  for each row execute procedure public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- 6. STORAGE BUCKET FOR PRODUCT IMAGES
-- ─────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict do nothing;

create policy "products storage: public read"
  on storage.objects for select
  using (bucket_id = 'products');

create policy "products storage: admin upload"
  on storage.objects for insert
  with check (
    bucket_id = 'products'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

create policy "products storage: admin delete"
  on storage.objects for delete
  using (
    bucket_id = 'products'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- ─────────────────────────────────────────────────────────────
-- 7. HELPER: GET CURRENT USER ROLE
-- ─────────────────────────────────────────────────────────────
create or replace function public.get_my_role()
returns text language sql security definer as $$
  select role from public.profiles where id = auth.uid();
$$;
