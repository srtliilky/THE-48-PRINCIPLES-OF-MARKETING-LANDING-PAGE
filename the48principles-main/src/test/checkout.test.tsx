import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Index } from "@/routes/index";

const CHECKOUT = "https://www.paypal.com/ncp/payment/NWM865PWRXRUJ";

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

describe("Checkout", () => {
  it("sends every Buy now button to the PayPal checkout in a new tab", () => {
    render(<Index />);

    const buttons = screen.getAllByRole("link", { name: /buy now/i });
    expect(buttons.length).toBeGreaterThanOrEqual(3);

    for (const buy of buttons) {
      expect(buy).toHaveAttribute("href", CHECKOUT);
      expect(buy).toHaveAttribute("target", "_blank");
      expect(buy).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });

  it("prices the book at $9.99 with no retired sale price", () => {
    render(<Index />);

    expect(screen.getAllByText("$9.99").length).toBeGreaterThan(0);
    expect(screen.queryByText("$19.99")).toBeNull();
  });
});
