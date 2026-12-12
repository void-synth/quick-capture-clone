import { useEffect, useMemo, useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

function seeded(count: number, seed: number) {
  return Array.from({ length: count }, (_, i) => {
    const r = Math.abs(Math.sin((i + 1) * seed) * 10000) % 1;
    const r2 = Math.abs(Math.sin((i + 3) * seed * 1.7) * 10000) % 1;
    return { a: r, b: r2 };
  });
}

/** Floating hearts + tiny glowing particles. Purely decorative. */
export function Ambience({ hearts = 9, sparks = 16 }: { hearts?: number; sparks?: number }) {
  const heartList = useMemo(() => seeded(hearts, 12.9898), [hearts]);
  const sparkList = useMemo(() => seeded(sparks, 78.233), [sparks]);
  // Client-only: float-precision inline styles would mismatch during hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {sparkList.map((s, i) => (
        <span
          key={`s-${i}`}
          className="absolute rounded-full bg-rose/70"
          style={{
            left: `${4 + s.a * 92}%`,
            bottom: "-4vh",
            width: `${2 + s.b * 3}px`,
            height: `${2 + s.b * 3}px`,
            ["--drift-x" as string]: `${(s.b - 0.5) * 14}vw`,
            ["--drift-opacity" as string]: 0.35 + s.a * 0.4,
            animation: `drift ${16 + s.a * 16}s linear ${s.b * -22}s infinite`,
          }}
        />
      ))}
      {heartList.map((h, i) => (
        <Heart
          key={`h-${i}`}
          className={cn("absolute fill-rose/25 text-rose/55")}
          strokeWidth={1.15}
          style={{
            left: `${6 + h.b * 88}%`,
            bottom: "-8vh",
            width: `${12 + h.a * 16}px`,
            height: `${12 + h.a * 16}px`,
            ["--drift-x" as string]: `${(h.a - 0.5) * 18}vw`,
            ["--drift-opacity" as string]: 0.3 + h.b * 0.3,
            animation: `drift ${24 + h.b * 18}s linear ${h.a * -30}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
