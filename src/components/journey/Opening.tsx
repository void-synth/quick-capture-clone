import { Ambience } from "./Ambience";
import { Flourish } from "./Flourish";
import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";

export function Opening({ onBegin }: { onBegin: () => void }) {
  return (
    <section className="grain vignette surface-dawn relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      <span aria-hidden className="moon-glow" />
      <Ambience hearts={14} sparks={22} />
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center gap-6">
        <Reveal as="span" className="font-hand text-2xl text-burgundy/80">
          a letter, in motion
        </Reveal>
        <Reveal delay={180}>
          <Flourish />
        </Reveal>
        <Reveal delay={280}>
          <h1 className="text-balance font-display text-4xl italic leading-[1.05] text-burgundy min-[360px]:text-5xl sm:text-7xl">
            {journey.heroTitle}
          </h1>
        </Reveal>
        <Reveal delay={700} as="p" className="text-base text-muted-foreground sm:text-lg">
          {journey.heroSub}
        </Reveal>
        <Reveal delay={1400}>
          <p className="font-display text-2xl italic leading-snug text-burgundy sm:text-3xl">
            {journey.heroTagline[0]}
            <br />
            {journey.heroTagline[1]}
          </p>
        </Reveal>
        <Reveal delay={2000}>
          <button
            type="button"
            onClick={onBegin}
            className="press mt-2 rounded-full bg-primary px-8 py-4 text-sm font-medium tracking-wide text-primary-foreground shadow-[var(--shadow-glow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {journey.heroCta}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
