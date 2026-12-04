-- midialogia.social — Storage: transcripts bucket + RLS
-- Run this in your Supabase SQL editor

-- =============================================
-- CREATE TRANSCRIPTS BUCKET
-- =============================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('transcripts', 'transcripts', false)
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- RLS POLICIES FOR storage.objects
-- =============================================

-- Allow authenticated users to upload their own transcript
-- Path must be: <auth_user_id>/transcript.pdf
CREATE POLICY "Members can upload their own transcript"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'transcripts'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow authenticated users to read their own transcript
CREATE POLICY "Members can read their own transcript"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'transcripts'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Allow authenticated users to overwrite their own transcript (upsert)
CREATE POLICY "Members can update their own transcript"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'transcripts'
  AND (storage.foldername(name))[1] = auth.uid()::text
);

-- Admins can read any transcript (for verification)
CREATE POLICY "Admins can read all transcripts"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'transcripts'
  AND public.is_admin()
);
