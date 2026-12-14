import { animate } from "motion";
import { useRef, useState } from "react";
import { story } from "@/story/config";
import { Doodle, Heart, PhotoPolaroid, prefersReducedMotion, SceneTitle, Tape } from "../ui";

function FlipCard({
  text,
  tilt,
  blush,
  onFlip,
}: {
  text: string;
  tilt: string;
  blush?: boolean;
  onFlip: () => void;
}) {
  const inner = useRef<HTMLSpanElement>(null);
  const [flipped, setFlipped] = useState(false);
  const flip = () => {
    if (flipped) return;
    setFlipped(true);
    onFlip();
    if (!inner.current) return;
    animate(
      inner.current,
      { rotateY: 180 },
      prefersReducedMotion() ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 11 },
    );
  };
  return (
    <div className={`relative ${tilt}`}>
      <Tape {...(blush ? { blush: true } : {})} className="-top-3 left-1/2 z-10 -ml-10 rotate-2" />
      <button
        type="button"
        onClick={flip}
        aria-label={flipped ? text : story.likes.hint}
        className="block h-[150px] w-[270px] cursor-pointer rounded-2xl outline-hidden [perspective:900px] focus-visible:ring-4 focus-visible:ring-sage-deep"
      >
        <span ref={inner} className="relative block h-full w-full [transform-style:preserve-3d]">
          <span
            className={`paper-card absolute inset-0 flex items-center justify-center [backface-visibility:hidden] ${blush ? "bg-blush" : "bg-sage"}`}
          >
            <Heart className="w-12 fill-paper" />
          </span>
          <span className="paper-card absolute inset-0 flex items-center justify-center px-4 [transform:rotateY(180deg)] [backface-visibility:hidden]">
            <span className="text-center font-hand text-4xl leading-tight font-bold text-cocoa">
              {text}
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}

export function LikesScene({ onReady }: { onReady: () => void }) {
  const count = useRef(0);
  const [showLittle, setShowLittle] = useState(false);
  const flipped = (index: number) => {
    count.current += 1;
    if (index === 1) setShowLittle(true);
    if (count.current === story.likes.cards.length) window.setTimeout(onReady, 700);
  };
  return (
    <div className="relative flex w-full flex-col items-center">
      <SceneTitle>{story.likes.title}</SceneTitle>
      <p className="mt-1 text-base text-muted-foreground">{story.likes.hint}</p>
      <Doodle kind="squiggle" className="top-28 left-0 w-10" />
      <Doodle kind="star" className="right-0 bottom-2 w-8" />
      <div className="mt-8 flex flex-col items-center gap-9">
        {story.likes.cards.map((text, i) => (
          <FlipCard
            key={text}
            text={text}
            tilt={i === 0 ? "-rotate-2" : "rotate-2"}
            {...(i === 1 ? { blush: true } : {})}
            onFlip={() => flipped(i)}
          />
        ))}
      </div>
      {showLittle && (
        <div className="bubble-pop mt-8">
          <PhotoPolaroid
            src={story.photos.little.src}
            alt={story.photos.little.alt}
            caption={story.photos.little.caption}
            className="w-[230px] rotate-1"
            imageClassName="aspect-[4/3]"
            blush
          />
        </div>
      )}
    </div>
  );
}
