-- StudyHub: Profile Avatar Storage & Schema Migration
-- Run this in the Supabase SQL Editor.

-- 1. Add avatar_url column to public.profiles if missing
alter table public.profiles
  add column if not exists avatar_url text;

-- Restrict public.profiles SELECT to the owner (and staff), and expose only
-- public avatar fields via a SECURITY DEFINER RPC for Forum/Chats.
drop policy if exists "Authenticated users can read profile avatars" on public.profiles;
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create or replace function public.profile_avatars(user_ids uuid[])
returns table (id uuid, full_name text, avatar_url text)
language sql
security definer
set search_path = ''
as $$
  select p.id, p.full_name, p.avatar_url
  from public.profiles p
  where p.id = any(user_ids);
$$;

revoke all on function public.profile_avatars(uuid[]) from public, anon;
grant execute on function public.profile_avatars(uuid[]) to authenticated;

-- 2. Create public 'avatars' storage bucket with server-side MIME & 2 MB size limits
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update set
  public = true,
  file_size_limit = 2097152,
  allowed_mime_types = array['image/png', 'image/jpeg', 'image/webp'];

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
