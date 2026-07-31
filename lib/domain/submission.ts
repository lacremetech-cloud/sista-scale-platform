/**
 * Validation du livrable de la mission « comprendre-le-modele » (Zod).
 *
 * On vérifie la complétude et une longueur minimale raisonnable ; on ne prétend
 * PAS juger la qualité stratégique du travail (voir docs/EDITORIAL-STANDARDS.md).
 */
import { z } from "zod";

export const CASE_KEYS = [
  "panneaux-solaires",
  "centre-esthetique",
  "centre-de-formation",
  "salle-de-sport",
] as const;

export type CaseKey = (typeof CASE_KEYS)[number];

const shortAnswer = z
  .string()
  .trim()
  .min(3, "Réponds en quelques mots au minimum.");

const longAnswer = z
  .string()
  .trim()
  .min(30, "Développe un peu plus (au moins une phrase complète).");

export const submissionSchema = z.object({
  caseKey: z.enum(CASE_KEYS, {
    // zod v3 : message d'erreur pour une valeur hors énumération.
    errorMap: () => ({ message: "Choisis l'un des quatre cas proposés." }),
  }),
  clientCompany: shortAnswer,
  desiredResult: shortAnswer,
  idealProspect: shortAnswer,
  prospectAction: shortAnswer,
  journeyExplanation: longAnswer,
  leadNotClient: longAnswer,
  commercialVsDelivery: longAnswer,
});

export type SubmissionPayload = z.infer<typeof submissionSchema>;

export type SubmissionValidation =
  | { valid: true; data: SubmissionPayload }
  | { valid: false; fieldErrors: Record<string, string> };

/** Valide un brouillon complet destiné à la soumission. */
export function validateSubmission(input: unknown): SubmissionValidation {
  const parsed = submissionSchema.safeParse(input);
  if (parsed.success) {
    return { valid: true, data: parsed.data };
  }
  const fieldErrors: Record<string, string> = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { valid: false, fieldErrors };
}

/** Un brouillon peut être sauvegardé partiellement (tous les champs optionnels). */
export const draftSchema = submissionSchema.partial().extend({
  caseKey: z.enum(CASE_KEYS).optional(),
});

export type SubmissionDraft = z.infer<typeof draftSchema>;
