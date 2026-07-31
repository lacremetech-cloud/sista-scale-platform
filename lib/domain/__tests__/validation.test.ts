import { describe, it, expect } from "vitest";
import {
  evaluateMissionValidation,
  VALIDATION_METHOD,
} from "@/lib/domain/validation";
import { COMPETENCIES } from "@/lib/domain/missions";

describe("evaluateMissionValidation", () => {
  it("valide quand quiz réussi ET livrable complet", () => {
    const r = evaluateMissionValidation({ quizPassed: true, submissionValid: true });
    expect(r.validated).toBe(true);
    expect(r.competencies).toEqual([COMPETENCIES.UNDERSTAND_SERVICE_MODEL]);
    expect(r.method).toBe(VALIDATION_METHOD);
    expect(VALIDATION_METHOD).toBe("rule_based");
  });

  it("ne valide pas si le quiz n'est pas réussi", () => {
    const r = evaluateMissionValidation({ quizPassed: false, submissionValid: true });
    expect(r.validated).toBe(false);
    expect(r.competencies).toEqual([]);
    expect(r.reasons.length).toBeGreaterThan(0);
  });

  it("ne valide pas si le livrable est incomplet", () => {
    const r = evaluateMissionValidation({ quizPassed: true, submissionValid: false });
    expect(r.validated).toBe(false);
    expect(r.competencies).toEqual([]);
  });
});
