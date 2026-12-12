import { Heart } from "lucide-react";
import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";

export function Timeline() {
  return (
    <section className="relative mx-auto max-w-2xl px-5 py-16 sm:px-6 sm:py-28">
      <Reveal>
        <h2 className="text-3xl sm:text-4xl">{journey.journeyTitle}</h2>
      </Reveal>

      <ol className="relative mt-10 space-y-6 pl-8 sm:mt-12 sm:space-y-8 sm:pl-12">
        <span
          aria-hidden
          className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-rose to-transparent shadow-[var(--shadow-glow)] sm:left-3"
        />
        {journey.timeline.map((item, i) => (
          <Reveal as="li" key={item.label} delay={i * 90} className="relative">
            <span
              aria-hidden
              className="absolute -left-8 top-3.5 grid h-[18px] w-[18px] place-items-center sm:-left-12"
            >
              <Heart
                className="h-3.5 w-3.5 fill-rose/70 text-rose"
                strokeWidth={1.25}
                style={{ animation: `pulse-soft ${3 + i * 0.4}s ease-in-out infinite` }}
              />
            </span>
            <article className="card-soft press rounded-xl px-4 py-4 sm:rounded-2xl sm:px-6 sm:py-5">
              <h3 className="text-pretty text-xl leading-snug text-burgundy sm:text-2xl">
                {item.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.note}
              </p>
            </article>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
