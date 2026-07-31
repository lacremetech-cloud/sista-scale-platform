import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { aiHelps } from "@/lib/content";

/** §8 — L'IA copilote : elle prépare, tu gardes le contrôle. */
export function AutonomyAI() {
  return (
    <Section id="ia" labelledBy="ia-title" className="bg-ss-plum/20">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        <div>
          <Badge>L&apos;intelligence artificielle</Badge>
          <h2
            id="ia-title"
            className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
          >
            Tu ne démarres pas seule : l&apos;IA devient ton copilote.
          </h2>
          <p className="mt-4 font-inter text-lg text-ss-muted">
            L&apos;IA peut t&apos;aider à :
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {aiHelps.map((help) => (
              <li key={help} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ss-mauve"
                />
                <span className="font-inter text-sm text-ss-ink">{help}</span>
              </li>
            ))}
          </ul>
        </div>

        <Card className="border-ss-mauve/25">
          <Badge withDot={false}>La règle</Badge>
          <p className="mt-6 font-sora text-2xl font-bold leading-snug text-ss-ink">
            « L&apos;IA prépare, accélère et suggère. Tu gardes le contrôle, tu vérifies
            et tu décides. »
          </p>
          <p className="mt-4 font-inter text-sm leading-relaxed text-ss-muted">
            Les professionnelles d&apos;hier devaient tout produire seules.
            Aujourd&apos;hui, une débutante bien formée peut avancer beaucoup plus vite
            grâce à ces outils.
          </p>
        </Card>
      </div>
    </Section>
  );
}
