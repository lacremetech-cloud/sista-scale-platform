import { cn } from "@/lib/cn";

type WordmarkProps = {
  className?: string;
};

/**
 * Marque nominale « SISTA SCALE. » — le point est mauve (moment de marque).
 * Pas de logo importé : la référence base64 de la page opt-in n'est pas réutilisée.
 */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <span
      className={cn(
        "whitespace-nowrap font-sora font-extrabold uppercase tracking-[0.08em] text-ss-ink",
        className,
      )}
    >
      Sista Scale<span className="text-ss-mauve">.</span>
    </span>
  );
}
