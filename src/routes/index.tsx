import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Opening } from "@/components/journey/Opening";
import { StoryIntro } from "@/components/journey/StoryIntro";
import { Timeline } from "@/components/journey/Timeline";
import { LittleThings } from "@/components/journey/LittleThings";
import { LoveNote } from "@/components/journey/LoveNote";
import { Playful } from "@/components/journey/Playful";
import { Proposal } from "@/components/journey/Proposal";
import { Celebration } from "@/components/journey/Celebration";
import { MaybeScreen } from "@/components/journey/MaybeScreen";
import { MusicToggle } from "@/components/journey/MusicToggle";
import { journey } from "@/content/journey";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `For ${journey.name} \u2014 a little journey` },
      {
        name: "description",
        content:
          "A small handmade journey: a few memories, a letter, and one very important question.",
      },
      { property: "og:title", content: `For ${journey.name} \u2014 a little journey` },
      {
        property: "og:description",
        content:
          "A small handmade journey: a few memories, a letter, and one very important question.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Stage = "opening" | "story" | "proposal" | "yes" | "maybe";

function Index() {
  const [stage, setStage] = useState<Stage>("opening");
  const storyRef = useRef<HTMLDivElement | null>(null);

  const go = useCallback((next: Stage) => {
    setStage(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    if (stage === "story" && storyRef.current) {
      storyRef.current.scrollIntoView({ block: "start" });
    }
  }, [stage]);

  return (
    <main className="relative min-h-[100svh] overflow-x-hidden">
      <MusicToggle src={journey.musicSrc} />

      {stage === "opening" && <Opening onBegin={() => go("story")} />}

      {stage === "story" && (
        <div ref={storyRef}>
          <StoryIntro />
          <Timeline />
          <LittleThings />
          <LoveNote />
          <Playful onAsk={() => go("proposal")} />
        </div>
      )}

      {stage === "proposal" && (
        <Proposal onYes={() => go("yes")} onMaybe={() => go("maybe")} />
      )}

      {stage === "yes" && <Celebration onReplay={() => go("opening")} />}

      {stage === "maybe" && <MaybeScreen onBack={() => go("proposal")} />}
    </main>
  );
}
