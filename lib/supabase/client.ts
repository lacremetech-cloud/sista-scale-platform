import { createBrowserClient } from "@supabase/ssr";
import { requireSupabaseEnv } from "@/lib/supabase/config";

/**
 * Client Supabase côté navigateur (@supabase/ssr).
 * À n'instancier qu'au sein d'un gestionnaire d'événement client, jamais au
 * rendu de module (pour ne pas s'exécuter au build sans secrets).
 */
export function createSupabaseBrowserClient() {
  const { url, key } = requireSupabaseEnv();
  return createBrowserClient(url, key);
}
