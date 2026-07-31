import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { missionExamples } from "@/lib/content";

/** §4 — Ta mission : aider des entreprises à obtenir davantage de demandes qualifiées. */
export function Mission() {
  return (
    <Section id="mission" labelledBy="mission-title" className="bg-ss-plum/20">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Ta mission</Badge>
        <h2
          id="mission-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Aider des entreprises à obtenir davantage de demandes qualifiées.
        </h2>
        <p className="mt-4 font-inter text-lg text-ss-muted">
          Toutes les entreprises ont besoin de clients pour vivre et se développer. Ton
          rôle sera de construire un système qui attire les bonnes personnes, recueille
          leurs coordonnées et permet à l&apos;entreprise de les recontacter.
        </p>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {missionExamples.map((ex) => (
          <li key={ex.id}>
            <Card className="h-full">
              <h3 className="font-sora text-base font-bold text-ss-ink">{ex.label}</h3>
              <p className="mt-2 flex items-start gap-2 font-inter text-sm text-ss-muted">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ss-mint"
                />
                <span>{ex.outcome}</span>
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
