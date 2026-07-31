import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Wordmark } from "@/components/ui/Wordmark";

describe("Wordmark", () => {
  it("affiche la marque Sista Scale", () => {
    render(<Wordmark />);
    expect(screen.getByText(/sista scale/i)).toBeInTheDocument();
  });

  it("accepte une classe personnalisée", () => {
    const { container } = render(<Wordmark className="test-class" />);
    expect(container.firstChild).toHaveClass("test-class");
  });
});
