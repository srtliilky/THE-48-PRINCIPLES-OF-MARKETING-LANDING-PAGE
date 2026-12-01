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

describe("Pre-order checkout", () => {
  it("sends the buy button to the PayPal pre-order link in a new tab", () => {
    render(<Index />);

    const buy = screen.getByRole("link", { name: /pre-order your copy/i });

    expect(buy).toHaveAttribute("href", CHECKOUT);
    expect(buy).toHaveAttribute("target", "_blank");
    expect(buy).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  it("prices the pre-order at the 50% off launch price", () => {
    render(<Index />);

    expect(screen.getAllByText("$9.99").length).toBeGreaterThan(0);
    expect(screen.getAllByText("$19.99").length).toBeGreaterThan(0);
  });
});
