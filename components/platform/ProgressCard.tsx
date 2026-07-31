import { Card } from "@/components/ui/Card";

/**
 * Carte de progression d'un rail. Le pourcentage n'est affiché QUE si des
 * missions publiées existent (jamais de faux % sur un contenu inexistant).
 * La progression n'est pas transmise uniquement par la couleur.
 */
export function ProgressCard({
  title,
  validatedCount,
  publishedCount,
  ratio,
}: {
  title: string;
  validatedCount: number;
  publishedCount: number;
  ratio: number | null;
}) {
  const percent = ratio === null ? null : Math.round(ratio * 100);
  return (
    <Card className="h-full">
      <h3 className="font-sora text-sm font-bold uppercase tracking-[0.12em] text-ss-mauve">
        {title}
      </h3>
      {ratio === null ? (
        <p className="mt-3 font-inter text-sm text-ss-muted">
          Contenus à venir sur ce rail.
        </p>
      ) : (
        <>
          <p className="mt-3 font-inter text-2xl font-semibold text-ss-ink">
            {validatedCount} / {publishedCount}
            <span className="ml-2 text-sm font-normal text-ss-muted">
              mission{publishedCount > 1 ? "s" : ""} validée
              {validatedCount > 1 ? "s" : ""}
            </span>
          </p>
          <div
            className="mt-3 h-2 overflow-hidden rounded-pill bg-ss-plum"
            role="progressbar"
            aria-valuenow={percent ?? 0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Progression ${title} : ${percent}%`}
          >
            <div
              className="h-full rounded-pill bg-ss-mint"
              style={{ width: `${percent}%` }}
            />
          </div>
        </>
      )}
    </Card>
  );
}
