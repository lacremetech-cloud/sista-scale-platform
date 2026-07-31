import { cn } from "@/lib/cn";

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  /** id de l'élément titre pour l'accessibilité (aria-labelledby). */
  labelledBy?: string;
  as?: "section" | "header" | "footer";
};

/** Conteneur de section : largeur maîtrisée, rythme vertical, sémantique. */
export function Section({
  children,
  id,
  className,
  labelledBy,
  as: Tag = "section",
}: SectionProps) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative z-10 px-5 py-16 sm:px-8 sm:py-24", className)}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </Tag>
  );
}
