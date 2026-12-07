import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { CHECKOUT_URL } from "@/lib/site";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  size?: "md" | "lg";
  magnetic?: boolean;
  arrow?: boolean;
};

/**
 * The only purchase CTA. Always the real PayPal checkout, in a new tab.
 * Magnetic pull on fine pointers only.
 */
export function BuyLink({ children, className, size = "md", magnetic = false, arrow = true }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (!magnetic || !isFinePointer() || prefersReducedMotion() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    gsap.to(ref.current, { x, y, duration: 0.6, ease: "power3.out" });
  };
  const onLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" });
  };

  return (
    <a
      ref={ref}
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("btn btn-gold group", size === "lg" && "btn-lg", className)}
    >
      <span>{children}</span>
      {arrow && (
        <svg aria-hidden viewBox="0 0 24 24" className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </a>
  );
}
