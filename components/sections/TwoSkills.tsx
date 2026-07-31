import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { rails, type Rail } from "@/lib/content";

/** Une compétence : titre, phrase-clé, définition éventuelle, liste de savoir-faire. */
function SkillCard({ rail }: { rail: Rail }) {
  return (
    <Card className="flex h-full flex-col">
      <h3 className="font-sora text-xl font-bold text-ss-ink">{rail.title}</h3>
      <p className="mt-2 font-inter text-base text-ss-mauve-bright">{rail.tagline}</p>
      {rail.definition ? (
        <p className="mt-3 rounded-card border border-ss-mauve/20 bg-ss-mauve/5 px-4 py-3 font-inter text-sm text-ss-ink">
          {rail.definition}
        </p>
      ) : null}
      <ul className="mt-5 space-y-2">
        {rail.steps.map((step) => (
          <li key={step.label} className="flex items-start gap-2 font-inter text-sm">
            <span
              aria-hidden="true"
              className={cn(
                "mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full",
                step.result ? "bg-ss-mint" : "bg-ss-mauve",
              )}
            />
            <span className={step.result ? "text-ss-mint" : "text-ss-ink"}>
              {step.label}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** §6 — Les deux compétences majeures : commercial + delivery. */
export function TwoSkills() {
  return (
    <Section id="competences" labelledBy="competences-title" className="bg-ss-plum/20">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Les deux compétences</Badge>
        <h2
          id="competences-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Pour réussir, tu apprendras deux métiers complémentaires.
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {rails.map((rail) => (
          <SkillCard key={rail.id} rail={rail} />
        ))}
      </div>
    </Section>
  );
}
