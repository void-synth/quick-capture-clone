import { Reveal } from "./Reveal";
import { journey } from "@/content/journey";

export function StoryIntro() {
  return (
    <section className="relative mx-auto flex min-h-[80svh] max-w-2xl flex-col justify-center px-6 py-24">
      <Reveal>
        <h2 className="text-balance text-3xl leading-tight sm:text-5xl">{journey.introHeading}</h2>
      </Reveal>
      <Reveal delay={260} as="p" className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        {journey.introBody}
      </Reveal>
      <Reveal delay={480} className="mt-10 h-px w-24 bg-rose/50" />
    </section>
  );
}
