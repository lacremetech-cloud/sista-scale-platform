"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  ensureProfile,
  getProfile,
  isOnboardingCompleted,
} from "@/lib/data/participant";

export type AuthActionState = {
  status: "idle" | "error" | "notice";
  message?: string;
};

const credentialsSchema = z.object({
  email: z.string().trim().email("Entre une adresse email valide."),
  password: z
    .string()
    .min(8, "Ton mot de passe doit contenir au moins 8 caractères."),
});

function readCredentials(formData: FormData) {
  return credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
}

/** Traduit les erreurs Supabase courantes en messages compréhensibles. */
function humanAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("invalid login")) return "Email ou mot de passe incorrect.";
  if (m.includes("already registered") || m.includes("already exists"))
    return "Un compte existe déjà avec cet email. Essaie de te connecter.";
  if (m.includes("email not confirmed"))
    return "Confirme d'abord ton email en cliquant sur le lien reçu.";
  return "Une erreur est survenue. Réessaie dans un instant.";
}

export async function signIn(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = readCredentials(formData);
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { status: "error", message: humanAuthError(error.message) };

  const userId = data.user.id;
  await ensureProfile(userId);
  const profile = await getProfile(userId);
  redirect(isOnboardingCompleted(profile) ? "/dashboard" : "/onboarding");
}

export async function signUp(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = readCredentials(formData);
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message };
  }

  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const proto = headerList.get("x-forwarded-proto") ?? "https";
  const origin = host ? `${proto}://${host}` : "";

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: origin ? { emailRedirectTo: `${origin}/auth/callback` } : undefined,
  });
  if (error) return { status: "error", message: humanAuthError(error.message) };

  // Si la confirmation d'email est activée, aucune session n'est ouverte.
  if (!data.session) {
    return {
      status: "notice",
      message:
        "Compte créé. Vérifie ta boîte mail et clique sur le lien de confirmation pour continuer.",
    };
  }

  await ensureProfile(data.user!.id);
  redirect("/onboarding");
}

export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/connexion");
}
