-- 007: Add has_seen_invite_modal and referred_by to members

ALTER TABLE public.members
  ADD COLUMN IF NOT EXISTS has_seen_invite_modal boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS referred_by uuid REFERENCES public.members(id) ON DELETE SET NULL;

-- Backfill: existing verified members have seen the old flow, set to true
UPDATE public.members
SET has_seen_invite_modal = true
WHERE status = 'verified';

-- Index for cohort lookup (used by invite modal)
CREATE INDEX IF NOT EXISTS members_cohort_year_idx
  ON public.members (cohort_year)
  WHERE auth_user_id IS NULL;
