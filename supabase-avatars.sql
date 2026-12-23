-- StudyHub: Profile Avatar Storage & Schema Migration
-- Run this in the Supabase SQL Editor.

-- 1. Add avatar_url column to public.profiles if missing
alter table public.profiles
  add column if not exists avatar_url text;

-- Allow authenticated users to read profile avatars in Forum/Chats
drop policy if exists "Authenticated users can read profile avatars" on public.profiles;
create policy "Authenticated users can read profile avatars"
  on public.profiles for select
  to authenticated
  using (true);

-- 2. Create public 'avatars' storage bucket
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do update set public = true;

-- 3. Storage RLS policies: public read, authenticated write/update/delete own folder only
drop policy if exists "Avatar images are publicly readable" on storage.objects;
create policy "Avatar images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "Users can upload their own avatar" on storage.objects;
create policy "Users can upload their own avatar"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can update their own avatar" on storage.objects;
create policy "Users can update their own avatar"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  )
  with check (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can delete their own avatar" on storage.objects;
create policy "Users can delete their own avatar"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and auth.uid()::text = (storage.foldername(name))[1]
  );
