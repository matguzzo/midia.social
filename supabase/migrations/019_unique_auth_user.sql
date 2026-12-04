-- Remove any remaining duplicates first (keep earliest per auth_user_id)
DELETE FROM members
WHERE id NOT IN (
  SELECT DISTINCT ON (auth_user_id) id
  FROM members
  WHERE auth_user_id IS NOT NULL
  ORDER BY auth_user_id, created_at ASC
)
AND auth_user_id IS NOT NULL;

-- Add unique constraint so the database itself prevents duplicates
ALTER TABLE members ADD CONSTRAINT members_auth_user_id_unique UNIQUE (auth_user_id);
