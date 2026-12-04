-- 020_admin_rls.sql
-- Fix is_admin() helper and add explicit UPDATE/DELETE policies for admin routes.
-- The existing "Admins can manage all members" FOR ALL policy used the broken
-- is_admin() that checked raw_user_meta_data->>'role'. Admin status is stored
-- in members.is_admin. This migration corrects the helper and adds granular
-- UPDATE/DELETE policies so admin API routes work without the service role key.

-- 1. Fix is_admin() — read from members.is_admin, not auth.users metadata
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.members
    WHERE auth_user_id = auth.uid()
    AND is_admin = true
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- 2. Explicit UPDATE policy for admin status changes (approve, reject, promote)
CREATE POLICY "Admins can update member status"
  ON public.members FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 3. Explicit DELETE policy for duplicate pending-member cleanup on approval
CREATE POLICY "Admins can delete pending duplicate members"
  ON public.members FOR DELETE
  TO authenticated
  USING (public.is_admin());
