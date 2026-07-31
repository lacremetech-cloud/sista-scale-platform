import { describe, it, expect } from "vitest";
import { diagnosticSchema } from "@/lib/domain/diagnostic";

const complete = {
  first_name: "Amina",
  current_situation: "salariee",
  digital_experience: "aucune",
  weekly_availability: "3-5h",
  primary_goal: "decouvrir",
  main_obstacle: "par-ou-commencer",
  preferred_case: "",
};

describe("diagnostic de départ", () => {
  it("accepte un diagnostic complet (cas facultatif vide)", () => {
    expect(diagnosticSchema.safeParse(complete).success).toBe(true);
  });

  it("accepte un cas préféré valide", () => {
    expect(
      diagnosticSchema.safeParse({ ...complete, preferred_case: "salle-de-sport" })
        .success,
    ).toBe(true);
  });

  it("refuse un prénom vide et un choix invalide", () => {
    expect(diagnosticSchema.safeParse({ ...complete, first_name: "" }).success).toBe(
      false,
    );
    expect(
      diagnosticSchema.safeParse({ ...complete, current_situation: "xxx" }).success,
    ).toBe(false);
  });

  it("ne collecte AUCUNE donnée sensible", () => {
    const keys = Object.keys(diagnosticSchema.shape).join(",").toLowerCase();
    for (const forbidden of [
      "religion",
      "origine",
      "hijab",
      "sante",
      "health",
      "revenu",
      "income",
      "famille",
      "family",
    ]) {
      expect(keys).not.toContain(forbidden);
    }
  });
});
