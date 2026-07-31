import { describe, it, expect } from "vitest";
import { rails, methodSteps, missionsPreview, pillars } from "@/lib/content";

/** Toutes les chaînes de contenu à contrôler, aplaties. */
const allContentStrings = [
  ...pillars.flatMap((p) => [p.title, p.description]),
  ...methodSteps.flatMap((s) => [s.label, s.description]),
  ...missionsPreview.flatMap((m) => [m.title, m.outcome, m.deliverable]),
  ...rails.flatMap((r) => [r.title, ...r.steps.map((s) => s.label)]),
];

describe("Garde-fous de contenu", () => {
  it("ne contient aucune formulation linéaire (« débloquer la suite » / « mission suivante »)", () => {
    const linear = /d[ée]bloqu\w*\s+la\s+suite|mission\s+suivante/i;
    const offenders = allContentStrings.filter((s) => linear.test(s));
    expect(offenders).toEqual([]);
  });

  it("exprime le déblocage par compétences prérequises", () => {
    const produire = methodSteps.find((s) => s.id === "produire");
    expect(produire?.description).toMatch(/comp[ée]tences/i);
  });

  it("définit les deux rails commercial et delivery", () => {
    const ids = rails.map((r) => r.id);
    expect(ids).toContain("commercial");
    expect(ids).toContain("delivery");
  });

  it("chaque rail se termine par un résultat (état positif)", () => {
    for (const rail of rails) {
      const last = rail.steps[rail.steps.length - 1];
      expect(last?.result).toBe(true);
    }
  });
});
