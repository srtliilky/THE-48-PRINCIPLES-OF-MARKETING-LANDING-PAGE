import { useRef } from "react";
import gsap from "gsap";
import { BOOK, OFFER } from "@/lib/site";
import { EASE, prefersReducedMotion, useGsap } from "@/lib/motion";
import { Book3D } from "./Book3D";
import { Bokeh } from "./Bokeh";
import { BuyLink } from "./BuyLink";

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGsap(() => {
    const q = gsap.utils.selector(root);
    if (prefersReducedMotion()) {
      gsap.set(q("[data-hero-item], [data-hero-line]"), { autoAlpha: 1 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: EASE.out } });
    tl.fromTo(q("[data-hero-rule]"), { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 1.4, ease: EASE.inOut }, 0)
      .fromTo(q("[data-hero-line]"), { yPercent: 110, autoAlpha: 1 }, { yPercent: 0, duration: 1.25, stagger: 0.09 }, 0.15)
      .fromTo(
        q("[data-hero-book]"),
        { autoAlpha: 0, y: 90, scale: 0.92, rotationY: -40 },
        { autoAlpha: 1, y: 0, scale: 1, rotationY: 0, duration: 1.8 },
        0.1,
      )
      .fromTo(q("[data-hero-item]:not([data-hero-book]):not([data-hero-rule])"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.07 }, 0.45);

    // Gentle depth on scroll-out.
    gsap.to(q("[data-hero-48]"), {
      yPercent: 18,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
    });
    // Product reveal: as the hero scrolls away, the book turns to face the reader.
    gsap.to(q("[data-hero-book] [data-book-turn]"), {
      rotationY: 18,
      y: -24,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
    });
    gsap.to(q("[data-hero-copy]"), {
      yPercent: -6,
      ease: "none",
      scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
    });
  }, root);

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="hero-pre grain relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-32 lg:pt-28"
    >
      {/* Warm key light behind the book */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(42% 55% at 74% 48%, oklch(0.8 0.12 82 / 13%), transparent 70%), radial-gradient(60% 50% at 20% 100%, oklch(0.8 0.12 82 / 5%), transparent 70%)",
        }}
      />
      <span
        data-hero-48
        aria-hidden
        className="display text-outline pointer-events-none absolute -right-[6vw] top-[8%] -z-10 select-none text-[clamp(18rem,46vw,46rem)] leading-none tracking-[-0.06em] opacity-60 max-lg:top-auto max-lg:bottom-[2%]"
      >
        48
      </span>
      <Bokeh className="-z-10 [mask-image:radial-gradient(60%_70%_at_72%_50%,black,transparent)]" count={20} />

      <div className="container-x grid flex-1 items-center gap-y-16 pb-16 lg:grid-cols-12 lg:gap-x-10">
        <div data-hero-copy className="lg:col-span-7">
          <div data-hero-item className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-gold/35 bg-gold/[0.06] px-3.5 py-2 sm:gap-3 sm:px-4">
              <span aria-hidden className="bulb shrink-0" />
              <span className="label text-gold max-sm:tracking-[0.16em]">{OFFER.campaign}</span>
              <span aria-hidden className="h-3 w-px bg-gold/40" />
              <span className="label text-foreground max-sm:tracking-[0.16em]">{OFFER.discount}</span>
            </span>
            <span className="label text-faint">By {BOOK.author}</span>
          </div>

          <h1 id="hero-title" className="mt-8">
            <span className="sr-only">{BOOK.title} — </span>
            {["Stop guessing", "why brands"].map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.04em]">
                <span data-hero-line className="display block text-[clamp(2.75rem,12vw,4.5rem)] lg:whitespace-nowrap lg:text-[clamp(3rem,5.3vw,6rem)]">
                  {l}
                </span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.12em]">
              <span data-hero-line className="voice text-gold block text-[clamp(3.25rem,6.6vw,7.5rem)] leading-[0.95]">
                win.
              </span>
            </span>
          </h1>

          <span data-hero-rule data-hero-item className="rule-gold mt-6 block w-[min(26rem,70%)] origin-left" />

          <p data-hero-item className="fs-lead mt-6 max-w-xl leading-relaxed text-muted-foreground">
            Master the psychology behind marketing, understand why people buy, and learn the principles that make brands
            impossible to ignore.
          </p>

          <div data-hero-item className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <BuyLink size="lg" magnetic>
              Pre-order now
            </BuyLink>
            <a href="#parts" className="btn btn-ghost btn-lg">
              Explore the book
            </a>
          </div>

          <div data-hero-item className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <span className="display text-gold text-4xl tracking-[-0.03em]">{OFFER.sale}</span>
            <s className="text-lg text-faint">{OFFER.original}</s>
            <span className="label text-muted-foreground">Holiday pre-order price · {OFFER.discount}</span>
          </div>

          <p data-hero-item className="mt-4 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Releases {OFFER.releaseDate}</span>
            {" "}
            <span aria-hidden>—</span>
            {" "}
            <span>Digital edition delivered directly to your email</span>
          </p>
        </div>

        <div className="relative flex justify-center pb-[14%] lg:col-span-5 lg:justify-end lg:pb-[6%] lg:pr-[4%]">
          <div data-hero-book data-hero-item className="relative">
            {/* Overhead studio key light falling onto the book */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-[45%] left-1/2 h-[150%] w-[260%] -translate-x-1/2"
              style={{
                background:
                  "conic-gradient(from 180deg at 50% 0%, transparent 162deg, oklch(0.96 0.02 85 / 7%) 180deg, transparent 198deg)",
                maskImage: "linear-gradient(to bottom, black 30%, transparent 95%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 95%)",
              }}
            />
            <Book3D priority reflection className="w-[min(62vw,23rem)] lg:w-[min(28vw,25rem)]" />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div data-hero-item className="container-x hidden items-center gap-4 pb-8 md:flex">
        <span className="label text-faint">Scroll</span>
        <span className="relative h-px w-16 overflow-hidden bg-border">
          <span className="absolute inset-y-0 left-0 w-1/2 animate-[marquee_2.4s_var(--ease-in-out-quart)_infinite] bg-gold" />
        </span>
      </div>
    </section>
  );
}
