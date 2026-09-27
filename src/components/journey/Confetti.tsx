import { useEffect, useMemo, useState } from "react";
import { Heart } from "lucide-react";

/** Heart confetti + gentle firework sparks for the celebration screen. */
export function Confetti({ pieces = 28, sparks = 10 }: { pieces?: number; sparks?: number }) {
  const list = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => {
        const a = Math.abs(Math.sin((i + 1) * 43.1) * 10000) % 1;
        const b = Math.abs(Math.sin((i + 5) * 17.7) * 10000) % 1;
        return { a, b };
      }),
    [pieces],
  );
  const sparkList = useMemo(
    () =>
      Array.from({ length: sparks }, (_, i) => {
        const a = Math.abs(Math.sin((i + 2) * 91.3) * 10000) % 1;
        const b = Math.abs(Math.sin((i + 7) * 33.9) * 10000) % 1;
        return { a, b };
      }),
    [sparks],
  );

  // Client-only: float-precision inline styles would mismatch during hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {list.map((p, i) => (
        <Heart
          key={`c-${i}`}
          className="absolute text-rose"
          fill="currentColor"
          strokeWidth={0}
          style={{
            left: `${2 + p.a * 96}%`,
            top: 0,
            width: `${9 + p.b * 14}px`,
            height: `${9 + p.b * 14}px`,
            opacity: 0.75,
            ["--confetti-x" as string]: `${(p.b - 0.5) * 22}vw`,
            ["--confetti-r" as string]: `${180 + p.a * 420}deg`,
            animation: `confetti-fall ${5 + p.b * 5}s linear ${p.a * -6}s infinite`,
          }}
        />
      ))}
      {sparkList.map((s, i) => (
        <span
          key={`f-${i}`}
          className="absolute rounded-full bg-rose/50 blur-[1px]"
          style={{
            left: `${8 + s.a * 84}%`,
            top: `${10 + s.b * 60}%`,
            width: `${20 + s.b * 40}px`,
            height: `${20 + s.b * 40}px`,
            animation: `spark ${2.6 + s.a * 2}s ease-out ${s.b * 4}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
