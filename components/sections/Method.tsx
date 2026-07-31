import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { methodSteps } from "@/lib/content";

/** Le principe pédagogique : Apprendre → Appliquer → Produire. */
export function Method() {
  return (
    <Section id="methode" labelledBy="methode-title">
      <div className="mx-auto max-w-3xl text-center">
        <Badge withDot={false}>La méthode</Badge>
        <h2
          id="methode-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Apprendre <span className="text-ss-mauve">→</span> Appliquer{" "}
          <span className="text-ss-mauve">→</span> Produire
        </h2>
      </div>

      <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {methodSteps.map((step, index) => (
          <li
            key={step.id}
            className="rounded-2xl border border-ss-mauve/15 bg-ss-plum/30 p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ss-mauve/15 font-sora text-sm font-bold text-ss-mauve-bright">
                {index + 1}
              </span>
              <h3 className="font-sora text-lg font-bold text-ss-ink">
                {step.label}
              </h3>
            </div>
            <p className="mt-4 font-inter text-sm leading-relaxed text-ss-muted">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
