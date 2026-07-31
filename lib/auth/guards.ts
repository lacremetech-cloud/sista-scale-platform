import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

/** Utilisateur courant vérifié CÔTÉ SERVEUR, ou null. */
export async function getSessionUser(): Promise<User | null> {
  // Sans configuration Supabase (build/CI, environnement mal configuré), il ne
  // peut y avoir de session : on renvoie null au lieu de lever une erreur, afin
  // que les pages protégées redirigent vers /connexion plutôt que de planter.
  if (!isSupabaseConfigured()) return null;

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** Exige une session : redirige vers /connexion sinon. */
export async function requireUser(): Promise<User> {
  const user = await getSessionUser();
  if (!user) redirect("/connexion");
  return user;
}
