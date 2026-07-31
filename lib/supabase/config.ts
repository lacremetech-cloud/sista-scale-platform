/**
 * Configuration Supabase (lecture d'environnement).
 *
 * Seule la clé « publishable » (anon) est utilisée côté application.
 * Aucune clé `service_role`. Le build/CI doit compiler SANS secrets : les
 * helpers ne lisent l'environnement qu'à l'exécution.
 */
export function getSupabaseEnv(): { url?: string; key?: string } {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    key: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  };
}

export function isSupabaseConfigured(): boolean {
  const { url, key } = getSupabaseEnv();
  return Boolean(url && key);
}

export function requireSupabaseEnv(): { url: string; key: string } {
  const { url, key } = getSupabaseEnv();
  if (!url || !key) {
    throw new Error(
      "Supabase n'est pas configuré. Renseigne NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY dans .env.local.",
    );
  }
  return { url, key };
}
