import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";

/** Le manifeste : la promesse et la philosophie (alignés sur docs/VISION.md). */
export function Manifesto() {
  return (
    <Section id="manifeste" labelledBy="manifeste-title">
      <div className="mx-auto max-w-3xl text-center">
        <Badge withDot={false}>Le manifeste</Badge>
        <h2
          id="manifeste-title"
          className="mt-6 font-sora text-3xl font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl"
        >
          Devenir capable, pas seulement informée.
        </h2>
      </div>

      <div className="mx-auto mt-10 max-w-3xl space-y-6 font-inter text-lg leading-relaxed text-ss-muted">
        <p>
          La plupart des formations empilent des compétences isolées. Sista Scale
          fait l&apos;inverse : tu apprends à <strong className="font-semibold text-ss-ink">assembler</strong> ces
          compétences en une offre vendable, et à la délivrer réellement.
        </p>
        <p>
          Ici, on avance sur deux rails en parallèle : le <strong className="font-semibold text-ss-ink">rail
          commercial</strong> (trouver, approcher, signer) et le <strong className="font-semibold text-ss-ink">rail
          delivery</strong> (étudier, construire, lancer, piloter). Tu n&apos;attends pas
          de tout maîtriser pour agir.
        </p>
        <p>
          Le blocage n&apos;est pas qu&apos;une affaire de méthode : la légitimité, la
          peur de prospecter, le perfectionnisme se travaillent{" "}
          <strong className="font-semibold text-ss-ink">au moment précis</strong> où ils
          apparaissent. Tu n&apos;es jamais seule face au problème.
        </p>
      </div>
    </Section>
  );
}
