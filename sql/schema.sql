create extension if not exists pgcrypto;

create table if not exists public.saved_products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  asin text not null,
  title text not null,
  image text,
  marketplace text not null,
  price numeric,
  rating numeric,
  reviews integer,
  brand text,
  category text,
  sales_rank integer,
  bought_past_month integer,
  estimated_monthly_sales integer,
  estimated_monthly_revenue numeric,
  opportunity_score numeric,
  recommendation text,
  created_at timestamptz not null default now()
);

create table if not exists public.search_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  query text not null,
  marketplace text not null,
  result_count integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.tracked_products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  asin text not null,
  marketplace text not null,
  title text not null,
  image text,
  last_price numeric,
  last_sales_rank integer,
  last_bought_past_month integer,
  last_estimated_sales integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  asin text not null,
  marketplace text not null,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.cache_product_results (
  id uuid primary key default gen_random_uuid(),
  cache_key text not null unique,
  provider text not null,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.saved_products enable row level security;
alter table public.search_history enable row level security;
alter table public.tracked_products enable row level security;
alter table public.product_notes enable row level security;

create policy "saved_products_select_own"
on public.saved_products for select
using (auth.uid() = user_id);

create policy "saved_products_insert_own"
on public.saved_products for insert
with check (auth.uid() = user_id);

create policy "saved_products_update_own"
on public.saved_products for update
using (auth.uid() = user_id);

create policy "saved_products_delete_own"
on public.saved_products for delete
using (auth.uid() = user_id);

create policy "search_history_select_own"
on public.search_history for select
using (auth.uid() = user_id);

create policy "search_history_insert_own"
on public.search_history for insert
with check (auth.uid() = user_id);

create policy "search_history_delete_own"
on public.search_history for delete
using (auth.uid() = user_id);

create policy "tracked_products_select_own"
on public.tracked_products for select
using (auth.uid() = user_id);

create policy "tracked_products_insert_own"
on public.tracked_products for insert
with check (auth.uid() = user_id);

create policy "tracked_products_update_own"
on public.tracked_products for update
using (auth.uid() = user_id);

create policy "tracked_products_delete_own"
on public.tracked_products for delete
using (auth.uid() = user_id);

create policy "product_notes_select_own"
on public.product_notes for select
using (auth.uid() = user_id);

create policy "product_notes_insert_own"
on public.product_notes for insert
with check (auth.uid() = user_id);

create policy "product_notes_update_own"
on public.product_notes for update
using (auth.uid() = user_id);

create policy "product_notes_delete_own"
on public.product_notes for delete
using (auth.uid() = user_id);
