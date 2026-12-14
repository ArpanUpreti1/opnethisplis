import gsap from "gsap";
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Cat } from "@/components/cats/Cat";
import { SCENES, story, type Answer } from "@/story/config";
import { AnswerScene } from "./scenes/Answer";
import { DmScene } from "./scenes/Dm";
import { EnvelopeScene } from "./scenes/Envelope";
import { LikesScene } from "./scenes/Likes";
import { MomentsScene } from "./scenes/Moments";
import { QuestionScene } from "./scenes/Question";
import { SongScene } from "./scenes/Song";
import { Heart, prefersReducedMotion, SpringButton, Tape } from "./ui";

const HeartsLayer = lazy(() => import("./HeartsLayer"));

const NEXT_LABEL: Partial<Record<(typeof SCENES)[number], string>> = {
  envelope: story.envelope.next,
  dm: story.dm.next,
  moments: story.moments.next,
  song: story.song.next,
  likes: story.likes.next,
};

/** A friend who peeks in from the edge of the page. */
function PeekCat({ fur, side }: { fur: "sage" | "blush" | "paper"; side: "left" | "right" }) {
  return (
    <div className={`fixed top-[42%] z-20 w-24 ${side === "right" ? "peek-right right-0" : "peek-left left-0"}`}>
      <Cat fur={fur} className="block w-full" />
    </div>
  );
}

/** One hidden cat behind a strip of tape, with an extra drawing. */
function SecretCat() {
  const [found, setFound] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setFound(true)}
        aria-label={story.cats.secretLabel}
        className="fixed bottom-3 left-2 z-20 h-14 w-24 cursor-pointer outline-hidden focus-visible:ring-4 focus-visible:ring-sage-deep"
      >
        <svg viewBox="0 0 60 24" className="absolute bottom-5 left-5 w-12" aria-hidden="true">
          <path d="M6 24 L10 4 L24 18 Z M54 24 L50 4 L36 18 Z" className="fill-cocoa-soft stroke-cocoa" strokeWidth={3} strokeLinejoin="round" />
        </svg>
        <Tape className="bottom-1 left-1 -rotate-6" />
      </button>
      {found && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-cocoa/40 p-6" role="dialog" aria-modal="true" aria-label={story.cats.secretTitle}>
          <div className="bubble-pop paper-card relative w-full max-w-[300px] -rotate-1 px-5 pt-8 pb-5 text-center">
            <Tape blush className="-top-3 left-1/2 -ml-10 rotate-2" />
            <svg viewBox="0 0 220 150" className="mx-auto w-full" aria-hidden="true">
              <g fill="none" className="stroke-cocoa" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="7 2">
                <path d="M30 120 Q28 78 44 70 L40 46 L60 62 Q72 58 84 62 L104 46 L100 70 Q116 80 114 120 Z" />
                <path d="M106 120 Q104 78 120 70 L116 46 L136 62 Q148 58 160 62 L180 46 L176 70 Q192 80 190 120 Z" />
                <path d="M58 88 q4 5 8 0 M80 88 q4 5 8 0 M70 98 q3 4 6 0" />
                <path d="M134 88 q4 5 8 0 M156 88 q4 5 8 0 M146 98 q3 4 6 0" />
                <path d="M110 30 q-9 -10 -12 0 q0 8 12 15 q12 -7 12 -15 q-3 -10 -12 0z" className="fill-blush" />
                <path d="M20 132 q45 8 90 0 t90 0" />
              </g>
            </svg>
            <p className="mt-2 font-hand text-3xl font-bold text-cocoa">{story.cats.secretTitle}</p>
            <SpringButton onClick={() => setFound(false)} className="mt-4 bg-sage">
              {story.cats.secretClose}
            </SpringButton>
          </div>
        </div>
      )}
    </>
  );
}

export default function Storybook() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = SCENES[index] ?? "envelope";

  const go = (next: number) => {
    const swap = () => {
      setReady(false);
      setIndex(next);
      window.scrollTo({ top: 0 });
    };
    const el = stage.current;
    if (!el || prefersReducedMotion()) return swap();
    gsap.to(el, { opacity: 0, y: -24, scale: 0.96, duration: 0.25, ease: "power2.in", onComplete: swap });
  };

  // Each page pops in like a pop-up book: overshoot, then settle.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const tween = prefersReducedMotion()
      ? gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, clearProps: "transform" })
      : gsap.fromTo(
          el,
          { opacity: 0, y: 40, scale: 0.92, rotation: -2 },
          { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.7, ease: "back.out(1.5)", clearProps: "transform" },
        );
    return () => {
      tween.kill();
    };
  }, [index]);

  // Everything rests while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) gsap.globalTimeline.pause();
      else gsap.globalTimeline.resume();
      document.documentElement.toggleAttribute("data-paused", document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const markReady = () => setReady(true);
  const quiet = scene === "question" || scene === "answer";
  const nextLabel = NEXT_LABEL[scene];

  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <Suspense fallback={null}>
        <HeartsLayer />
      </Suspense>

      {!quiet && (
        <ol className="fixed top-4 left-1/2 z-20 flex -translate-x-1/2 gap-2" aria-label={`${index + 1} / ${SCENES.length}`}>
          {SCENES.map((name, i) => (
            <li key={name} className={`w-4 transition-transform duration-300 ${i === index ? "scale-150" : ""}`}>
              <Heart className={i <= index ? "fill-blush-deep" : "fill-paper"} />
            </li>
          ))}
        </ol>
      )}

      <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-5 pt-16 pb-32">
        <div ref={stage} className="flex w-full flex-col items-center">
          {scene === "envelope" && <EnvelopeScene key="envelope" onReady={markReady} />}
          {scene === "dm" && <DmScene key="dm" onReady={markReady} />}
          {scene === "moments" && <MomentsScene key="moments" onReady={markReady} />}
          {scene === "song" && <SongScene key="song" onReady={markReady} />}
          {scene === "likes" && <LikesScene key="likes" onReady={markReady} />}
          {scene === "question" && (
            <QuestionScene
              key="question"
              onAnswer={(a) => {
                setAnswer(a);
                go(index + 1);
              }}
            />
          )}
          {scene === "answer" && answer && (
            <AnswerScene
              key="answer"
              answer={answer}
              onAgain={() => {
                setAnswer(null);
                go(0);
              }}
            />
          )}
        </div>
      </main>

      {scene === "dm" && <PeekCat fur="sage" side="right" />}
      {scene === "likes" && <PeekCat fur="blush" side="left" />}
      {(scene === "dm" || scene === "moments" || scene === "song" || scene === "likes") && <SecretCat />}

      {ready && nextLabel && (
        <div key={scene} className="bubble-pop fixed inset-x-0 bottom-6 z-30 flex justify-center">
          <SpringButton onClick={() => go(index + 1)}>{nextLabel}</SpringButton>
        </div>
      )}
    </div>
  );
}
