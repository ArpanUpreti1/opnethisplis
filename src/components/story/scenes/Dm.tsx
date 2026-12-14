import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Cat } from "@/components/cats/Cat";
import { story } from "@/story/config";
import { Doodle, prefersReducedMotion, SceneTitle } from "../ui";

export function DmScene({ onReady }: { onReady: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const done = useRef(onReady);
  done.current = onReady;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.6, onComplete: () => done.current() });
      tl.set(".dm-bubble", { scale: 0 })
        .set(".dm-cat", { transformOrigin: "50% 100%" })
        .fromTo(
          ".dm-plane",
          { x: -240, y: 80, rotation: -20, opacity: 1 },
          {
            keyframes: [
              { x: -70, y: -20, rotation: -35, duration: 0.5 },
              { x: 50, y: -70, rotation: -90, duration: 0.3 },
              { x: -10, y: -120, rotation: -180, duration: 0.3 },
              { x: -70, y: -60, rotation: -270, duration: 0.3 },
              { x: 0, y: 0, rotation: -360, duration: 0.5 },
            ],
            ease: "none",
          },
        )
        .to(".dm-plane", { scale: 0, duration: 0.2 })
        .to(".dm-bubble", { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.45)" }, "<")
        .to(".dm-cat", { scaleY: 0.75, scaleX: 1.15, duration: 0.3 })
        .to(".dm-cat", { rotation: 5, duration: 0.08, yoyo: true, repeat: 5 })
        .to(".dm-cat", { y: -80, scaleY: 1.2, scaleX: 0.88, rotation: -8, duration: 0.25, ease: "power2.out" })
        .to(".dm-bubble", { rotation: 14, x: 16, duration: 0.12 }, ">-0.05")
        .to(".dm-bubble", { rotation: 0, x: 0, duration: 1.1, ease: "elastic.out(1.2, 0.25)" })
        .to(".dm-cat", { y: 0, scaleY: 0.8, scaleX: 1.15, rotation: 0, duration: 0.22, ease: "power2.in" }, "<")
        .to(".dm-cat", { scaleY: 1, scaleX: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" })
        .fromTo(".dm-title", { opacity: 0, y: 16, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(2)" }, "-=0.4");
      if (prefersReducedMotion()) tl.progress(1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="flex w-full flex-col items-center">
      <div className="dm-title opacity-0">
        <SceneTitle>{story.dm.title}</SceneTitle>
      </div>
      <div className="relative mt-4 h-[380px] w-[300px]">
        <Doodle kind="loop" className="top-4 left-0 w-10" />
        <Doodle kind="star" className="right-2 bottom-24 w-7" />
        <div className="absolute top-10 left-1/2 -ml-[85px] w-[170px]">
          <div className="dm-bubble paper-card relative px-5 py-4">
            <svg viewBox="0 0 120 40" className="w-full" aria-hidden="true">
              <path d="M4 10 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" className="stroke-cocoa-soft" strokeWidth={3} strokeLinecap="round" />
              <path d="M4 28 q8 -8 16 0 t16 0 t16 0 t16 0" fill="none" className="stroke-cocoa-soft" strokeWidth={3} strokeLinecap="round" />
            </svg>
            <p className="mt-1 text-center font-hand text-2xl font-bold text-cocoa">{story.dm.bubbleLabel}</p>
            <span className="absolute -bottom-[11px] left-8 h-5 w-5 rotate-45 border-r-[2.5px] border-b-[2.5px] border-cocoa bg-paper" />
          </div>
        </div>
        <svg viewBox="0 0 64 64" className="dm-plane sticker-shadow absolute top-20 left-1/2 -ml-8 w-16 opacity-0" aria-hidden="true">
          <path d="M4 30 L60 6 L42 58 L30 38 Z" className="fill-paper stroke-cocoa" strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M60 6 L30 38 L28 54 L36 44" fill="none" className="stroke-cocoa" strokeWidth={3} strokeLinejoin="round" />
        </svg>
        <div className="dm-cat absolute bottom-0 left-1/2 -ml-[75px] w-[150px]">
          <Cat patch="cocoa" className="block w-full" />
        </div>
      </div>
    </div>
  );
}
