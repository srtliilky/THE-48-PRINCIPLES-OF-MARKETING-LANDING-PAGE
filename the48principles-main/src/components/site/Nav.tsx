import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CHECKOUT_URL, NAV, OFFER } from "@/lib/site";
import { prefersReducedMotion } from "@/lib/motion";
import { BuyLink } from "./BuyLink";
import { getLenis } from "./SmoothScroll";
import { cn } from "@/lib/utils";

function useScrollState() {
  const [s, set] = useState({ scrolled: false, hidden: false });
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const goingDown = y > last + 4;
        const goingUp = y < last - 4;
        last = y;
        set((p) => {
          const hidden = y > 640 ? (goingDown ? true : goingUp ? false : p.hidden) : false;
          const scrolled = y > 24;
          return hidden === p.hidden && scrolled === p.scrolled ? p : { scrolled, hidden };
        });
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return s;
}

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Nav() {
  const { scrolled, hidden } = useScrollState();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const links = sheet.current?.querySelectorAll("[data-menu-item]");
    if (links && !prefersReducedMotion()) {
      gsap.fromTo(links, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.9, stagger: 0.06, ease: "expo.out" });
    }
    (sheet.current?.querySelector("a") as HTMLElement | null)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && sheet.current) {
        const f = Array.from(sheet.current.querySelectorAll<HTMLElement>("a,button"));
        const all = [toggle.current!, ...f];
        const i = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); all[all.length - 1]?.focus(); }
        else if (!e.shiftKey && i === all.length - 1) { e.preventDefault(); all[0]?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      toggle.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-out-expo)]",
          hidden && !open ? "-translate-y-full" : scrolled && !open ? "-translate-y-9" : "translate-y-0",
        )}
      >
        {/* Holiday announcement strip */}
        <div className="flex h-9 items-center justify-center gap-3 border-b border-gold/20 bg-ink-2 px-4 text-center text-[0.6875rem] font-semibold uppercase tracking-[0.22em]">
          <span aria-hidden className="bulb hidden sm:inline-block" />
          <span className="text-gold">{OFFER.campaign}</span>
          <span aria-hidden className="text-faint">·</span>
          <span className="text-foreground">{OFFER.discount}</span>
          <span aria-hidden className="hidden text-faint sm:inline">·</span>
          <a href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer" className="link-line hidden text-muted-foreground hover:text-gold-bright sm:inline-block">
            <s className="mr-2 opacity-60">{OFFER.original}</s>
            {OFFER.sale}
          </a>
          <span aria-hidden className="bulb hidden sm:inline-block" style={{ animationDelay: "1.4s" }} />
        </div>

        <nav
          aria-label="Primary"
          className={cn(
            "transition-[background-color,border-color,backdrop-filter] duration-500",
            scrolled || open ? "border-b border-border bg-background/85 backdrop-blur-xl" : "border-b border-transparent",
          )}
        >
          <div className="container-x flex h-16 items-center justify-between gap-6">
            <a href="#top" className="group flex items-center gap-3" aria-label="The 48 Principles of Marketing — back to top">
              <span className="display whitespace-nowrap text-xl tracking-[-0.02em]">The 48</span>
              <span aria-hidden className="rule-gold w-8 transition-all duration-500 group-hover:w-12" />
            </a>

            <ul className="hidden items-center gap-8 xl:flex">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    aria-current={active === n.id ? "true" : undefined}
                    className={cn("label link-line whitespace-nowrap transition-colors", active === n.id ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <BuyLink className="hidden sm:inline-flex" magnetic>
                Pre-order — {OFFER.sale}
              </BuyLink>
              <button
                ref={toggle}
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((o) => !o)}
                className="relative flex size-12 items-center justify-center xl:hidden"
              >
                <span className={cn("absolute h-px w-6 bg-foreground transition-transform duration-500", open ? "rotate-45" : "-translate-y-1")} />
                <span className={cn("absolute h-px w-6 bg-foreground transition-transform duration-500", open ? "-rotate-45" : "translate-y-1")} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {open && (
        <div
          ref={sheet}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-[var(--gutter)] pb-10 pt-32 xl:hidden"
        >
          <ul className="flex flex-col gap-2">
            {NAV.map((n, i) => (
              <li key={n.id} className="overflow-hidden">
                <a
                  data-menu-item
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-2"
                >
                  <span className="label text-gold">0{i + 1}</span>
                  <span className="display text-[clamp(2.5rem,11vw,4rem)]">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div data-menu-item className="flex flex-col gap-4">
            <p className="label text-muted-foreground">
              {OFFER.campaign} · <s className="opacity-60">{OFFER.original}</s> <span className="text-gold">{OFFER.sale}</span>
            </p>
            <BuyLink size="lg" className="w-full">Pre-order now — {OFFER.sale}</BuyLink>
          </div>
        </div>
      )}
    </>
  );
}
