import { describe, it, expect } from "vitest";
import {
  QUIZ_QUESTIONS,
  CASES,
  GLOSSARY,
  DEFINITIONS,
  SUBMISSION_FIELDS,
  MISSION_SLUG,
} from "@/lib/missions/comprendre-le-modele";
import { CASE_KEYS } from "@/lib/domain/submission";

describe("contenu de la mission comprendre-le-modele", () => {
  it("le quiz a 6 à 8 questions bien formées", () => {
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(6);
    expect(QUIZ_QUESTIONS.length).toBeLessThanOrEqual(8);
    for (const q of QUIZ_QUESTIONS) {
      const ids = q.options.map((o) => o.id);
      expect(ids).toContain(q.correctOptionId);
      expect(new Set(ids).size).toBe(ids.length); // ids uniques
      expect(q.explanation.trim().length).toBeGreaterThan(0);
    }
  });

  it("les quatre cas obligatoires sont présents et cohérents", () => {
    const keys = CASES.map((c) => c.key);
    expect([...keys].sort()).toEqual([...CASE_KEYS].sort());
    for (const c of CASES) {
      for (const field of [
        c.clientCompany,
        c.desiredResult,
        c.idealProspect,
        c.prospectAction,
        c.leadType,
        c.potentialResult,
      ]) {
        expect(field.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("définit lead, CRM et delivery", () => {
    expect(DEFINITIONS.lead).toMatch(/laissé ses coordonnées/i);
    expect(DEFINITIONS.crm).toMatch(/centralise les demandes/i);
    expect(DEFINITIONS.delivery).toMatch(/réalisation du service/i);
    const terms = GLOSSARY.map((g) => g.term.toLowerCase());
    expect(terms).toContain("lead");
    expect(terms).toContain("crm");
    expect(terms).toContain("delivery");
  });

  it("n'emploie jamais « SMMA » dans le contenu de la mission", () => {
    const haystack = JSON.stringify({
      QUIZ_QUESTIONS,
      CASES,
      GLOSSARY,
      DEFINITIONS,
      SUBMISSION_FIELDS,
    });
    expect(haystack).not.toMatch(/smma/i);
  });

  it("l'exercice couvre les sept questions attendues", () => {
    expect(SUBMISSION_FIELDS).toHaveLength(7);
    expect(MISSION_SLUG).toBe("comprendre-le-modele");
  });
});
