import gsap from "gsap";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Cat } from "@/components/cats/Cat";
import { story } from "@/story/config";
import { prefersReducedMotion, SceneTitle, Tape } from "../ui";

type CardProps = { onDone: () => void };

/** Runs a card's timeline once, scoped to the card, and reports when it settles. */
function useCardTimeline(
  build: (tl: gsap.core.Timeline) => void,
  onDone: () => void,
  scroll: boolean,
) {
  const ref = useRef<HTMLDivElement>(null);
  const done = useRef(onDone);
  done.current = onDone;
  const builder = useRef(build);
  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (scroll)
      ref.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => done.current() });
      tl.from(ref.current, {
        scale: 0.6,
        rotation: -6,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.8)",
      });
      builder.current(tl);
      if (reduced) tl.progress(1);
    }, ref);
    return () => ctx.revert();
  }, [scroll]);
  return ref;
}

function Card({
  title,
  tilt,
  blush,
  children,
  innerRef,
}: {
  title: string;
  tilt: string;
  blush?: boolean;
  children: ReactNode;
  innerRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={innerRef}
      className={`paper-card relative w-full max-w-[320px] px-4 pt-6 pb-3 ${tilt}`}
    >
      <Tape {...(blush ? { blush: true } : {})} className="-top-3 left-1/2 -ml-10 -rotate-3" />
      <div className="relative h-40 overflow-hidden rounded-lg bg-cream">{children}</div>
      <h2 className="mt-2 text-center font-hand text-3xl font-bold text-cocoa">{title}</h2>
    </div>
  );
}

function HelloCard({ onDone }: CardProps) {
  const ref = useCardTimeline(
    (tl) => {
      tl.set(".hello-bubble", { scale: 0 })
        .set(".hello-cat", { transformOrigin: "50% 100%" })
        .to(".hello-typing", { scale: 0, duration: 0.15 }, "+=1.6")
        .to(".hello-bubble", { scale: 1, duration: 0.7, ease: "elastic.out(1.2, 0.4)" })
        .to(".hello-cat", { scaleY: 0.8, scaleX: 1.12, duration: 0.15 }, "-=0.4")
        .to(".hello-cat", {
          y: -36,
          scaleY: 1.15,
          scaleX: 0.9,
          duration: 0.22,
          ease: "power2.out",
          yoyo: true,
          repeat: 3,
        })
        .to(".hello-cat", { scaleY: 0.85, scaleX: 1.1, duration: 0.08 })
        .to(".hello-cat", { scaleY: 1, scaleX: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    },
    onDone,
    false,
  );
  return (
    <Card innerRef={ref} title={story.moments.hello.title} tilt="-rotate-1">
      <div className="absolute top-5 left-5">
        <div
          className="hello-typing paper-card flex origin-bottom-left items-center gap-1.5 px-4 py-3"
          aria-hidden="true"
        >
          <span className="typing-dot" />
          <span className="typing-dot [animation-delay:0.15s]" />
          <span className="typing-dot [animation-delay:0.3s]" />
        </div>
        <div className="hello-bubble paper-card absolute top-0 left-0 origin-bottom-left bg-blush px-5 py-1.5 font-hand text-3xl font-bold text-cocoa">
          {story.moments.hello.bubble}
        </div>
      </div>
      <div className="hello-cat absolute right-5 bottom-1 w-[96px]">
        <Cat patch="cocoa" className="block w-full" />
      </div>
    </Card>
  );
}

function MeetingCard({ onDone }: CardProps) {
  const ref = useCardTimeline(
    (tl) => {
      tl.set(".meet-a, .meet-b", { transformOrigin: "50% 100%" })
        .fromTo(".meet-a", { x: -190 }, { x: 0, duration: 1.8, ease: "none" })
        .fromTo(".meet-b", { x: 190 }, { x: 0, duration: 1.8, ease: "none" }, "<")
        .to(
          ".meet-hop",
          { y: -10, duration: 0.15, ease: "power1.out", yoyo: true, repeat: 11 },
          "<",
        )
        .to(".meet-a, .meet-b", { scaleY: 0.82, scaleX: 1.12, duration: 0.12 })
        .to(".meet-a, .meet-b", {
          scaleY: 1,
          scaleX: 1,
          duration: 0.7,
          ease: "elastic.out(1, 0.4)",
        })
        .to(".meet-a", { rotation: 5, duration: 0.5, ease: "back.out(2)" }, "-=0.4")
        .to(".meet-b", { rotation: -5, duration: 0.5, ease: "back.out(2)" }, "<");
    },
    onDone,
    true,
  );
  return (
    <Card innerRef={ref} title={story.moments.meeting.title} tilt="rotate-1" blush>
      <div className="meet-a absolute bottom-1 left-1/2 -ml-[92px] w-[96px]">
        <div className="meet-hop">
          <Cat patch="cocoa" className="block w-full" />
        </div>
      </div>
      <div className="meet-b absolute bottom-1 left-1/2 -ml-[4px] w-[96px]">
        <div className="meet-hop">
          <Cat fur="paper" patch="blush" className="block w-full" />
        </div>
      </div>
    </Card>
  );
}

function VoiceCard({ onDone }: CardProps) {
  const ref = useCardTimeline(
    (tl) => {
      tl.set(".cat-ear-l", { rotation: -24, scaleY: 0.7, transformOrigin: "60% 100%" })
        .set(".cat-ear-r", { rotation: 24, scaleY: 0.7, transformOrigin: "40% 100%" })
        .set(".voice-ring", { scale: 0.5, opacity: 0 })
        .fromTo(
          ".voice-note",
          { scale: 0 },
          { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" },
        )
        .to(".voice-ring", {
          scale: 2.4,
          opacity: 0,
          duration: 1.4,
          ease: "power1.out",
          stagger: { each: 0.35, repeat: 1 },
          startAt: { opacity: 0.8 },
        })
        .to(
          ".cat-ear-l, .cat-ear-r",
          { rotation: 0, scaleY: 1.2, duration: 0.25, ease: "power2.out" },
          "<0.3",
        )
        .to(".cat-ear-l, .cat-ear-r", { scaleY: 1, duration: 0.7, ease: "elastic.out(1.4, 0.3)" })
        .to(".voice-cat", { y: -8, duration: 0.2, yoyo: true, repeat: 1 }, "<");
    },
    onDone,
    true,
  );
  return (
    <Card innerRef={ref} title={story.moments.voice.title} tilt="-rotate-1">
      <div className="absolute top-8 left-6 h-14 w-[120px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="voice-ring absolute inset-0 rounded-full border-[3px] border-sage-deep"
            aria-hidden="true"
          />
        ))}
        <div
          className="voice-note paper-card absolute inset-0 flex items-center gap-2 bg-sage px-3"
          aria-hidden="true"
        >
          <svg viewBox="0 0 12 14" className="w-3 shrink-0">
            <path d="M1 1 L11 7 L1 13 Z" className="fill-cocoa" />
          </svg>
          <span className="flex h-8 flex-1 items-center justify-between">
            {[0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.8, 0.5].map((h, i) => (
              <span
                key={i}
                className="voice-bar"
                style={{ height: `${h * 100}%`, animationDelay: `${i * 0.09}s` }}
              />
            ))}
          </span>
        </div>
      </div>
      <div className="voice-cat absolute right-5 bottom-1 w-[96px]">
        <Cat patch="cocoa" className="block w-full" />
      </div>
    </Card>
  );
}

const PAW_SPOTS = [
  "-translate-x-5 -rotate-12",
  "translate-x-5 rotate-12",
  "-translate-x-5 -rotate-12",
  "translate-x-5 rotate-12",
];

function PawTrail({ onFollow, followed }: { onFollow: () => void; followed: boolean }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".paw", {
        scale: 2.2,
        opacity: 0,
        duration: 0.3,
        ease: "back.out(3)",
        stagger: 0.22,
      }).from(".paw-label", { opacity: 0, y: -6, duration: 0.3 });
      if (prefersReducedMotion()) tl.progress(1);
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      onClick={onFollow}
      disabled={followed}
      className="flex min-h-14 cursor-pointer flex-col items-center gap-1 rounded-2xl px-8 py-2 outline-hidden focus-visible:ring-4 focus-visible:ring-sage-deep"
    >
      {PAW_SPOTS.map((spot, i) => (
        <span key={i} className={`block ${spot}`}>
          <svg viewBox="0 0 32 32" className="paw w-7" aria-hidden="true">
            <ellipse cx={16} cy={21} rx={8} ry={6.5} className="fill-cocoa-soft" />
            <circle cx={6.5} cy={13} r={3.2} className="fill-cocoa-soft" />
            <circle cx={12.5} cy={8} r={3.4} className="fill-cocoa-soft" />
            <circle cx={19.5} cy={8} r={3.4} className="fill-cocoa-soft" />
            <circle cx={25.5} cy={13} r={3.2} className="fill-cocoa-soft" />
          </svg>
        </span>
      ))}
      <span
        className={`paw-label font-hand text-2xl font-bold text-cocoa underline decoration-blush-deep decoration-wavy underline-offset-4 ${followed ? "invisible" : ""}`}
      >
        {story.moments.trail}
      </span>
    </button>
  );
}

export function MomentsScene({ onReady }: { onReady: () => void }) {
  const [shown, setShown] = useState(1);
  const [settled, setSettled] = useState(0);
  const settle = (n: number) => () => {
    setSettled((s) => Math.max(s, n));
    if (n === 3) onReady();
  };
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <SceneTitle className="mb-3">{story.moments.title}</SceneTitle>
      <HelloCard onDone={settle(1)} />
      {settled >= 1 && <PawTrail followed={shown > 1} onFollow={() => setShown(2)} />}
      {shown >= 2 && <MeetingCard onDone={settle(2)} />}
      {settled >= 2 && <PawTrail followed={shown > 2} onFollow={() => setShown(3)} />}
      {shown >= 3 && <VoiceCard onDone={settle(3)} />}
    </div>
  );
}
