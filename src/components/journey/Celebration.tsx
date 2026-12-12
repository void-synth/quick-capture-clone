import { useEffect, useState } from "react";
import { Confetti } from "./Confetti";
import { Flourish } from "./Flourish";
import { journey } from "@/content/journey";
import { cn } from "@/lib/utils";

export function Celebration({ onReplay }: { onReplay: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate([18, 60, 26, 60, 40]);
    }
    const timers = [
      window.setTimeout(() => setStep(1), 1100),
      window.setTimeout(() => setStep(2), 2300),
      window.setTimeout(() => setStep(3), 3300),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <section className="grain vignette surface-dusk relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-14 text-center">
      <span aria-hidden className="moon-glow" />
      <Confetti />
      <div className="relative z-10 flex max-w-md flex-col items-center gap-5">
        <Flourish />
        <h2 className="reveal-soft text-balance font-display text-4xl italic leading-tight text-burgundy sm:text-6xl">
          {journey.yesTitle}
        </h2>
        <p
          className={cn(
            "text-pretty text-base text-muted-foreground transition-all duration-700 sm:text-lg",
            step >= 1 ? "opacity-100 blur-0" : "translate-y-2 opacity-0 blur-sm",
          )}
        >
          {journey.yesSub}
        </p>
        <p
          className={cn(
            "font-hand text-4xl leading-snug text-burgundy transition-all duration-700 sm:text-5xl",
            step >= 2 ? "opacity-100 blur-0" : "translate-y-2 opacity-0 blur-sm",
          )}
        >
          {journey.finalMessage}
        </p>
        <button
          type="button"
          onClick={onReplay}
          className={cn(
            "press mt-3 rounded-full border border-border bg-card px-8 py-4 text-sm font-medium text-burgundy transition-opacity duration-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            step >= 3 ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          {journey.replayLabel}
        </button>
      </div>
    </section>
  );
}
