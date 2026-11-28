-- ============================================================
--  Supabase Storage Setup
--  Run this in: Dashboard → SQL Editor
--  Also create the buckets manually in: Dashboard → Storage
-- ============================================================

-- ─── product-images bucket ────────────────────────────────────────────────────
-- Create via Dashboard: Storage → New Bucket → "product-images" → Public = TRUE
-- Then run these policies:

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

-- Allow public read (so product images load on the shop)
drop policy if exists "Public read product-images" on storage.objects;
create policy "Public read product-images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Only authenticated users (admins) can upload/delete
drop policy if exists "Auth upload product-images" on storage.objects;
create policy "Auth upload product-images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

drop policy if exists "Auth delete product-images" on storage.objects;
create policy "Auth delete product-images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images');

-- ─── job-applications bucket ──────────────────────────────────────────────────
-- Create via Dashboard: Storage → New Bucket → "job-applications" → Public = FALSE

insert into storage.buckets (id, name, public)
values ('job-applications', 'job-applications', false)
on conflict (id) do nothing;

-- Only service role can read (via signed URLs in API routes)
-- No public policies needed — service role bypasses RLS
