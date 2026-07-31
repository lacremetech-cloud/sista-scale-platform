import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HomePage from "@/app/page";
import { pillars } from "@/lib/content";

describe("Page manifeste", () => {
  it("expose un titre principal (h1) accessible aux débutantes", () => {
    render(<HomePage />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(/trouver plus de clients/i);
  });

  it("présente les quatre piliers", () => {
    render(<HomePage />);
    for (const pillar of pillars) {
      expect(
        screen.getByRole("heading", { name: pillar.title }),
      ).toBeInTheDocument();
    }
  });

  it("définit ce qu'est un lead", () => {
    render(<HomePage />);
    expect(screen.getByText(/un lead qualifié est une personne/i)).toBeInTheDocument();
  });

  it("présente l'IA comme copilote (la participante garde le contrôle)", () => {
    render(<HomePage />);
    expect(screen.getByText(/tu gardes le contrôle/i)).toBeInTheDocument();
  });

  it("ne promet pas de revenus ni de résultat automatique", () => {
    const { container } = render(<HomePage />);
    const text = container.textContent ?? "";
    expect(text).not.toMatch(/sans investir un euro/i);
    expect(text).not.toMatch(/liberté financière/i);
    expect(text).not.toMatch(/revenus garantis/i);
  });

  it("propose un appel à l'action vers le parcours", () => {
    render(<HomePage />);
    const ctas = screen.getAllByRole("link", { name: /découvrir le parcours/i });
    expect(ctas.length).toBeGreaterThan(0);
    expect(ctas[0]).toHaveAttribute("href", "#competences");
  });
});
