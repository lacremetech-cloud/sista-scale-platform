import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { transferableUses } from "@/lib/content";

/**
 * §9 — Une compétence transférable. Potentiel futur : toutes ces applications ne sont
 * pas enseignées dans la première version.
 */
export function Transferable() {
  return (
    <Section id="transferable" labelledBy="transferable-title">
      <div className="mx-auto max-w-3xl text-center">
        <Badge withDot={false}>Une compétence transférable</Badge>
        <h2
          id="transferable-title"
          className="mt-6 font-sora text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl"
        >
          Une fois que tu sais créer des opportunités, tu peux aider presque tous les
          projets.
        </h2>
        <p className="mt-4 font-inter text-lg text-ss-muted">
          Les mêmes compétences peuvent, plus tard, servir à :
        </p>
      </div>

      <ul className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2">
        {transferableUses.map((use) => (
          <li
            key={use}
            className="flex items-start gap-3 rounded-card border border-ss-mauve/15 bg-ss-plum/30 px-4 py-3"
          >
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-ss-mauve"
            />
            <span className="font-inter text-sm text-ss-ink">{use}</span>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-8 max-w-3xl text-center font-inter text-sm text-ss-muted">
        Ces applications illustrent le <strong className="font-semibold text-ss-ink">potentiel
        futur</strong> de la compétence. La première version du parcours se concentre
        d&apos;abord sur les entreprises locales.
      </p>
    </Section>
  );
}
