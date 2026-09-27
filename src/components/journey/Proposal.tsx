import { useEffect, useState } from "react";
import { Ambience } from "./Ambience";
import { journey } from "@/content/journey";
import { cn } from "@/lib/utils";

export function Proposal({ onYes, onMaybe }: { onYes: () => void; onMaybe: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStep(1), 900),
      window.setTimeout(() => setStep(2), 2400),
      window.setTimeout(() => setStep(3), 3400),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <section className="grain surface-dawn relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-14 text-center">
      <Ambience hearts={7} sparks={12} />
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-5">
        <h2 className="reveal-soft font-display text-4xl leading-tight sm:text-5xl">
          {journey.proposalName}
        </h2>

        <p
          className={cn(
            "text-base text-muted-foreground transition-all duration-700 sm:text-lg",
            step >= 1 ? "opacity-100 blur-0" : "translate-y-2 opacity-0 blur-sm",
          )}
        >
          {journey.proposalLead}
        </p>

        <p
          className={cn(
            "font-display text-2xl leading-snug text-burgundy transition-all duration-700 sm:text-3xl",
            step >= 2 ? "opacity-100 blur-0" : "translate-y-2 opacity-0 blur-sm",
          )}
        >
          {journey.proposalQuestion}
        </p>

        <p
          className={cn(
            "text-lg font-medium transition-all duration-700 sm:text-xl",
            step >= 3 ? "opacity-100 blur-0" : "translate-y-2 opacity-0 blur-sm",
          )}
        >
          {journey.proposal}
        </p>

        <div
          className={cn(
            "mt-3 flex w-full flex-col items-stretch gap-3 transition-all duration-700 sm:flex-row sm:justify-center",
            step >= 3 ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <button
            type="button"
            onClick={onYes}
            className="press rounded-full bg-primary px-8 py-4 text-sm font-semibold tracking-wide text-primary-foreground shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {journey.yesLabel}
          </button>
          <button
            type="button"
            onClick={onMaybe}
            className="press rounded-full border border-border bg-card px-8 py-4 text-sm font-medium tracking-wide text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {journey.maybeLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
