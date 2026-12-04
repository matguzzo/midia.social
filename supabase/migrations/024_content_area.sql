-- 024: add area field to content
ALTER TABLE content ADD COLUMN IF NOT EXISTS area text;
