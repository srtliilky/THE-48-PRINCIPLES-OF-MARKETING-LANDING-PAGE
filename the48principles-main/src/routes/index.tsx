import { createFileRoute } from "@tanstack/react-router";
import { BOOK, CHECKOUT_URL } from "@/lib/site";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Positioning, StageMarquee } from "@/components/site/Positioning";
import { Reasons } from "@/components/site/Reasons";
import { Parts } from "@/components/site/Parts";
import { Product } from "@/components/site/Product";
import { Offer } from "@/components/site/Offer";
import { Faq, Footer, MobileBuyBar } from "@/components/site/Closing";

const TITLE = "The 48 Principles of Marketing — Holiday Pre-Order Sale | Zakai Giddens";
const DESC =
  "Pre-order Zakai Giddens' marketing masterclass e-book for $9.99 (reg. $19.99) — 50% off for the holidays. Psychology, attention, influence & branding.";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: BOOK.title,
  alternativeHeadline: BOOK.subtitle,
  author: { "@type": "Person", name: BOOK.author },
  bookFormat: "https://schema.org/EBook",
  image: BOOK.cover,
  offers: {
    "@type": "Offer",
    price: "9.99",
    priceCurrency: "USD",
    availability: "https://schema.org/PreOrder",
    url: CHECKOUT_URL,
  },
};

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "product" },
      { property: "og:image", content: BOOK.cover },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
});

export function Index() {
  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <a href="#positioning" className="btn btn-gold fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <StageMarquee />
        <Positioning />
        <Reasons />
        <Parts />
        <Product />
        <Offer />
        <Faq />
      </main>
      <Footer />
      <MobileBuyBar />
    </div>
  );
}
