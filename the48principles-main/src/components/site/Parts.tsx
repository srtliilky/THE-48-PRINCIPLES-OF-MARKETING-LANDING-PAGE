import { useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { PARTS } from "@/lib/site";
import { EASE, MOTION_OK, prefersReducedMotion, useGsap, useSectionReveal } from "@/lib/motion";
import { Folio } from "./Ornaments";
import { cn } from "@/lib/utils";

const D = (d: string, extra?: Record<string, unknown>) => <path d={d} pathLength={1} {...extra} />;

/** Custom diagrams, one per stage. Drawn as each panel arrives. */
const DIAGRAMS: ReactNode[] = [
  // I · Understand — the person at the centre: concentric rings of desire, identity, perception
  <>
    {D("M120 20a100 100 0 1 1 0 200a100 100 0 1 1 0-200")}
    {D("M120 50a70 70 0 1 1 0 140a70 70 0 1 1 0-140")}
    {D("M120 80a40 40 0 1 1 0 80a40 40 0 1 1 0-80")}
    {D("M120 110a10 10 0 1 1 0 20a10 10 0 1 1 0-20", { fill: "var(--gold)" })}
    {D("M120 4v32M120 204v32M4 120h32M204 120h32", { stroke: "var(--faint)" })}
  </>,
  // II · Attract — many signals converging on one point
  <>
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const x = 120 + Math.cos(a) * 108;
      const y = 120 + Math.sin(a) * 108;
      return <path key={i} d={`M${x.toFixed(1)} ${y.toFixed(1)}L120 120`} pathLength={1} stroke={i % 3 === 0 ? "var(--gold)" : "var(--faint)"} />;
    })}
    {D("M120 108a12 12 0 1 1 0 24a12 12 0 1 1 0-24", { fill: "var(--background)" })}
  </>,
  // III · Convert — interest narrowing into action
  <>
    {D("M20 36h200L144 120v64l-48 28v-92z")}
    {D("M48 60h144M76 88h88", { stroke: "var(--faint)" })}
    {D("M120 196v36M108 220l12 12 12-12")}
  </>,
  // IV · Compound — growth that accelerates
  <>
    {D("M20 220h200M20 220V20", { stroke: "var(--faint)" })}
    {D("M20 214C110 210 170 170 220 24")}
    {([[60, 211], [100, 204], [140, 188], [176, 158], [204, 100]] as const).map(([x, y]) => (
      <path key={x} d={`M${x} ${y - 4}a4 4 0 1 1 0 8a4 4 0 1 1 0-8`} pathLength={1} fill="var(--gold)" />
    ))}
  </>,
];

function Rail({ active, className }: { active: number; className?: string }) {
  return (
    <ol className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", className)} aria-label="The four stages">
      {PARTS.map((p, i) => (
        <li key={p.name} className="flex items-center gap-3">
          <span className={cn("label transition-colors duration-500", i <= active ? "text-foreground" : "text-faint")}>
            <span className={cn("mr-2 transition-colors duration-500", i <= active ? "text-gold" : "text-faint")}>{p.numeral}</span>
            {p.name}
          </span>
          {i < PARTS.length - 1 && (
            <span aria-hidden className={cn("voice text-lg transition-colors duration-500", i < active ? "text-gold" : "text-faint")}>
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Parts() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  useSectionReveal(root);

  useGsap(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    // Desktop: one pinned, horizontally scrolling chapter sequence.
    mm.add(`(min-width: 1024px) and ${MOTION_OK}`, () => {
      const t = track.current!;
      const p = pin.current!;
      const distance = () => t.scrollWidth - p.clientWidth;
      let last = -1;

      const tween = gsap.to(t, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: p,
          pin: true,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (fill.current) fill.current.style.transform = `scaleX(${self.progress})`;
            const idx = Math.min(PARTS.length - 1, Math.round(self.progress * (PARTS.length - 1)));
            if (idx !== last) {
              last = idx;
              setActive(idx);
            }
          },
        },
      });

      t.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel) => {
        gsap.fromTo(
          panel.querySelectorAll("svg path"),
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.8,
            stagger: 0.05,
            ease: EASE.inOut,
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 75%", once: true },
          },
        );
        gsap.from(panel.querySelectorAll("[data-panel-copy] > *"), {
          x: 60,
          opacity: 0,
          duration: 1.1,
          stagger: 0.07,
          scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 80%", once: true },
        });
      });
    });

    // Tablet & mobile: stacked chapters, each drawing in as it enters.
    mm.add(`(max-width: 1023.98px) and ${MOTION_OK}`, () => {
      track.current!.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel, i) => {
        gsap.fromTo(
          panel.querySelectorAll("svg path"),
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.6, stagger: 0.05, ease: EASE.inOut, scrollTrigger: { trigger: panel, start: "top 75%", once: true } },
        );
        gsap.from(panel.querySelectorAll("[data-panel-copy] > *"), {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.07,
          scrollTrigger: { trigger: panel, start: "top 80%", once: true, onEnter: () => setActive(i) },
        });
      });
    });

    return () => mm.revert();
  }, root);

  return (
    <section id="parts" ref={root} aria-labelledby="parts-title" className="relative">
      <div className="container-x pt-[var(--section-y)]">
        <Folio n="03" title="The Four Parts" />
        <div className="mt-16 grid gap-8 md:mt-24 lg:grid-cols-12 lg:items-end">
          <h2 id="parts-title" data-split className="display fs-h2 lg:col-span-7">
            Four parts. <span className="voice text-gold text-[1.15em]">One system.</span>
          </h2>
          <p data-reveal className="max-w-md text-muted-foreground lg:col-span-5">
            48 principles across four interconnected stages — each one builds on the last, so the whole becomes a single way of
            thinking about growth.
          </p>
        </div>
        <Rail active={3} className="parts-rail-static mt-12 border-t border-border pt-6" />
      </div>

      <div ref={pin} className="parts-pin relative mt-16 lg:mt-24">
        {/* Pinned progress rail (desktop, motion on) */}
        <div className="parts-rail-pinned container-x absolute inset-x-0 top-24 z-10 hidden">
          <Rail active={active} />
          <span className="mt-5 block h-px w-full bg-border">
            <span ref={fill} className="bg-gold block h-px origin-left" style={{ transform: "scaleX(0)" }} />
          </span>
        </div>

        <div ref={track} className="parts-track flex flex-col">
          {PARTS.map((p, i) => (
            <article
              key={p.name}
              data-panel
              aria-labelledby={`part-${p.numeral}`}
              className="parts-panel container-x flex shrink-0 items-center border-t border-border py-20 md:py-28 lg:pt-36"
            >
              <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
                <div data-panel-copy className="lg:col-span-7">
                  <p className="label text-gold">
                    Part {p.numeral} <span className="text-faint">/ IV</span>
                  </p>
                  <h3 id={`part-${p.numeral}`} className="display mt-5 text-[clamp(2.75rem,11vw,5.5rem)] leading-[0.82] lg:text-[clamp(4rem,6.4vw,7rem)]">
                    {p.name}
                  </h3>
                  <p className="voice mt-5 max-w-[26ch] text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.15] text-foreground/90">{p.sub}</p>
                  <ul className="mt-8 flex max-w-xl flex-wrap gap-x-1 gap-y-2 text-sm text-muted-foreground" aria-label={`Inside Part ${p.numeral}`}>
                    {p.topics.map((t, j) => (
                      <li key={t} className="flex items-center gap-1">
                        {t}
                        {j < p.topics.length - 1 && <span aria-hidden className="px-2 text-gold/70">/</span>}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative flex items-center justify-center lg:col-span-5">
                  <span aria-hidden className="display text-outline pointer-events-none absolute select-none text-[clamp(10rem,22vw,20rem)] leading-none opacity-50 max-lg:hidden">
                    {p.numeral}
                  </span>
                  <svg
                    aria-hidden
                    viewBox="0 0 240 240"
                    className="relative w-[min(62vw,19rem)]"
                    fill="none"
                    stroke="var(--gold)"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ strokeDasharray: 1 }}
                  >
                    {DIAGRAMS[i]}
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
