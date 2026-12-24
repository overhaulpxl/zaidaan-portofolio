import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Next.js keeps fetch results between deploys. A per-deployment header changes
// the cache key, so every deploy reads fresh data. Unset in the browser and locally.
export const deploymentHeaders: Record<string, string> = process.env.VERCEL_DEPLOYMENT_ID
  ? { "x-deployment-id": process.env.VERCEL_DEPLOYMENT_ID }
  : {};

// Placeholder keeps module import side-effect free. Callers must check
// isSupabaseConfigured before issuing network requests; without config
// every data fetcher returns its static fallback.
export const supabase = createClient(
  supabaseUrl || "https://placeholder.invalid",
  supabaseAnonKey || "placeholder-anon-key",
  { global: { headers: deploymentHeaders } }
);
