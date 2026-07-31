import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import type { MissionView } from "@/lib/domain/missions";

const STATE_LABEL: Record<MissionView["displayState"], string> = {
  validated: "Validée",
  in_progress: "En cours",
  accessible: "Accessible",
  coming_soon: "Bientôt disponible",
  locked: "Verrouillée",
};

const RAIL_LABEL: Record<MissionView["rail"], string> = {
  fondations: "Fondations",
  commercial: "Commercial",
  delivery: "Delivery",
};

/** Carte de mission. Seules les missions accessibles/en cours/validées ont un lien. */
export function MissionCard({ mission }: { mission: MissionView }) {
  const linkable =
    mission.displayState === "accessible" ||
    mission.displayState === "in_progress" ||
    mission.displayState === "validated";
  const href = `/missions/${mission.slug}`;
  const positive = mission.displayState === "validated";

  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <span className="font-sora text-xs font-bold uppercase tracking-[0.14em] text-ss-mauve">
          {RAIL_LABEL[mission.rail]}
        </span>
        <span
          className={cn(
            "rounded-pill px-2.5 py-1 font-inter text-xs",
            positive
              ? "bg-ss-mint/10 text-ss-mint"
              : mission.displayState === "coming_soon" ||
                  mission.displayState === "locked"
                ? "bg-ss-plum/60 text-ss-muted"
                : "bg-ss-mauve/10 text-ss-mauve-bright",
          )}
        >
          {STATE_LABEL[mission.displayState]}
        </span>
      </div>

      <h3 className="mt-3 font-sora text-lg font-bold text-ss-ink">
        {mission.title}
      </h3>
      <p className="mt-2 flex-1 font-inter text-sm leading-relaxed text-ss-muted">
        {mission.description}
      </p>

      <div className="mt-5">
        {linkable ? (
          <a
            href={href}
            className="inline-flex items-center gap-2 rounded-pill bg-gradient-to-b from-ss-mauve-bright to-ss-mauve px-5 py-2.5 font-sora text-sm font-bold text-ss-black transition-transform hover:-translate-y-0.5 focus-visible:outline-none"
          >
            {mission.displayState === "validated"
              ? "Revoir la mission"
              : mission.displayState === "in_progress"
                ? "Continuer"
                : "Ouvrir la mission"}
          </a>
        ) : (
          <p className="font-inter text-sm text-ss-muted-2">
            {mission.displayState === "coming_soon"
              ? "Disponible prochainement — reviens bientôt."
              : "Valide la mission prérequise pour la débloquer."}
          </p>
        )}
      </div>
    </Card>
  );
}
