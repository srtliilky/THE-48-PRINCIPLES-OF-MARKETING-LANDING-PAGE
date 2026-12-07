import { render, screen } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRootRoute, createRouter, RouterProvider } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { PDF_DOWNLOAD_URL } from "@/lib/site";
import { ThankYou } from "@/routes/thankyou";

describe("Thank-you page", () => {
  it("is routed at /thankyou", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/thankyou").at(-1)?.routeId).toBe("/thankyou");
  });

  it("offers the PDF download in a new tab", async () => {
    // A bare router (no app shell) so the page's <Link>s have a router to resolve against.
    const router = createRouter({
      routeTree: createRootRoute({ component: ThankYou }),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    render(<RouterProvider router={router} />);

    const button = await screen.findByRole("link", { name: /download pdf/i });
    expect(button).toHaveAttribute("href", PDF_DOWNLOAD_URL);
    expect(button).toHaveAttribute("target", "_blank");
  });
});
