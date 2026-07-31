import { cn } from "@/lib/cn";

/** Badge de compétence validée (menthe = état positif). */
export function CompetencyBadge({
  label,
  validated,
  className,
}: {
  label: string;
  validated: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border px-3 py-1.5 font-inter text-sm",
        validated
          ? "border-ss-mint/50 bg-ss-mint/10 text-ss-mint"
          : "border-ss-mauve/25 bg-ss-plum/40 text-ss-muted",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          validated ? "bg-ss-mint" : "bg-ss-muted-2",
        )}
      />
      {/* Le statut n'est pas transmis QUE par la couleur : texte explicite. */}
      {label}
      <span className="sr-only">{validated ? " (validée)" : " (à valider)"}</span>
    </span>
  );
}
