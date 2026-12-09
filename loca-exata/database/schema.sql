create table public.catalog_admins(user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.catalog_admins enable row level security;
revoke all on public.catalog_admins from anon, authenticated;
grant select on public.catalog_admins to authenticated;
create policy "Administrators see own membership" on public.catalog_admins for select to authenticated using(user_id=(select auth.uid()));
create table public.catalog_items(
 slug text primary key check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug)<=120),
 name text not null check(length(trim(name)) between 2 and 160),
 description text not null check(length(trim(description)) between 3 and 5000),
 category text not null check(length(category) between 2 and 60),
 kind text not null check(kind in ('equipment','generator')),
 photo_url text not null default '' check(length(photo_url)<=2000 and (photo_url='' or photo_url ~ '^/images/' or photo_url ~ '^https://bmurpntzsolbrlylubqn.supabase.co/storage/v1/object/public/catalog-photos/')),
 photo_note text not null default '' check(length(photo_note)<=500),
 photo_original text not null default '' check(length(photo_original)<=2000 and (photo_original='' or photo_original ~ '^/images/')),
 status text not null default 'draft' check(status in ('draft','published')),
 details jsonb not null default '{}' check(jsonb_typeof(details)='object'),
 sort_order integer not null default 1000,
 revision integer not null default 1,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.catalog_items enable row level security;
revoke all on public.catalog_items from anon, authenticated;
grant select on public.catalog_items to anon, authenticated;
grant insert,update on public.catalog_items to authenticated;
create policy "Published items visible" on public.catalog_items for select to anon,authenticated using(status='published');
create policy "Admin sees drafts" on public.catalog_items for select to authenticated using(exists(select 1 from public.catalog_admins where user_id=(select auth.uid())));
create policy "Admin inserts items" on public.catalog_items for insert to authenticated with check(exists(select 1 from public.catalog_admins where user_id=(select auth.uid())));
create policy "Admin updates items" on public.catalog_items for update to authenticated using(exists(select 1 from public.catalog_admins where user_id=(select auth.uid()))) with check(exists(select 1 from public.catalog_admins where user_id=(select auth.uid())));
create function public.catalog_touch() returns trigger language plpgsql security invoker set search_path='' as $$ begin new.updated_at=now();new.revision=old.revision+1;new.slug=old.slug;return new;end $$;
create trigger catalog_touch before update on public.catalog_items for each row execute function public.catalog_touch();
create index catalog_published_order on public.catalog_items(status,sort_order);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('catalog-photos','catalog-photos',true,5242880,array['image/jpeg','image/png','image/webp']);
create policy "Admin uploads catalog photos" on storage.objects for insert to authenticated with check(bucket_id='catalog-photos' and exists(select 1 from public.catalog_admins where user_id=(select auth.uid())));
create policy "Admin reads uploads" on storage.objects for select to authenticated using(bucket_id='catalog-photos' and exists(select 1 from public.catalog_admins where user_id=(select auth.uid())));
create table public.admin_bootstrap(id integer primary key check(id=1), token_hash text not null, claimed_at timestamptz, expires_at timestamptz not null);
alter table public.admin_bootstrap enable row level security;
revoke all on public.admin_bootstrap from anon, authenticated;
