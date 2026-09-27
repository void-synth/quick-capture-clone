import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";

export function LoveNote() {
  return (
    <section className="relative mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <Reveal>
        <article className="grain card-soft rounded-3xl bg-paper px-6 py-8 shadow-[var(--shadow-lift)] sm:px-10 sm:py-12">
          <h2 className="font-display text-2xl text-burgundy sm:text-3xl">
            {journey.letterHeading}
          </h2>
          <div className="relative z-10 mt-5 space-y-4">
            {journey.letterLines.map((line, i) => (
              <Reveal
                as="p"
                key={line.slice(0, 18)}
                delay={300 + i * 500}
                variant="soft"
                className="text-pretty text-[0.98rem] leading-[1.8] text-foreground/85 sm:text-lg"
              >
                {line}
              </Reveal>
            ))}
          </div>
        </article>
      </Reveal>
    </section>
  );
}
