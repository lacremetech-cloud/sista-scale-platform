import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { systemFlow } from "@/lib/content";

/**
 * §5 — Comment le système fonctionne : schéma linéaire HTML/CSS, responsive et
 * accessible. Étapes en mauve, aboutissement (vente potentielle) en menthe.
 */
export function SystemFlow() {
  return (
    <Section id="systeme" labelledBy="systeme-title">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Comment ça marche</Badge>
        <h2
          id="systeme-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Le système, étape par étape
        </h2>
      </div>

      <ol
        aria-label="Étapes du système de génération de demandes"
        className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-2 gap-y-3"
      >
        {systemFlow.map((step, index) => (
          <li key={step.label} className="flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-pill border px-3 py-2 text-center font-inter text-sm",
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
            {index < systemFlow.length - 1 ? (
              <span aria-hidden="true" className="text-ss-mauve/70">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-10 max-w-3xl space-y-4">
        <p className="rounded-card border border-ss-mint/30 bg-ss-mint/5 px-5 py-4 font-inter text-base text-ss-ink">
          La personne intéressée devient un <strong className="font-semibold">lead</strong> :
          elle a montré un intérêt et accepté de laisser ses coordonnées pour être
          recontactée.
        </p>
        <p className="rounded-card border border-ss-mauve/20 bg-ss-mauve/5 px-5 py-4 font-inter text-base text-ss-ink">
          Un lead n&apos;est pas encore automatiquement un client. Le suivi, la relance
          et la vente permettent de transformer certaines de ces opportunités en chiffre
          d&apos;affaires.
        </p>
        <p className="font-inter text-sm text-ss-muted">
          Un lead qualifié est une personne qui correspond au type de client recherché,
          qui a manifesté un intérêt et qui a volontairement laissé ses coordonnées pour
          être recontactée. Le CRM est simplement l&apos;espace où ces demandes sont
          centralisées et suivies.
        </p>
      </div>
    </Section>
  );
}
