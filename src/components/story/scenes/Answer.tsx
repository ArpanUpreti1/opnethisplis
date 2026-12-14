import confetti from "canvas-confetti";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Cat } from "@/components/cats/Cat";
import { story, type Answer } from "@/story/config";
import { Heart, prefersReducedMotion, SceneTitle, Tape } from "../ui";

const HEART_PATH =
  "M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z";

function YesScene({ onAgain }: { onAgain: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pal = story.palette;
    const colors = [pal.blush, pal.blushDeep, pal.sage, pal.sageDeep, pal.paper];
    const heart = confetti.shapeFromPath({ path: HEART_PATH });
    const burst = (x: number, angle: number) =>
      void confetti({
        particleCount: 55,
        spread: 70,
        angle,
        startVelocity: 42,
        origin: { x, y: 0.75 },
        colors,
        shapes: ["square", "square", heart],
        scalar: 1.2,
        ticks: 220,
        disableForReducedMotion: true,
      });
    const timers = [
      window.setTimeout(() => burst(0.5, 90), 200),
      window.setTimeout(() => burst(0.1, 60), 700),
      window.setTimeout(() => burst(0.9, 120), 1100),
    ];
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      gsap.from(".yes-note", {
        scale: 0,
        rotation: -12,
        duration: 0.9,
        ease: "elastic.out(1, 0.5)",
        delay: 0.5,
      });
      gsap.set(".yes-cat", { transformOrigin: "50% 100%" });
      gsap.to(".yes-cat", {
        rotation: 9,
        duration: 0.4,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.13,
        startAt: { rotation: -9 },
      });
      gsap.to(".yes-hop", {
        y: -18,
        duration: 0.2,
        ease: "power2.out",
        yoyo: true,
        repeat: -1,
        repeatDelay: 0.4,
        stagger: 0.2,
      });
    }, root);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      confetti.reset();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={root} className="relative flex w-full flex-col items-center">
      <SceneTitle>{story.yes.title}</SceneTitle>
      <div className="pointer-events-none absolute inset-x-0 top-24 h-64" aria-hidden="true">
        {[8, 24, 42, 60, 76, 90].map((left, i) => (
          <span
            key={left}
            className="float-heart absolute bottom-0 block w-6"
            style={{ left: `${left}%`, animationDelay: `${i * 0.7}s` }}
          >
            <Heart className={i % 2 ? "fill-blush" : "fill-blush-deep"} />
          </span>
        ))}
      </div>
      <div className="yes-note paper-card relative mt-8 w-full max-w-[310px] rotate-1 px-6 pt-8 pb-5">
        <Tape blush className="-top-3 left-1/2 -ml-10 -rotate-2" />
        <p className="font-hand text-4xl leading-snug font-bold break-words text-cocoa">
          {story.yes.note}
        </p>
        <p className="mt-3 text-right font-hand text-3xl font-bold text-cocoa-soft">
          {story.yes.sign}
        </p>
      </div>
      <div className="mt-8 flex items-end justify-center gap-1">
        {(
          [
            { fur: "paper", patch: "blush" },
            { fur: "cream", patch: "cocoa" },
            { fur: "sage", patch: undefined },
          ] as const
        ).map((c, i) => (
          <div key={c.fur} className="yes-hop">
            <div className={`yes-cat ${i === 1 ? "w-[150px]" : "w-[92px]"}`}>
              <Cat fur={c.fur} patch={c.patch} happy className="block w-full" />
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onAgain}
        className="mt-8 min-h-12 cursor-pointer rounded-full px-5 font-hand text-2xl font-bold text-cocoa-soft underline decoration-wavy underline-offset-4 outline-hidden focus-visible:ring-4 focus-visible:ring-sage-deep"
      >
        {story.yes.again}
      </button>
    </div>
  );
}

function NotYetScene() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      gsap.from(".cry-cat", { scale: 0.75, y: 18, duration: 0.7, ease: "back.out(1.6)" });
      gsap.to(".cry-cat", {
        y: 3,
        duration: 0.35,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        repeatDelay: 1.4,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="flex w-full flex-col items-center pt-4">
      <div className="cry-cat w-[250px]">
        <Cat patch="cocoa" crying className="block w-full" />
      </div>
      <SceneTitle className="mt-6">{story.notYet.title}</SceneTitle>
      <p className="mt-4 text-center text-xl text-cocoa">{story.notYet.body}</p>
      <p className="mt-4 font-hand text-3xl font-bold text-cocoa-soft">{story.notYet.sign}</p>
    </div>
  );
}

export function AnswerScene({ answer, onAgain }: { answer: Answer; onAgain: () => void }) {
  return answer === "yes" ? <YesScene onAgain={onAgain} /> : <NotYetScene />;
}
