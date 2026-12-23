-- Rename all MTS library materials to MTH in Supabase library_resources
UPDATE library_resources
SET
  course_code = regexp_replace(course_code, '^MTS\y', 'MTH', 'i'),
  title = regexp_replace(title, '\mMTS\M', 'MTH', 'gi')
WHERE course_code ~* '^MTS\y'
   OR title ~* '\mMTS\M';
