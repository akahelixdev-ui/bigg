import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "@/App";

vi.mock("@/components/site/DnaHelix", () => ({
  default: () => <div data-testid="dna-helix-mock" />,
}));

describe("BIGG landing page", () => {
  it("renders the hero headline and portal CTAs", () => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    render(<App />);
    expect(screen.getByText(/Genomic research,/i)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Sign In/i }).length).toBeGreaterThan(0);
    const signUpLinks = screen.getAllByRole("link", { name: /Sign Up/i });
    expect(signUpLinks.length).toBeGreaterThan(0);
    expect(signUpLinks[0]?.getAttribute("href")).toContain("/auth?mode=signup");
    expect(screen.getByRole("link", { name: /Submit a research proposal/i })).toBeInTheDocument();
  });
});
