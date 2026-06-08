-- Fix infinite recursion in profiles RLS policies
-- We'll create a security definer function to safely get the current user's role

-- Drop old recursive policy
drop policy if exists "profiles: admin read all" on public.profiles;

-- Create safe role-getting function (security definer so it bypasses RLS)
create or replace function public.get_current_user_role()
returns text
language plpgsql
security definer
set search_path = public
as $$
begin
  return (
    select role from public.profiles
    where id = auth.uid()
    limit 1
  );
end;
$$;

-- Create new non-recursive admin read policy
create policy "profiles: admin read all"
  on public.profiles for select
  using (get_current_user_role() = 'admin');

-- Update other admin policies to use get_current_user_role()
drop policy if exists "products: admin insert" on public.products;
drop policy if exists "products: admin update" on public.products;
drop policy if exists "products: admin delete" on public.products;
drop policy if exists "orders: admin all" on public.orders;
drop policy if exists "order_items: admin all" on public.order_items;
drop policy if exists "products storage: admin upload" on storage.objects;
drop policy if exists "products storage: admin delete" on storage.objects;

-- Recreate policies with non-recursive checks
create policy "products: admin insert"
  on public.products for insert
  with check (get_current_user_role() = 'admin');

create policy "products: admin update"
  on public.products for update
  using (get_current_user_role() = 'admin');

create policy "products: admin delete"
  on public.products for delete
  using (get_current_user_role() = 'admin');

create policy "orders: admin all"
  on public.orders for all
  using (get_current_user_role() = 'admin');

create policy "order_items: admin all"
  on public.order_items for all
  using (get_current_user_role() = 'admin');

create policy "products storage: admin upload"
  on storage.objects for insert
  with check (
    bucket_id = 'products'
    and get_current_user_role() = 'admin'
  );

create policy "products storage: admin delete"
  on storage.objects for delete
  using (
    bucket_id = 'products'
    and get_current_user_role() = 'admin'
  );
