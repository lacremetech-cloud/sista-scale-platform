import { cn } from "@/lib/cn";

type HaloProps = {
  className?: string;
  /** Discret dans les espaces de travail ; un peu plus présent sur la page marque. */
  intensity?: "subtle" | "brand";
};

/**
 * Halo mauve décoratif (fond noir/prune). Purement décoratif : aria-hidden.
 * L'animation « respiration » est neutralisée si prefers-reduced-motion.
 */
export function Halo({ className, intensity = "subtle" }: HaloProps) {
  const opacity = intensity === "brand" ? 0.22 : 0.1;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-0 motion-safe:animate-ss-halo-breathe",
        className,
      )}
      style={{
        background: `radial-gradient(ellipse at center, rgb(var(--ss-mauve-rgb) / ${opacity}) 0%, rgb(var(--ss-mauve-rgb) / ${opacity * 0.35}) 30%, transparent 70%)`,
      }}
    />
  );
}
