/**
 * Contenu éditorial de la page manifeste.
 *
 * Public : grande débutante. Règle : aucun terme technique n'apparaît avant
 * d'avoir été expliqué par une phrase simple ou un exemple. Ton accessible,
 * rassurant, ambitieux, concret, au tutoiement. Aucune promesse de revenus.
 */

/* --- §2 Pourquoi le marketing digital --- */
export const whyReasons: string[] = [
  "davantage d'autonomie",
  "la possibilité de travailler à distance",
  "des horaires moins imposés",
  "une activité compatible avec tes valeurs",
  "un potentiel de revenus qui ne dépend pas uniquement d'un salaire fixe",
  "la possibilité, à terme, de travailler depuis un autre pays",
];

/* --- §3 Un business de service, c'est quoi --- */
export type ServiceExample = { who: string; sells: string };

export const serviceExamples: ServiceExample[] = [
  { who: "Une femme de ménage", sells: "un service d'entretien" },
  { who: "Une coiffeuse", sells: "un service de coiffure" },
  { who: "Une comptable", sells: "un service de gestion" },
  {
    who: "Une professionnelle du marketing digital",
    sells:
      "un service qui permet à une entreprise d'obtenir davantage d'opportunités commerciales",
  },
];

/* --- §4 Ta mission : quatre exemples concrets --- */
export type MissionExample = { id: string; label: string; outcome: string };

export const missionExamples: MissionExample[] = [
  {
    id: "solaire",
    label: "Artisan ou entreprise de panneaux solaires",
    outcome: "obtenir davantage de demandes de devis et de chantiers",
  },
  {
    id: "esthetique",
    label: "Centre esthétique",
    outcome: "obtenir davantage de demandes de rendez-vous",
  },
  {
    id: "formation",
    label: "Centre de formation",
    outcome: "obtenir davantage de candidatures ou d'inscriptions",
  },
  {
    id: "sport",
    label: "Salle de sport",
    outcome: "obtenir davantage de demandes d'essai et de nouveaux inscrits",
  },
];

/* --- §5 Comment le système fonctionne (schéma linéaire) --- */
export type FlowStep = { label: string; result?: boolean };

export const systemFlow: FlowStep[] = [
  { label: "Message convaincant" },
  { label: "Publicité" },
  { label: "Page avec formulaire" },
  { label: "Personne intéressée" },
  { label: "Coordonnées envoyées dans le CRM" },
  { label: "Prise de contact par l'entreprise" },
  { label: "Vente potentielle", result: true },
];

/* --- §6 Les deux compétences majeures (commercial + delivery) --- */
export type RailStep = {
  label: string;
  /** true = résultat / point d'aboutissement (affiché en menthe). */
  result?: boolean;
};

export type Rail = {
  id: string;
  title: string;
  tagline: string;
  /** Définition affichée immédiatement (utile pour « delivery »). */
  definition?: string;
  steps: RailStep[];
};

export const rails: Rail[] = [
  {
    id: "commercial",
    title: "Commercial",
    tagline: "Trouver et signer tes propres entreprises clientes.",
    steps: [
      { label: "Choisir une cible" },
      { label: "Constituer une liste d'entreprises" },
      { label: "Prospecter par téléphone ou par message" },
      { label: "Comprendre leur besoin" },
      { label: "Présenter ton offre" },
      { label: "Relancer" },
      { label: "Vendre", result: true },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    tagline: "Réaliser correctement ce que tu as vendu.",
    definition:
      "Le delivery, c'est simplement la réalisation du service promis au client.",
    steps: [
      { label: "Mener une étude marketing" },
      { label: "Rédiger les messages" },
      { label: "Construire la page" },
      { label: "Préparer les publicités" },
      { label: "Lancer Meta Ads (les publicités Facebook et Instagram)" },
      { label: "Envoyer les leads dans le CRM" },
      { label: "Suivre et améliorer les résultats", result: true },
    ],
  },
];

/* --- §7 Les quatre piliers (vulgarisés) --- */
export type Pillar = { id: string; title: string; description: string };

export const pillars: Pillar[] = [
  {
    id: "copywriting",
    title: "Copywriting",
    description: "Écrire des messages qui donnent envie de s'intéresser à une offre.",
  },
  {
    id: "tunnel",
    title: "Tunnel de vente",
    description:
      "Construire une page simple qui présente l'offre et recueille les coordonnées.",
  },
  {
    id: "meta-ads",
    title: "Meta Ads",
    description:
      "Diffuser des publicités Facebook et Instagram auprès des bonnes personnes.",
  },
  {
    id: "prospection",
    title: "Prospection et vente",
    description:
      "Trouver des entreprises, engager la conversation et leur proposer le service.",
  },
];

/* --- §8 L'IA copilote --- */
export const aiHelps: string[] = [
  "comprendre un marché",
  "trouver des idées",
  "structurer une étude",
  "proposer des angles publicitaires",
  "rédiger une première version d'un texte",
  "organiser une page",
  "analyser un résultat",
  "identifier ce qui doit être amélioré",
];

/* --- §9 Une compétence transférable --- */
export const transferableUses: string[] = [
  "développer une entreprise locale",
  "remplir une formation",
  "promouvoir un programme en ligne",
  "attirer des membres dans une salle de sport",
  "obtenir des candidatures",
  "mobiliser des bénévoles pour une association",
  "soutenir une collecte de fonds pour une organisation",
];
