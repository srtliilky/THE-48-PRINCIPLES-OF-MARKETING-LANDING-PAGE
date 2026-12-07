import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Index } from "@/routes/index";

// jsdom has no IntersectionObserver; the page's scroll-reveal hook builds one on mount.
class StubIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
globalThis.IntersectionObserver = StubIntersectionObserver as unknown as typeof IntersectionObserver;

const ANSWERS = [
  "Instantly. As soon as your purchase is complete, checkout takes you straight to your download of the complete digital edition, and it's also delivered by email to the address you use at checkout.",
  "You receive a high-resolution digital PDF eBook readable on any phone, tablet, laptop, or desktop.",
  "No. At checkout, you can pay with any major debit or credit card as a guest without creating or logging into a PayPal account.",
];

describe("Launch details", () => {
  it("states availability and instant delivery in the hero", () => {
    render(<Index />);

    expect(document.body.textContent).toContain("Available now — Instant digital delivery");
  });

  it("carries no retired holiday or pre-order campaign copy", () => {
    render(<Index />);

    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/holiday/i);
    expect(text).not.toMatch(/pre-?order/i);
    expect(text).not.toContain("February 15, 2027");
  });

  it("answers all three buying questions", () => {
    render(<Index />);

    for (const answer of ANSWERS) {
      expect(document.body.textContent).toContain(answer);
    }
  });

  it("sits directly above the footer", () => {
    render(<Index />);

    const faq = document.getElementById("faq");
    const footer = document.querySelector("footer");

    expect(faq).not.toBeNull();
    expect(footer).not.toBeNull();
    expect(
      faq!.compareDocumentPosition(footer!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("opens one FAQ answer at a time", () => {
    render(<Index />);

    const first = screen.getByRole("button", { name: "When do I receive the book?" });
    const second = screen.getByRole("button", { name: "What format is the book?" });

    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });
});
