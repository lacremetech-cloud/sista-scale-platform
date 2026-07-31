/**
 * Validation automatique simple et honnête de la mission (fonction pure).
 *
 * La validation vérifie la COMPRÉHENSION du mécanisme et la COMPLÉTUDE, pas la
 * viabilité commerciale (voir le message affiché à la participante).
 */
import { COMPETENCIES } from "@/lib/domain/missions";

export const VALIDATION_METHOD = "rule_based" as const;

/** Message affiché à la participante lors de la validation (honnêteté). */
export const VALIDATION_DISCLAIMER =
  "Cette première validation vérifie que tu as compris le mécanisme et complété tous les éléments. Elle ne juge pas encore la viabilité commerciale de la niche ou de l'offre.";

export type MissionValidationInput = {
  quizPassed: boolean;
  submissionValid: boolean;
};

export type MissionValidationResult = {
  validated: boolean;
  competencies: string[];
  method: typeof VALIDATION_METHOD;
  reasons: string[];
};

export function evaluateMissionValidation(
  input: MissionValidationInput,
): MissionValidationResult {
  const reasons: string[] = [];
  if (!input.quizPassed) reasons.push("Le quiz n'est pas encore réussi à 80 %.");
  if (!input.submissionValid)
    reasons.push("Le livrable n'est pas encore complet.");

  const validated = input.quizPassed && input.submissionValid;
  return {
    validated,
    competencies: validated ? [COMPETENCIES.UNDERSTAND_SERVICE_MODEL] : [],
    method: VALIDATION_METHOD,
    reasons,
  };
}
