import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { Cat } from "@/components/cats/Cat";
import { story } from "@/story/config";
import { PhotoPolaroid, prefersReducedMotion, SceneTitle, SpringButton } from "../ui";

type PlayState = "idle" | "playing" | "paused";

function Note({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`note absolute w-8 opacity-40 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M9 18V5l10-2v12"
        fill="none"
        className="stroke-cocoa"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={6} cy={18} r={3} className="fill-blush-deep stroke-cocoa" strokeWidth={2} />
      <circle cx={16} cy={15} r={3} className="fill-blush-deep stroke-cocoa" strokeWidth={2} />
    </svg>
  );
}

export function SongScene({ onReady }: { onReady: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const audioCtx = useRef<AudioContext | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const [state, setState] = useState<PlayState>("idle");
  const sourceIndex = useRef(0);
  const readySent = useRef(false);

  // Tonearm drops onto the record while it plays and lifts when it stops.
  useEffect(() => {
    const arm = root.current?.querySelector(".arm");
    if (!arm) return;
    const playing = state === "playing";
    gsap.to(arm, {
      rotation: playing ? 0 : -28,
      svgOrigin: "212 58",
      duration: prefersReducedMotion() ? 0 : playing ? 0.9 : 0.5,
      ease: playing ? "bounce.out" : "back.out(2)",
    });
  }, [state]);

  // The cat's sway and the notes follow the real loudness of her voice.
  useEffect(() => {
    if (state !== "playing") return;
    const el = root.current;
    if (!el) return;
    const cat = el.querySelector<HTMLElement>(".song-cat");
    const notes = Array.from(el.querySelectorAll<SVGElement>(".note"));
    const reduced = prefersReducedMotion();
    const data = new Uint8Array(256);
    let level = 0;
    let raf = 0;
    const frame = (now: number) => {
      const t = now / 1000;
      let raw = 0.35 + Math.sin(t * 2) * 0.2;
      const node = analyser.current;
      if (node) {
        node.getByteTimeDomainData(data);
        let sum = 0;
        for (const v of data) sum += ((v - 128) / 128) ** 2;
        raw = Math.min(1, Math.sqrt(sum / data.length) * 4.5);
      }
      level += (raw - level) * 0.18;
      if (!reduced) {
        if (cat) cat.style.transform = `rotate(${Math.sin(t * 3) * (2 + level * 14)}deg)`;
        notes.forEach((n, i) => {
          const lift = level * 34 + Math.sin(t * 2 + i * 1.7) * 5;
          n.style.transform = `translateY(${-lift}px) rotate(${Math.sin(t * 1.5 + i) * 12}deg) scale(${0.8 + level * 0.9})`;
          n.style.opacity = String(0.35 + level * 0.65);
        });
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  useEffect(
    () => () => {
      audio.current?.pause();
      void audioCtx.current?.close();
    },
    [],
  );

  const markReady = () => {
    if (readySent.current) return;
    readySent.current = true;
    onReady();
  };

  const attachAnalyser = async (a: HTMLAudioElement) => {
    if (audioCtx.current) {
      await audioCtx.current.resume().catch(() => {});
      return;
    }
    try {
      const ctx = new AudioContext();
      if (ctx.state === "suspended") await ctx.resume();
      // Only route audio through Web Audio if the context is actually running;
      // otherwise leave native <audio> output untouched so playback never goes silent.
      if (ctx.state !== "running") {
        void ctx.close();
        return;
      }
      const source = ctx.createMediaElementSource(a);
      const node = ctx.createAnalyser();
      node.fftSize = 256;
      source.connect(node);
      node.connect(ctx.destination);
      audioCtx.current = ctx;
      analyser.current = node;
    } catch {
      // No analyser: the song still plays, with a gentle fixed sway.
    }
  };

  const playSource = (a: HTMLAudioElement, idx: number, fromStart: boolean) => {
    const candidates = story.files.songSources;
    const candidate = candidates[idx];
    if (!candidate) {
      setState("paused");
      return;
    }
    sourceIndex.current = idx;
    if (a.src !== new URL(candidate.src, window.location.href).href) {
      a.src = candidate.src;
      a.load();
    }
    if (fromStart || a.ended) a.currentTime = 0;
    a.play().then(
      () => {
        setState("playing");
        markReady();
        void attachAnalyser(a);
      },
      () => {
        if (idx + 1 < candidates.length) {
          playSource(a, idx + 1, fromStart);
        } else {
          setState("paused");
          markReady();
        }
      },
    );
  };

  const play = (fromStart: boolean) => {
    let a = audio.current;
    if (!a) {
      a = new Audio();
      a.preload = "auto";
      a.addEventListener("ended", () => setState("paused"));
      audio.current = a;
      const playableIdx = story.files.songSources.findIndex((s) => a!.canPlayType(s.type) !== "");
      sourceIndex.current = playableIdx >= 0 ? playableIdx : 0;
    }
    playSource(a, sourceIndex.current, fromStart);
  };

  const pause = () => {
    audio.current?.pause();
    setState("paused");
  };

  return (
    <div ref={root} className="flex w-full flex-col items-center">
      <SceneTitle>{story.song.title}</SceneTitle>
      <div className="relative mt-4 h-[330px] w-[300px]">
        <svg
          viewBox="0 0 260 190"
          className="sticker-shadow absolute top-0 left-0 w-[260px] overflow-visible"
          aria-hidden="true"
        >
          <rect
            x={10}
            y={30}
            width={240}
            height={150}
            rx={18}
            className="fill-sage stroke-cocoa"
            strokeWidth={5}
          />
          <circle
            cx={110}
            cy={105}
            r={66}
            className="fill-cocoa-soft stroke-cocoa"
            strokeWidth={4}
          />
          <g
            className="record"
            style={{
              transformOrigin: "110px 105px",
              animationPlayState: state === "playing" ? "running" : "paused",
            }}
          >
            <circle cx={110} cy={105} r={60} className="fill-cocoa" />
            <circle
              cx={110}
              cy={105}
              r={50}
              fill="none"
              className="stroke-cream"
              strokeWidth={1.5}
              opacity={0.25}
            />
            <circle
              cx={110}
              cy={105}
              r={40}
              fill="none"
              className="stroke-cream"
              strokeWidth={1.5}
              opacity={0.25}
            />
            <path
              d="M110 53 A52 52 0 0 1 150 72"
              fill="none"
              className="stroke-cream"
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.45}
            />
            <circle cx={110} cy={105} r={22} className="fill-blush stroke-cocoa" strokeWidth={3} />
            <path
              d="M110 96 q-7 -7 -9 1 q0 5 9 10 q9 -5 9 -10 q-2 -8 -9 -1z"
              transform="translate(0 -6) scale(0.6)"
              style={{ transformOrigin: "110px 105px" }}
              className="fill-blush-deep"
            />
            <circle cx={110} cy={105} r={3.5} className="fill-cream" />
          </g>
          <g className="arm">
            <path
              d="M212 58 L160 130"
              className="stroke-cocoa"
              strokeWidth={10}
              strokeLinecap="round"
            />
            <path
              d="M212 58 L160 130"
              className="stroke-cream"
              strokeWidth={4}
              strokeLinecap="round"
            />
            <rect
              x={148}
              y={122}
              width={22}
              height={16}
              rx={4}
              transform="rotate(-36 160 130)"
              className="fill-blush-deep stroke-cocoa"
              strokeWidth={3}
            />
            <circle cx={212} cy={58} r={13} className="fill-cream stroke-cocoa" strokeWidth={4} />
          </g>
          <circle cx={222} cy={150} r={8} className="fill-cream stroke-cocoa" strokeWidth={3} />
          <circle
            cx={198}
            cy={158}
            r={5}
            className="fill-blush-deep stroke-cocoa"
            strokeWidth={3}
          />
        </svg>
        <Note className="bottom-16 left-4" />
        <Note className="bottom-6 left-20" />
        <Note className="bottom-24 left-28" />
        <div className="song-cat absolute right-0 bottom-0 w-[130px] origin-bottom">
          <Cat patch="cocoa" headphones className="block w-full" />
        </div>
      </div>

      <div className="mt-5 flex min-h-14 items-center gap-4">
        {state === "playing" ? (
          <SpringButton onClick={pause} className="bg-cream">
            {story.song.pause}
          </SpringButton>
        ) : (
          <SpringButton onClick={() => play(false)}>{story.song.play}</SpringButton>
        )}
        {state !== "idle" && (
          <SpringButton onClick={() => play(true)} className="bg-sage">
            {story.song.replay}
          </SpringButton>
        )}
      </div>
      {state === "idle" && (
        <p className="mt-3 text-center text-base text-muted-foreground">{story.song.hint}</p>
      )}
      <PhotoPolaroid
        src={story.photos.sunlit.src}
        alt={story.photos.sunlit.alt}
        caption={story.photos.sunlit.caption}
        className="mt-7 w-[240px] -rotate-2"
        imageClassName="aspect-[4/3]"
      />
    </div>
  );
}
