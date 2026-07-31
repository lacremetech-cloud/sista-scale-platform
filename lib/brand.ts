/**
 * Configuration de marque centralisée (T2).
 *
 * Objectif : éviter le hardcoding dispersé des textes de marque. Ce n'est PAS
 * du multitenancy ni de la marque blanche complète — juste une source unique
 * pour le nom, la tagline et les métadonnées.
 */
export const brand = {
  /** Nom affiché (le wordmark ajoute le point mauve). */
  name: "Sista Scale",
  /** Accroche de marque. */
  tagline: "L'incubateur des femmes ambitieuses",
  /** Titre de page (metadata Next.js). */
  pageTitle:
    "Sista Scale — Apprends une compétence qui aide les entreprises à trouver plus de clients",
  /** Description metadata (langage simple, sans jargon ni promesse de revenus). */
  metaDescription:
    "Tu pars de zéro ? C'est prévu. Sista Scale t'apprend, pas à pas, à construire puis vendre un service de marketing digital recherché : aider des entreprises à obtenir davantage de demandes de personnes intéressées. Sans stock, sans local, sans gros capital de départ.",
} as const;
