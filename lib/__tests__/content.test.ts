import { describe, it, expect } from "vitest";
import {
  rails,
  pillars,
  missionExamples,
  systemFlow,
  serviceExamples,
  whyReasons,
  aiHelps,
  transferableUses,
} from "@/lib/content";

/** Toutes les chaînes de contenu à contrôler, aplaties. */
const allContentStrings = [
  ...pillars.flatMap((p) => [p.title, p.description]),
  ...rails.flatMap((r) => [r.title, r.tagline, r.definition ?? "", ...r.steps.map((s) => s.label)]),
  ...missionExamples.flatMap((m) => [m.label, m.outcome]),
  ...systemFlow.map((s) => s.label),
  ...serviceExamples.flatMap((s) => [s.who, s.sells]),
  ...whyReasons,
  ...aiHelps,
  ...transferableUses,
];

describe("Garde-fous de contenu", () => {
  it("ne contient aucune formulation linéaire (« débloquer la suite » / « mission suivante »)", () => {
    const linear = /d[ée]bloqu\w*\s+la\s+suite|mission\s+suivante/i;
    expect(allContentStrings.filter((s) => linear.test(s))).toEqual([]);
  });

  it("n'emploie pas de formulation interdite (« sans investir un euro »)", () => {
    const forbidden = /sans investir un euro/i;
    expect(allContentStrings.filter((s) => forbidden.test(s))).toEqual([]);
  });

  it("définit les deux compétences commercial et delivery", () => {
    const ids = rails.map((r) => r.id);
    expect(ids).toContain("commercial");
    expect(ids).toContain("delivery");
  });

  it("définit explicitement le mot « delivery »", () => {
    const delivery = rails.find((r) => r.id === "delivery");
    expect(delivery?.definition).toMatch(/réalisation du service/i);
  });

  it("chaque compétence se termine par un aboutissement (état positif)", () => {
    for (const rail of rails) {
      const last = rail.steps[rail.steps.length - 1];
      expect(last?.result).toBe(true);
    }
  });

  it("le schéma du système aboutit à une vente potentielle", () => {
    const last = systemFlow[systemFlow.length - 1];
    expect(last?.label).toMatch(/vente potentielle/i);
    expect(last?.result).toBe(true);
  });
});
