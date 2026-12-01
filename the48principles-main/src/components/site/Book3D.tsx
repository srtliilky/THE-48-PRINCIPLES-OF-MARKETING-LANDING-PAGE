import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { BOOK } from "@/lib/site";
import { isFinePointer, prefersReducedMotion, useGsap } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** Resting angle around Y, degrees. */
  rest?: number;
  priority?: boolean;
  /** Idle hover-float. Off when the book stands on a reflective floor. */
  float?: boolean;
  /** Studio floor: contact shadow + mirrored reflection of the cover. */
  reflection?: boolean;
};

/**
 * A dimensional book built around the REAL front-cover JPG (never redrawn, never stretched:
 * the face keeps the cover's native 832:1296 ratio). Spine, page block and edges are CSS 3D.
 * Thickness uses container-query units so it scales with the book's width.
 *
 * Layers, outside → in:
 *   [data-float]      idle float (optional)
 *   tilt ref          pointer tilt (fine pointers only)
 *   [data-book-turn]  free for parents to scroll-scrub (rotationY / y / scale)
 *   body              resting angle + faces
 */
export function Book3D({ className, rest = -24, priority = false, float = true, reflection = false }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const sheen = useRef<HTMLDivElement>(null);

  useGsap(
    () => {
      const el = tilt.current;
      if (!el || prefersReducedMotion()) return;

      if (float && !reflection) {
        gsap.to(scope.current!.querySelector("[data-float]"), {
          y: -12,
          duration: 3.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }

      if (!isFinePointer()) return;
      const rx = gsap.quickTo(el, "rotationX", { duration: 1.2, ease: "power3.out" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 1.2, ease: "power3.out" });
      // On a floor the book may turn freely but barely pitch, so the reflection stays grounded.
      const pitch = reflection ? 2.5 : 8;
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
        ry(nx * 14);
        rx(-ny * pitch);
        if (sheen.current) sheen.current.style.backgroundPosition = `${50 + nx * 40}% ${50 + ny * 30}%`;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    },
    scope,
  );

  const faceT = "3.6cqw"; // half thickness
  const style = { containerType: "inline-size" } as CSSProperties;
  const ratio = `${BOOK.coverWidth} / ${BOOK.coverHeight}`;

  return (
    <div ref={scope} className={cn("book-scene relative", className)} style={style}>
      {/* Ambient occlusion + tight contact shadow where the book meets the floor */}
      <div aria-hidden className="absolute -bottom-[7%] left-[-4%] right-[-10%] h-[12%] rounded-[50%] bg-black/70 blur-2xl" />
      <div aria-hidden className="absolute -bottom-[1.2%] left-[6%] right-[4%] h-[2.4%] rounded-[50%] bg-black/90 blur-[6px]" />
      {reflection && (
        // Warm bounce light on the floor, picked up from the gold key light.
        <div
          aria-hidden
          className="absolute -bottom-[16%] left-[-20%] right-[-20%] h-[28%]"
          style={{ background: "radial-gradient(50% 50% at 50% 30%, oklch(0.8 0.12 82 / 12%), transparent 70%)" }}
        />
      )}

      <div data-float className="relative">
        <div ref={tilt} className="preserve-3d relative">
          <div data-book-turn className="preserve-3d relative">
            <div className="preserve-3d relative" style={{ transform: `rotateY(${rest}deg) rotateX(4deg)`, aspectRatio: ratio }}>
              {/* back */}
              <div aria-hidden className="absolute inset-0 bg-[oklch(0.1_0.003_80)]" style={{ transform: `rotateY(180deg) translateZ(${faceT})` }} />

              {/* page block (fore-edge): fine leaf lines, darker toward the cover boards */}
              <div
                aria-hidden
                className="absolute right-0 top-[0.8%] h-[98.4%] w-[7cqw]"
                style={{
                  transform: "translateX(3.5cqw) rotateY(90deg)",
                  background:
                    "linear-gradient(90deg, oklch(0 0 0 / 45%), transparent 18%, transparent 82%, oklch(0 0 0 / 45%)), repeating-linear-gradient(90deg, oklch(0.93 0.01 85) 0 1px, oklch(0.8 0.012 85) 1px 2px), linear-gradient(180deg, oklch(0.97 0.01 85), oklch(0.72 0.01 80))",
                }}
              />
              {/* top edge */}
              <div
                aria-hidden
                className="absolute left-0 top-0 h-[7cqw] w-[99%]"
                style={{ transform: "translateY(-3.5cqw) rotateX(90deg)", background: "repeating-linear-gradient(0deg, oklch(0.9 0.01 85) 0 1px, oklch(0.76 0.012 85) 1px 2px)" }}
              />
              {/* bottom edge */}
              <div
                aria-hidden
                className="absolute bottom-0 left-0 h-[7cqw] w-[99%] bg-[oklch(0.35_0.01_80)]"
                style={{ transform: "translateY(3.5cqw) rotateX(-90deg)" }}
              />
              {/* spine: cylindrical shading + a hairline of rim light */}
              <div
                aria-hidden
                className="absolute left-0 top-0 flex h-full w-[7.2cqw] items-center justify-center overflow-hidden"
                style={{
                  transform: `translateX(-${faceT}) rotateY(-90deg)`,
                  background:
                    "linear-gradient(90deg, oklch(0.05 0.003 80), oklch(0.17 0.004 80) 45%, oklch(0.08 0.003 80) 80%, oklch(0.3 0.01 80))",
                }}
              >
                <span className="whitespace-nowrap text-[2.6cqw] font-bold uppercase tracking-[0.3em] text-white/85 [writing-mode:vertical-rl]">
                  The 48 Principles of Marketing
                </span>
              </div>

              {/* front: the real cover */}
              <div className="absolute inset-0 overflow-hidden rounded-r-[3px] shadow-book" style={{ transform: `translateZ(${faceT})` }}>
                <img
                  src={BOOK.cover}
                  width={BOOK.coverWidth}
                  height={BOOK.coverHeight}
                  alt={`${BOOK.title} by ${BOOK.author} — front cover`}
                  className="h-full w-full object-cover"
                  draggable={false}
                  {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                />
                {/* hinge groove */}
                <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/60 via-white/[0.08] to-transparent" />
                {/* key light falloff: brighter top-left, settling into shadow bottom-right */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{ background: "linear-gradient(155deg, oklch(1 0 0 / 7%), transparent 38%, transparent 62%, oklch(0 0 0 / 28%))" }}
                />
                {/* rim light along the top and fore-edge */}
                <div aria-hidden className="pointer-events-none absolute inset-0 rounded-r-[3px] shadow-[inset_0_1px_0_oklch(1_0_0/18%),inset_-1px_0_0_oklch(0.9_0.09_90/22%)]" />
                {/* specular sheen, follows the pointer */}
                <div
                  ref={sheen}
                  aria-hidden
                  className="pointer-events-none absolute inset-0 mix-blend-screen transition-[background-position] duration-700"
                  style={{
                    backgroundImage: "radial-gradient(60% 45% at 50% 50%, oklch(1 0 0 / 14%), transparent 70%)",
                    backgroundSize: "200% 200%",
                    backgroundPosition: "30% 20%",
                  }}
                />
              </div>

              {/* floor reflection: the cover mirrored about its bottom edge, in the same plane */}
              {reflection && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-full h-full overflow-hidden opacity-[0.22]"
                  style={{
                    transform: `translateZ(${faceT}) scaleY(-1)`,
                    transformOrigin: "center",
                    maskImage: "linear-gradient(to top, black, transparent 38%)",
                    WebkitMaskImage: "linear-gradient(to top, black, transparent 38%)",
                  }}
                >
                  <img src={BOOK.cover} alt="" width={BOOK.coverWidth} height={BOOK.coverHeight} className="h-full w-full object-cover blur-[1.5px]" draggable={false} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
