export const journey = {
  name: "Faustina",
  proposal: "Will you be my girlfriend?",
  heroTitle: "Hey, Faustina. \u2764\ufe0f",
  heroSub: "I made something for you.",
  heroTagline: ["Not just a website.", "A little journey."],
  heroCta: "Begin the journey \u2192",

  introHeading: "Every story starts somewhere.",
  introBody:
    "I don't know exactly when it happened, but somewhere along the way, you became someone who mattered to me a little more than I expected.",

  journeyTitle: "Our little journey",
  timeline: [
    {
      label: "First conversations",
      note: "Nothing dramatic. Just words that were easier with you than with anyone else.",
    },
    {
      label: "Random moments",
      note: "The kind that don't look like much until you catch yourself remembering them.",
    },
    {
      label: "Late conversations",
      note: "The hours that ran longer than they should have, and still felt short.",
    },
    {
      label: "The moments I started noticing you differently",
      note: "Quietly. Then all at once.",
    },
    {
      label: "Somewhere along the way...",
      note: "Something shifted, and I stopped pretending it hadn't.",
    },
    {
      label: "And here we are.",
      note: "And somehow, you became someone I don't want to lose.",
    },
  ],

  thingsTitle: "Little things about you",
  thingsHint: "Tap a card",
  things: [
    { front: "Your smile.", back: "It changes the temperature of a room. Mine included." },
    {
      front: "The way you carry yourself.",
      back: "Calm, certain, and impossible not to notice.",
    },
    { front: "Our conversations.", back: "Easy in a way I don't take for granted." },
    {
      front: "The little things you probably don't even realise I notice.",
      back: "I notice all of them. That's the point.",
    },
    {
      front: "The way you somehow stay on my mind.",
      back: "Without trying. Which is somehow worse. Or better.",
    },
    {
      front: "That you love blue.",
      back: "So yes \u2014 I made this whole thing in your colour. Obviously.",
    },
  ],

  letterHeading: "For Faustina,",
  letterLines: [
    "Maybe love isn't always about knowing exactly where you're going. Maybe sometimes, it's simply about finding someone you genuinely want beside you while you figure it out.",
    "And somehow, along this journey, you became that person for me.",
    "I don't know where this road leads, but I'd love to discover it with you.",
    "Let's take the next step together. \u2764\ufe0f",
  ],

  playfulTitle: "Okay... enough emotional damage. \ud83d\ude2d",
  playfulSub: "I have one very important question.",
  playfulCta: "Ask me \u2192",

  proposalName: "Faustina \u2764\ufe0f",
  proposalLead: "We've already come this far...",
  proposalQuestion: "Will you take the next step with me?",
  yesLabel: "YES \u2764\ufe0f",
  maybeLabel: "Maybe...",
  maybeDodgeHints: [
    "That one\u2019s a little slippery\u2026",
    "Nice try. The other button is right there though.",
    "I think you already know the answer.",
    "Okay but seriously \u2014 YES is waiting for you.",
    "The universe is pointing at YES.",
    "Last chance to dodge your feelings\u2026",
  ],
  maybeVanishHint: "Fine. I\u2019ll hide the decoy. Your move. \u2764\ufe0f",
  maybeVanishAfter: 7,

  yesTitle: "WAIT... SHE SAID YES?! \ud83d\ude2d\u2764\ufe0f",
  yesSub: "I think this is officially the beginning of something beautiful.",
  finalMessage: "Welcome to the next chapter, Faustina.",
  replayLabel: "Replay our journey \u2197",

  /** Drop an ambient track at this path (e.g. public/audio/ambient.mp3) to enable music. */
  musicSrc: "/audio/ambient.mp3",
};

export type Journey = typeof journey;
