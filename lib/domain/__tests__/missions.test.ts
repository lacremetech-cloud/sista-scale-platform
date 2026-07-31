import { describe, it, expect } from "vitest";
import {
  missions,
  getMission,
  isMissionUnlocked,
  computeMissionViews,
  computeRailProgress,
  recommendedNextMissionSlug,
  COMPETENCIES,
  type ProgressStatus,
} from "@/lib/domain/missions";

const S = COMPETENCIES.UNDERSTAND_SERVICE_MODEL;

describe("graphe de missions", () => {
  it("la première mission n'a aucun prérequis", () => {
    const m = getMission("comprendre-le-modele")!;
    expect(m.requires).toEqual([]);
    expect(m.produces).toContain(S);
    expect(m.publicationStatus).toBe("published");
  });

  it("les missions à venir dépendent de understand_service_model", () => {
    for (const slug of ["explorer-les-niches", "organiser-son-plan-action"]) {
      const m = getMission(slug)!;
      expect(m.requires).toContain(S);
      expect(m.publicationStatus).toBe("coming_soon");
    }
  });

  it("isMissionUnlocked respecte les prérequis (pas l'ordre numérique)", () => {
    const explorer = getMission("explorer-les-niches")!;
    expect(isMissionUnlocked(explorer, new Set())).toBe(false);
    expect(isMissionUnlocked(explorer, new Set([S]))).toBe(true);
  });

  it("avant toute validation : mission 1 accessible, suivantes verrouillées", () => {
    const views = computeMissionViews(missions, new Set(), new Map());
    const byslug = new Map(views.map((v) => [v.slug, v]));
    expect(byslug.get("comprendre-le-modele")!.displayState).toBe("accessible");
    expect(byslug.get("explorer-les-niches")!.displayState).toBe("locked");
    expect(byslug.get("organiser-son-plan-action")!.displayState).toBe("locked");
  });

  it("après validation : mission 1 validée, suivantes « bientôt disponible » (pas verrouillées)", () => {
    const progress = new Map<string, ProgressStatus>([
      ["comprendre-le-modele", "validated"],
    ]);
    const views = computeMissionViews(missions, new Set([S]), progress);
    const byslug = new Map(views.map((v) => [v.slug, v]));
    expect(byslug.get("comprendre-le-modele")!.displayState).toBe("validated");
    expect(byslug.get("explorer-les-niches")!.displayState).toBe("coming_soon");
    expect(byslug.get("explorer-les-niches")!.unlocked).toBe(true);
  });

  it("progression par rail : pas de % sur un rail sans mission publiée", () => {
    const views = computeMissionViews(missions, new Set(), new Map());
    const rp = computeRailProgress(missions, views);
    const byRail = new Map(rp.map((r) => [r.rail, r]));
    expect(byRail.get("fondations")!.publishedCount).toBe(1);
    expect(byRail.get("fondations")!.ratio).toBe(0);
    expect(byRail.get("commercial")!.ratio).toBeNull();
    expect(byRail.get("delivery")!.ratio).toBeNull();
  });

  it("recommande d'abord une mission en cours, sinon la première accessible", () => {
    const fresh = computeMissionViews(missions, new Set(), new Map());
    expect(recommendedNextMissionSlug(fresh)).toBe("comprendre-le-modele");

    const inProgress = computeMissionViews(
      missions,
      new Set(),
      new Map([["comprendre-le-modele", "in_progress"]]),
    );
    expect(recommendedNextMissionSlug(inProgress)).toBe("comprendre-le-modele");
  });
});
