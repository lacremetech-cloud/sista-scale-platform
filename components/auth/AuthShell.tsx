import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ss-black px-5 py-16">
      <Link href="/" className="text-lg" aria-label="Sista Scale — accueil">
        <Wordmark />
      </Link>
      <div className="mt-8 w-full max-w-md rounded-card border border-ss-mauve/15 bg-ss-plum/40 p-6 sm:p-8">
        <h1 className="font-sora text-2xl font-extrabold tracking-[-0.02em] text-ss-ink">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 font-inter text-sm text-ss-muted">{subtitle}</p>
        ) : null}
        <div className="mt-6">{children}</div>
        {footer ? (
          <div className="mt-6 text-center font-inter text-sm text-ss-muted">
            {footer}
          </div>
        ) : null}
      </div>
    </main>
  );
}
