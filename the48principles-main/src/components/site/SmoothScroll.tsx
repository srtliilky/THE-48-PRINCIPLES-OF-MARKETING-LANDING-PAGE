import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, registerGsap } from "@/lib/motion";

let lenisInstance: Lenis | null = null;
const HEADER_OFFSET = -72;

/** Scrolls to an in-page section, through Lenis when it is running. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: HEADER_OFFSET, duration: 1.4, force: true });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

/**
 * One scroll system: Lenis smooths the page and drives ScrollTrigger from GSAP's ticker.
 * Disabled entirely under prefers-reduced-motion (native scrolling, no smoothing).
 */
export function SmoothScroll() {
  useEffect(() => {
    registerGsap();

    // In-page anchor links go through scrollToId (offset for the fixed header).
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href^='#']");
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      // Defer one tick so a closing mobile menu can release its scroll lock first.
      setTimeout(() => scrollToId(id), 0);
    };
    document.addEventListener("click", onClick);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener("load", refresh);

    if (prefersReducedMotion() || typeof ResizeObserver === "undefined") {
      return () => {
        document.removeEventListener("click", onClick);
        window.removeEventListener("load", refresh);
      };
    }

    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true });
    lenisInstance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return null;
}

export function getLenis() {
  return lenisInstance;
}
