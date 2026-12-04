-- 018: thumbnails Storage bucket — public bucket + RLS policies
-- Path convention: thumbnails/{trabalho_id}.{ext}  (e.g. "abc-uuid.jpg")
-- The bucket is public so getPublicUrl() URLs are accessible without auth.
-- RLS ensures only the creator of a trabalho can upload/update/delete its thumbnail.

-- ── Create bucket (public) ────────────────────────────────────────────────────
INSERT INTO storage.buckets (id, name, public)
VALUES ('thumbnails', 'thumbnails', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- ── Drop old policies if they exist (idempotent re-run) ───────────────────────
DROP POLICY IF EXISTS "Trabalho owners can upload thumbnail"   ON storage.objects;
DROP POLICY IF EXISTS "Trabalho owners can update thumbnail"   ON storage.objects;
DROP POLICY IF EXISTS "Trabalho owners can delete thumbnail"   ON storage.objects;
DROP POLICY IF EXISTS "Public read access for thumbnails"      ON storage.objects;

-- ── INSERT: authenticated user may upload to a trabalho they created ──────────
-- Path must be "{trabalho_id}.{ext}". The first segment (before the dot) must
-- match a trabalho whose created_by member has auth_user_id = auth.uid().
CREATE POLICY "Trabalho owners can upload thumbnail"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'thumbnails'
  AND EXISTS (
    SELECT 1
    FROM public.trabalhos t
    JOIN public.members m ON m.id = t.created_by
    WHERE m.auth_user_id = auth.uid()
      AND t.id::text = SPLIT_PART(name, '.', 1)
  )
);

-- ── UPDATE: same ownership check for upsert ───────────────────────────────────
CREATE POLICY "Trabalho owners can update thumbnail"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'thumbnails'
  AND EXISTS (
    SELECT 1
    FROM public.trabalhos t
    JOIN public.members m ON m.id = t.created_by
    WHERE m.auth_user_id = auth.uid()
      AND t.id::text = SPLIT_PART(name, '.', 1)
  )
)
WITH CHECK (
  bucket_id = 'thumbnails'
  AND EXISTS (
    SELECT 1
    FROM public.trabalhos t
    JOIN public.members m ON m.id = t.created_by
    WHERE m.auth_user_id = auth.uid()
      AND t.id::text = SPLIT_PART(name, '.', 1)
  )
);

-- ── DELETE: owners can remove thumbnail ───────────────────────────────────────
CREATE POLICY "Trabalho owners can delete thumbnail"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'thumbnails'
  AND EXISTS (
    SELECT 1
    FROM public.trabalhos t
    JOIN public.members m ON m.id = t.created_by
    WHERE m.auth_user_id = auth.uid()
      AND t.id::text = SPLIT_PART(name, '.', 1)
  )
);

-- ── SELECT: public bucket — explicit read policy ──────────────────────────────
CREATE POLICY "Public read access for thumbnails"
ON storage.objects
FOR SELECT
USING (bucket_id = 'thumbnails');
