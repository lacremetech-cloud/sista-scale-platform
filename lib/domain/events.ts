/**
 * Événements métier internes T3 (modèle de domaine, sans outil analytics externe).
 *
 * Ces noms documentent les moments-clés du parcours et servent de contrat interne.
 * Aucune infrastructure événementielle n'est créée ici (voir docs/METRICS.md).
 */
export const DOMAIN_EVENTS = [
  "account_created",
  "diagnostic_completed",
  "mission_started",
  "quiz_attempted",
  "quiz_passed",
  "submission_saved",
  "submission_submitted",
  "competency_validated",
  "mission_completed",
] as const;

export type DomainEvent = (typeof DOMAIN_EVENTS)[number];
