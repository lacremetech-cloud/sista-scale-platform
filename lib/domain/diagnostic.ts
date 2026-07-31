/**
 * Diagnostic de départ (onboarding). Options + schéma Zod.
 *
 * On ne collecte AUCUNE donnée sensible (religion, origine, hijab, santé,
 * revenus, situation familiale détaillée). Voir docs/PRODUCT-SPEC.md.
 */
import { z } from "zod";

export type Choice = { value: string; label: string };

export const SITUATIONS: Choice[] = [
  { value: "salariee", label: "Salariée" },
  { value: "etudiante", label: "Étudiante" },
  { value: "mere-ou-foyer", label: "Mère ou femme au foyer" },
  { value: "independante", label: "Indépendante ou entrepreneure" },
  { value: "autre", label: "Autre" },
];

export const DIGITAL_EXPERIENCES: Choice[] = [
  { value: "aucune", label: "Aucune" },
  { value: "quelques-notions", label: "Quelques notions" },
  { value: "deja-pratique", label: "J'ai déjà pratiqué" },
];

export const AVAILABILITIES: Choice[] = [
  { value: "moins-3h", label: "Moins de 3 heures" },
  { value: "3-5h", label: "3 à 5 heures" },
  { value: "6-10h", label: "6 à 10 heures" },
  { value: "plus-10h", label: "Plus de 10 heures" },
];

export const GOALS: Choice[] = [
  { value: "decouvrir", label: "Découvrir une compétence" },
  { value: "revenu-complementaire", label: "Créer un revenu complémentaire" },
  { value: "transition", label: "Préparer une transition professionnelle" },
  { value: "developper-activite", label: "Développer une activité existante" },
];

export const OBSTACLES: Choice[] = [
  { value: "par-ou-commencer", label: "Je ne sais pas par où commencer" },
  { value: "manque-confiance", label: "Je manque de confiance" },
  { value: "technique-fait-peur", label: "La technique me fait peur" },
  { value: "manque-temps", label: "Je manque de temps" },
  { value: "peur-prospecter-vendre", label: "J'ai peur de prospecter et vendre" },
  { value: "deja-essaye-sans-resultat", label: "J'ai déjà essayé sans résultat" },
];

export const PREFERRED_CASES: Choice[] = [
  { value: "panneaux-solaires", label: "Panneaux solaires" },
  { value: "centre-esthetique", label: "Centre esthétique" },
  { value: "centre-de-formation", label: "Centre de formation" },
  { value: "salle-de-sport", label: "Salle de sport" },
  { value: "je-ne-sais-pas", label: "Je ne sais pas encore" },
];

const values = (choices: Choice[]) =>
  choices.map((c) => c.value) as [string, ...string[]];

export const diagnosticSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(1, "Indique ton prénom.")
    .max(80, "Ce prénom est un peu long."),
  current_situation: z.enum(values(SITUATIONS), {
    errorMap: () => ({ message: "Choisis ta situation." }),
  }),
  digital_experience: z.enum(values(DIGITAL_EXPERIENCES), {
    errorMap: () => ({ message: "Choisis ton expérience." }),
  }),
  weekly_availability: z.enum(values(AVAILABILITIES), {
    errorMap: () => ({ message: "Choisis ta disponibilité." }),
  }),
  primary_goal: z.enum(values(GOALS), {
    errorMap: () => ({ message: "Choisis ton objectif." }),
  }),
  main_obstacle: z.enum(values(OBSTACLES), {
    errorMap: () => ({ message: "Choisis ton principal blocage." }),
  }),
  preferred_case: z
    .union([z.enum(values(PREFERRED_CASES)), z.literal("")])
    .optional(),
});

export type DiagnosticFormData = z.infer<typeof diagnosticSchema>;
