import { createClient, SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;

/**
 * Check if server-side Supabase credentials are configured.
 * Strictly server-side: never exposed to browser or NEXT_PUBLIC_ variables.
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

/**
 * Returns a privileged server-side Supabase client using the service role key.
 * Returns null if Supabase environment variables are not configured.
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  if (typeof window !== "undefined") {
    throw new Error("getSupabaseServerClient must only be called on the server.");
  }

  const url = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceRoleKey) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient(url, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return cachedClient;
}
