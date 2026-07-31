import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { CredentialsForm } from "@/components/auth/CredentialsForm";
import { signIn } from "@/lib/actions/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getSessionUser } from "@/lib/auth/guards";

export const metadata: Metadata = { title: "Se connecter — Sista Scale" };

export default async function ConnexionPage() {
  if (isSupabaseConfigured()) {
    const user = await getSessionUser();
    if (user) redirect("/dashboard");
  }

  return (
    <AuthShell
      title="Se connecter"
      subtitle="Reprends là où tu t'es arrêtée."
      footer={
        <>
          Pas encore de compte ?{" "}
          <a href="/inscription" className="text-ss-mauve-bright underline">
            Créer un compte
          </a>
        </>
      }
    >
      <CredentialsForm
        action={signIn}
        submitLabel="Se connecter"
        autoComplete="current-password"
      />
    </AuthShell>
  );
}
