-- 022: trabalhos edit RLS + needs_review flag
-- Extends SELECT policy to include credit members on unpublished rows.
-- Adds UPDATE policy: creator, credit members, or admins can update.
-- Adds needs_review column for tracking post-publish edits awaiting re-approval.

-- ── Drop the old member SELECT policy and replace it ─────────────────────────
-- Migration 021 created "trabalhos: members see published or own".
-- We drop it and replace it with a broader version that also includes credit members.

DROP POLICY IF EXISTS "trabalhos: members see published or own" ON public.trabalhos;

CREATE POLICY "trabalhos: members see published or own or credited"
  ON public.trabalhos FOR SELECT
  TO authenticated
  USING (
    published = true
    OR created_by IN (
      SELECT id FROM public.members WHERE auth_user_id = auth.uid()
    )
    OR id IN (
      SELECT trabalho_id FROM public.trabalho_credits
      WHERE member_id IN (
        SELECT id FROM public.members WHERE auth_user_id = auth.uid()
      )
    )
  );

-- ── UPDATE policy: creator, credit members, or admins ────────────────────────

CREATE POLICY "trabalhos: creator or credits or admin can update"
  ON public.trabalhos FOR UPDATE
  TO authenticated
  USING (
    public.is_admin()
    OR created_by IN (
      SELECT id FROM public.members WHERE auth_user_id = auth.uid()
    )
    OR id IN (
      SELECT trabalho_id FROM public.trabalho_credits
      WHERE member_id IN (
        SELECT id FROM public.members WHERE auth_user_id = auth.uid()
      )
    )
  )
  WITH CHECK (
    public.is_admin()
    OR created_by IN (
      SELECT id FROM public.members WHERE auth_user_id = auth.uid()
    )
    OR id IN (
      SELECT trabalho_id FROM public.trabalho_credits
      WHERE member_id IN (
        SELECT id FROM public.members WHERE auth_user_id = auth.uid()
      )
    )
  );

-- ── needs_review flag ─────────────────────────────────────────────────────────
-- When a published project is edited by a non-admin, it is set back to
-- published = false and needs_review = true, entering the admin queue again.
-- When admin re-publishes, needs_review is cleared to false.

ALTER TABLE trabalhos ADD COLUMN IF NOT EXISTS needs_review boolean NOT NULL DEFAULT false;
