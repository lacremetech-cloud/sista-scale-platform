/**
 * Lien d'évitement clavier : invisible jusqu'au focus, il permet d'aller
 * directement au contenu principal (accessibilité navigation clavier).
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only rounded-pill bg-ss-mauve px-4 py-2 font-sora text-sm font-bold text-ss-black focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100]"
    >
      Aller au contenu
    </a>
  );
}
