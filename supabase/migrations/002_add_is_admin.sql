ALTER TABLE public.members ADD COLUMN IF NOT EXISTS is_admin BOOLEAN NOT NULL DEFAULT false;

-- Update RLS helper to use is_admin column instead of user metadata
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.members
    WHERE auth_user_id = auth.uid()
    AND is_admin = true
  );
$$ LANGUAGE sql SECURITY DEFINER;
