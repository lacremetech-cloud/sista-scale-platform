import { Wordmark } from "@/components/ui/Wordmark";
import { brand } from "@/lib/brand";

/** Pied de page sobre. Aucune URL juridique de la page opt-in n'est réutilisée. */
export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-ss-mauve/10 bg-ss-black/40 px-5 py-10 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a
          href="#top"
          className="text-base"
          aria-label={`${brand.name} — haut de page`}
        >
          <Wordmark />
        </a>
        {/* Contraste : text-ss-muted (et non muted-2) pour rester lisible sur fond sombre. */}
        <p className="font-inter text-xs text-ss-muted">
          © 2026 {brand.name} · {brand.tagline}
        </p>
      </div>
    </footer>
  );
}
