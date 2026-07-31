/**
 * Modèle de missions déclaratif + logique d'éligibilité (fonctions pures).
 *
 * Le déblocage repose sur un GRAPHE DE COMPÉTENCES, jamais sur un ordre
 * numérique en dur (voir docs/PEDAGOGY.md, docs/CURRICULUM-30-DAYS.md).
 */

export const COMPETENCIES = {
  UNDERSTAND_SERVICE_MODEL: "understand_service_model",
} as const;

export type Rail = "fondations" | "commercial" | "delivery";
export type PublicationStatus = "published" | "coming_soon";

/** Statut de progression persisté (voir mission_progress.status). */
export type ProgressStatus =
  | "available"
  | "in_progress"
  | "submitted"
  | "validated"
  | "revision_requested";

export type MissionDef = {
  slug: string;
  title: string;
  description: string;
  rail: Rail;
  /** Compétences produites par la validation de la mission. */
  produces: string[];
  /** Compétences prérequises (toutes requises pour débloquer). */
  requires: string[];
  publicationStatus: PublicationStatus;
  /** Ordre d'affichage indicatif uniquement — jamais un prérequis. */
  displayOrder: number;
};

export const missions: MissionDef[] = [
  {
    slug: "comprendre-le-modele",
    title:
      "Comprendre le métier : aider une entreprise à obtenir davantage de demandes qualifiées",
    description:
      "La logique générale du métier : business de service, qui paie qui, ce qu'est un lead, comment le système fonctionne, et les deux métiers complémentaires.",
    rail: "fondations",
    produces: [COMPETENCIES.UNDERSTAND_SERVICE_MODEL],
    requires: [],
    publicationStatus: "published",
    displayOrder: 1,
  },
  {
    slug: "explorer-les-niches",
    title: "Explorer les niches",
    description:
      "Repérer des secteurs d'entreprises qui ont besoin de plus de demandes qualifiées.",
    rail: "commercial",
    produces: [],
    requires: [COMPETENCIES.UNDERSTAND_SERVICE_MODEL],
    publicationStatus: "coming_soon",
    displayOrder: 2,
  },
  {
    slug: "organiser-son-plan-action",
    title: "Organiser son plan d'action",
    description:
      "Poser un cadre de travail simple pour avancer étape par étape, en autonomie.",
    rail: "fondations",
    produces: [],
    requires: [COMPETENCIES.UNDERSTAND_SERVICE_MODEL],
    publicationStatus: "coming_soon",
    displayOrder: 3,
  },
];

export function getMission(slug: string): MissionDef | undefined {
  return missions.find((m) => m.slug === slug);
}

/** Une mission est débloquée quand toutes ses compétences prérequises sont validées. */
export function isMissionUnlocked(
  mission: MissionDef,
  validated: ReadonlySet<string>,
): boolean {
  return mission.requires.every((c) => validated.has(c));
}

export type MissionDisplayState =
  | "validated"
  | "in_progress"
  | "accessible"
  | "coming_soon"
  | "locked";

export type MissionView = {
  slug: string;
  title: string;
  description: string;
  rail: Rail;
  publicationStatus: PublicationStatus;
  unlocked: boolean;
  progressStatus: ProgressStatus | "available";
  displayState: MissionDisplayState;
};

/**
 * Combine graphe de compétences + statut de progression pour l'affichage.
 * Ordre de priorité : validée > verrouillée (prérequis) > bientôt disponible
 * (publication) > en cours > accessible.
 */
export function computeMissionViews(
  defs: MissionDef[],
  validated: ReadonlySet<string>,
  progressBySlug: ReadonlyMap<string, ProgressStatus>,
): MissionView[] {
  return [...defs]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((m) => {
      const progressStatus = progressBySlug.get(m.slug) ?? "available";
      const unlocked = isMissionUnlocked(m, validated);

      let displayState: MissionDisplayState;
      if (progressStatus === "validated") {
        displayState = "validated";
      } else if (!unlocked) {
        displayState = "locked";
      } else if (m.publicationStatus === "coming_soon") {
        displayState = "coming_soon";
      } else if (
        progressStatus === "in_progress" ||
        progressStatus === "submitted" ||
        progressStatus === "revision_requested"
      ) {
        displayState = "in_progress";
      } else {
        displayState = "accessible";
      }

      return {
        slug: m.slug,
        title: m.title,
        description: m.description,
        rail: m.rail,
        publicationStatus: m.publicationStatus,
        unlocked,
        progressStatus,
        displayState,
      };
    });
}

export type RailProgress = {
  rail: Rail;
  publishedCount: number;
  validatedCount: number;
  /** null quand aucune mission publiée sur le rail (on n'invente pas de %). */
  ratio: number | null;
};

/** Progression par rail — jamais de pourcentage sur un contenu inexistant. */
export function computeRailProgress(
  defs: MissionDef[],
  views: MissionView[],
): RailProgress[] {
  const rails: Rail[] = ["fondations", "commercial", "delivery"];
  const viewBySlug = new Map(views.map((v) => [v.slug, v]));
  return rails.map((rail) => {
    const published = defs.filter(
      (m) => m.rail === rail && m.publicationStatus === "published",
    );
    const validatedCount = published.filter(
      (m) => viewBySlug.get(m.slug)?.displayState === "validated",
    ).length;
    return {
      rail,
      publishedCount: published.length,
      validatedCount,
      ratio: published.length === 0 ? null : validatedCount / published.length,
    };
  });
}

/**
 * Prochaine action recommandée (slug de mission à ouvrir), sinon null.
 * Priorité : mission en cours > mission accessible non commencée.
 */
export function recommendedNextMissionSlug(views: MissionView[]): string | null {
  const inProgress = views.find((v) => v.displayState === "in_progress");
  if (inProgress) return inProgress.slug;
  const accessible = views.find((v) => v.displayState === "accessible");
  return accessible ? accessible.slug : null;
}
