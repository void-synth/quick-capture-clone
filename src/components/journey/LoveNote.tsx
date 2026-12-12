import { Heart } from "lucide-react";
import { Flourish } from "./Flourish";
import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";

export function LoveNote() {
  return (
    <section className="relative mx-auto max-w-2xl px-5 py-16 sm:px-6 sm:py-28">
      <Reveal>
        <article className="letter-sheet grain relative overflow-hidden rounded-2xl px-5 py-8 sm:rounded-[2rem] sm:px-12 sm:py-14">
          <Heart
            aria-hidden
            className="absolute right-6 top-6 h-8 w-8 fill-rose/25 text-rose/80 sm:right-8 sm:top-8"
            strokeWidth={1.15}
          />
          <h2 className="relative z-10 font-hand text-4xl text-burgundy sm:text-5xl">
            {journey.letterHeading}
          </h2>
          <div className="relative z-10 mt-6 space-y-5">
            {journey.letterLines.map((line, i) => (
              <Reveal
                as="p"
                key={line.slice(0, 18)}
                delay={300 + i * 500}
                variant="soft"
                className="text-pretty font-display text-xl italic leading-relaxed text-foreground/90 sm:text-2xl"
              >
                {line}
              </Reveal>
            ))}
          </div>
          <Flourish className="relative z-10 mt-8" />
        </article>
      </Reveal>
    </section>
  );
}
