import song from "@/assets/singing.m4a.asset.json";

/**
 * Every word shown on the page, both names, and the song file live here.
 * Change the text in this file and the whole story updates.
 */
export const story = {
  names: { her: "Noor", him: "Arpan" },
  meta: {
    title: "For Noor",
    description: "A tiny storybook, made for Noor.",
  },
  files: { song: song.url },
  // Hex copies of the scrapbook colours, for the 3D layer and confetti only.
  palette: {
    cream: "#f7efe2",
    paper: "#fffaf1",
    blush: "#f2c4c0",
    blushDeep: "#dd8f8c",
    sage: "#b4c8ae",
    sageDeep: "#7f9a7a",
    cocoa: "#5a4033",
  },
  loading: "one moment…",
  envelope: {
    hint: "Tap the sleepy cat",
    letter: ["Noor,", "I made you something."],
    next: "Open it",
  },
  dm: {
    title: "It started with a random DM.",
    bubbleLabel: "a random DM",
    next: "Keep going",
  },
  moments: {
    title: "Three moments",
    trail: "Follow the paws",
    hello: { title: "Getting your hello back", bubble: "hello" },
    meeting: { title: "Meeting you" },
    voice: { title: "Hearing your first voice recording" },
    next: "Next page",
  },
  song: {
    title: "Your song",
    hint: "Tap play when you're ready.",
    play: "Play",
    pause: "Pause",
    replay: "Replay",
    next: "Next page",
  },
  likes: {
    title: "What I like about you",
    hint: "Tap the cards",
    cards: ["You're honest", "You're cute"],
    next: "One more page",
  },
  question: {
    text: "Noor, can I be your boyfriend?",
    yes: "Yes",
    notYet: "Not yet",
  },
  yes: {
    title: "You said yes.",
    // Arpan's own words.
    note: "hehehehhehehehheheh thenks",
    sign: "— Arpan",
    again: "Read it again",
  },
  notYet: {
    title: "That's completely okay.",
    body: "I'm glad I know you, Noor.",
    sign: "— Arpan",
  },
  cats: {
    meow: "meow",
    purr: "purr…",
    label: "A cat",
    secretLabel: "A strip of tape with something behind it",
    secretTitle: "You found the secret cat.",
    secretClose: "Tuck it back",
  },
} as const;

export const SCENES = ["envelope", "dm", "moments", "song", "likes", "question", "answer"] as const;
export type SceneName = (typeof SCENES)[number];
export type Answer = "yes" | "notYet";
