import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HomePage from "@/app/page";
import { brand } from "@/lib/brand";
import { rails } from "@/lib/content";

describe("Structure et marque de la page", () => {
  it("utilise la marque centralisée (wordmark + footer)", () => {
    render(<HomePage />);
    // Wordmark (header + footer) : plusieurs occurrences du nom de marque.
    expect(screen.getAllByText(/sista scale/i).length).toBeGreaterThan(0);
    // Tagline présente (badge hero + footer).
    expect(
      screen.getAllByText(new RegExp(brand.tagline.replace(/'/g, "."), "i"))
        .length,
    ).toBeGreaterThan(0);
  });

  it("présente les deux rails avec leurs titres", () => {
    render(<HomePage />);
    for (const rail of rails) {
      expect(
        screen.getByRole("heading", { name: rail.title }),
      ).toBeInTheDocument();
    }
  });

  it("expose un lien d'évitement vers le contenu principal", () => {
    render(<HomePage />);
    const skip = screen.getByRole("link", { name: /aller au contenu/i });
    expect(skip).toHaveAttribute("href", "#main-content");
    expect(document.getElementById("main-content")).not.toBeNull();
  });

  it("toutes les ancres internes (nav header + CTA) pointent vers une cible existante", () => {
    const { container } = render(<HomePage />);
    const anchors = Array.from(
      container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    );
    expect(anchors.length).toBeGreaterThan(0);
    for (const a of anchors) {
      const id = a.getAttribute("href")!.slice(1);
      expect(document.getElementById(id), `ancre manquante: #${id}`).not.toBeNull();
    }
  });
});
