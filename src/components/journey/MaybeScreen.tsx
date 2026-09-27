import { useEffect, useState } from "react";
import { Ambience } from "./Ambience";
import { journey } from "@/content/journey";
import { cn } from "@/lib/utils";

export function MaybeScreen({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStep(1), 900),
      window.setTimeout(() => setStep(2), 2000),
      window.setTimeout(() => setStep(3), 3100),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <section className="grain surface-dawn relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-14 text-center">
      <Ambience hearts={6} sparks={10} />
      <div className="relative z-10 flex max-w-md flex-col items-center gap-5">
        <h2 className="reveal-soft font-display text-3xl leading-tight sm:text-5xl">
          {journey.maybeTitle}
        </h2>
        {journey.maybeLines.map((line, i) => (
          <p
            key={line}
            className={cn(
              "text-pretty transition-all duration-700",
              i === 2
                ? "font-display text-2xl text-burgundy sm:text-3xl"
                : "text-base text-muted-foreground sm:text-lg",
              step >= i + 1 ? "opacity-100 blur-0" : "translate-y-2 opacity-0 blur-sm",
            )}
          >
            {line}
          </p>
        ))}
        <button
          type="button"
          onClick={onBack}
          className={cn(
            "press mt-3 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-opacity duration-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            step >= 3 ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          {journey.maybeCta}
        </button>
      </div>
    </section>
  );
}
