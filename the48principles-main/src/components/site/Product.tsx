import { useRef } from "react";
import gsap from "gsap";
import { AUTHOR_NOTE, BOOK, CURRICULUM, OFFER } from "@/lib/site";
import { MOTION_OK, prefersReducedMotion, useGsap, useSectionReveal } from "@/lib/motion";
import { Book3D } from "./Book3D";
import { Folio } from "./Ornaments";

export function Product() {
  const root = useRef<HTMLElement>(null);
  const showcase = useRef<HTMLDivElement>(null);
  useSectionReveal(root);

  // Desktop: the book stays on stage (sticky) while the details scroll past,
  // turning slowly from its fore-edge, through a frontal view, to its spine.
  useGsap(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
      const el = showcase.current;
      const turn = el?.querySelector("[data-book-turn]");
      if (!el || !turn) return;
      gsap.fromTo(
        turn,
        { rotationY: 0 },
        {
          rotationY: 58,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 25%", end: "bottom 75%", scrub: 1 },
        },
      );
    });
    return () => mm.revert();
  }, root);

  const specs: [string, string][] = [
    ["Author", BOOK.author],
    ["Format", `${BOOK.format} (PDF)`],
    ["Inside", "48 principles · 4 stages"],
    ["Release", OFFER.releaseDate],
  ];

  return (
    <section id="book" ref={root} aria-labelledby="book-title" className="section-y relative bg-ink-2">
      <div className="container-x">
        <Folio n="04" title="The Book" />

        <div ref={showcase} className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Stage — sticky on desktop */}
          <div className="lg:col-span-6">
            <div className="relative flex min-h-[28rem] items-center justify-center lg:sticky lg:top-[10vh] lg:h-[80vh]">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(40% 50% at 50% 42%, oklch(0.8 0.12 82 / 12%), transparent 70%), conic-gradient(from 180deg at 50% -10%, transparent 160deg, oklch(0.96 0.008 85 / 5%) 180deg, transparent 200deg)",
                }}
              />
              <div data-reveal className="relative pb-[10%]">
                <Book3D rest={-32} reflection className="w-[min(64vw,22rem)] lg:w-[min(26vw,23rem)]" />
              </div>
            </div>
          </div>

          {/* Details + contents scroll past the stage */}
          <div className="lg:col-span-6 lg:py-[12vh]">
            <h2 id="book-title" data-split className="display fs-h2 max-w-[14ch]">
              {BOOK.title}
            </h2>
            <p data-reveal className="voice text-gold mt-5 text-[clamp(1.5rem,2.4vw,2.25rem)] leading-tight">
              {BOOK.subtitle}
            </p>
            <p data-reveal className="fs-lead mt-8 max-w-xl leading-relaxed text-muted-foreground">
              A comprehensive marketing masterclass. 48 principles across four interconnected stages — from the psychology of
              why people buy to the systems that make growth sustainable.
            </p>

            <dl data-reveal-stagger className="mt-12 grid grid-cols-2 border-t border-border">
              {specs.map(([k, v]) => (
                <div key={k} className="border-b border-border py-5 pr-4 odd:border-r odd:pr-6 even:pl-6">
                  <dt className="label text-faint">{k}</dt>
                  <dd className="mt-2 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            {/* Curriculum as a contents page */}
            <div className="mt-24 md:mt-32">
              <p data-reveal className="label text-gold">Contents</p>
              <h3 data-reveal className="display fs-h3 mt-4 max-w-[16ch] leading-[0.98]">
                What the masterclass covers
              </h3>
              <ol data-reveal-stagger className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {CURRICULUM.map((c, i) => (
                  <li key={c} className="group flex items-baseline gap-5 border-t border-border py-5">
                    <span className="label w-6 text-faint transition-colors group-hover:text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-lg font-medium tracking-[-0.01em]">{c}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Author's note — quoted from the book's own back cover */}
        <figure className="mx-auto mt-24 max-w-4xl text-center md:mt-40">
          <span aria-hidden className="voice text-gold block text-[6rem] leading-[0.4]">“</span>
          <blockquote data-reveal className="voice mt-6 text-[clamp(1.625rem,3.2vw,2.75rem)] leading-[1.2] text-foreground/95">
            {AUTHOR_NOTE}
          </blockquote>
          <figcaption data-reveal className="label mt-8 text-faint">
            <span className="text-foreground">{BOOK.author}</span> · A note from the author
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
