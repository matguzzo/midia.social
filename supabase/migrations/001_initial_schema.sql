-- midialogia.social — Initial Schema
-- Run this in your Supabase SQL editor

-- =============================================
-- MEMBERS
-- =============================================
CREATE TABLE IF NOT EXISTS public.members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  display_name TEXT,
  cohort_year INTEGER NOT NULL CHECK (cohort_year BETWEEN 2004 AND 2030),
  avatar_url TEXT,
  bio TEXT,
  current_role TEXT,
  current_location TEXT,
  portfolio_url TEXT,
  contact_email TEXT,
  phone TEXT,
  linkedin_url TEXT,
  pronouns TEXT,
  current_organization TEXT,
  notable_projects TEXT,
  papers_published TEXT,
  transcript_url TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
  notify_on_update BOOLEAN NOT NULL DEFAULT true,
  accept_news BOOLEAN NOT NULL DEFAULT false,
  verified_at TIMESTAMPTZ,
  completed_course BOOLEAN NOT NULL DEFAULT false,
  last_profile_update TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- VESTIBULAR LIST (pre-loaded, read-only reference)
-- =============================================
CREATE TABLE IF NOT EXISTS public.vestibular_list (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  cohort_year INTEGER NOT NULL CHECK (cohort_year BETWEEN 2004 AND 2030)
);

-- =============================================
-- CONTENT
-- =============================================
CREATE TABLE IF NOT EXISTS public.content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  year INTEGER,
  content_type TEXT NOT NULL CHECK (content_type IN ('film', 'photo', 'audio', 'publication', 'new_media', 'performance')),
  thumbnail_url TEXT,
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('idea', 'in_progress', 'completed', 'dormant')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- MEMBER CONTENT CREDITS
-- =============================================
CREATE TABLE IF NOT EXISTS public.member_content_credits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  content_id UUID NOT NULL REFERENCES public.content(id) ON DELETE CASCADE,
  role TEXT NOT NULL
);

-- =============================================
-- FEED EVENTS
-- =============================================
CREATE TABLE IF NOT EXISTS public.feed_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL CHECK (event_type IN ('new_member', 'new_content', 'profile_update')),
  member_id UUID REFERENCES public.members(id) ON DELETE SET NULL,
  content_id UUID REFERENCES public.content(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================
-- UPDATED_AT TRIGGER
-- =============================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER members_updated_at BEFORE UPDATE ON public.members
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TRIGGER content_updated_at BEFORE UPDATE ON public.content
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vestibular_list ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.member_content_credits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feed_events ENABLE ROW LEVEL SECURITY;

-- Helper: check if current user is a verified member
CREATE OR REPLACE FUNCTION public.is_verified_member()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.members
    WHERE auth_user_id = auth.uid()
    AND status = 'verified'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- Helper: check if current user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM auth.users
    WHERE id = auth.uid()
    AND raw_user_meta_data->>'role' = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER;

-- MEMBERS policies
CREATE POLICY "Verified members can read all members"
  ON public.members FOR SELECT
  USING (public.is_verified_member() OR public.is_admin());

CREATE POLICY "Members can update own profile"
  ON public.members FOR UPDATE
  USING (auth_user_id = auth.uid());

CREATE POLICY "Allow insert during registration"
  ON public.members FOR INSERT
  WITH CHECK (auth_user_id = auth.uid());

CREATE POLICY "Admins can manage all members"
  ON public.members FOR ALL
  USING (public.is_admin());

-- VESTIBULAR LIST policies
CREATE POLICY "Verified members can read vestibular list"
  ON public.vestibular_list FOR SELECT
  USING (public.is_verified_member() OR public.is_admin());

-- CONTENT policies
CREATE POLICY "Verified members can read content"
  ON public.content FOR SELECT
  USING (public.is_verified_member() OR public.is_admin());

CREATE POLICY "Verified members can insert content"
  ON public.content FOR INSERT
  WITH CHECK (public.is_verified_member());

CREATE POLICY "Admins can manage content"
  ON public.content FOR ALL
  USING (public.is_admin());

-- MEMBER CONTENT CREDITS policies
CREATE POLICY "Verified members can read credits"
  ON public.member_content_credits FOR SELECT
  USING (public.is_verified_member() OR public.is_admin());

CREATE POLICY "Verified members can insert credits"
  ON public.member_content_credits FOR INSERT
  WITH CHECK (public.is_verified_member());

-- FEED EVENTS policies
CREATE POLICY "Verified members can read feed"
  ON public.feed_events FOR SELECT
  USING (public.is_verified_member() OR public.is_admin());

CREATE POLICY "System can insert feed events"
  ON public.feed_events FOR INSERT
  WITH CHECK (public.is_verified_member() OR public.is_admin());
