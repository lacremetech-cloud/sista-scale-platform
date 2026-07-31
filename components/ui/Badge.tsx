import { cn } from "@/lib/cn";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  /** Affiche la pastille menthe (état positif / marque). Activée par défaut. */
  withDot?: boolean;
};

/** Badge « eyebrow » en pilule, bordure et fond mauve translucides. */
export function Badge({ children, className, withDot = true }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border border-ss-mauve/40 bg-ss-mauve/5 px-4 py-2",
        "font-sora text-xs font-bold uppercase tracking-[0.16em] text-ss-mauve",
        className,
      )}
    >
      {withDot ? (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-ss-mint shadow-[0_0_12px_rgb(var(--ss-mint-rgb))]"
        />
      ) : null}
      {children}
    </span>
  );
}
