import gsap from "gsap";
import { useRef, useState } from "react";
import { Cat } from "@/components/cats/Cat";
import { story } from "@/story/config";
import { Doodle, Heart, prefersReducedMotion } from "../ui";

export function EnvelopeScene({ onReady }: { onReady: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const [awake, setAwake] = useState(false);

  const open = () => {
    if (opened) return;
    setOpened(true);
    const q = gsap.utils.selector(root);
    const cat = q(".env-cat");
    const tl = gsap.timeline({ onComplete: onReady });
    tl.call(() => setAwake(true))
      .to(q(".env-hint"), { opacity: 0, duration: 0.2 })
      .set(cat, { transformOrigin: "50% 100%" }, 0)
      .to(cat, { scaleX: 1.3, scaleY: 0.7, duration: 0.4, ease: "power2.out" })
      .to(cat, { scaleX: 0.85, scaleY: 1.2, duration: 0.25, ease: "power2.out" })
      .to(cat, { x: -80, duration: 0.6, ease: "power1.inOut" })
      .to(cat, { y: -50, duration: 0.25, ease: "power2.out" }, "<")
      .to(cat, { y: 235, duration: 0.35, ease: "power2.in" }, ">")
      .to(cat, { scaleX: 0.95, scaleY: 0.5, duration: 0.1 })
      .to(cat, { scaleX: 0.75, scaleY: 0.75, duration: 0.7, ease: "elastic.out(1, 0.4)" })
      .to(q(".env-flap"), { rotateX: 180, duration: 0.7, ease: "back.out(1.4)" }, "-=0.6")
      .set(q(".env-flap"), { zIndex: 0 })
      .to(q(".env-letter"), { y: -130, duration: 0.6, ease: "back.out(1.5)" })
      .set(q(".env-letter"), { zIndex: 6 })
      .to(q(".env-part"), { y: 70, opacity: 0, duration: 0.4, ease: "power2.in" })
      .to(q(".env-letter"), { y: -40, scale: 1.25, duration: 0.9, ease: "elastic.out(1, 0.55)" }, "<0.1")
      .fromTo(
        q(".env-line"),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, stagger: 0.3, duration: 0.5, ease: "back.out(2)" },
        "-=0.5",
      );
    if (prefersReducedMotion()) tl.progress(1);
  };

  return (
    <div ref={root} className="flex flex-col items-center">
      <div className="relative h-[430px] w-[300px]">
        <Doodle kind="star" className="top-2 left-2 w-8" />
        <Doodle kind="spiral" className="top-16 right-0 w-9" />
        <div className="env-cat absolute top-[30px] left-[80px] z-20 w-[140px]">
          {!awake && <span className="zzz absolute -top-4 right-0 font-hand text-2xl font-bold text-cocoa-soft">z z</span>}
          <Cat patch="cocoa" asleep={!awake} {...(opened ? {} : { onTap: open })} className="block w-full" />
        </div>
        <div className="absolute top-[160px] left-[20px] h-[170px] w-[260px] [perspective:800px]">
          <div className="env-part absolute inset-0 z-[1] rounded-md border-[3px] border-cocoa bg-blush-deep" />
          <div className="env-letter torn-edge absolute top-[12px] left-[25px] z-[2] flex h-[140px] w-[210px] flex-col justify-center bg-paper px-5 text-cocoa">
            {story.envelope.letter.map((line, i) => (
              <p key={line} className={`env-line font-hand font-bold opacity-0 ${i === 0 ? "text-3xl" : "text-2xl"}`}>
                {line}
              </p>
            ))}
          </div>
          <svg viewBox="0 0 260 170" className="env-part absolute inset-0 z-[3] h-full w-full overflow-visible" aria-hidden="true">
            <path d="M0 0 L130 94 L260 0 L260 170 L0 170Z" className="fill-blush stroke-cocoa" strokeWidth={3} strokeLinejoin="round" />
          </svg>
          <div className="env-flap env-part absolute top-0 left-0 z-[4] h-[100px] w-full origin-top">
            <svg viewBox="0 0 260 100" className="h-full w-full overflow-visible" aria-hidden="true">
              <path d="M0 0 L260 0 L130 98 Z" className="fill-blush stroke-cocoa" strokeWidth={3} strokeLinejoin="round" />
            </svg>
            <Heart className="absolute top-[58px] left-1/2 w-7 -translate-x-1/2 fill-paper" />
          </div>
          {!opened && (
            <button type="button" onClick={open} aria-label={story.envelope.hint} className="absolute inset-0 z-[7] cursor-pointer rounded-md" />
          )}
        </div>
      </div>
      <p className="env-hint -mt-16 font-hand text-3xl font-bold text-cocoa">{story.envelope.hint}</p>
    </div>
  );
}
