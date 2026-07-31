import { Wordmark } from "@/components/ui/Wordmark";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { href: "#pourquoi", label: "Le digital" },
  { href: "#systeme", label: "Comment ça marche" },
  { href: "#competences", label: "Les compétences" },
];

/** En-tête collant avec wordmark, navigation d'ancres et action principale. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ss-mauve/10 bg-ss-black/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="text-lg" aria-label="Sista Scale — accueil">
          <Wordmark />
        </a>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-inter text-sm text-ss-muted transition-colors hover:text-ss-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button
          href="#competences"
          variant="secondary"
          className="whitespace-nowrap px-5 py-2.5 text-sm"
        >
          {/* Libellé court sur mobile, complet dès que la place le permet. */}
          <span className="sm:hidden">Le parcours</span>
          <span className="hidden sm:inline">Découvrir le parcours</span>
        </Button>
      </div>
    </header>
  );
}
