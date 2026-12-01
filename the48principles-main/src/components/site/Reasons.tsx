import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { REASONS } from "@/lib/site";
import { EASE, prefersReducedMotion, useGsap, useSectionReveal } from "@/lib/motion";
import { Folio } from "./Ornaments";
import { cn } from "@/lib/utils";

const P = (d: string) => <path d={d} pathLength={1} />;

/** One line-art glyph per reason, drawn on scroll. */
const GLYPHS: ReactNode[] = [
  // 1 · why people buy — focus / the eye
  <>{P("M40 12a28 28 0 1 1 0 56a28 28 0 1 1 0-56")}{P("M40 28a12 12 0 1 1 0 24a12 12 0 1 1 0-24")}{P("M40 37a3 3 0 1 1 0 6a3 3 0 1 1 0-6")}</>,
  // 2 · psychology — overlapping minds
  <>{P("M30 20a20 20 0 1 1 0 40a20 20 0 1 1 0-40")}{P("M50 20a20 20 0 1 1 0 40a20 20 0 1 1 0-40")}</>,
  // 3 · attention — the spotlight
  <>{P("M40 66 12 14")}{P("M40 66V8")}{P("M40 66 68 14")}{P("M40 62a4 4 0 1 1 0 8a4 4 0 1 1 0-8")}</>,
  // 4 · brands remembered — the seal
  <>{P("M18 18h44v44H18z")}{P("M40 9l31 31-31 31L9 40z")}</>,
  // 5 · persuasion — the bend
  <>{P("M10 62C22 18 58 18 68 46")}{P("M58 42l10 4 4-10")}</>,
  // 6 · attention into customers — the funnel
  <>{P("M10 16h60L46 44v22l-12 6V44z")}</>,
  // 7 · systems that compound
  <>{P("M10 56h12v14H10z")}{P("M28 44h12v26H28z")}{P("M46 28h12v42H46z")}{P("M64 10h12v60H64z")}</>,
  // 8 · principles outlast trends — the column vs the wave
  <>{P("M24 16h32M24 66h32M31 16v50M49 16v50")}{P("M4 76q8-6 16 0t16 0 16 0 16 0 16 0")}</>,
];

export function Reasons() {
  const root = useRef<HTMLElement>(null);
  useSectionReveal(root);

  useGsap(() => {
    const q = gsap.utils.selector(root);
    if (prefersReducedMotion()) return;

    q("[data-reason]").forEach((row) => {
      const fill = row.querySelector("[data-fill]");
      const paths = row.querySelectorAll("svg path");
      gsap.fromTo(
        fill,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: row, start: "top 85%", end: "top 35%", scrub: 0.5 } },
      );
      gsap.fromTo(
        paths,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.6, stagger: 0.15, ease: EASE.inOut, scrollTrigger: { trigger: row, start: "top 75%", once: true } },
      );
      gsap.from(row.querySelectorAll("[data-copy] > *"), {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        scrollTrigger: { trigger: row, start: "top 78%", once: true },
      });
    });
  }, root);

  return (
    <section id="reasons" ref={root} aria-labelledby="reasons-title" className="section-y relative bg-ink-2">
      <div className="container-x">
        <Folio n="02" title="Eight Reasons" />
        <div className="mt-16 grid gap-8 md:mt-24 lg:grid-cols-12 lg:items-end">
          <h2 id="reasons-title" data-split className="display fs-h2 lg:col-span-8">
            Eight reasons to <span className="voice text-gold text-[1.15em]">master marketing.</span>
          </h2>
          <p data-reveal className="max-w-sm text-muted-foreground lg:col-span-4">
            Each one is a skill that outlives the platform you practise it on.
          </p>
        </div>

        <ol className="mt-20 md:mt-28">
          {REASONS.map((r, i) => {
            const n = String(i + 1).padStart(2, "0");
            const flip = i % 2 === 1;
            return (
              <li
                key={r.title}
                data-reason
                className="grid items-center gap-x-10 gap-y-6 border-t border-border py-14 md:py-20 lg:grid-cols-12"
              >
                <div className={cn("relative flex items-end gap-6 lg:col-span-5", flip && "lg:order-2 lg:col-start-8 lg:justify-end")}>
                  <span aria-hidden className="display relative block text-[clamp(6rem,16vw,13rem)] leading-[0.8] tracking-[-0.06em]">
                    <span className="text-outline">{n}</span>
                    <span data-fill className="text-gold absolute inset-0">
                      {n}
                    </span>
                  </span>
                  <svg
                    aria-hidden
                    viewBox="0 0 80 80"
                    className="mb-2 size-14 shrink-0 md:size-[4.5rem]"
                    fill="none"
                    stroke="var(--gold)"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ strokeDasharray: 1 }}
                  >
                    {GLYPHS[i]}
                  </svg>
                </div>
                <div data-copy className={cn("lg:col-span-6", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>
                  <p className="label text-faint">
                    Reason <span className="text-gold">{n}</span> / 08
                  </p>
                  <h3 className="display fs-h3 mt-4 max-w-[20ch] leading-[0.98]">{r.title}</h3>
                  <p className="fs-lead mt-5 max-w-md leading-relaxed text-muted-foreground">{r.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
