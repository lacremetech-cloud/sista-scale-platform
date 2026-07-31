import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HomePage from "@/app/page";
import { pillars, methodSteps } from "@/lib/content";

describe("Page manifeste", () => {
  it("expose un titre principal (h1)", () => {
    render(<HomePage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(/construis ton agence/i);
  });

  it("présente les quatre piliers", () => {
    render(<HomePage />);
    for (const pillar of pillars) {
      expect(
        screen.getByRole("heading", { name: pillar.title }),
      ).toBeInTheDocument();
    }
  });

  it("présente la méthode Apprendre → Appliquer → Produire", () => {
    render(<HomePage />);
    for (const step of methodSteps) {
      expect(
        screen.getByRole("heading", { name: step.label }),
      ).toBeInTheDocument();
    }
  });

  it("présente l'IA comme copilote (jamais substitut)", () => {
    render(<HomePage />);
    expect(screen.getByText(/claude prépare/i)).toBeInTheDocument();
  });

  it("propose un appel à l'action vers le parcours", () => {
    render(<HomePage />);
    const ctas = screen.getAllByRole("link", { name: /découvrir le parcours/i });
    expect(ctas.length).toBeGreaterThan(0);
    expect(ctas[0]).toHaveAttribute("href", "#parcours");
  });
});
