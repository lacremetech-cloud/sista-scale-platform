/**
 * Contenu de la mission « comprendre-le-modele » (versionné dans le dépôt).
 *
 * Public : femme qui découvre le marketing digital. Chaque terme technique est
 * défini au moment de son apparition (glossaire + callouts). Aucun « SMMA ».
 */
import type { QuizQuestion } from "@/lib/domain/quiz";
import type { CaseKey } from "@/lib/domain/submission";

export const MISSION_SLUG = "comprendre-le-modele";
export const MISSION_TITLE =
  "Comprendre le métier : aider une entreprise à obtenir davantage de demandes qualifiées";
export const MISSION_DURATION = "7 à 12 minutes";

/** Définitions canoniques (réutilisées dans le cours, le glossaire et les tests). */
export const DEFINITIONS = {
  lead:
    "Un lead qualifié est une personne qui correspond au type de client recherché, qui a manifesté un intérêt et qui a volontairement laissé ses coordonnées pour être recontactée.",
  leadNuance:
    "Un lead n'est pas encore automatiquement un client. Le suivi, la relance et la vente permettent de transformer certaines opportunités en chiffre d'affaires.",
  crm:
    "Le CRM est l'espace dans lequel l'entreprise centralise les demandes, note les échanges et suit chaque prospect.",
  delivery:
    "Le delivery, c'est simplement la réalisation du service promis au client.",
} as const;

export type GlossaryEntry = { term: string; definition: string };

export const GLOSSARY: GlossaryEntry[] = [
  { term: "Marketing digital", definition: "Aider une entreprise à trouver plus de clients grâce à des outils en ligne (messages, pages, publicités)." },
  { term: "Agence", definition: "Ton activité de service : c'est elle qui construit et pilote le système pour l'entreprise cliente." },
  { term: "Entreprise cliente", definition: "L'entreprise qui te paie pour obtenir davantage de demandes." },
  { term: "Prospect", definition: "Une personne intéressée par l'offre de l'entreprise cliente, qui pourrait devenir sa cliente." },
  { term: "Lead", definition: DEFINITIONS.lead },
  { term: "CRM", definition: DEFINITIONS.crm },
  { term: "Tunnel", definition: "Une page et un parcours simples qui présentent l'offre et recueillent les coordonnées." },
  { term: "Meta Ads", definition: "Les publicités diffusées sur Facebook et Instagram auprès des bonnes personnes." },
  { term: "Prospection", definition: "Aller vers des entreprises pour leur présenter ton service (par téléphone ou par message)." },
  { term: "Delivery", definition: DEFINITIONS.delivery },
];

/** Étapes du schéma « comment le système fonctionne ». */
export const SYSTEM_FLOW: { label: string; result?: boolean }[] = [
  { label: "Message convaincant" },
  { label: "Publicité" },
  { label: "Page simple" },
  { label: "Formulaire" },
  { label: "Coordonnées" },
  { label: "CRM" },
  { label: "Prise de contact par l'entreprise" },
  { label: "Vente potentielle", result: true },
];

export type BusinessCase = {
  key: CaseKey;
  label: string;
  clientCompany: string;
  desiredResult: string;
  idealProspect: string;
  prospectAction: string;
  leadType: string;
  potentialResult: string;
};

export const CASES: BusinessCase[] = [
  {
    key: "panneaux-solaires",
    label: "Panneaux solaires",
    clientCompany: "Un artisan ou une entreprise de panneaux solaires",
    desiredResult: "davantage de demandes de devis et de chantiers",
    idealProspect: "un propriétaire qui envisage d'installer des panneaux",
    prospectAction: "demander un devis via un formulaire",
    leadType: "une personne qui veut réduire sa facture d'énergie",
    potentialResult: "un chantier signé",
  },
  {
    key: "centre-esthetique",
    label: "Centre esthétique",
    clientCompany: "Un centre esthétique",
    desiredResult: "davantage de demandes de rendez-vous",
    idealProspect: "une personne qui cherche un soin près de chez elle",
    prospectAction: "réserver un rendez-vous ou laisser ses coordonnées",
    leadType: "une personne intéressée par un soin précis",
    potentialResult: "un rendez-vous honoré puis fidélisé",
  },
  {
    key: "centre-de-formation",
    label: "Centre de formation",
    clientCompany: "Un centre de formation",
    desiredResult: "davantage de candidatures ou d'inscriptions",
    idealProspect: "une personne qui veut se former ou se reconvertir",
    prospectAction: "déposer une candidature ou demander le programme",
    leadType: "une personne motivée par une reconversion",
    potentialResult: "une inscription confirmée",
  },
  {
    key: "salle-de-sport",
    label: "Salle de sport",
    clientCompany: "Une salle de sport",
    desiredResult: "davantage de demandes d'essai et de nouveaux inscrits",
    idealProspect: "une personne qui veut (re)commencer le sport",
    prospectAction: "réserver une séance d'essai",
    leadType: "une personne qui hésite encore à s'inscrire",
    potentialResult: "un abonnement souscrit",
  },
];

/** Quiz (7 questions, seuil 80 %). Chaque erreur renvoie une explication. */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "qui-paie",
    prompt: "Dans ce métier, qui paie ton agence ?",
    options: [
      { id: "a", label: "Le prospect" },
      { id: "b", label: "L'entreprise cliente" },
      { id: "c", label: "Le lead" },
      { id: "d", label: "La plateforme" },
    ],
    correctOptionId: "b",
    explanation:
      "C'est l'entreprise cliente qui te paie pour construire et piloter le système. Le prospect, lui, est la personne intéressée par l'offre de cette entreprise.",
  },
  {
    id: "definition-lead",
    prompt: "Qu'est-ce qu'un lead qualifié ?",
    options: [
      { id: "a", label: "Une personne qui a déjà acheté" },
      { id: "b", label: "Une entreprise cliente" },
      {
        id: "c",
        label:
          "Une personne intéressée qui a volontairement laissé ses coordonnées pour être recontactée",
      },
      { id: "d", label: "Une publicité" },
    ],
    correctOptionId: "c",
    explanation: DEFINITIONS.lead,
  },
  {
    id: "lead-vs-client",
    prompt: "Un lead est-il automatiquement un client ?",
    options: [
      { id: "a", label: "Oui, toujours" },
      {
        id: "b",
        label: "Non : c'est une opportunité qu'il faut encore suivre et convertir",
      },
      { id: "c", label: "Oui, si la publicité est bonne" },
      { id: "d", label: "Non, un lead ne devient jamais client" },
    ],
    correctOptionId: "b",
    explanation: DEFINITIONS.leadNuance,
  },
  {
    id: "definition-delivery",
    prompt: "Que veut dire « delivery » ?",
    options: [
      { id: "a", label: "Trouver des entreprises clientes" },
      { id: "b", label: "La réalisation du service promis au client" },
      { id: "c", label: "Livrer un colis" },
      { id: "d", label: "Une publicité vidéo" },
    ],
    correctOptionId: "b",
    explanation: DEFINITIONS.delivery,
  },
  {
    id: "role-crm",
    prompt: "À quoi sert le CRM ?",
    options: [
      { id: "a", label: "À diffuser des publicités" },
      {
        id: "b",
        label:
          "À centraliser les demandes, noter les échanges et suivre chaque prospect",
      },
      { id: "c", label: "À écrire des messages" },
      { id: "d", label: "À encaisser les paiements" },
    ],
    correctOptionId: "b",
    explanation: DEFINITIONS.crm,
  },
  {
    id: "commercial-vs-delivery",
    prompt: "Quelle est la différence entre le rail commercial et le rail delivery ?",
    options: [
      { id: "a", label: "Aucune, c'est la même chose" },
      {
        id: "b",
        label:
          "Le commercial trouve et signe les entreprises clientes ; le delivery réalise le service promis",
      },
      { id: "c", label: "Le delivery trouve les entreprises clientes" },
      { id: "d", label: "Le commercial construit les pages" },
    ],
    correctOptionId: "b",
    explanation:
      "Le rail commercial sert à trouver et signer tes entreprises clientes ; le rail delivery sert à réaliser correctement le service que tu as vendu.",
  },
  {
    id: "application-cas",
    prompt: "Pour une salle de sport, quel est le résultat recherché ?",
    options: [
      { id: "a", label: "Davantage de demandes d'essai et de nouveaux inscrits" },
      { id: "b", label: "Davantage de chantiers" },
      { id: "c", label: "Davantage de candidatures à une formation" },
      { id: "d", label: "Davantage de rendez-vous esthétiques" },
    ],
    correctOptionId: "a",
    explanation:
      "Chaque entreprise cherche un résultat différent : une salle de sport veut des essais et des inscriptions ; les panneaux solaires, des chantiers ; un centre de formation, des candidatures ; un centre esthétique, des rendez-vous.",
  },
];

/** Champs de l'exercice / livrable (le schéma Zod vit dans lib/domain/submission). */
export type SubmissionField = {
  name:
    | "clientCompany"
    | "desiredResult"
    | "idealProspect"
    | "prospectAction"
    | "journeyExplanation"
    | "leadNotClient"
    | "commercialVsDelivery";
  label: string;
  long: boolean;
};

export const SUBMISSION_FIELDS: SubmissionField[] = [
  { name: "clientCompany", label: "Quelle entreprise paierait ton agence ?", long: false },
  { name: "desiredResult", label: "Quel résultat cherche cette entreprise ?", long: false },
  { name: "idealProspect", label: "Qui est son prospect idéal ?", long: false },
  { name: "prospectAction", label: "Quelle action le prospect doit-il réaliser ?", long: false },
  {
    name: "journeyExplanation",
    label:
      "Avec tes propres mots, explique le parcours entre la publicité et la prise de contact.",
    long: true,
  },
  {
    name: "leadNotClient",
    label: "Explique pourquoi un lead n'est pas encore un client.",
    long: true,
  },
  {
    name: "commercialVsDelivery",
    label:
      "Explique la différence entre trouver ton propre client et délivrer le service promis.",
    long: true,
  },
];
