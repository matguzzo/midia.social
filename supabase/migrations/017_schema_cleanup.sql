-- 017: Schema cleanup
-- Remove deprecated type system (media_type text column replaces type_id FK)
ALTER TABLE trabalhos DROP COLUMN IF EXISTS type_id;
DROP TABLE IF EXISTS trabalho_types;

-- Remove deprecated profile fields (replaced by trabalhos + content links)
ALTER TABLE members DROP COLUMN IF EXISTS notable_projects;
ALTER TABLE members DROP COLUMN IF EXISTS papers_published;

-- Add provenance tracking to vestibular list
ALTER TABLE vestibular_list ADD COLUMN IF NOT EXISTS source text;
