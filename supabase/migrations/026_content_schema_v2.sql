-- 026: content schema v2
-- - add autor (free-text) and fichamento (annotations) columns
-- - replace single discipline_id with many-to-many content_disciplines
-- - status column stays in DB but is no longer used by the application

-- 1. Add new columns
ALTER TABLE content ADD COLUMN IF NOT EXISTS autor text;
ALTER TABLE content ADD COLUMN IF NOT EXISTS fichamento text;

-- 2. Create junction table for multiple disciplines
CREATE TABLE IF NOT EXISTS content_disciplines (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  content_id uuid NOT NULL REFERENCES content(id) ON DELETE CASCADE,
  discipline_id uuid NOT NULL REFERENCES disciplines(id) ON DELETE CASCADE,
  UNIQUE (content_id, discipline_id)
);

-- 3. Migrate existing discipline_id → content_disciplines
INSERT INTO content_disciplines (content_id, discipline_id)
SELECT id, discipline_id
FROM content
WHERE discipline_id IS NOT NULL
ON CONFLICT DO NOTHING;

-- 4. Drop old single discipline_id column (safe after migration)
ALTER TABLE content DROP COLUMN IF EXISTS discipline_id;

-- 5. RLS: same visibility as content table
ALTER TABLE content_disciplines ENABLE ROW LEVEL SECURITY;

CREATE POLICY "content_disciplines: authenticated can read"
  ON content_disciplines FOR SELECT TO authenticated USING (true);

CREATE POLICY "content_disciplines: creator or admin can insert"
  ON content_disciplines FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.auth_user_id = auth.uid()
        AND (
          m.is_admin
          OR EXISTS (
            SELECT 1 FROM member_content_credits mcc
            WHERE mcc.content_id = content_id AND mcc.member_id = m.id
          )
        )
    )
  );

CREATE POLICY "content_disciplines: creator or admin can delete"
  ON content_disciplines FOR DELETE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM members m
      WHERE m.auth_user_id = auth.uid()
        AND (
          m.is_admin
          OR EXISTS (
            SELECT 1 FROM member_content_credits mcc
            WHERE mcc.content_id = content_id AND mcc.member_id = m.id
          )
        )
    )
  );
