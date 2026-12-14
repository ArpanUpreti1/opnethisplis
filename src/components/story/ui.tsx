import { animate } from "motion";
import { useRef, useState, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 21s-7.500-4.600-10-9.300C.300 8.200 2.200 4 6 4c2.200 0 3.600 1.200 6 3.600C14.400 5.200 15.800 4 18 4c3.800 0 5.700 4.200 4 7.700C19.500 16.400 12 21 12 21z"
        className="stroke-cocoa"
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SpringButton({ className, children, ...props }: ComponentProps<"button">) {
  const ref = useRef<HTMLButtonElement>(null);
  const down = () => {
    if (ref.current) animate(ref.current, { scale: 0.92 }, { duration: 0.1 });
  };
  const up = () => {
    if (ref.current)
      animate(ref.current, { scale: 1 }, { type: "spring", stiffness: 520, damping: 11 });
  };
  return (
    <button
      ref={ref}
      type="button"
      onPointerDown={down}
      onPointerUp={up}
      onPointerLeave={up}
      className={cn(
        "min-h-14 rounded-full border-[3px] border-cocoa bg-blush px-7 font-hand text-2xl font-bold text-cocoa shadow-[3px_4px_0_var(--cocoa)] outline-hidden focus-visible:ring-4 focus-visible:ring-sage-deep",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Tape({ className, blush }: { className?: string; blush?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn("absolute h-6 w-20", blush ? "washi-blush" : "washi", className)}
    />
  );
}

const DOODLES = {
  star: "M12 2l2.600 6.400L21 9l-5 4.300L17.500 20 12 16.400 6.500 20 8 13.300 3 9l6.400-.600z",
  spiral:
    "M12 12c0-1.500 2-1.500 2 0 0 3-5 3-5 0 0-4.500 8-4.500 8 0 0 6-11 6-11 0 0-7.500 14-7.500 14 0",
  squiggle: "M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0",
  loop: "M3 16c4-12 9-12 9-4s5 8 9-4",
} as const;

export function Doodle({ kind, className }: { kind: keyof typeof DOODLES; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("pointer-events-none absolute opacity-35", className)}
    >
      <path
        d={DOODLES[kind]}
        fill="none"
        className="stroke-cocoa"
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="5 1.500"
      />
    </svg>
  );
}

export function SceneTitle({ children, className }: { children: string; className?: string }) {
  return (
    <h1
      className={cn("text-center font-hand text-5xl leading-tight font-bold text-cocoa", className)}
    >
      {children}
    </h1>
  );
}

/** Taped Polaroid-style photo card that wiggles and pops a heart when tapped. */
export function PhotoPolaroid({
  src,
  alt,
  caption,
  className,
  imageClassName,
  blush,
}: {
  src: string;
  alt: string;
  caption: string;
  className?: string;
  imageClassName?: string;
  blush?: boolean;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [heartId, setHeartId] = useState(0);

  const tap = () => {
    setHeartId((id) => id + 1);
    if (!cardRef.current || prefersReducedMotion()) return;
    animate(
      cardRef.current,
      { scale: [0.95, 1.04, 1] },
      { type: "spring", stiffness: 420, damping: 12 },
    );
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={tap}
      className={cn(
        "paper-card relative block cursor-pointer p-2.5 pb-3 text-left outline-hidden focus-visible:ring-4 focus-visible:ring-sage-deep",
        className,
      )}
    >
      <Tape {...(blush ? { blush: true } : {})} className="-top-3 left-1/2 z-10 -ml-10 -rotate-2" />
      <div
        className={cn("overflow-hidden rounded-lg border border-cocoa/15 bg-cream", imageClassName)}
      >
        <img src={src} alt={alt} loading="lazy" className="block h-full w-full object-cover" />
      </div>
      <p className="mt-2 text-center font-hand text-2xl leading-tight font-bold text-cocoa">
        {caption}
      </p>
      {heartId > 0 && (
        <span
          key={heartId}
          className="heart-drop pointer-events-none absolute top-1/3 left-1/2 z-20 block w-7"
          aria-hidden="true"
        >
          <Heart className="fill-blush-deep" />
        </span>
      )}
    </button>
  );
}
