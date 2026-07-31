import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PlatformShell } from "@/components/platform/PlatformShell";
import { DiagnosticForm } from "@/components/platform/DiagnosticForm";
import { requireUser } from "@/lib/auth/guards";
import {
  ensureProfile,
  getProfile,
  isOnboardingCompleted,
} from "@/lib/data/participant";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Diagnostic — Sista Scale" };

export default async function OnboardingPage() {
  const user = await requireUser();
  await ensureProfile(user.id);
  const profile = await getProfile(user.id);
  if (isOnboardingCompleted(profile)) redirect("/dashboard");

  return (
    <PlatformShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="font-sora text-3xl font-extrabold tracking-[-0.02em] text-ss-ink">
          Faisons connaissance
        </h1>
        <p className="mt-3 font-inter text-base text-ss-muted">
          Quelques questions rapides pour adapter ton parcours. Aucune bonne ou
          mauvaise réponse — sois simplement honnête.
        </p>
        <div className="mt-8">
          <DiagnosticForm />
        </div>
      </div>
    </PlatformShell>
  );
}
