import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Halo } from "@/components/ui/Halo";

/** Hero d'entrée : promesse de marque, sans langage religieux ni promesse de revenu. */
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
          L&apos;incubateur des femmes ambitieuses
        </Badge>

        <h1
          id="hero-title"
          className="mt-6 font-sora text-4xl font-extrabold leading-[1.08] tracking-[-0.022em] sm:text-6xl"
        >
          <span className="text-ss-mauve-bright">Construis</span> ton agence de
          génération de leads.
          <span className="block">Apprends à signer, puis à livrer.</span>
        </h1>

        <p className="mt-6 max-w-2xl font-inter text-base leading-relaxed text-ss-muted sm:text-lg">
          Un parcours concret pour maîtriser les quatre piliers d&apos;un système
          d&apos;acquisition — <strong className="font-semibold text-ss-ink">copywriting,
          tunnel de vente, publicité Meta, prospection &amp; closing</strong> — et
          construire, de zéro, ta propre activité de services digitaux.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Button href="#parcours" withArrow>
            Découvrir le parcours
          </Button>
          <Button href="#manifeste" variant="secondary">
            Lire le manifeste
          </Button>
        </div>

        <p className="mt-6 font-caveat text-xl text-ss-mauve-bright">
          conçu pour être réalisable en 30 jours
        </p>
      </div>
    </section>
  );
}
