# A pop-up storybook for Noor

A single page, played one scene at a time, where Arpan asks Noor if he can be her boyfriend. Nothing in it is invented: only the random DM, the three moments, "honest" and "cute".

## Visual style

- Warm scrapbook on cream paper with a soft grain, torn edges, strips of washi tape and light pencil doodles in the margins.
- Palette: cream, blush, sage and cocoa brown. No purple-blue gradients, no glass effects, no emoji as decoration.
- A handwritten font for headings (Caveat) and a calm readable font for text (Nunito).
- Hand-drawn sticker cats: thick cocoa outlines, white sticker borders, a slight wobble so they feel cut out and glued on.
- Movement is cartoon-like: things squash, stretch, overshoot and settle. One main action plays at a time.
- Behind everything, one light layer of paper hearts and petals drifts with gentle depth and shifts a little when she tilts her phone or drags.

## The cats

- One main cat (cream with cocoa patches) guides the whole story. Two or three friends peek in from the edges of some scenes.
- They blink, flick tails, twitch ears, knead, and their eyes follow her finger.
- Tapping a cat makes it purr, say "meow" in a small speech bubble, or drop a paper heart.
- One secret cat hides behind a piece of washi tape; finding it unfolds an extra little drawing.

## Scenes

1. Envelope. The main cat naps on a sealed envelope, breathing slowly. On tap it wakes, stretches long, and hops off with a bounce. The flap folds open in 3D and the letter slides out and unfolds: "Noor, I made you something."
2. The random DM. A chat bubble glides in folded as a paper plane, loops once and unfolds. The cat crouches, wiggles and bats at it; the bubble wobbles and settles.
3. Three moments. Paw prints stamp one by one along a trail between three taped scrapbook cards; she follows them by scrolling or tapping.
   - Hello back: typing dots bounce, a "hello" bubble pops, the cat jumps with joy.
   - Meeting her: two cats walk in from opposite sides and sit down together, tails curling.
   - First voice recording: sound waves ripple outward and the cat's ears perk up.
4. Her song. A cat in headphones sits by a record player. Nothing plays until she taps. Then the tonearm drops, the record spins, and the cat's sway and the floating music notes follow the real loudness of the recording. Pause and replay buttons sit underneath.
5. What I like about you. Two cards lie face down under tape; each flips with a springy turn to show "You're honest" and "You're cute".
6. The question. The page dims softly like a lamp turned low. A nervous cat holding a flower shuffles forward in small steps, and the words write themselves: "Noor, can I be your boyfriend?"
7. Her answer. Two equal, large, easy-to-tap buttons that stay still.
   - Yes: paper confetti, hearts, dancing cats and a short note from Arpan.
   - Not yet: a calm page saying that's completely okay and that Arpan is glad he knows her. No guilt, no tricks.

## Things to confirm

- The song: the uploaded recording (Video_Project_1.m4a) will be used as her song in scene 4. Say so if it is a different recording.
- The note on the Yes page: Arpan's own words are best. Until they are supplied, a short plain placeholder is used ("Noor, you just made me the happiest. — Arpan") and flagged for replacement.
- Setup: the brief asks for plain files with libraries loaded from the web and no build step. This project already runs on its own app setup, so the same libraries are installed into it instead. What Noor sees is identical; the only difference is that the page is published from here rather than handed over as loose files. If loose standalone files are required, say so and the plan changes to deliver those as a download instead.

## Technical details

- One route (`src/routes/index.tsx`) rendering a client-only storybook; scene components under `src/components/story/`, cats as inline SVG components under `src/components/cats/`.
- `src/story/config.ts` holds every piece of text, both names and the audio path, so edits happen in one place.
- Packages: `gsap` (scene timelines, ScrollTrigger for the paw trail, Draggable), `three` (single lazy-loaded hearts/petals layer), `motion` (button springs, card flips), `canvas-confetti` (Yes scene).
- Audio: the uploaded recording stored as a hosted asset; Web Audio `AnalyserNode` drives sway and notes; audio context created only on her tap.
- Scrapbook tokens (cream, blush, sage, cocoa, paper shadow) defined in `src/styles.css`; fonts linked in the page head.
- Fallbacks: if 3D is unavailable the hearts layer is skipped and the story still runs; `prefers-reduced-motion` swaps bounces for simple fades and stops the drift; all loops and the 3D layer pause when the tab is hidden; 3D pixel ratio capped for mid-range phones.
- Page title and description set for the page; no search indexing, since it is private.
- Checked on a phone-sized screen end to end: every scene, both answers, audio start/pause/replay.
