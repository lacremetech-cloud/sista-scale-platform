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
    "Sista Scale — L'incubateur pour construire ton agence de génération de leads",
  /** Description metadata. */
  metaDescription:
    "Sista Scale accompagne une femme dans la construction, de zéro, de sa propre agence de services digitaux : copywriting, tunnel de vente, publicité Meta, prospection et closing. Apprendre, appliquer, produire — en 30 jours.",
} as const;
