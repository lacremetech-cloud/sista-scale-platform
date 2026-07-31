/** Célébration courte et sobre après validation d'une compétence (menthe). */
export function ValidationCelebration({ disclaimer }: { disclaimer: string }) {
  return (
    <div
      role="status"
      className="rounded-card border border-ss-mint/40 bg-ss-mint/10 p-6 text-center"
    >
      <p className="font-sora text-2xl font-extrabold text-ss-mint">
        Compétence validée 🎉
      </p>
      <p className="mt-3 font-inter text-base text-ss-ink">
        Tu as compris le métier. La compétence{" "}
        <strong className="font-semibold">« comprendre le modèle de service »</strong>{" "}
        est enregistrée.
      </p>
      <p className="mt-3 font-inter text-sm text-ss-muted">{disclaimer}</p>
      <a
        href="/dashboard"
        className="mt-6 inline-flex rounded-pill bg-gradient-to-b from-ss-mauve-bright to-ss-mauve px-6 py-3 font-sora font-bold text-ss-black transition-transform hover:-translate-y-0.5 focus-visible:outline-none"
      >
        Voir mon tableau de bord
      </a>
    </div>
  );
}
