import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Halo } from "@/components/ui/Halo";

/** §10 — Appel à l'action final, cohérent avec la promesse (sans promesse de revenus). */
export function FinalCta() {
  return (
    <section
      id="commencer"
      aria-labelledby="final-title"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <Halo
        intensity="brand"
        className="left-1/2 top-1/2 h-[60vh] w-[min(90%,800px)] -translate-x-1/2 -translate-y-1/2"
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        <Badge>Prête à commencer ?</Badge>
        <h2
          id="final-title"
          className="mt-6 font-sora text-3xl font-extrabold leading-tight tracking-[-0.022em] sm:text-5xl"
        >
          Tu n&apos;as pas besoin de tout savoir pour commencer. Tu as besoin d&apos;un
          chemin clair.
        </h2>
        <p className="mt-5 font-inter text-lg text-ss-muted">
          Sista Scale va t&apos;apprendre à choisir une offre, trouver des entreprises,
          vendre ton service puis construire le système promis — une compétence après
          l&apos;autre.
        </p>
        <div className="mt-10">
          <Button href="#competences" withArrow>
            Découvrir le parcours
          </Button>
        </div>
        <p className="mt-6 font-inter text-sm text-ss-muted">
          Accessible aux débutantes · Progression guidée · Mise en pratique immédiate
        </p>
      </div>
    </section>
  );
}
