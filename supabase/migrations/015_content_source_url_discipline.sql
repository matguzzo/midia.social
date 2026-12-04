-- 015: add source_url and discipline_id to content table
-- source_url: external link (Vimeo, PDF, institutional page, etc.)
-- discipline_id: optional link to a discipline for the triangle pattern

ALTER TABLE content ADD COLUMN IF NOT EXISTS source_url text;
ALTER TABLE content ADD COLUMN IF NOT EXISTS discipline_id uuid REFERENCES disciplines(id) ON DELETE SET NULL;
