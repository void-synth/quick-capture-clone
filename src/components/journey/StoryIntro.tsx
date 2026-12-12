import { Flourish } from "./Flourish";
import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";

export function StoryIntro() {
  return (
    <section className="surface-dawn relative mx-auto flex min-h-[80svh] max-w-2xl flex-col justify-center px-5 py-20 sm:px-6 sm:py-24">
      <Reveal>
        <h2 className="text-balance font-display text-4xl italic leading-tight text-burgundy sm:text-6xl">
          {journey.introHeading}
        </h2>
      </Reveal>
      <Reveal delay={260} as="p" className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        {journey.introBody}
      </Reveal>
      <Reveal delay={480} className="mt-10">
        <Flourish className="justify-start" />
      </Reveal>
    </section>
  );
}
