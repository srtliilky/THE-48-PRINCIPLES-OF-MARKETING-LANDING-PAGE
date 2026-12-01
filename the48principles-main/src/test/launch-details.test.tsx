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
  "The complete digital edition of The 48 Principles of Marketing will be delivered directly to the email address you use at checkout on February 15, 2027.",
  "You receive a high-resolution digital PDF eBook readable on any phone, tablet, laptop, or desktop.",
  "No. At checkout, you can pay with any major debit or credit card as a guest without creating or logging into a PayPal account.",
  "Pre-ordering locks in early-access pricing before the official February 15, 2027 release and guarantees automatic email delivery the moment it drops.",
];

describe("Launch details", () => {
  it("states the release date and email delivery in the hero", () => {
    render(<Index />);

    expect(document.body.textContent).toContain(
      "Releases February 15, 2027 — Digital edition delivered directly to your email",
    );
  });

  it("answers all four pre-order questions", () => {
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
