import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { pillars } from "@/lib/content";

/** Schéma visuel des quatre piliers assemblés en un système de génération de leads. */
export function Pillars() {
  return (
    <Section id="piliers" labelledBy="piliers-title" className="bg-ss-plum/20">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Un système, pas des compétences éparses</Badge>
        <h2
          id="piliers-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Les quatre piliers
        </h2>
        <p className="mt-4 font-inter text-lg text-ss-muted">
          Assemblés, ils forment le système complet que tu proposes aux entreprises :
          des prospects qualifiés, de bout en bout.
        </p>
      </div>

      <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((pillar, index) => (
          <li key={pillar.id}>
            <Card className="h-full">
              <span
                aria-hidden="true"
                className="font-sora text-sm font-bold text-ss-mauve"
              >
                0{index + 1}
              </span>
              <h3 className="mt-3 font-sora text-xl font-bold text-ss-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 font-inter text-sm leading-relaxed text-ss-muted">
                {pillar.description}
              </p>
            </Card>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-center font-inter text-sm text-ss-muted-2">
        Comprendre le marché → rédiger → construire le tunnel → lancer les publicités →
        faire entrer les leads dans un CRM → suivre → mesurer → améliorer.
      </p>
    </Section>
  );
}
