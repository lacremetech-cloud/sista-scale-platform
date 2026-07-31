import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PlatformShell } from "@/components/platform/PlatformShell";
import { CourseComprendreLeModele } from "@/components/platform/CourseComprendreLeModele";
import { Quiz } from "@/components/platform/Quiz";
import { SubmissionForm } from "@/components/platform/SubmissionForm";
import { CompetencyBadge } from "@/components/platform/CompetencyBadge";
import { requireUser } from "@/lib/auth/guards";
import {
  getProfile,
  isOnboardingCompleted,
  getMissionProgressMap,
  getSubmission,
  hasPassedQuiz,
  startMission,
} from "@/lib/data/participant";
import {
  MISSION_SLUG,
  MISSION_TITLE,
  MISSION_DURATION,
  QUIZ_QUESTIONS,
  CASES,
  SUBMISSION_FIELDS,
} from "@/lib/missions/comprendre-le-modele";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Comprendre le métier — Sista Scale",
};

const OBJECTIVES = [
  "expliquer ce qu'est un business de service",
  "identifier l'entreprise qui paie l'agence",
  "distinguer entreprise cliente, prospect, lead et client final",
  "expliquer le rôle général du système d'acquisition",
  "distinguer prospection commerciale et delivery",
  "comprendre qu'un lead n'est pas automatiquement un client",
  "reconnaître les quatre compétences assemblées dans Sista Scale",
];

export default async function MissionPage() {
  const user = await requireUser();
  const profile = await getProfile(user.id);
  if (!isOnboardingCompleted(profile)) redirect("/onboarding");

  const [progressMap, submission, quizPassed] = await Promise.all([
    getMissionProgressMap(user.id),
    getSubmission(user.id, MISSION_SLUG),
    hasPassedQuiz(user.id, MISSION_SLUG),
  ]);

  const validated = progressMap.get(MISSION_SLUG) === "validated";
  if (!validated) await startMission(user.id, MISSION_SLUG);

  // Prépare les valeurs initiales du livrable (brouillon persistant).
  const rawDraft = (submission?.payload ?? {}) as Record<string, unknown>;
  const initial: Record<string, string> = {};
  for (const k of ["caseKey", ...SUBMISSION_FIELDS.map((f) => f.name)]) {
    const v = rawDraft[k];
    if (typeof v === "string") initial[k] = v;
  }

  const quizQuestionsForClient = QUIZ_QUESTIONS.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    options: q.options,
  }));

  return (
    <PlatformShell>
      <a
        href="/dashboard"
        className="font-inter text-sm text-ss-muted hover:text-ss-ink"
      >
        ← Retour au tableau de bord
      </a>

      <header className="mt-4">
        <p className="font-sora text-xs font-bold uppercase tracking-[0.16em] text-ss-mauve">
          Étape 0 · Fondations · {MISSION_DURATION}
        </p>
        <h1 className="mt-2 font-sora text-3xl font-extrabold leading-tight tracking-[-0.02em] text-ss-ink sm:text-4xl">
          {MISSION_TITLE}
        </h1>
        {validated ? (
          <div className="mt-4">
            <CompetencyBadge
              label="Comprendre le modèle de service"
              validated
            />
          </div>
        ) : null}
      </header>

      <section
        aria-labelledby="objectifs-title"
        className="mt-6 rounded-card border border-ss-mauve/15 bg-ss-plum/30 p-5"
      >
        <h2 id="objectifs-title" className="font-sora text-base font-bold text-ss-ink">
          À la fin, tu sauras :
        </h2>
        <ul className="mt-3 grid grid-cols-1 gap-1.5 font-inter text-sm text-ss-muted sm:grid-cols-2">
          {OBJECTIVES.map((o) => (
            <li key={o} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ss-mauve" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10">
        <CourseComprendreLeModele />
      </div>

      {validated ? (
        <div className="mt-12 rounded-card border border-ss-mint/40 bg-ss-mint/10 p-6 text-center">
          <p className="font-sora text-lg font-bold text-ss-mint">
            Mission validée. Tu peux la revoir à tout moment.
          </p>
          <a
            href="/dashboard"
            className="mt-4 inline-flex rounded-pill bg-gradient-to-b from-ss-mauve-bright to-ss-mauve px-6 py-3 font-sora font-bold text-ss-black transition-transform hover:-translate-y-0.5 focus-visible:outline-none"
          >
            Retour au tableau de bord
          </a>
        </div>
      ) : (
        <>
          <section className="mt-14" aria-labelledby="quiz-title">
            <h2 id="quiz-title" className="font-sora text-2xl font-extrabold tracking-[-0.02em] text-ss-ink">
              Vérifie ta compréhension
            </h2>
            <p className="mt-2 font-inter text-sm text-ss-muted">
              Sept questions. Il faut 80 % de bonnes réponses. Chaque erreur est
              expliquée, et tu peux recommencer.
            </p>
            <div className="mt-6">
              <Quiz questions={quizQuestionsForClient} />
            </div>
          </section>

          <section className="mt-14" aria-labelledby="exercice-title">
            <h2 id="exercice-title" className="font-sora text-2xl font-extrabold tracking-[-0.02em] text-ss-ink">
              À toi de jouer
            </h2>
            <p className="mt-2 font-inter text-sm text-ss-muted">
              Choisis un cas et applique ce que tu viens d&apos;apprendre. Tu peux
              enregistrer un brouillon et revenir plus tard.
            </p>
            <div className="mt-6">
              <SubmissionForm
                cases={CASES.map((c) => ({ key: c.key, label: c.label }))}
                fields={SUBMISSION_FIELDS.map((f) => ({
                  name: f.name,
                  label: f.label,
                  long: f.long,
                }))}
                initial={initial}
                quizPassed={quizPassed}
              />
            </div>
          </section>
        </>
      )}
    </PlatformShell>
  );
}
