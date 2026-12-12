import { useState } from "react";
import { Heart } from "lucide-react";
import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";
import { cn } from "@/lib/utils";

export function LittleThings() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="surface-dusk relative py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <h2 className="text-3xl sm:text-4xl">{journey.thingsTitle}</h2>
          <span className="shrink-0 text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">
            {journey.thingsHint}
          </span>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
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
                  className="press card-soft w-full rounded-3xl px-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
