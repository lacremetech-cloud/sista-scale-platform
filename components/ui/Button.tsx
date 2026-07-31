import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

type CommonProps = {
  children: React.ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "inline-flex items-center justify-center gap-3 rounded-full font-sora font-bold " +
  "px-8 py-4 text-base transition-transform duration-150 " +
  "hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none";

const variants: Record<Variant, string> = {
  // Texte sombre sur dégradé mauve : contraste conforme WCAG AA.
  primary:
    "bg-gradient-to-b from-ss-mauve-bright to-ss-mauve text-ss-black " +
    "shadow-[0_8px_24px_rgb(var(--ss-mauve-rgb)/0.28)] hover:shadow-[0_16px_44px_rgb(var(--ss-mauve-rgb)/0.5)]",
  secondary:
    "border border-ss-mauve/40 bg-ss-mauve/5 text-ss-ink hover:bg-ss-mauve/10",
};

function Arrow() {
  return (
    <span aria-hidden="true" className="motion-safe:animate-ss-arrow-bob">
      →
    </span>
  );
}

/** Bouton / lien d'action. Mauve = action principale (voir docs/PRODUCT-SPEC §16 bis). */
export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    withArrow = false,
    className,
    href,
    ...rest
  } = props;
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      {children}
      {withArrow ? <Arrow /> : null}
    </>
  );

  if (href !== undefined) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
