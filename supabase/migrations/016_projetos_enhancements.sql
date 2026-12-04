-- 016: projetos enhancements
-- Adds media_type, status, thumbnail_url columns to trabalhos.
-- Migrates discipline_id (single FK) to trabalho_disciplines junction table.

-- ── New columns on trabalhos ──────────────────────────────────────────────────
ALTER TABLE trabalhos ADD COLUMN IF NOT EXISTS thumbnail_url text;
ALTER TABLE trabalhos ADD COLUMN IF NOT EXISTS media_type text;
  -- values: audiovisual | imagem | áudio | novas mídias | performance | texto | outro

ALTER TABLE trabalhos ADD COLUMN IF NOT EXISTS status text;
  -- values: ideia | em andamento | concluído | abandonado

-- ── Junction table: trabalho_disciplines ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS trabalho_disciplines (
  trabalho_id   uuid NOT NULL REFERENCES trabalhos(id) ON DELETE CASCADE,
  discipline_id uuid NOT NULL REFERENCES disciplines(id) ON DELETE CASCADE,
  PRIMARY KEY (trabalho_id, discipline_id)
);

-- ── Migrate existing data ─────────────────────────────────────────────────────
INSERT INTO trabalho_disciplines (trabalho_id, discipline_id)
SELECT id, discipline_id
FROM trabalhos
WHERE discipline_id IS NOT NULL
ON CONFLICT DO NOTHING;

-- ── Drop old column ───────────────────────────────────────────────────────────
ALTER TABLE trabalhos DROP COLUMN IF EXISTS discipline_id;

-- ── RLS on trabalho_disciplines ───────────────────────────────────────────────
ALTER TABLE trabalho_disciplines ENABLE ROW LEVEL SECURITY;

CREATE POLICY "trabalho_disciplines: authenticated read"
  ON trabalho_disciplines FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "trabalho_disciplines: creator insert"
  ON trabalho_disciplines FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM trabalhos
      WHERE id = trabalho_id
        AND created_by = (SELECT id FROM members WHERE auth_user_id = auth.uid())
    )
  );

CREATE POLICY "trabalho_disciplines: creator delete"
  ON trabalho_disciplines FOR DELETE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM trabalhos
      WHERE id = trabalho_id
        AND created_by = (SELECT id FROM members WHERE auth_user_id = auth.uid())
    )
  );

CREATE POLICY "trabalho_disciplines: admin all"
  ON trabalho_disciplines FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM members WHERE auth_user_id = auth.uid() AND is_admin = true
    )
  );
