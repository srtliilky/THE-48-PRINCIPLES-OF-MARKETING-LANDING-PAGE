import { cn } from "@/lib/utils";

/** Section folio: "§ 02 — The Positioning" with a hairline rule. */
export function Folio({ n, title, className }: { n: string; title: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-5", className)}>
      <span className="label text-gold">§ {n}</span>
      <span className="label text-faint">{title}</span>
      <span data-rule className="h-px flex-1 bg-border" />
    </div>
  );
}

/**
 * A string of tiny gold lights hanging on a hairline wire (parabolic sag).
 * Holiday accent — retired with the holiday campaign (Dec 2026); currently unused.
 */
export function HolidayLights({ count = 13, sag = 10, className }: { count?: number; sag?: number; className?: string }) {
  const bulbs = Array.from({ length: count }, (_, i) => {
    const x = count === 1 ? 0.5 : i / (count - 1);
    return { left: x * 100, top: sag * 4 * x * (1 - x), delay: ((i * 7) % count) * 0.28 };
  });
  return (
    <div aria-hidden className={cn("pointer-events-none relative", className)} style={{ height: sag + 6 }}>
      <svg className="absolute inset-x-0 top-0 w-full overflow-visible" height={sag + 2} viewBox={`0 0 100 ${sag + 2}`} preserveAspectRatio="none">
        <path d={`M0 0 Q50 ${sag * 2} 100 0`} fill="none" stroke="oklch(0.62 0.11 75 / 60%)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="bulb absolute -translate-x-1/2"
          style={{ left: `${b.left}%`, top: b.top + 1, animationDelay: `${b.delay}s` }}
        />
      ))}
    </div>
  );
}

/** The cover's signature: one tapered gold rule. */
export function GoldRule({ className }: { className?: string }) {
  return <span aria-hidden className={cn("rule-gold block", className)} />;
}
