-- ============================================================
-- STORAGE BUCKET POLICIES
-- Run this AFTER creating the 4 buckets manually in Supabase UI
-- ============================================================

-- ============================================================
-- AVATARS BUCKET (Public)
-- ============================================================

-- Allow authenticated users to upload their own avatar
CREATE POLICY "Users can upload own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'avatars' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow authenticated users to update their own avatar
CREATE POLICY "Users can update own avatar"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'avatars' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow authenticated users to delete their own avatar
CREATE POLICY "Users can delete own avatar"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'avatars' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow public read access to all avatars
CREATE POLICY "Public avatar access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'avatars');

-- ============================================================
-- CERTIFICATES BUCKET (Private)
-- ============================================================

-- Users can upload own certificates
CREATE POLICY "Users upload own certificates"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'certificates' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Users can update own certificates
CREATE POLICY "Users update own certificates"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'certificates' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Users can delete own certificates
CREATE POLICY "Users delete own certificates"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'certificates' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Users can view own certificates
CREATE POLICY "Users view own certificates"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'certificates' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- ============================================================
-- PROJECT-THUMBNAILS BUCKET (Public)
-- ============================================================

-- Users upload own thumbnails
CREATE POLICY "Users upload own thumbnails"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'project-thumbnails' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Users update own thumbnails
CREATE POLICY "Users update own thumbnails"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'project-thumbnails' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Users delete own thumbnails
CREATE POLICY "Users delete own thumbnails"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'project-thumbnails' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Public read access to thumbnails
CREATE POLICY "Public thumbnail access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'project-thumbnails');

-- ============================================================
-- RESUMES BUCKET (Private)
-- ============================================================

-- Users manage own resumes (all operations)
CREATE POLICY "Users manage own resumes"
ON storage.objects FOR ALL
TO authenticated
USING (
  bucket_id = 'resumes' 
  AND auth.uid()::text = (storage.foldername(name))[1]
)
WITH CHECK (
  bucket_id = 'resumes' 
  AND auth.uid()::text = (storage.foldername(name))[1]
);
