-- StudyHub: Core Row Level Security (RLS) Hardening Migration
-- Run this in the Supabase SQL Editor (and test with a non-admin student account).

-- 1. Security helper functions (run with owner privileges, safe search_path)
create or replace function public.is_super_admin()
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.role = 'super_admin'
      and (
        ur.user_id = (select auth.uid())
        or lower(ur.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
      )
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.role in ('super_admin', 'tutor')
      and (
        ur.user_id = (select auth.uid())
        or lower(ur.email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
      )
  );
$$;

create or replace function public.is_group_member(p_course text)
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1
    from public.group_members gm
    where gm.course_code = p_course
      and gm.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_super_admin() from public, anon;
grant execute on function public.is_super_admin() to authenticated;

revoke all on function public.is_staff() from public, anon;
grant execute on function public.is_staff() to authenticated;

revoke all on function public.is_group_member(text) from public, anon;
grant execute on function public.is_group_member(text) to authenticated;

-- 2. Enable RLS on all core tables
alter table if exists public.profiles enable row level security;
alter table if exists public.user_roles enable row level security;
alter table if exists public.courses enable row level security;
alter table if exists public.course_content enable row level security;
alter table if exists public.library_resources enable row level security;
alter table if exists public.moderation_logs enable row level security;
alter table if exists public.enrollments enable row level security;
alter table if exists public.group_members enable row level security;
alter table if exists public.course_progress enable row level security;
alter table if exists public.cgpa_records enable row level security;
alter table if exists public.daily_goals enable row level security;
alter table if exists public.quiz_results enable row level security;
alter table if exists public.studybuddy_chats enable row level security;
alter table if exists public.messages enable row level security;
alter table if exists public.message_pins enable row level security;
alter table if exists public.message_hides enable row level security;
alter table if exists public.message_stars enable row level security;
alter table if exists public.message_reports enable row level security;
alter table if exists public.quiz_questions enable row level security;
alter table if exists public.notifications enable row level security;
alter table if exists public.study_sessions enable row level security;

-- 3. profiles: own row only (+ staff read); public avatar lookups use public.profile_avatars() RPC
drop policy if exists "Authenticated users can read profile avatars" on public.profiles;
drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id or public.is_staff());

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- 4. user_roles: users can read their own role; only super_admin can manage roles
drop policy if exists "Users can read own role" on public.user_roles;
create policy "Users can read own role"
  on public.user_roles for select
  to authenticated
  using (
    user_id = (select auth.uid())
    or lower(email) = lower(coalesce((select auth.jwt()) ->> 'email', ''))
    or public.is_super_admin()
  );

drop policy if exists "Super admins can insert roles" on public.user_roles;
create policy "Super admins can insert roles"
  on public.user_roles for insert
  to authenticated
  with check (public.is_super_admin());

drop policy if exists "Super admins can update roles" on public.user_roles;
create policy "Super admins can update roles"
  on public.user_roles for update
  to authenticated
  using (public.is_super_admin())
  with check (public.is_super_admin());

drop policy if exists "Super admins can delete roles" on public.user_roles;
create policy "Super admins can delete roles"
  on public.user_roles for delete
  to authenticated
  using (public.is_super_admin());

-- 5. courses, course_content, library_resources: authenticated read, staff write
drop policy if exists "Authenticated read courses" on public.courses;
create policy "Authenticated read courses"
  on public.courses for select to authenticated using (true);

drop policy if exists "Staff manage courses" on public.courses;
create policy "Staff manage courses"
  on public.courses for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists "Authenticated read course_content" on public.course_content;
create policy "Authenticated read course_content"
  on public.course_content for select to authenticated using (true);

drop policy if exists "Staff manage course_content" on public.course_content;
create policy "Staff manage course_content"
  on public.course_content for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists "Authenticated read library_resources" on public.library_resources;
create policy "Authenticated read library_resources"
  on public.library_resources for select to authenticated using (true);

drop policy if exists "Staff manage library_resources" on public.library_resources;
create policy "Staff manage library_resources"
  on public.library_resources for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

-- 6. moderation_logs: staff only
drop policy if exists "Staff read moderation_logs" on public.moderation_logs;
create policy "Staff read moderation_logs"
  on public.moderation_logs for select to authenticated
  using (public.is_staff());

drop policy if exists "Staff insert moderation_logs" on public.moderation_logs;
create policy "Staff insert moderation_logs"
  on public.moderation_logs for insert to authenticated
  with check (public.is_staff());

-- 7. Per-student private tables: strictly auth.uid() = user_id
drop policy if exists "Own enrollments" on public.enrollments;
create policy "Own enrollments"
  on public.enrollments for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own course_progress" on public.course_progress;
create policy "Own course_progress"
  on public.course_progress for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own cgpa_records" on public.cgpa_records;
create policy "Own cgpa_records"
  on public.cgpa_records for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own daily_goals" on public.daily_goals;
create policy "Own daily_goals"
  on public.daily_goals for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own quiz_results" on public.quiz_results;
create policy "Own quiz_results"
  on public.quiz_results for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own studybuddy_chats" on public.studybuddy_chats;
create policy "Own studybuddy_chats"
  on public.studybuddy_chats for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own message_hides" on public.message_hides;
create policy "Own message_hides"
  on public.message_hides for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own message_stars" on public.message_stars;
create policy "Own message_stars"
  on public.message_stars for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- 8. group_members: own membership + staff moderation
drop policy if exists "Read group_members" on public.group_members;
create policy "Read group_members"
  on public.group_members for select to authenticated
  using ((select auth.uid()) = user_id or public.is_staff());

drop policy if exists "Join group_members" on public.group_members;
create policy "Join group_members"
  on public.group_members for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Leave or remove group_members" on public.group_members;
create policy "Leave or remove group_members"
  on public.group_members for delete to authenticated
  using ((select auth.uid()) = user_id or public.is_staff());

-- 9. messages, message_pins, message_reports
drop policy if exists "Read group messages" on public.messages;
create policy "Read group messages"
  on public.messages for select to authenticated
  using (public.is_group_member(course_code) or public.is_staff());

drop policy if exists "Send group messages" on public.messages;
create policy "Send group messages"
  on public.messages for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and public.is_group_member(course_code)
    and not exists (
      select 1 from public.courses c
      where c.code = course_code and coalesce(c.is_closed, false)
    )
  );

drop policy if exists "Delete group messages" on public.messages;
create policy "Delete group messages"
  on public.messages for delete to authenticated
  using ((select auth.uid()) = user_id or public.is_staff());

drop policy if exists "Read group pins" on public.message_pins;
create policy "Read group pins"
  on public.message_pins for select to authenticated
  using (public.is_group_member(course_code) or public.is_staff());

drop policy if exists "Manage group pins" on public.message_pins;
create policy "Manage group pins"
  on public.message_pins for all to authenticated
  using (public.is_group_member(course_code) or public.is_staff())
  with check (public.is_group_member(course_code) or public.is_staff());

drop policy if exists "Create message_reports" on public.message_reports;
create policy "Create message_reports"
  on public.message_reports for insert to authenticated
  with check ((select auth.uid()) = reporter);

drop policy if exists "Staff read message_reports" on public.message_reports;
create policy "Staff read message_reports"
  on public.message_reports for select to authenticated
  using (public.is_staff());

-- 10. quiz_questions, notifications, study_sessions
drop policy if exists "Authenticated read quiz_questions" on public.quiz_questions;
create policy "Authenticated read quiz_questions"
  on public.quiz_questions for select to authenticated
  using (true);

drop policy if exists "Staff manage quiz_questions" on public.quiz_questions;
create policy "Staff manage quiz_questions"
  on public.quiz_questions for all to authenticated
  using (public.is_staff()) with check (public.is_staff());

drop policy if exists "Own notifications" on public.notifications;
create policy "Own notifications"
  on public.notifications for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Own study_sessions" on public.study_sessions;
create policy "Own study_sessions"
  on public.study_sessions for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- 11. Storage bucket server-side size & MIME restrictions
update storage.buckets
set
  file_size_limit = 10485760, -- 10 MB
  allowed_mime_types = array[
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'application/pdf',
    'text/plain',
    'text/csv',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'audio/webm',
    'audio/mp4',
    'audio/ogg',
    'audio/mpeg'
  ]
where id = 'forum-files';

update storage.buckets
set
  file_size_limit = 52428800, -- 50 MB
  allowed_mime_types = array['application/pdf']
where id = 'library';
