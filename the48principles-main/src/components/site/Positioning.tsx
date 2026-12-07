import { useRef } from "react";
import gsap from "gsap";
import { DIFFERENTIATORS, PARTS } from "@/lib/site";
import { EASE, prefersReducedMotion, useGsap, useSectionReveal } from "@/lib/motion";
import { Folio } from "./Ornaments";
import { cn } from "@/lib/utils";

/** Editorial ticker between hero and content: the four stages, endlessly. */
export function StageMarquee() {
  const items = [...PARTS.map((p) => p.name), "48 Principles"];
  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === "b" ? true : undefined}>
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className="display px-8 text-[clamp(1.5rem,3vw,2.5rem)] text-foreground/90">{t}</span>
          <span className="voice text-gold text-[clamp(1.5rem,3vw,2.5rem)]">→</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative overflow-hidden border-y border-border bg-ink-2 py-6 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <p className="sr-only">The four stages: Understand, Attract, Convert, Compound.</p>
      <div className="animate-marquee flex w-max" aria-hidden>
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}

const STATEMENT: { t: string; c?: string }[] = [
  { t: "Most" }, { t: "people" }, { t: "learn" }, { t: "marketing" }, { t: "tactics.", c: "voice" },
  { t: "This" }, { t: "book" }, { t: "teaches" }, { t: "them" }, { t: "the" }, { t: "thinking", c: "text-gold" },
  { t: "behind" }, { t: "those" }, { t: "tactics." },
];

export function Positioning() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  useGsap(() => {
    const q = gsap.utils.selector(root);
    const statement = q("[data-statement]")[0];
    if (prefersReducedMotion() || !statement) return;

    // Words light up as the statement scrolls through the viewport.
    gsap.fromTo(
      q("[data-word]"),
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: { trigger: statement, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
      },
    );

    // "tricks" and "trends" get struck through in gold.
    q("[data-strike]").forEach((el) => {
      gsap.from(el, {
        scaleX: 0,
        duration: 0.9,
        ease: EASE.inOut,
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
      });
    });
  }, root);

  return (
    <section id="positioning" ref={root} aria-labelledby="positioning-title" className="section-y relative">
      <div className="container-x">
        <Folio n="01" title="The Positioning" />

        <h2 id="positioning-title" className="sr-only">Why this book is different</h2>
        <p
          data-statement
          className="mt-16 max-w-[22ch] text-[clamp(2.25rem,5.4vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] md:mt-24"
        >
          {STATEMENT.map((w, i) => (
            <span key={i}>
              <span data-word className={cn("inline-block", w.c === "voice" && "voice font-medium", w.c)}>
                {w.t}
              </span>{" "}
              {i === 4 && <br />}
            </span>
          ))}
        </p>

        <div className="mt-24 grid gap-10 md:mt-36 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p data-reveal className="label text-gold">Five differences</p>
            <p data-reveal className="mt-4 max-w-xs text-muted-foreground">
              A different approach to learning marketing — built on how people think, not on what's trending.
            </p>
          </div>

          <ol className="lg:col-span-9">
            {DIFFERENTIATORS.map((d, i) => (
              <li
                key={d.head}
                data-reveal
                className="group relative grid grid-cols-12 items-baseline gap-x-4 gap-y-3 border-t border-border py-8 md:gap-x-6 md:py-10"
              >
                <span className="label col-span-2 text-faint transition-colors duration-300 group-hover:text-gold md:col-span-1">
                  0{i + 1}
                </span>
                <h3 className="col-span-10 md:col-span-7">
                  <span className="display fs-h3 leading-none">{d.head}</span>{" "}
                  <span className="voice text-[calc(var(--fs-h3)*1.1)] leading-none text-muted-foreground">{d.joiner}</span>{" "}
                  {d.tail && (
                    <span className={cn("display fs-h3 relative inline-block leading-none", d.struck && "text-faint")}>
                      {d.tail}
                      {d.struck && (
                        <span data-strike aria-hidden className="absolute left-[-4%] right-[-4%] top-1/2 h-[3px] origin-left -translate-y-1/2 bg-gold" />
                      )}
                    </span>
                  )}
                  {d.struck && <span className="sr-only"> (not {d.tail})</span>}
                </h3>
                <p className="col-span-10 col-start-3 text-muted-foreground md:col-span-4 md:col-start-auto">{d.desc}</p>
                <span
                  aria-hidden
                  className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />
              </li>
            ))}
            <li className="border-t border-border" aria-hidden />
          </ol>
        </div>

        <div className="mt-28 text-center md:mt-44">
          <p data-split className="display fs-h2 mx-auto max-w-[18ch]">
            Don't just learn how to market.
          </p>
          <p data-reveal className="voice text-gold mt-4 text-[clamp(2.5rem,6.4vw,6rem)] leading-[1]">
            Learn how marketing works.
          </p>
        </div>
      </div>
    </section>
  );
}
