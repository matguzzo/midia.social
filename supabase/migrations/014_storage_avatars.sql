-- 014: avatars Storage bucket — public bucket + RLS policies
-- Path convention: avatars/{members.id}.{ext}  (e.g. "abc-uuid.jpg")
-- The bucket is public so getPublicUrl() URLs are accessible without auth.
-- RLS ensures each member can only upload/update their own avatar path.

-- ── Create bucket (public) ────────────────────────────────────────────────────
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- ── Drop old policies if they exist (idempotent re-run) ───────────────────────
DROP POLICY IF EXISTS "Members can upload their own avatar"  ON storage.objects;
DROP POLICY IF EXISTS "Members can update their own avatar"  ON storage.objects;
DROP POLICY IF EXISTS "Members can delete their own avatar"  ON storage.objects;
DROP POLICY IF EXISTS "Public read access for avatars"       ON storage.objects;

-- ── INSERT: authenticated user may upload to their own member path ────────────
-- Path must start with the member's UUID (e.g. "abc123.jpg" or "abc123.png").
CREATE POLICY "Members can upload their own avatar"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'avatars'
  AND EXISTS (
    SELECT 1 FROM public.members
    WHERE auth_user_id = auth.uid()
      AND id::text = SPLIT_PART(name, '.', 1)
  )
);

-- ── UPDATE: same ownership check for upsert ───────────────────────────────────
CREATE POLICY "Members can update their own avatar"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'avatars'
  AND EXISTS (
    SELECT 1 FROM public.members
    WHERE auth_user_id = auth.uid()
      AND id::text = SPLIT_PART(name, '.', 1)
  )
)
WITH CHECK (
  bucket_id = 'avatars'
  AND EXISTS (
    SELECT 1 FROM public.members
    WHERE auth_user_id = auth.uid()
      AND id::text = SPLIT_PART(name, '.', 1)
  )
);

-- ── DELETE: members can remove their own avatar ───────────────────────────────
CREATE POLICY "Members can delete their own avatar"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'avatars'
  AND EXISTS (
    SELECT 1 FROM public.members
    WHERE auth_user_id = auth.uid()
      AND id::text = SPLIT_PART(name, '.', 1)
  )
);

-- ── SELECT: public bucket makes read automatic, but be explicit ───────────────
CREATE POLICY "Public read access for avatars"
ON storage.objects
FOR SELECT
USING (bucket_id = 'avatars');
