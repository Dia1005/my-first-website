-- ANATOMIE Rouge № 666 — initial schema.
-- All money is stored as integer minor units (e.g. cents).
-- Access is server-side only via the service-role key; RLS denies anon access.

create table if not exists public.shipping_methods (
  id text primary key,
  label text not null,
  price_minor integer not null check (price_minor >= 0),
  currency char(3) not null,
  estimate text,
  countries text[] not null default '{}',
  carrier text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key,
  order_number text not null unique,
  status text not null default 'pending_payment'
    check (status in ('pending_payment','paid','payment_failed','fulfilled','cancelled','refunded')),
  currency char(3) not null,
  subtotal_minor integer not null check (subtotal_minor >= 0),
  shipping_minor integer not null check (shipping_minor >= 0),
  total_minor integer not null check (total_minor >= 0),
  amount_paid_minor integer,
  shipping_method_id text references public.shipping_methods(id),
  shipping_label text not null,
  lines jsonb not null,
  customer jsonb not null,
  delivery_address jsonb not null,
  payment_session_id text unique,
  tracking_number text,
  delivery_status text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists orders_status_idx on public.orders (status);

create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Inventory lives with the backend, never decremented from the client.
create table if not exists public.inventory (
  product_slug text not null,
  variant_id text not null,
  quantity integer not null check (quantity >= 0),
  primary key (product_slug, variant_id)
);

alter table public.shipping_methods enable row level security;
alter table public.orders enable row level security;
alter table public.contact_messages enable row level security;
alter table public.inventory enable row level security;
-- No policies: only the service role (server) can read or write.
