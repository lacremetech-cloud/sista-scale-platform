import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { rails, type Rail } from "@/lib/content";

/** Un rail : titre + suite d'étapes (mauve) se terminant par un résultat (menthe). */
function RailRow({ rail }: { rail: Rail }) {
  return (
    <div className="rounded-card border border-ss-mauve/15 bg-ss-plum/30 p-5 sm:p-6">
      <h3 className="font-sora text-lg font-bold text-ss-ink">{rail.title}</h3>
      <ol
        aria-label={`Étapes du ${rail.title.toLowerCase()}`}
        className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-3"
      >
        {rail.steps.map((step, index) => (
          <li key={step.label} className="flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-pill border px-3 py-1.5 font-inter text-sm",
                step.result
                  ? "border-ss-mint/50 bg-ss-mint/10 text-ss-mint"
                  : "border-ss-mauve/40 bg-ss-mauve/10 text-ss-mauve-bright",
              )}
            >
              {step.result ? (
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ss-mint" />
              ) : null}
              {step.label}
            </span>
            {index < rail.steps.length - 1 ? (
              <span aria-hidden="true" className="text-ss-mauve/70">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Schéma des deux rails (commercial + delivery). HTML/CSS uniquement, responsive,
 * accessible. Mauve = actions, menthe = résultats. Message : après les fondations,
 * les deux rails deviennent parallèles.
 */
export function Rails() {
  return (
    <Section id="rails" labelledBy="rails-title">
      <div className="mx-auto max-w-3xl text-center">
        <Badge withDot={false}>Comment tu avances</Badge>
        <h2
          id="rails-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Deux rails, en parallèle
        </h2>
        <p className="mt-4 font-inter text-lg text-ss-muted">
          Après les <strong className="font-semibold text-ss-ink">fondations</strong>{" "}
          (Étapes 0 à 2), tu avances sur deux rails <strong className="font-semibold text-ss-ink">en
          même temps</strong>. Tu n&apos;attends pas de tout maîtriser en delivery pour
          commencer à prospecter.
        </p>
      </div>

      {/* Point de départ commun, puis bifurcation en deux rails. */}
      <div className="mx-auto mt-10 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-pill border border-ss-mauve/30 bg-ss-mauve/5 px-4 py-2 font-sora text-xs font-bold uppercase tracking-[0.16em] text-ss-mauve">
          Fondations · Étapes 0 à 2
        </span>
      </div>
      <p aria-hidden="true" className="mt-2 text-center text-ss-mauve/70">
        ↓
      </p>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {rails.map((rail) => (
          <RailRow key={rail.id} rail={rail} />
        ))}
      </div>
    </Section>
  );
}
