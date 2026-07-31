/**
 * Contenu éditorial de la page manifeste.
 *
 * Aligné sur les documents fondateurs (docs/VISION.md, docs/PEDAGOGY.md,
 * docs/CURRICULUM-30-DAYS.md). Aucune promesse de revenu garanti ; l'IA est
 * présentée comme copilote.
 */

export type Pillar = {
  id: string;
  title: string;
  description: string;
};

export const pillars: Pillar[] = [
  {
    id: "copywriting",
    title: "Copywriting",
    description:
      "Écrire des messages clairs et convaincants : promesse, accroche, angles qui donnent envie d'agir.",
  },
  {
    id: "tunnel",
    title: "Tunnel de vente",
    description:
      "Construire un funnel qui transforme l'attention en prospects qualifiés, du formulaire jusqu'au CRM.",
  },
  {
    id: "meta-ads",
    title: "Publicité Meta",
    description:
      "Concevoir des publicités statiques ou vidéo et préparer une campagne Meta prête à lancer.",
  },
  {
    id: "prospection",
    title: "Prospection & closing",
    description:
      "Trouver des entreprises, approcher les décideurs, relancer, vendre et signer — avec méthode.",
  },
];

export type MethodStep = {
  id: string;
  label: string;
  description: string;
};

export const methodSteps: MethodStep[] = [
  {
    id: "apprendre",
    label: "Apprendre",
    description:
      "Des cours courts et très vulgarisés, uniquement ce qui sert à agir. Pas d'encyclopédie.",
  },
  {
    id: "appliquer",
    label: "Appliquer",
    description:
      "Chaque notion débouche sur une action immédiate, sur un vrai client ou sur un cas-école complet.",
  },
  {
    id: "produire",
    label: "Produire",
    description:
      "Tu déposes un livrable concret, tu reçois un retour, tu valides la compétence et tu débloques les prochaines missions accessibles selon tes compétences.",
  },
];

export type RailStep = {
  label: string;
  /** true = résultat / validation (affiché en menthe), sinon action (mauve). */
  result?: boolean;
};

export type Rail = {
  id: string;
  title: string;
  steps: RailStep[];
};

/**
 * Les deux rails deviennent parallèles après les fondations (Étapes 0-2) :
 * on n'attend pas de tout maîtriser en delivery pour prospecter.
 */
export const rails: Rail[] = [
  {
    id: "commercial",
    title: "Rail commercial",
    steps: [
      { label: "Niche & offre" },
      { label: "Liste qualifiée" },
      { label: "Appels & messages" },
      { label: "Relances" },
      { label: "Rendez-vous" },
      { label: "Vente", result: true },
    ],
  },
  {
    id: "delivery",
    title: "Rail delivery",
    steps: [
      { label: "Étude marketing" },
      { label: "Copywriting" },
      { label: "Funnel" },
      { label: "Meta Ads" },
      { label: "CRM" },
      { label: "Suivi & optimisation", result: true },
    ],
  },
];

export type MissionPreview = {
  step: string;
  title: string;
  outcome: string;
  deliverable: string;
};

/** Aperçu des premières étapes (V1 initiale : Étapes 0 à 2). */
export const missionsPreview: MissionPreview[] = [
  {
    step: "Étape 0",
    title: "Le point de départ",
    outcome: "Comprendre le modèle et se fixer un objectif réaliste.",
    deliverable: "Diagnostic de départ + objectif des 30 jours",
  },
  {
    step: "Étape 1",
    title: "Les fondations",
    outcome: "Comprendre le métier d'agence de génération de leads et s'organiser.",
    deliverable: "Espace de travail + démarches cadrées",
  },
  {
    step: "Étape 2",
    title: "Ton marché et ton offre",
    outcome: "Choisir une niche et construire une offre vendable.",
    deliverable: "Fiche Marché + Offre",
  },
];
