import gsap from "gsap";
import { useEffect, useId, useRef, useState } from "react";
import { Heart, prefersReducedMotion } from "@/components/story/ui";
import { cn } from "@/lib/utils";
import { story } from "@/story/config";

const FUR = {
  cream: { fill: "fill-cream", stroke: "stroke-cream" },
  paper: { fill: "fill-paper", stroke: "stroke-paper" },
  blush: { fill: "fill-blush", stroke: "stroke-blush" },
  sage: { fill: "fill-sage", stroke: "stroke-sage" },
  cocoa: { fill: "fill-cocoa-soft", stroke: "stroke-cocoa-soft" },
} as const;
export type Fur = keyof typeof FUR;

type Reaction = { kind: "purr" | "meow" | "heart"; id: number };
const REACTIONS = ["meow", "purr", "heart"] as const;

const TAIL = "M148 170 C194 174 198 124 172 112";
const EAR_L = "M57 66 L60 20 L96 46 Z";
const EAR_R = "M143 66 L140 20 L104 46 Z";

export type CatProps = {
  fur?: Fur;
  patch?: Fur | undefined;
  asleep?: boolean;
  nervous?: boolean;
  happy?: boolean;
  crying?: boolean;
  headphones?: boolean;
  flower?: boolean;
  knead?: boolean;
  className?: string;
  /** Replaces the usual purr / meow / heart reaction. */
  onTap?: () => void;
};

export function Cat({
  fur = "cream",
  patch,
  asleep = false,
  nervous = false,
  happy = false,
  crying = false,
  headphones = false,
  flower = false,
  knead = false,
  className,
  onTap,
}: CatProps) {
  const id = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const count = useRef(0);
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const f = FUR[fur];
  const p = patch ? FUR[patch] : null;

  // Eyes follow the finger or the mouse.
  useEffect(() => {
    if (asleep) return;
    const eyes = eyesRef.current;
    const svg = svgRef.current;
    if (!eyes || !svg) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = svg.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height * 0.4);
        const d = Math.hypot(dx, dy) || 1;
        const m = Math.min(1, d / 160) * 5;
        eyes.style.transform = `translate(${(dx / d) * m}px, ${(dy / d) * m}px)`;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
    };
  }, [asleep]);

  useEffect(() => {
    if (!reaction) return;
    const t = window.setTimeout(() => setReaction(null), 1500);
    return () => window.clearTimeout(t);
  }, [reaction]);

  const tap = () => {
    if (onTap) {
      onTap();
      return;
    }
    const kind = REACTIONS[count.current % REACTIONS.length] ?? "meow";
    count.current += 1;
    setReaction({ kind, id: count.current });
    if (svgRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        svgRef.current,
        { scaleX: 1.180, scaleY: 0.820, transformOrigin: "50% 100%" },
        { scaleX: 1, scaleY: 1, duration: 0.700, ease: "elastic.out(1, 0.35)" },
      );
    }
  };

  return (
    <span className={cn("relative inline-block select-none", className)}>
      <button
        type="button"
        onClick={tap}
        aria-label={story.cats.label}
        className="block w-full cursor-pointer rounded-3xl outline-hidden focus-visible:ring-4 focus-visible:ring-sage-deep"
      >
        <svg
          ref={svgRef}
          viewBox="-12 0 224 214"
          className={cn("sticker-shadow block h-auto w-full overflow-visible", reaction?.kind === "purr" && "cat-purr", knead && "cat-knead")}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={`${id}-head`}>
              <ellipse cx={100} cy={86} rx={50} ry={42} />
            </clipPath>
            <clipPath id={`${id}-body`}>
              <ellipse cx={100} cy={152} rx={52} ry={42} />
            </clipPath>
          </defs>

          {/* white sticker border */}
          <g className="fill-sticker stroke-sticker" strokeWidth={15}>
            <path d={TAIL} fill="none" strokeWidth={34} />
            <ellipse cx={100} cy={152} rx={52} ry={42} />
            <ellipse cx={100} cy={86} rx={50} ry={42} />
            <path d={EAR_L} />
            <path d={EAR_R} />
            <ellipse cx={82} cy={190} rx={15} ry={10} />
            <ellipse cx={118} cy={190} rx={15} ry={10} />
            {headphones && <path d="M48 80 C48 14 152 14 152 80" fill="none" strokeWidth={26} />}
            {flower && <circle cx={150} cy={116} r={22} />}
          </g>

          <g className="cat-tail">
            <path d={TAIL} fill="none" className="stroke-cocoa" strokeWidth={21} />
            <path d={TAIL} fill="none" className={(p ?? f).stroke} strokeWidth={11} />
          </g>

          <ellipse cx={100} cy={152} rx={52} ry={42} className={f.fill} />
          {p && <circle cx={140} cy={170} r={30} className={p.fill} clipPath={`url(#${id}-body)`} />}
          <ellipse cx={100} cy={152} rx={52} ry={42} fill="none" className="stroke-cocoa" strokeWidth={5} />

          <ellipse cx={82} cy={190} rx={15} ry={10} className={cn("cat-paw-l stroke-cocoa", f.fill)} strokeWidth={5} />
          <ellipse cx={118} cy={190} rx={15} ry={10} className={cn("cat-paw-r stroke-cocoa", f.fill)} strokeWidth={5} />

          <g className="cat-head">
            <g className="cat-ear-l">
              <g className="cat-ear-twitch">
                <path d={EAR_L} className={cn("stroke-cocoa", (p ?? f).fill)} strokeWidth={5} />
                <path d="M66 54 L68 36 L82 48 Z" className="fill-blush-deep" opacity={0.700} />
              </g>
            </g>
            <g className="cat-ear-r">
              <path d={EAR_R} className={cn("stroke-cocoa", f.fill)} strokeWidth={5} />
              <path d="M134 54 L132 36 L118 48 Z" className="fill-blush-deep" opacity={0.700} />
            </g>
            <ellipse cx={100} cy={86} rx={50} ry={42} className={f.fill} />
            {p && <circle cx={62} cy={62} r={34} className={p.fill} clipPath={`url(#${id}-head)`} />}
            <ellipse cx={100} cy={86} rx={50} ry={42} fill="none" className="stroke-cocoa" strokeWidth={5} />

            <circle cx={68} cy={102} r={8} className="fill-blush-deep" opacity={happy ? 0.75 : 0.45} />
            <circle cx={132} cy={102} r={8} className="fill-blush-deep" opacity={happy ? 0.75 : 0.45} />

            {asleep ? (
              <g fill="none" className="stroke-cocoa" strokeWidth={4}>
                <path d="M71 88 Q80 96 89 88" />
                <path d="M111 88 Q120 96 129 88" />
              </g>
            ) : happy ? (
              <g fill="none" className="stroke-cocoa" strokeWidth={4.5}>
                <path d="M70 89 Q80 77 90 89" />
                <path d="M110 89 Q120 77 130 89" />
              </g>
            ) : crying ? (
              <g>
                <g ref={eyesRef} className="cat-eyes">
                  <ellipse cx={80} cy={86} rx={8.5} ry={10} className="fill-cocoa" />
                  <ellipse cx={120} cy={86} rx={8.5} ry={10} className="fill-cocoa" />
                  <circle cx={83} cy={82} r={3.2} className="fill-sticker" />
                  <circle cx={123} cy={82} r={3.2} className="fill-sticker" />
                  <circle cx={77} cy={90} r={1.6} className="fill-sticker" />
                  <circle cx={117} cy={90} r={1.6} className="fill-sticker" />
                </g>
                <path d="M68 74 Q78 69 88 73" fill="none" className="stroke-cocoa" strokeWidth={3.5} />
                <path d="M132 74 Q122 69 112 73" fill="none" className="stroke-cocoa" strokeWidth={3.5} />
                <path d="M71 93 Q80 98 89 93 Q80 100 71 93 Z" className="fill-sage stroke-cocoa" strokeWidth={1.8} />
                <path d="M111 93 Q120 98 129 93 Q120 100 111 93 Z" className="fill-sage stroke-cocoa" strokeWidth={1.8} />
                <path d="M76 98 q-5 9 0 13 q5 -4 0 -13 z" className="cat-tear fill-sage stroke-cocoa" strokeWidth={1.8} />
                <path d="M124 98 q-5 9 0 13 q5 -4 0 -13 z" className="cat-tear cat-tear-delay fill-sage stroke-cocoa" strokeWidth={1.8} />
              </g>
            ) : (
              <g ref={eyesRef} className="cat-eyes">
                <g className="cat-blink">
                  <ellipse cx={80} cy={86} rx={7} ry={9} className="fill-cocoa" />
                  <ellipse cx={120} cy={86} rx={7} ry={9} className="fill-cocoa" />
                  <circle cx={82.500} cy={82.500} r={2.600} className="fill-sticker" />
                  <circle cx={122.500} cy={82.500} r={2.600} className="fill-sticker" />
                </g>
              </g>
            )}
            {nervous && (
              <g fill="none" className="stroke-cocoa" strokeWidth={3.500}>
                <path d="M69 72 L88 66" />
                <path d="M131 72 L112 66" />
                <path d="M158 50 q-6 10 0 14 q6 -4 0 -14z" className="fill-paper" strokeWidth={2.500} />
              </g>
            )}

            <path d="M95 97 L105 97 L100 103 Z" className="fill-blush-deep stroke-cocoa" strokeWidth={2.500} />
            {happy && <path d="M94 107 Q100 119 106 107 Z" className="fill-blush-deep stroke-cocoa" strokeWidth={2.2} />}
            <path
              d={
                nervous
                  ? "M90 110 q5 -4 10 0 q5 4 10 0"
                  : crying
                    ? "M88 112 Q94 105 100 109 Q106 105 112 112"
                    : "M100 103 Q94 112 87 106 M100 103 Q106 112 113 106"
              }
              fill="none"
              className="stroke-cocoa"
              strokeWidth={3}
            />
            <g className="stroke-cocoa" strokeWidth={2} opacity={0.600}>
              <path d="M58 94 L34 90 M58 100 L36 104" />
              <path d="M142 94 L166 90 M142 100 L164 104" />
            </g>

            {headphones && (
              <g>
                <path d="M48 80 C48 14 152 14 152 80" fill="none" className="stroke-cocoa" strokeWidth={14} />
                <path d="M48 80 C48 14 152 14 152 80" fill="none" className="stroke-sage-deep" strokeWidth={7} />
                <rect x={36} y={66} width={22} height={36} rx={10} className="fill-sage-deep stroke-cocoa" strokeWidth={4.500} />
                <rect x={142} y={66} width={22} height={36} rx={10} className="fill-sage-deep stroke-cocoa" strokeWidth={4.500} />
              </g>
            )}
          </g>

          {flower && (
            <g className="cat-flower">
              <path d="M120 188 Q140 160 150 120" fill="none" className="stroke-sage-deep" strokeWidth={5} />
              <path d="M134 158 q14 -2 16 -14 q-14 0 -16 14z" className="fill-sage stroke-cocoa" strokeWidth={2.500} />
              {[0, 72, 144, 216, 288].map((a) => (
                <circle
                  key={a}
                  cx={150 + Math.cos((a * Math.PI) / 180) * 10}
                  cy={116 + Math.sin((a * Math.PI) / 180) * 10}
                  r={8}
                  className="fill-blush-deep stroke-cocoa"
                  strokeWidth={2.500}
                />
              ))}
              <circle cx={150} cy={116} r={6} className="fill-cream stroke-cocoa" strokeWidth={2.500} />
            </g>
          )}
        </svg>
      </button>

      {reaction && reaction.kind !== "heart" && (
        <span
          key={reaction.id}
          role="status"
          className="bubble-pop paper-card pointer-events-none absolute -top-3 left-[62%] z-30 px-3 py-0.5 font-hand text-xl font-bold whitespace-nowrap text-cocoa"
        >
          {reaction.kind === "meow" ? story.cats.meow : story.cats.purr}
        </span>
      )}
      {reaction?.kind === "heart" && (
        <span key={reaction.id} className="heart-drop pointer-events-none absolute top-1/3 left-1/2 z-30 block w-7">
          <Heart className="fill-blush-deep" />
        </span>
      )}
    </span>
  );
}
