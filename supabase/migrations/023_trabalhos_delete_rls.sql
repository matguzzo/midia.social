-- 023: trabalhos DELETE policy
-- Only the creator or an admin can delete a project.
-- Credit members can edit but not delete.

CREATE POLICY "trabalhos: creator or admin can delete"
  ON public.trabalhos FOR DELETE
  TO authenticated
  USING (
    public.is_admin()
    OR created_by IN (
      SELECT id FROM public.members WHERE auth_user_id = auth.uid()
    )
  );
