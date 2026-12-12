import { Flourish } from "./Flourish";
import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";

export function Playful({ onAsk }: { onAsk: () => void }) {
  return (
    <section className="relative flex min-h-[70svh] flex-col items-center justify-center px-6 py-20 text-center">
      <Reveal>
        <Flourish className="mb-6" />
        <p className="font-display text-3xl italic leading-snug text-burgundy sm:text-5xl">
          {journey.playfulTitle}
        </p>
      </Reveal>
      <Reveal delay={320} as="p" className="mt-4 text-base text-muted-foreground sm:text-lg">
        {journey.playfulSub}
      </Reveal>
      <Reveal delay={600}>
        <button
          type="button"
          onClick={onAsk}
          className="press mt-9 rounded-full bg-primary px-9 py-4 text-sm font-medium tracking-wide text-primary-foreground shadow-[var(--shadow-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {journey.playfulCta}
        </button>
      </Reveal>
    </section>
  );
}
