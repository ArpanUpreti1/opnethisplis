/**
 * Every word shown on the page, both names, and the song file live here.
 * Change the text in this file and the whole story updates.
 */
export const story = {
  names: { her: "Noor", him: "Arpan" },
  meta: {
    title: "For Noor",
    description: "Noor ko lagi euta sano storybook, made with maya.",
  },
  files: {
    song: "/audio/singing.mp3",
    songSources: [
      { src: "/audio/singing.mp3", type: "audio/mpeg" },
      { src: "/audio/singing.wav", type: "audio/wav" },
      { src: "/audio/singing.m4a", type: "audio/mp4" },
    ],
  },
  photos: {
    little: {
      src: "/photos/noor-little.jpg",
      alt: "Little Noor in a red and white dress",
      caption: "Sano dekhi nai etro cute!",
    },
    sunlit: {
      src: "/photos/noor-sunlit.jpg",
      alt: "Noor resting in warm golden sunlight",
      caption: "Noor ko kati ramro Noor",
    },
  },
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
  loading: "ekchin la…",
  envelope: {
    hint: "Yo birlo lai press hana",
    letter: ["Noor,", "timro lagi sano surprise."],
    next: "Khola na",
  },
  dm: {
    title: "Suru bhako euta random DM bata.",
    bubbleLabel: "ekdam random DM",
    next: "Aagadi badha",
  },
  moments: {
    title: "Happi times",
    trail: "Paws follow gara na",
    hello: { title: "Timro 'hello' reply aako din", bubble: "hello!" },
    meeting: { title: "Pahilo choti timilai bheteko" },
    voice: { title: "Timro first voice note suneko" },
    next: "Arko page",
  },
  song: {
    title: "Timro geet",
    hint: "Ready bhayesi play thicha la.",
    play: "Play gara",
    pause: "Roka",
    replay: "Feri suna",
    next: "Arko page",
  },
  likes: {
    title: "Malai timro k k man parcha",
    hint: "Cards lai press hana",
    cards: ["Ekdam honest chhau", "Ani ekdam cute chhau"],
    next: "Last euta page",
  },
  question: {
    text: "Noor, can I be timro boyfriend?",
    yes: "Hunchha!",
    notYet: "Ahile haina",
  },
  yes: {
    title: "thenk you",
    // Arpan's own words.
    note: "hehehehhehehehheheh thenks",
    sign: "— Arpan",
    again: "Feri hera na",
  },
  notYet: {
    title: "Kei chhaina, all good.",
    body: "Tara ma ekdam khusi chhu timilai bhetera, Noor.",
    sign: "— Arpan",
  },
  cats: {
    meow: "myau",
    purr: "purr…",
    label: "Euta birlo",
    secretLabel: "Tape pachadi lukeko sano birlo",
    secretTitle: "Secret birlo bhetayau!",
    secretClose: "Pachadi lukau",
  },
} as const;

export const SCENES = ["envelope", "dm", "moments", "song", "likes", "question", "answer"] as const;
export type SceneName = (typeof SCENES)[number];
export type Answer = "yes" | "notYet";
