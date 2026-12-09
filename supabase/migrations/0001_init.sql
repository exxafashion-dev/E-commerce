-- EXXA — esquema inicial (borrador). Moneda: COP, valores enteros (pesos, sin centavos).
-- Aplicar con: supabase db push

create extension if not exists "pgcrypto";

-- ───────── Perfiles ─────────
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, phone text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ───────── Catálogo ─────────
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, name text not null, position int not null default 0
);
create table public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, name text not null, description text, year text,
  cover_url text, position int not null default 0
);
create table public.products (
  id uuid primary key default gen_random_uuid(),
  sku text unique not null, slug text unique not null, name text not null,
  short_description text, details text[] not null default '{}',
  price integer not null check (price >= 0),           -- COP
  color text, weight_kg numeric(5,2),
  category_id uuid references public.categories(id),
  collection_id uuid references public.collections(id),
  status text not null default 'draft' check (status in ('draft','published','archived')),
  is_new boolean not null default false,
  position int not null default 0,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  size text not null, stock integer not null default 0 check (stock >= 0),
  unique (product_id, size)
);
create table public.product_media (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  url text not null, type text not null default 'image' check (type in ('image','video')),
  alt text, position int not null default 0
);
create table public.archive_items (
  id uuid primary key default gen_random_uuid(),
  collection_id uuid references public.collections(id) on delete cascade,
  url text not null, type text not null default 'image', caption text, position int not null default 0
);

-- ───────── Pedidos ─────────
create sequence public.order_number_seq start 1001;
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  number text unique not null default ('EXXA-' || nextval('public.order_number_seq')),
  user_id uuid references auth.users(id),
  email text not null, phone text,
  status text not null default 'pending'
    check (status in ('pending','paid','preparing','shipped','delivered','cancelled','refunded')),
  subtotal integer not null, shipping_cost integer not null default 0, discount integer not null default 0,
  total integer not null, currency text not null default 'COP',
  shipping_address jsonb not null,
  payment_provider text, payment_ref text unique,
  carrier text, tracking_code text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  variant_id uuid references public.product_variants(id),
  name text not null, size text, color text,
  unit_price integer not null, qty integer not null check (qty > 0)
);
create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null, created_at timestamptz not null default now()
);

-- ───────── RLS ─────────
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_media enable row level security;
alter table public.archive_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy "profiles: self read"  on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles: self update (no role)" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid() and role = 'customer');

-- Lectura pública del catálogo
create policy "categories: public read" on public.categories for select using (true);
create policy "collections: public read" on public.collections for select using (true);
create policy "products: public read published" on public.products for select using (status = 'published' or public.is_admin());
create policy "variants: public read" on public.product_variants for select
  using (exists (select 1 from public.products p where p.id = product_id and (p.status = 'published' or public.is_admin())));
create policy "media: public read" on public.product_media for select
  using (exists (select 1 from public.products p where p.id = product_id and (p.status = 'published' or public.is_admin())));
create policy "archive: public read" on public.archive_items for select using (true);

-- Escritura solo admin
create policy "categories: admin write" on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "collections: admin write" on public.collections for all using (public.is_admin()) with check (public.is_admin());
create policy "products: admin write" on public.products for all using (public.is_admin()) with check (public.is_admin());
create policy "variants: admin write" on public.product_variants for all using (public.is_admin()) with check (public.is_admin());
create policy "media: admin write" on public.product_media for all using (public.is_admin()) with check (public.is_admin());
create policy "archive: admin write" on public.archive_items for all using (public.is_admin()) with check (public.is_admin());

-- Pedidos: el cliente ve los suyos; NADIE escribe desde el navegador (solo Edge Functions con service_role)
create policy "orders: own read" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "orders: admin update" on public.orders for update using (public.is_admin());
create policy "order_items: own read" on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id and (o.user_id = auth.uid() or public.is_admin())));
-- newsletter: sin políticas de lectura/escritura públicas → alta vía Edge Function

-- ───────── Storage (crear en el panel o por CLI) ─────────
-- buckets públicos de lectura: products, archive, site. Escritura solo admin.
