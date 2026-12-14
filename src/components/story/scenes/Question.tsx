import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Cat } from "@/components/cats/Cat";
import { story, type Answer } from "@/story/config";
import { prefersReducedMotion, SpringButton } from "../ui";

export function QuestionScene({ onAnswer }: { onAnswer: (a: Answer) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const words = story.question.text.split(" ");

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.8 });
      tl.set(".q-cat", { x: -200, transformOrigin: "50% 100%" })
        .set(".q-btn", { scale: 0 })
        .to(".q-dim", { opacity: 0.9, duration: 1.4, ease: "power1.inOut" })
        .to(".q-glow", { opacity: 1, duration: 1.2 }, "<0.3");
      // small nervous steps
      for (let i = 1; i <= 8; i++) {
        tl.to(".q-cat", { x: -200 + i * 25, rotation: i % 2 ? 5 : -5, y: -6, duration: 0.14, ease: "power1.out" }, i === 1 ? ">" : ">0.12").to(".q-cat", {
          y: 0,
          duration: 0.1,
          ease: "power1.in",
        });
      }
      tl.to(".q-cat", { rotation: 0, scaleY: 0.85, scaleX: 1.1, duration: 0.15 })
        .to(".q-cat", { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1, 0.35)" })
        .fromTo(".q-word", { opacity: 0, y: 14, rotation: -5 }, { opacity: 1, y: 0, rotation: 0, duration: 0.45, ease: "back.out(2.5)", stagger: 0.2 }, "-=0.3")
        .to(".q-btn", { scale: 1, duration: 0.6, ease: "back.out(2.2)", stagger: 0.12 }, "+=0.3");
      if (prefersReducedMotion()) tl.progress(1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="flex w-full flex-col items-center">
      <div className="q-dim pointer-events-none fixed inset-0 -z-10 bg-cocoa opacity-0" aria-hidden="true" />
      <div className="relative mt-6 flex h-[220px] w-[300px] items-end justify-center overflow-visible">
        <div className="q-glow lamp-glow absolute -inset-10 opacity-0" aria-hidden="true" />
        <div className="q-cat relative w-[170px]">
          <Cat patch="cocoa" nervous flower className="block w-full" />
        </div>
      </div>
      <h1 className="mt-8 max-w-[320px] text-center font-hand text-5xl leading-tight font-bold text-cream">
        {words.map((w, i) => (
          <span key={i} className="q-word inline-block opacity-0">
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </span>
        ))}
      </h1>
      <div className="mt-10 grid w-full max-w-[320px] grid-cols-2 gap-4">
        <SpringButton onClick={() => onAnswer("yes")} className="q-btn min-h-16 w-full bg-blush text-3xl">
          {story.question.yes}
        </SpringButton>
        <SpringButton onClick={() => onAnswer("notYet")} className="q-btn min-h-16 w-full bg-cream text-3xl">
          {story.question.notYet}
        </SpringButton>
      </div>
    </div>
  );
}
