import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { missionsPreview } from "@/lib/content";

/** Aperçu du parcours en missions (Étapes 0 à 2 de la V1 initiale). */
export function MissionsPreview() {
  return (
    <Section id="parcours" labelledBy="parcours-title" className="bg-ss-plum/20">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Le parcours en missions</Badge>
        <h2
          id="parcours-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Chaque mission produit un livrable
        </h2>
        <p className="mt-4 font-inter text-lg text-ss-muted">
          Tu avances étape par étape. Voici les premières.
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {missionsPreview.map((mission) => (
          <li key={mission.step}>
            <Card className="flex h-full flex-col">
              <span className="font-sora text-xs font-bold uppercase tracking-[0.16em] text-ss-mauve">
                {mission.step}
              </span>
              <h3 className="mt-2 font-sora text-xl font-bold text-ss-ink">
                {mission.title}
              </h3>
              <p className="mt-2 font-inter text-sm leading-relaxed text-ss-muted">
                {mission.outcome}
              </p>
              <p className="mt-4 flex items-center gap-2 font-inter text-sm text-ss-ink">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-ss-mint"
                />
                <span>
                  <span className="text-ss-mint">Livrable</span> — {mission.deliverable}
                </span>
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
