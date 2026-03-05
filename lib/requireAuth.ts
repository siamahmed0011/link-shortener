import { supabase } from "@/lib/supabaseClient";

export async function requireAuthClient() {
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}