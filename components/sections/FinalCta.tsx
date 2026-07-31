import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Halo } from "@/components/ui/Halo";

/** Appel à l'action final, cohérent avec la promesse (sans promesse de revenu). */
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
        <Badge>Prête à construire ?</Badge>
        <h2
          id="final-title"
          className="mt-6 font-sora text-3xl font-extrabold leading-tight tracking-[-0.022em] sm:text-5xl"
        >
          Commence par comprendre, choisis ta niche, lance ta première prospection.
        </h2>
        <p className="mt-5 font-inter text-lg text-ss-muted">
          Le reste se construit mission après mission. Tu avances, tu produis, tu
          valides.
        </p>
        <div className="mt-10">
          <Button href="#parcours" withArrow>
            Découvrir le parcours
          </Button>
        </div>
        <p className="mt-6 font-caveat text-xl text-ss-mauve-bright">
          on avance ensemble
        </p>
      </div>
    </section>
  );
}
