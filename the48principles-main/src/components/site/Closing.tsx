import { useEffect, useRef, useState } from "react";
import { BOOK, FAQS, NAV, OFFER } from "@/lib/site";
import { useSectionReveal } from "@/lib/motion";
import { BuyLink } from "./BuyLink";
import { Folio } from "./Ornaments";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState(0);
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  return (
    <section id="faq" ref={root} aria-labelledby="faq-title" className="section-y relative border-t border-border bg-ink-2">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Folio n="06" title="Before you pre-order" />
          <h2 id="faq-title" data-split className="display fs-h2 mt-10">
            Pre-order <span className="voice text-gold text-[1.12em]">FAQ</span>
          </h2>
        </div>

        <div className="lg:col-span-8">
          {FAQS.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} data-reveal className="border-t border-border">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex min-h-16 w-full cursor-pointer items-center gap-6 py-7 text-left"
                  >
                    <span aria-hidden className="label w-6 shrink-0 text-faint transition-colors group-hover:text-gold">
                      0{i + 1}
                    </span>
                    <span className="flex-1 text-lg font-semibold tracking-[-0.01em] md:text-xl">{q}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "relative flex size-10 shrink-0 items-center justify-center rounded-full border transition-[transform,border-color] duration-500 ease-[var(--ease-out-expo)]",
                        isOpen ? "rotate-45 border-gold" : "border-border-strong group-hover:border-gold",
                      )}
                    >
                      <span className="absolute h-px w-3.5 bg-gold" />
                      <span className="absolute h-3.5 w-px bg-gold" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-8 pl-12 leading-relaxed text-muted-foreground">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border pb-28 pt-24 md:pb-12">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label text-faint">{OFFER.campaign} · {OFFER.discount}</p>
            <p className="display mt-6 text-[clamp(3rem,10vw,9rem)] leading-[0.82]">
              Stop guessing.
              <span className="voice text-gold block text-[1.1em] leading-[1]">Start knowing.</span>
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <BuyLink size="lg" magnetic>Pre-order — {OFFER.sale}</BuyLink>
            <p className="text-sm text-muted-foreground">
              <s className="text-faint">{OFFER.original}</s> · Releases {OFFER.releaseDate}
            </p>
          </div>
        </div>

        <span aria-hidden className="rule-gold mt-20 block" />

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="label link-line text-muted-foreground hover:text-foreground">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="label text-faint">© 2026 {BOOK.author} · {BOOK.title}</p>
        </div>
      </div>
    </footer>
  );
}

/** Mobile-only buy bar: appears after the hero, steps aside while the offer section is on screen. */
export function MobileBuyBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const offer = document.getElementById("offer");
    if (!hero || !offer || typeof IntersectionObserver === "undefined") return;
    let heroIn = true;
    let offerIn = false;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === hero) heroIn = e.isIntersecting;
        if (e.target === offer) offerIn = e.isIntersecting;
      });
      setShow(!heroIn && !offerIn);
    });
    io.observe(hero);
    io.observe(offer);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 transition-[transform,opacity] duration-500 ease-[var(--ease-out-expo)] md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0",
      )}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-hidden={!show}
      inert={!show}
    >
      <div className="flex items-center justify-between gap-3 rounded-full border border-gold/30 bg-background/90 p-1.5 pl-5 backdrop-blur-xl">
        <span className="flex items-baseline gap-2">
          <span className="display text-gold text-xl">{OFFER.sale}</span>
          <s className="text-xs text-faint">{OFFER.original}</s>
        </span>
        <BuyLink arrow={false} className="px-5" >
          Pre-order
        </BuyLink>
      </div>
    </div>
  );
}
