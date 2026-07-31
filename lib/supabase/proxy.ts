import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv } from "@/lib/supabase/config";

/**
 * Rafraîchit la session Supabase à chaque requête (cookies).
 *
 * ⚠️ Le proxy ne fait QUE rafraîchir la session : il n'est pas l'unique contrôle
 * de sécurité. Chaque page protégée revérifie l'utilisateur côté serveur.
 *
 * Sans secrets (build/CI), la fonction laisse simplement passer la requête.
 */
export async function updateSession(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });

  const { url, key } = getSupabaseEnv();
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  // Déclenche le rafraîchissement du jeton si nécessaire.
  await supabase.auth.getUser();

  return response;
}
