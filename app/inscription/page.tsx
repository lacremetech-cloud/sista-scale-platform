import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { CredentialsForm } from "@/components/auth/CredentialsForm";
import { signUp } from "@/lib/actions/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getSessionUser } from "@/lib/auth/guards";

export const metadata: Metadata = { title: "Créer un compte — Sista Scale" };

export default async function InscriptionPage() {
  if (isSupabaseConfigured()) {
    const user = await getSessionUser();
    if (user) redirect("/dashboard");
  }

  return (
    <AuthShell
      title="Créer ton compte"
      subtitle="Aucun prérequis. Tu avances pas à pas."
      footer={
        <>
          Tu as déjà un compte ?{" "}
          <a href="/connexion" className="text-ss-mauve-bright underline">
            Se connecter
          </a>
        </>
      }
    >
      <CredentialsForm
        action={signUp}
        submitLabel="Créer mon compte"
        autoComplete="new-password"
      />
    </AuthShell>
  );
}
