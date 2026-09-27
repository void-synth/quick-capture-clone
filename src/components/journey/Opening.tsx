import { Ambience } from "./Ambience";
import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";

export function Opening({ onBegin }: { onBegin: () => void }) {
  return (
    <section className="grain surface-dawn relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      <Ambience hearts={10} sparks={18} />
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center gap-6">
        <Reveal as="span" className="text-[0.7rem] uppercase tracking-[0.42em] text-muted-foreground">
          a letter, in motion
        </Reveal>
        <Reveal delay={200}>
          <h1 className="text-balance text-4xl leading-[1.08] sm:text-6xl">{journey.heroTitle}</h1>
        </Reveal>
        <Reveal delay={700} as="p" className="text-base text-muted-foreground sm:text-lg">
          {journey.heroSub}
        </Reveal>
        <Reveal delay={1400}>
          <p className="font-display text-2xl leading-snug text-burgundy sm:text-3xl">
            {journey.heroTagline[0]}
            <br />
            {journey.heroTagline[1]}
          </p>
        </Reveal>
        <Reveal delay={2000}>
          <button
            type="button"
            onClick={onBegin}
            className="press mt-2 rounded-full bg-primary px-8 py-4 text-sm font-medium tracking-wide text-primary-foreground shadow-[var(--shadow-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {journey.heroCta}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
