-- 021: project moderation
-- Adds published/published_at columns to trabalhos.
-- Scopes trabalhos SELECT: members see only published rows OR their own.
-- Adds admin DELETE policy on feed_events.

-- ── New columns ───────────────────────────────────────────────────────────────
ALTER TABLE trabalhos ADD COLUMN IF NOT EXISTS published boolean NOT NULL DEFAULT false;
ALTER TABLE trabalhos ADD COLUMN IF NOT EXISTS published_at timestamptz;

-- ── Scope trabalhos SELECT ────────────────────────────────────────────────────
-- Migration 005 created a blanket "trabalhos: authenticated read" policy that
-- allows all authenticated users to see all rows. We drop it and replace it with
-- two narrower policies: one for regular members (published OR own) and one for
-- admins (all rows).

DROP POLICY IF EXISTS "trabalhos: authenticated read" ON trabalhos;

CREATE POLICY "trabalhos: members see published or own"
  ON public.trabalhos FOR SELECT
  TO authenticated
  USING (
    published = true
    OR created_by IN (
      SELECT id FROM public.members WHERE auth_user_id = auth.uid()
    )
  );

CREATE POLICY "trabalhos: admins see all"
  ON public.trabalhos FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- ── Admin DELETE on feed_events ───────────────────────────────────────────────
-- Migration 001 has no DELETE policy on feed_events. Admins need to be able to
-- remove feed events (e.g. when hiding or rejecting moderated content).

CREATE POLICY "feed_events: admins delete"
  ON public.feed_events FOR DELETE
  TO authenticated
  USING (public.is_admin());
