import { cn } from "@/lib/cn";

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

/** Carte à bordure translucide sur fond prune — lisible et scannable. */
export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-ss-mauve/15 bg-ss-plum/40 p-6 shadow-card backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
