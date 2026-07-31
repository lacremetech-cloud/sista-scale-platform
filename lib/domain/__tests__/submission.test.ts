import { describe, it, expect } from "vitest";
import { validateSubmission, CASE_KEYS } from "@/lib/domain/submission";

const validPayload = {
  caseKey: "salle-de-sport",
  clientCompany: "Une salle de sport de quartier",
  desiredResult: "Plus de demandes d'essai",
  idealProspect: "Une personne qui veut reprendre le sport",
  prospectAction: "Réserver une séance d'essai",
  journeyExplanation:
    "La publicité attire l'attention, la personne clique, arrive sur une page simple et laisse ses coordonnées.",
  leadNotClient:
    "Un lead a montré de l'intérêt mais n'a pas encore acheté ; il faut le recontacter et le convaincre.",
  commercialVsDelivery:
    "Trouver mon client, c'est signer la salle de sport ; délivrer, c'est réaliser le système promis.",
};

describe("validateSubmission", () => {
  it("accepte un livrable complet", () => {
    const r = validateSubmission(validPayload);
    expect(r.valid).toBe(true);
  });

  it("refuse un cas inconnu", () => {
    const r = validateSubmission({ ...validPayload, caseKey: "autre-chose" });
    expect(r.valid).toBe(false);
    if (!r.valid) expect(r.fieldErrors.caseKey).toBeTruthy();
  });

  it("refuse une explication trop courte", () => {
    const r = validateSubmission({ ...validPayload, leadNotClient: "trop court" });
    expect(r.valid).toBe(false);
    if (!r.valid) expect(r.fieldErrors.leadNotClient).toBeTruthy();
  });

  it("refuse un champ obligatoire vide", () => {
    const r = validateSubmission({ ...validPayload, clientCompany: "" });
    expect(r.valid).toBe(false);
  });

  it("expose les quatre cas obligatoires", () => {
    expect(CASE_KEYS).toEqual([
      "panneaux-solaires",
      "centre-esthetique",
      "centre-de-formation",
      "salle-de-sport",
    ]);
  });
});
