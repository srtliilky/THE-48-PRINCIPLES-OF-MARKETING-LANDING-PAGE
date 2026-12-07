import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: "expo.out", duration: 1 });
  registered = true;
}

export const EASE = { out: "expo.out", inOut: "power3.inOut", soft: "power2.out" } as const;

export const REDUCED = "(prefers-reduced-motion: reduce)";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(REDUCED).matches;
}

export function isFinePointer() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Scoped GSAP context: everything created inside the callback is reverted on unmount.
 * The callback may return a cleanup function.
 */
export function useGsap(
  callback: (ctx: gsap.Context) => void | (() => void),
  scope: RefObject<Element | null>,
  deps: unknown[] = [],
) {
  const cb = useRef(callback);
  cb.current = callback;
  useIsoLayoutEffect(() => {
    registerGsap();
    let cleanup: void | (() => void);
    const ctx = gsap.context((self) => {
      cleanup = cb.current(self);
    }, scope.current ?? undefined);
    return () => {
      if (typeof cleanup === "function") cleanup();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Section-level scroll reveals, scoped to `scope`:
 *  - [data-reveal]       fade + rise
 *  - [data-reveal-stagger] children fade + rise in sequence
 *  - [data-split]        headline lines rise out of a mask (short headlines only)
 *  - [data-rule]         hairline draws from the left
 * Under reduced motion nothing is hidden — content renders in its final state.
 */
export function useSectionReveal(scope: RefObject<Element | null>) {
  useGsap(
    () => {
      const root = scope.current;
      if (!root || prefersReducedMotion()) return;
      const splits: SplitText[] = [];

      root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        // autoSplit re-splits once web fonts load / on resize, so line breaks stay correct.
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.08,
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            }),
        });
        splits.push(split);
      });

      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 1,
          delay: Number(el.dataset["delay"] ?? 0),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-reveal-stagger]").forEach((el) => {
        gsap.from(el.children, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-rule]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.4,
          ease: EASE.inOut,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      return () => splits.forEach((s) => s.revert());
    },
    scope,
  );
}
