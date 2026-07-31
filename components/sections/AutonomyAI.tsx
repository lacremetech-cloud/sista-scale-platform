import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const protocol = [
  "Chercher par toi-même",
  "Consulter le cours et les ressources",
  "Utiliser les outils disponibles",
  "Interroger l'assistant pédagogique (IA)",
  "Demander à la communauté",
  "Solliciter l'équipe si le blocage persiste",
];

/** Bloc autonomie encadrée + IA présentée comme copilote (jamais substitut). */
export function AutonomyAI() {
  return (
    <Section id="autonomie" labelledBy="autonomie-title">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        <div>
          <Badge withDot={false}>Autonomie encadrée</Badge>
          <h2
            id="autonomie-title"
            className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
          >
            Jamais « débrouille-toi »
          </h2>
          <p className="mt-4 font-inter text-lg leading-relaxed text-ss-muted">
            Tu es capable de chercher, réfléchir, tester et décider. On te donne un
            cadre pour ne jamais rester seule face au problème.
          </p>
          <ol className="mt-8 space-y-3">
            {protocol.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-ss-mauve/30 font-sora text-xs font-bold text-ss-mauve-bright">
                  {index + 1}
                </span>
                <span className="font-inter text-sm text-ss-ink">{item}</span>
              </li>
            ))}
          </ol>
        </div>

        <Card className="border-ss-mauve/25">
          <Badge>L&apos;IA, ton copilote</Badge>
          <p className="mt-6 font-sora text-2xl font-bold leading-snug text-ss-ink">
            « Claude prépare. Tu contrôles, tu adaptes et tu envoies. »
          </p>
          <p className="mt-4 font-inter text-sm leading-relaxed text-ss-muted">
            L&apos;IA fait gagner du temps : elle analyse, propose des angles, prépare
            des messages et des relances. Mais elle ne remplace jamais ton jugement —
            tu apprends à vérifier, corriger et décider.
          </p>
          <p className="mt-4 font-inter text-sm leading-relaxed text-ss-muted">
            Objectif : renforcer ton autonomie, jamais créer une dépendance.
          </p>
        </Card>
      </div>
    </Section>
  );
}
