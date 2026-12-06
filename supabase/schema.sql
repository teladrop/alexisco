-- ============================================================
--  Alexis & Co + Casa Haven — Full Supabase Schema
--  Safe to run multiple times — uses IF NOT EXISTS throughout
--  Run in: Dashboard → SQL Editor → Run All
-- ============================================================

create extension if not exists "pgcrypto";

-- ─── Contact Enquiries ────────────────────────────────────────────────────────
create table if not exists contact_enquiries (
  id         uuid        primary key default gen_random_uuid(),
  created_at timestamptz not null    default now(),
  full_name  text        not null,
  email      text        not null,
  phone      text,
  subject    text        not null,
  message    text        not null,
  status     text        not null    default 'new'
             check (status in ('new','read','replied'))
);

-- ─── Booking Requests ─────────────────────────────────────────────────────────
create table if not exists booking_requests (
  id             uuid        primary key default gen_random_uuid(),
  created_at     timestamptz not null    default now(),
  booking_ref    text        not null    unique,
  full_name      text        not null,
  email          text        not null,
  phone          text        not null,
  service        text        not null,
  property_type  text        not null,
  property_size  text        not null,
  preferred_date text        not null,
  preferred_time text        not null,
  location       text        not null,
  instructions   text,
  status         text        not null    default 'pending'
                 check (status in ('pending','confirmed','completed','cancelled'))
);

-- ─── Job Applications ─────────────────────────────────────────────────────────
create table if not exists job_applications (
  id                 uuid        primary key default gen_random_uuid(),
  created_at         timestamptz not null    default now(),
  app_ref            text        not null    unique,
  full_name          text        not null,
  email              text        not null,
  phone              text        not null,
  applicant_location text        not null,
  position           text        not null,
  employment_type    text        not null,
  availability       text        not null,
  experience         text        not null,
  why_us             text        not null,
  education          text        not null,
  skills             text        not null,
  referee_contacts   text,
  cv_url             text,
  status             text        not null    default 'received'
                     check (status in ('received','reviewing','shortlisted','rejected','hired'))
);

-- ─── Newsletter Subscribers ───────────────────────────────────────────────────
create table if not exists newsletter_subscribers (
  id         uuid        primary key default gen_random_uuid(),
  created_at timestamptz not null    default now(),
  email      text        not null    unique,
  status     text        not null    default 'active'
             check (status in ('active','unsubscribed'))
);

-- ─── Shop Orders ──────────────────────────────────────────────────────────────
create table if not exists shop_orders (
  id               uuid          primary key default gen_random_uuid(),
  created_at       timestamptz   not null    default now(),
  order_ref        text          not null    unique,
  paystack_ref     text          not null    unique,
  first_name       text          not null,
  last_name        text          not null,
  email            text          not null,
  phone            text          not null,
  delivery_address text          not null,
  city             text          not null,
  state            text          not null,
  items            jsonb         not null,
  subtotal         numeric(12,2) not null,
  delivery_fee     numeric(12,2) not null    default 0,
  total            numeric(12,2) not null,
  status           text          not null    default 'paid'
                   check (status in ('pending','paid','processing','shipped','delivered','cancelled','refunded')),
  paid_at          timestamptz               default now()
);

-- ─── Shop Categories ──────────────────────────────────────────────────────────
create table if not exists shop_categories (
  id          uuid        primary key default gen_random_uuid(),
  created_at  timestamptz not null    default now(),
  slug        text        not null    unique,
  name        text        not null,
  description text        not null    default '',
  image_url   text,
  sort_order  int                     default 0
);

-- ─── Shop Products ────────────────────────────────────────────────────────────
create table if not exists shop_products (
  id            uuid          primary key default gen_random_uuid(),
  created_at    timestamptz   not null    default now(),
  updated_at    timestamptz   not null    default now(),
  slug          text          not null    unique,
  name          text          not null,
  tagline       text          not null    default '',
  description   text          not null    default '',
  category_slug text          not null,
  price         numeric(12,2) not null,
  compare_price numeric(12,2),
  badge         text,          -- comma-separated: e.g. 'Bestseller,New'
  images        jsonb         not null    default '[]',
  variants      jsonb                     default '[]',
  features      jsonb         not null    default '[]',
  specs         jsonb                     default '[]',
  in_stock      boolean       not null    default true,
  rating        numeric(3,1)              default 5.0,
  review_count  int                       default 0,
  related_slugs jsonb                     default '[]',
  published     boolean       not null    default true
);

-- Auto-update updated_at trigger
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists shop_products_updated_at on shop_products;
create trigger shop_products_updated_at
  before update on shop_products
  for each row execute function update_updated_at();

-- ─── Blog Categories ──────────────────────────────────────────────────────────
create table if not exists blog_categories (
  id         uuid        primary key default gen_random_uuid(),
  created_at timestamptz not null    default now(),
  slug       text        not null    unique,
  name       text        not null,
  sort_order int                     default 0
);

-- ─── Blog Posts ───────────────────────────────────────────────────────────────
create table if not exists blog_posts (
  id           uuid        primary key default gen_random_uuid(),
  created_at   timestamptz not null    default now(),
  updated_at   timestamptz not null    default now(),
  slug         text        not null    unique,
  title        text        not null,
  excerpt      text        not null    default '',
  content      text        not null    default '',
  image_url    text,
  category     text        not null    default 'General',
  author       text        not null    default 'Alexis & Co Team',
  published_at timestamptz             default now(),
  featured     boolean     not null    default false,
  published    boolean     not null    default true
);

drop trigger if exists blog_posts_updated_at on blog_posts;
create trigger blog_posts_updated_at
  before update on blog_posts
  for each row execute function update_updated_at();

-- Drop the old single-value badge constraint (safe — do nothing if already gone)
do $$ begin
  alter table shop_products drop constraint if exists shop_products_badge_check;
exception when others then null;
end $$;

-- ─── Row Level Security ───────────────────────────────────────────────────────
alter table contact_enquiries        enable row level security;
alter table booking_requests         enable row level security;
alter table job_applications         enable row level security;
alter table newsletter_subscribers   enable row level security;
alter table shop_orders              enable row level security;
alter table shop_categories          enable row level security;
alter table shop_products            enable row level security;
alter table blog_categories          enable row level security;
alter table blog_posts               enable row level security;

-- Drop existing policies before recreating (safe re-run)
do $$ begin
  drop policy if exists "anon_insert_contact"      on contact_enquiries;
  drop policy if exists "anon_insert_booking"      on booking_requests;
  drop policy if exists "anon_insert_newsletter"   on newsletter_subscribers;
  drop policy if exists "Public read shop_products"  on shop_products;
  drop policy if exists "Public read shop_categories" on shop_categories;
  drop policy if exists "Public read blog_posts"   on blog_posts;
  drop policy if exists "Public read blog_categories" on blog_categories;
  drop policy if exists "Public can insert contact enquiries"    on contact_enquiries;
  drop policy if exists "Public can insert booking requests"     on booking_requests;
  drop policy if exists "Public can insert newsletter subscribers" on newsletter_subscribers;
end $$;

-- Public INSERT for form submissions (anon role)
create policy "anon_insert_contact"
  on contact_enquiries      for insert to anon with check (true);

create policy "anon_insert_booking"
  on booking_requests       for insert to anon with check (true);

create policy "anon_insert_newsletter"
  on newsletter_subscribers for insert to anon with check (true);

-- Public READ for published shop + blog content
create policy "Public read shop_products"
  on shop_products    for select using (published = true);

create policy "Public read shop_categories"
  on shop_categories  for select using (true);

create policy "Public read blog_posts"
  on blog_posts       for select using (published = true);

create policy "Public read blog_categories"
  on blog_categories  for select using (true);

-- ─── Indexes (all idempotent) ──────────────────────────────────────────────
create index if not exists idx_contact_status      on contact_enquiries(status);
create index if not exists idx_booking_status      on booking_requests(status);
create index if not exists idx_job_app_status      on job_applications(status);
create index if not exists idx_order_status        on shop_orders(status);
create index if not exists idx_product_category    on shop_products(category_slug);
create index if not exists idx_product_published   on shop_products(published);
create index if not exists idx_blog_category       on blog_posts(category);
create index if not exists idx_blog_published      on blog_posts(published);
create index if not exists idx_blog_featured       on blog_posts(featured);

-- ─── Seed default blog categories (safe — on conflict do nothing) ──────────
insert into blog_categories (slug, name, sort_order) values
  ('cleaning-tips',              'Cleaning Tips',               1),
  ('home-care',                  'Home Care',                   2),
  ('office-commercial-cleaning', 'Office & Commercial Cleaning', 3),
  ('laundry-care',               'Laundry Care',                4),
  ('upholstery-care',            'Upholstery Care',             5),
  ('organisation-decluttering',  'Organisation & Decluttering',  6),
  ('healthy-living',             'Healthy Living',              7),
  ('company-news',               'Company News',                8)
on conflict (slug) do nothing;

-- ─── Seed default shop categories (safe — on conflict do nothing) ──────────
insert into shop_categories (slug, name, description, sort_order) values
  ('neck-pillows',        'Neck Pillows & Support',      'Ergonomic neck pillows and posture support for home, office and travel.',   1),
  ('carpets-rugs',        'Carpets & Rugs',              'Handcrafted and machine-made carpets and rugs in a range of styles.',       2),
  ('home-comfort',        'Home Comfort',                'Cushions, throws, bolsters and comfort accessories.',                       3),
  ('adjusters-supports',  'Adjusters & Supports',        'Lumbar supports, posture correctors and ergonomic aids.',                   4),
  ('storage-organisation','Storage & Organisation',      'Premium storage solutions and home management essentials.',                 5),
  ('wellness',            'Wellness & Relaxation',       'Massage tools, relaxation aids and self-care essentials.',                  6)
on conflict (slug) do nothing;
