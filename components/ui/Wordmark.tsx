import { cn } from "@/lib/cn";
import { brand } from "@/lib/brand";

type WordmarkProps = {
  className?: string;
};

/**
 * Marque nominale (nom depuis lib/brand) — le point est mauve (moment de marque).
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
      {brand.name}
      <span className="text-ss-mauve">.</span>
    </span>
  );
}
