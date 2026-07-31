import { cn } from "@/lib/cn";

type Variant = "autonomy" | "reassurance";

const STYLES: Record<Variant, string> = {
  autonomy: "border-ss-mauve/25 bg-ss-mauve/5",
  reassurance: "border-ss-mint/25 bg-ss-mint/5",
};

const DEFAULT_LABEL: Record<Variant, string> = {
  autonomy: "Autonomie",
  reassurance: "Rassure-toi",
};

/**
 * Callout court et calme. Le mindset est transversal : rassurance et rappel
 * d'autonomie au moment des difficultés (voir docs/PEDAGOGY.md).
 */
export function AutonomyCallout({
  variant = "autonomy",
  label,
  children,
}: {
  variant?: Variant;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <aside
      className={cn("rounded-card border px-5 py-4", STYLES[variant])}
      aria-label={label ?? DEFAULT_LABEL[variant]}
    >
      <p className="font-sora text-xs font-bold uppercase tracking-[0.14em] text-ss-muted">
        {label ?? DEFAULT_LABEL[variant]}
      </p>
      <p className="mt-2 font-inter text-sm leading-relaxed text-ss-ink">
        {children}
      </p>
    </aside>
  );
}
