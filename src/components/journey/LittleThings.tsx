import { useState } from "react";
import { Heart } from "lucide-react";
import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";
import { cn } from "@/lib/utils";

export function LittleThings() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="surface-dusk relative py-16 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <Reveal className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-4">
          <h2 className="text-3xl sm:text-4xl">{journey.thingsTitle}</h2>
          <span className="shrink-0 text-[0.65rem] uppercase tracking-[0.24em] text-muted-foreground sm:tracking-[0.3em]">
            {journey.thingsHint}
          </span>
        </Reveal>

        <ul className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
          {journey.things.map((thing, i) => {
            const isOpen = open === i;
            return (
              <Reveal
                as="li"
                key={thing.front}
                delay={i * 110}
                className={cn(i === journey.things.length - 1 && "sm:col-span-2")}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="press card-soft w-full rounded-2xl px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-6 sm:py-6"
                >
                  <Heart
                    aria-hidden
                    className={cn(
                      "mb-3 h-4 w-4 text-rose transition-all duration-500",
                      isOpen ? "fill-rose/60" : "fill-transparent",
                    )}
                    strokeWidth={1.4}
                  />
                  <p className="font-display text-xl italic leading-snug text-burgundy sm:text-2xl">
                    {thing.front}
                  </p>
                  <p
                    className={cn(
                      "grid overflow-hidden text-sm leading-relaxed text-muted-foreground transition-all duration-500",
                      isOpen ? "mt-3 max-h-24 opacity-100" : "max-h-0 opacity-0",
                    )}
                  >
                    {thing.back}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
