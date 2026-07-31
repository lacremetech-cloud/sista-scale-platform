import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PlatformShell } from "@/components/platform/PlatformShell";
import { ProgressCard } from "@/components/platform/ProgressCard";
import { MissionCard } from "@/components/platform/MissionCard";
import { CompetencyBadge } from "@/components/platform/CompetencyBadge";
import { AutonomyCallout } from "@/components/platform/AutonomyCallout";
import { requireUser } from "@/lib/auth/guards";
import {
  ensureProfile,
  getProfile,
  isOnboardingCompleted,
  getValidatedCompetencyKeys,
  getMissionProgressMap,
} from "@/lib/data/participant";
import {
  missions,
  computeMissionViews,
  computeRailProgress,
  recommendedNextMissionSlug,
  COMPETENCIES,
} from "@/lib/domain/missions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Tableau de bord — Sista Scale" };

const RAIL_TITLE: Record<string, string> = {
  fondations: "Fondations",
  commercial: "Commercial",
  delivery: "Delivery",
};

export default async function DashboardPage() {
  const user = await requireUser();
  await ensureProfile(user.id);
  const profile = await getProfile(user.id);
  if (!isOnboardingCompleted(profile)) redirect("/onboarding");

  const [validated, progressMap] = await Promise.all([
    getValidatedCompetencyKeys(user.id),
    getMissionProgressMap(user.id),
  ]);

  const views = computeMissionViews(missions, validated, progressMap);
  const railProgress = computeRailProgress(missions, views);
  const nextSlug = recommendedNextMissionSlug(views);
  const nextView = views.find((v) => v.slug === nextSlug);

  const publishedTotal = missions.filter(
    (m) => m.publicationStatus === "published",
  ).length;
  const validatedTotal = views.filter((v) => v.displayState === "validated").length;
  const understandValidated = validated.has(
    COMPETENCIES.UNDERSTAND_SERVICE_MODEL,
  );

  return (
    <PlatformShell>
      <h1 className="font-sora text-3xl font-extrabold tracking-[-0.02em] text-ss-ink">
        Bienvenue{profile?.first_name ? `, ${profile.first_name}` : ""} 👋
      </h1>

      {/* Prochaine action */}
      <div className="mt-6 rounded-card border border-ss-mauve/25 bg-ss-mauve/5 p-5">
        <p className="font-sora text-sm font-bold uppercase tracking-[0.12em] text-ss-mauve">
          Ta prochaine action
        </p>
        {nextView ? (
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-inter text-base text-ss-ink">{nextView.title}</p>
            <a
              href={`/missions/${nextView.slug}`}
              className="inline-flex shrink-0 rounded-pill bg-gradient-to-b from-ss-mauve-bright to-ss-mauve px-5 py-2.5 font-sora text-sm font-bold text-ss-black transition-transform hover:-translate-y-0.5 focus-visible:outline-none"
            >
              {nextView.displayState === "in_progress" ? "Continuer" : "Commencer"}
            </a>
          </div>
        ) : (
          <p className="mt-2 font-inter text-base text-ss-ink">
            Tu as terminé les missions disponibles. La suite arrive bientôt — reviens
            vite !
          </p>
        )}
      </div>

      {/* Progression */}
      <section className="mt-8" aria-labelledby="progress-title">
        <h2 id="progress-title" className="font-sora text-lg font-bold text-ss-ink">
          Ta progression
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ProgressCard
            title="Général"
            validatedCount={validatedTotal}
            publishedCount={publishedTotal}
            ratio={publishedTotal === 0 ? null : validatedTotal / publishedTotal}
          />
          {railProgress.map((rp) => (
            <ProgressCard
              key={rp.rail}
              title={RAIL_TITLE[rp.rail] ?? rp.rail}
              validatedCount={rp.validatedCount}
              publishedCount={rp.publishedCount}
              ratio={rp.ratio}
            />
          ))}
        </div>
      </section>

      {/* Missions */}
      <section className="mt-8" aria-labelledby="missions-title">
        <h2 id="missions-title" className="font-sora text-lg font-bold text-ss-ink">
          Tes missions
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {views.map((m) => (
            <MissionCard key={m.slug} mission={m} />
          ))}
        </div>
      </section>

      {/* Compétences */}
      <section className="mt-8" aria-labelledby="competencies-title">
        <h2 id="competencies-title" className="font-sora text-lg font-bold text-ss-ink">
          Tes compétences
        </h2>
        <div className="mt-4">
          <CompetencyBadge
            label="Comprendre le modèle de service"
            validated={understandValidated}
          />
        </div>
      </section>

      <div className="mt-10">
        <AutonomyCallout variant="autonomy">
          Avant de demander de l&apos;aide : relis la consigne, consulte le glossaire de
          la mission, utilise les ressources et formule précisément ce qui te bloque.
        </AutonomyCallout>
      </div>
    </PlatformShell>
  );
}
