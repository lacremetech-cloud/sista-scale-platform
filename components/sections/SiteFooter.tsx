import { Wordmark } from "@/components/ui/Wordmark";

/** Pied de page sobre. Aucune URL juridique de la page opt-in n'est réutilisée. */
export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-ss-mauve/10 bg-ss-black/40 px-5 py-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="#top" className="text-base" aria-label="Sista Scale — haut de page">
          <Wordmark />
        </a>
        <p className="font-inter text-xs text-ss-muted-2">
          © 2026 Sista Scale · L&apos;incubateur des femmes ambitieuses
        </p>
      </div>
    </footer>
  );
}
