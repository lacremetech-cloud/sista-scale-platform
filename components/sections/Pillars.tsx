import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { pillars } from "@/lib/content";

/** §7 — Les quatre piliers, vulgarisés, assemblés en un système. */
export function Pillars() {
  return (
    <Section id="piliers" labelledBy="piliers-title">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Les quatre piliers</Badge>
        <h2
          id="piliers-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Quatre savoir-faire, un seul système
        </h2>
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

      <p className="mx-auto mt-8 max-w-3xl rounded-card border border-ss-mauve/20 bg-ss-mauve/5 px-5 py-4 text-center font-inter text-lg text-ss-ink">
        Tu n&apos;apprends pas quatre outils séparés. Tu apprends à les{" "}
        <strong className="font-semibold">assembler</strong> pour construire un système
        complet.
      </p>
    </Section>
  );
}
