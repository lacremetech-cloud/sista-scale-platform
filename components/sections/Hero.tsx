import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Halo } from "@/components/ui/Halo";

/** Hero d'entrée — accessible aux grandes débutantes, sans jargon ni promesse de revenus. */
export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24"
    >
      <Halo
        intensity="brand"
        className="left-1/2 top-1/3 h-[70vh] w-[min(90%,1000px)] -translate-x-1/2 -translate-y-1/2"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <Badge className="motion-safe:animate-ss-rise">
          Commence ici · Aucun prérequis
        </Badge>

        <h1
          id="hero-title"
          className="mt-6 font-sora text-4xl font-extrabold leading-[1.1] tracking-[-0.022em] sm:text-6xl"
        >
          Apprends une compétence qui aide les entreprises à{" "}
          <span className="text-ss-mauve-bright">trouver plus de clients</span>.
        </h1>

        <p className="mt-6 max-w-2xl font-inter text-base leading-relaxed text-ss-muted sm:text-lg">
          Tu pars de zéro ?{" "}
          <strong className="font-semibold text-ss-ink">C&apos;est prévu.</strong>{" "}
          Sista Scale t&apos;apprend, pas à pas, à construire puis vendre un service
          de marketing digital recherché — sans stock, sans local et sans gros capital
          de départ.
        </p>

        <div className="mt-10">
          <Button href="#systeme" withArrow>
            Comprendre comment ça marche
          </Button>
        </div>

        <p className="mt-6 max-w-xl font-inter text-sm text-ss-muted">
          Une activité qui peut s&apos;exercer à distance et évoluer avec tes ambitions.
        </p>
      </div>
    </section>
  );
}
