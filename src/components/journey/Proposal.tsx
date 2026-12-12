import { useCallback, useEffect, useState } from "react";
import { Ambience } from "./Ambience";
import { Flourish } from "./Flourish";
import { journey } from "@/content/journey";
import { cn } from "@/lib/utils";

export function Proposal({ onYes }: { onYes: () => void }) {
  const [step, setStep] = useState(0);
  const [dodges, setDodges] = useState(0);
  const [maybeOffset, setMaybeOffset] = useState({ x: 0, y: 0 });
  const [maybeVisible, setMaybeVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setStep(1), 900),
      window.setTimeout(() => setStep(2), 2400),
      window.setTimeout(() => setStep(3), 3400),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const dodgeMaybe = useCallback(() => {
    setDodges((count) => {
      const next = count + 1;
      if (next >= journey.maybeVanishAfter) {
        setMaybeVisible(false);
      }
      return next;
    });

    if (reduceMotion) return;

    const spread = 48 + Math.min(dodges, 8) * 14;
    const angle = Math.random() * Math.PI * 2;
    setMaybeOffset({
      x: Math.cos(angle) * spread,
      y: Math.sin(angle) * spread,
    });
  }, [dodges, reduceMotion]);

  const hintIndex = Math.min(dodges, journey.maybeDodgeHints.length - 1);
  const dodgeHint =
    dodges > 0 && maybeVisible
      ? journey.maybeDodgeHints[hintIndex]
      : !maybeVisible
        ? journey.maybeVanishHint
        : null;

  const yesScale = 1 + Math.min(dodges, 12) * 0.035;

  return (
    <section className="grain vignette surface-dawn relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-10 text-center sm:px-6 sm:py-14">
      <span aria-hidden className="moon-glow" />
      <Ambience hearts={12} sparks={16} />
      <div className="letter-sheet relative z-10 flex w-full max-w-md flex-col items-center gap-4 rounded-2xl px-5 py-8 sm:gap-5 sm:rounded-[2rem] sm:px-10 sm:py-10">
        <Flourish />
        <h2 className="reveal-soft font-hand text-4xl leading-tight text-burgundy min-[360px]:text-5xl sm:text-6xl">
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
            "font-display text-2xl italic leading-snug text-burgundy transition-all duration-700 sm:text-3xl",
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
            "mt-3 flex w-full flex-col items-center gap-3 transition-all duration-700",
            step >= 3 ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          <div className="relative flex min-h-[8rem] w-full flex-col items-center justify-center gap-4 overflow-visible sm:min-h-[4.5rem] sm:flex-row sm:gap-3">
            <button
              type="button"
              onClick={onYes}
              style={{ transform: `scale(${yesScale})` }}
              className="press relative z-20 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold tracking-wide text-primary-foreground shadow-[var(--shadow-glow)] transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-8 sm:py-4"
            >
              {journey.yesLabel}
            </button>

            {maybeVisible && (
              <button
                type="button"
                aria-label={journey.maybeLabel}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") dodgeMaybe();
                }}
                onFocus={dodgeMaybe}
                onClick={(e) => {
                  e.preventDefault();
                  dodgeMaybe();
                }}
                style={{
                  transform: `translate(${maybeOffset.x}px, ${maybeOffset.y}px)`,
                }}
                className="press relative z-10 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium tracking-wide text-burgundy transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-8 sm:py-4"
              >
                {journey.maybeLabel}
              </button>
            )}
          </div>

          <p
            className={cn(
              "min-h-[1.25rem] text-sm text-muted-foreground transition-opacity duration-500",
              dodgeHint ? "opacity-100" : "opacity-0",
            )}
          >
            {dodgeHint}
          </p>
        </div>
      </div>
    </section>
  );
}
