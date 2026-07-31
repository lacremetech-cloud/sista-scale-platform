import { describe, it, expect } from "vitest";
import { brand } from "@/lib/brand";

describe("Configuration de marque centralisée", () => {
  it("expose nom, tagline, titre de page et description", () => {
    expect(brand.name).toBe("Sista Scale");
    expect(brand.tagline.length).toBeGreaterThan(0);
    expect(brand.pageTitle).toContain(brand.name);
    expect(brand.metaDescription.length).toBeGreaterThan(30);
  });
});
