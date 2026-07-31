import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { whyReasons } from "@/lib/content";

/** §2 — Pourquoi le marketing digital ? (langage simple, sans « argent facile »). */
export function WhyDigital() {
  return (
    <Section id="pourquoi" labelledBy="pourquoi-title" className="bg-ss-plum/20">
      <div className="mx-auto max-w-3xl text-center">
        <Badge withDot={false}>Pourquoi le marketing digital ?</Badge>
        <h2
          id="pourquoi-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Et si ton travail pouvait s&apos;adapter à ta vie ?
        </h2>
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        <p className="font-inter text-lg text-ss-muted">
          Certaines personnes recherchent :
        </p>
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {whyReasons.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-3 rounded-card border border-ss-mauve/15 bg-ss-plum/30 px-4 py-3"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ss-mauve"
              />
              <span className="font-inter text-sm text-ss-ink">{reason}</span>
            </li>
          ))}
        </ul>

        <p className="mt-8 font-inter text-lg leading-relaxed text-ss-muted">
          Le marketing digital est particulièrement adapté à ces objectifs parce que le
          service peut être réalisé{" "}
          <strong className="font-semibold text-ss-ink">depuis un ordinateur</strong>,
          sans stock à acheter, sans boutique à louer et sans équipe importante au
          démarrage.
        </p>

        <p className="mt-6 rounded-card border border-ss-mauve/20 bg-ss-mauve/5 px-5 py-4 font-inter text-base text-ss-ink">
          Il ne s&apos;agit pas d&apos;argent facile. Il s&apos;agit d&apos;apprendre
          des compétences concrètes, puis de les utiliser pour résoudre un problème réel.
        </p>
      </div>
    </Section>
  );
}
