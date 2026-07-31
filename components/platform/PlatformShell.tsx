import { Wordmark } from "@/components/ui/Wordmark";
import { signOut } from "@/lib/actions/auth";

/**
 * Ossature des espaces de travail (dashboard, onboarding, missions).
 * Plus calme et plus structuré que la landing publique : pas de halo animé.
 */
export function PlatformShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ss-black">
      <header className="sticky top-0 z-40 border-b border-ss-mauve/10 bg-ss-black/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
          <a
            href="/dashboard"
            className="text-base"
            aria-label="Sista Scale — tableau de bord"
          >
            <Wordmark />
          </a>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-pill border border-ss-mauve/30 px-4 py-2 font-sora text-sm font-semibold text-ss-muted transition-colors hover:text-ss-ink focus-visible:outline-none"
            >
              Se déconnecter
            </button>
          </form>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8">
        {children}
      </main>
    </div>
  );
}
