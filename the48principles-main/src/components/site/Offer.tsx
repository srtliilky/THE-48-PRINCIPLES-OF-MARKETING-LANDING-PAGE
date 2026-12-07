import { useRef } from "react";
import gsap from "gsap";
import { BOOK, OFFER } from "@/lib/site";
import { prefersReducedMotion, useGsap, useSectionReveal } from "@/lib/motion";
import { Bokeh } from "./Bokeh";
import { BuyLink } from "./BuyLink";
import { Folio } from "./Ornaments";

/** Circular seal with text set on a path. Rotates slowly; static under reduced motion. */
function Seal() {
  const text = `${OFFER.campaign} · ${OFFER.edition} · `;
  return (
    <div aria-hidden className="relative size-32 md:size-40">
      <svg viewBox="0 0 160 160" className="animate-spin-slow absolute inset-0">
        <defs>
          <path id="seal-circle" d="M80 80m-62 0a62 62 0 1 1 124 0a62 62 0 1 1-124 0" />
        </defs>
        <text fill="var(--gold)" fontSize="10.5" fontWeight="600" letterSpacing="2">
          {/* textLength = circumference (2π·62) so the phrase closes the circle exactly */}
          <textPath href="#seal-circle" textLength="389" lengthAdjust="spacing">
            {text.toUpperCase()}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[22%] flex flex-col items-center justify-center rounded-full border border-gold/40 bg-background">
        <span className="display text-gold text-3xl leading-none md:text-4xl">48</span>
        <span className="label mt-1 text-[0.6rem] text-foreground">Principles</span>
      </div>
    </div>
  );
}

const INCLUDED = [
  "The complete digital edition — a high-resolution PDF e-book",
  "Readable on any phone, tablet, laptop, or desktop",
  "Instant download right after checkout, plus a copy by email",
  "Pay by card as a guest — no PayPal account needed",
];

export function Offer() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  useGsap(() => {
    if (prefersReducedMotion()) return;
    const q = gsap.utils.selector(root);
    const price = q("[data-price]")[0];
    if (!price) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: price, start: "top 80%", once: true } });
    // The struck-through $19.99 (and its strike tween) was retired with the holiday campaign.
    tl.from(q("[data-now]"), { opacity: 0, yPercent: 40, duration: 1.2 });
  }, root);

  return (
    <section id="offer" ref={root} aria-labelledby="offer-title" className="section-y relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "radial-gradient(50% 45% at 50% 55%, oklch(0.8 0.12 82 / 9%), transparent 70%)" }} />
      <Bokeh className="-z-10 opacity-80" count={16} />

      <div className="container-x">
        <Folio n="05" title="The Offer" />

        {/* Gift-card frame: double gold hairline */}
        <div data-reveal className="relative mx-auto mt-16 max-w-6xl md:mt-24">
          <div className="border border-gold/35 p-2 md:p-3">
            <div className="relative grid gap-12 border border-gold/20 bg-background/70 px-6 py-14 backdrop-blur-[2px] md:px-14 md:py-20 lg:grid-cols-12 lg:gap-10 [&>*]:min-w-0">
              {/* corner ticks */}
              {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map((c) => (
                <span key={c} aria-hidden className={`absolute size-4 border-gold/70 ${c}`} />
              ))}

              <div className="lg:col-span-7">
                <p className="label text-gold">{OFFER.campaign} · {OFFER.edition}</p>
                <h2 id="offer-title" className="display fs-h2 mt-5 max-w-[12ch]">
                  Get Your <span className="voice text-gold text-[1.12em]">Copy</span> Now
                </h2>
                <p className="fs-lead mt-6 max-w-lg leading-relaxed text-muted-foreground">
                  A comprehensive marketing masterclass — 48 principles across four interconnected stages, available now as a
                  digital e-book.
                </p>

                <div data-price className="mt-10 flex flex-wrap items-end gap-x-8 gap-y-4">
                  <div className="overflow-hidden">
                    <span className="label block text-gold">{OFFER.edition}</span>
                    <span data-now className="display text-gold block text-[clamp(4.5rem,11vw,9rem)] leading-[0.85] tracking-[-0.05em]">
                      {OFFER.sale}
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  One-time payment. {OFFER.delivery}.
                </p>
              </div>

              <div className="flex flex-col justify-between gap-10 lg:col-span-5">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="label text-faint">You receive</p>
                    <p className="mt-2 font-semibold">{BOOK.title}</p>
                    <p className="text-sm text-muted-foreground">{BOOK.format} · by {BOOK.author}</p>
                  </div>
                  <Seal />
                </div>

                <ul className="space-y-4 border-t border-border pt-8">
                  {INCLUDED.map((t) => (
                    <li key={t} className="flex gap-4 text-sm leading-relaxed text-foreground/90">
                      <svg aria-hidden viewBox="0 0 16 16" className="mt-1 size-4 shrink-0" fill="none" stroke="var(--gold)" strokeWidth="1.5">
                        <path d="M3 8.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {t}
                    </li>
                  ))}
                </ul>

                <div>
                  <BuyLink size="lg" magnetic className="w-full whitespace-normal text-center max-sm:px-5 max-sm:tracking-[0.12em]">
                    Buy now — {OFFER.sale}
                  </BuyLink>
                  <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-faint">
                    <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <rect x="3" y="7" width="10" height="7" rx="1" />
                      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
                    </svg>
                    Secure checkout with PayPal · opens in a new tab
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
