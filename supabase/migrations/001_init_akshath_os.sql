-- ============================================================================
-- AKSHATH.OS // Supabase PostgreSQL Schema Migration
-- ============================================================================

-- 1. Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'unread'
    CHECK (status IN ('unread', 'read', 'replied', 'archived')),
  ip_hash TEXT
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON public.contact_messages (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_messages_status
  ON public.contact_messages (status);
CREATE INDEX IF NOT EXISTS idx_contact_messages_dedup
  ON public.contact_messages (LOWER(email), created_at DESC);

-- 2. Connection Center Inquiries Table (includes Admin Inbox fields)
CREATE TABLE IF NOT EXISTS public.connection_inquiries (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ,
  mode TEXT NOT NULL
    CHECK (mode IN ('direct-contact', 'start-project', 'find-teammate', 'freelance-services', 'partnerships')),
  mode_title TEXT NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  primary_title TEXT NOT NULL,
  summary_body TEXT NOT NULL,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  attachment JSONB,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'reviewed', 'in-progress', 'completed', 'archived')),
  private_notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_connection_inquiries_created_at
  ON public.connection_inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_connection_inquiries_mode
  ON public.connection_inquiries (mode);
CREATE INDEX IF NOT EXISTS idx_connection_inquiries_status
  ON public.connection_inquiries (status);
CREATE INDEX IF NOT EXISTS idx_connection_inquiries_dedup
  ON public.connection_inquiries (mode, LOWER(email), created_at DESC);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_connection_inquiries_updated_at ON public.connection_inquiries;
CREATE TRIGGER trg_connection_inquiries_updated_at
  BEFORE UPDATE ON public.connection_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 3. Collaboration Requests Table
CREATE TABLE IF NOT EXISTS public.collaboration_submissions (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  category TEXT NOT NULL,
  category_id TEXT NOT NULL
    CHECK (category_id IN ('start-project', 'find-teammate', 'hackathon', 'open-source', 'internship')),
  project_title TEXT NOT NULL,
  description TEXT NOT NULL,
  required_skills TEXT NOT NULL,
  expected_timeline TEXT NOT NULL,
  portfolio_url TEXT,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'reviewed', 'contacted', 'archived')),
  ip_hash TEXT
);

CREATE INDEX IF NOT EXISTS idx_collaboration_submissions_created_at
  ON public.collaboration_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_collaboration_submissions_status
  ON public.collaboration_submissions (status);
CREATE INDEX IF NOT EXISTS idx_collaboration_submissions_category_id
  ON public.collaboration_submissions (category_id);

-- ============================================================================
-- 4. Row Level Security (RLS) & Privilege Hardening
-- ============================================================================
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.connection_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collaboration_submissions ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.contact_messages FROM anon, authenticated;
REVOKE ALL ON TABLE public.connection_inquiries FROM anon, authenticated;
REVOKE ALL ON TABLE public.collaboration_submissions FROM anon, authenticated;
