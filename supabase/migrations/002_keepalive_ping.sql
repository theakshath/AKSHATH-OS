-- ============================================================================
-- AKSHATH.OS // Supabase Keep-Alive Heartbeat Table & Anonymous Read Policy
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.keepalive_ping (
  id INTEGER PRIMARY KEY,
  last_ping TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.keepalive_ping (id)
VALUES (1)
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.keepalive_ping ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anonymous select on keepalive_ping" ON public.keepalive_ping;
CREATE POLICY "Allow anonymous select on keepalive_ping"
  ON public.keepalive_ping
  FOR SELECT
  TO anon
  USING (true);

GRANT USAGE ON SCHEMA public TO anon;
GRANT SELECT ON TABLE public.keepalive_ping TO anon;
