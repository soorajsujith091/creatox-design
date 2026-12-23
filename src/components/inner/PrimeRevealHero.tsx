"use client";
import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useAnimationFrame, useInView, useReducedMotion } from "framer-motion";

const BARE = "/images/prime-reveal/prime-hero-rest.png";
const FLOWERING = "/images/prime-reveal/prime-hero-hover.png";

const INK = "#f8f4ee";
const MOSS = "#b88a49";
const SANS = "var(--font-body), sans-serif";

const PLANTED: [number, number][] = [
  [0.2, 0.5],
  [0.29, 0.55],
  [0.38, 0.55],
  [0.47, 0.46],
  [0.56, 0.36],
  [0.65, 0.26],
  [0.76, 0.17],
];

const REST: [number, number] = [0.6, 0.35];

const disc = (r: string, x: string, y: string) =>
  `radial-gradient(circle var(${r}, 0px) at var(${x}, 60%) var(${y}, 35%), #000 0%, #000 30%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.38) 68%, rgba(0,0,0,0.12) 85%, transparent 100%)`;
const REVEAL = [
  disc("--r", "--sx", "--sy"),
  disc("--r1", "--ax", "--ay"),
  disc("--r2", "--bx", "--by"),
].join(", ");

const WALL =
  "linear-gradient(90deg, #c1bdb6 0%, #c4beb7 15%, #c6c0b9 30%, #c4beb7 45%, #c2bab3 60%, #bfbab0 75%, #b8b3a9 90%, #b2ada3 100%)";
const PICTURE_FADE = "linear-gradient(to bottom, transparent 0%, #000 9%)";

const HEADLINE_INK =
  "linear-gradient(100deg, rgba(251, 250, 246, 0.82) 0%, #fbfaf6 32%, #fcf4ea 72%, #faf0f0 100%)";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='k'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='1' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='3' intercept='-1'/%3E%3CfeFuncG type='linear' slope='3' intercept='-1'/%3E%3CfeFuncB type='linear' slope='3' intercept='-1'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23k)'/%3E%3C/svg%3E\")";

type Sprite = { src: string; w: number; h: number };
const BUTTERFLIES: Sprite[] = [
  { src: "/images/prime-reveal/asset-02.webp", w: 240, h: 165 },
  { src: "/images/prime-reveal/asset-03.webp", w: 240, h: 170 },
  { src: "/images/prime-reveal/asset-04.webp", w: 240, h: 173 },
  { src: "/images/prime-reveal/asset-05.webp", w: 225, h: 159 },
  { src: "/images/prime-reveal/asset-06.webp", w: 240, h: 175 },
  { src: "/images/prime-reveal/asset-07.webp", w: 222, h: 176 },
  { src: "/images/prime-reveal/asset-08.webp", w: 229, h: 178 },
  { src: "/images/prime-reveal/asset-09.webp", w: 240, h: 164 },
];
const BLOOMS: Sprite[] = [
  { src: "/images/prime-reveal/asset-10.webp", w: 187, h: 214 },
  { src: "/images/prime-reveal/asset-11.webp", w: 206, h: 227 },
  { src: "/images/prime-reveal/asset-12.webp", w: 149, h: 215 },
  { src: "/images/prime-reveal/asset-13.webp", w: 136, h: 213 },
  { src: "/images/prime-reveal/asset-14.webp", w: 163, h: 190 },
];

const PERCHED = [
  { line: 0, at: 4, sprite: 0, size: 0.46, tilt: -16, x: "30%", y: "0%", rest: 3.4 },
  { line: 1, at: 8, sprite: 5, size: 0.36, tilt: 20, x: "-36%", y: "-8%", rest: 4.6 },
  { line: 2, at: 3, sprite: 3, size: 0.4, tilt: -8, x: "34%", y: "4%", rest: 3.9 },
];
const MAX_FLIERS = 20;
const BURST = 7;
const BURST_BLOOMS = 3;
const FOCUS_BURST = 4;
const TRICKLE_EVERY = 560;
const GRAVITY = 230;
const FALL_MAX = 95;

type Flier = {
  bloom: boolean;
  el: HTMLSpanElement;
  halves: HTMLSpanElement[];
  x: number;
  y: number;
  vx: number;
  vy: number;
  drift: number;
  lift: number;
  born: number;
  life: number;
  wander: number;
  rate: number;
  wing: number;
  open: number;
  phase: number;
  rot: number;
  spin: number;
  glideUntil: number;
  nextGlide: number;
};

const STYLES = `
.dlr-root { position:relative; width:100%; overflow:hidden; container-type:inline-size; isolation:isolate; }
.dlr-root *, .dlr-root *::before, .dlr-root *::after { box-sizing:border-box; }
.dlr-picture { pointer-events:none; user-select:none; }
.dlr-photo { position:absolute; inset:0; width:100%; height:100%; display:block; max-width:none; }
.dlr-content { position:relative; z-index:10; margin:auto; display:flex; flex-direction:column; min-height:56.25cqw; width:100%; max-width:1680px; touch-action:pan-y; padding:0 clamp(20px,3.8cqw,56px) clamp(20px,3.4cqw,48px); }
.dlr-heading { margin:0; align-self:flex-start; padding-top:clamp(24px,4.2cqw,64px); font-size:clamp(2.6rem,7.4cqw,9.25rem); line-height:.9; font-weight:500; letter-spacing:-.05em; }
.dlr-line { display:block; }
.dlr-relative { position:relative; }
.dlr-actions { margin-top:auto; align-self:flex-end; padding-top:16px; }
.dlr-action-wrap { position:relative; display:inline-flex; }
.dlr-field { pointer-events:none; position:absolute; inset:0; z-index:0; overflow:visible; }
.dlr-cta { position:relative; z-index:10; display:flex; flex-direction:column; align-items:center; justify-content:center; width:clamp(94px,8cqw,136px); height:clamp(94px,8cqw,136px); text-align:center; font-size:clamp(11px,0.98cqw,14px); line-height:1.15; font-weight:600; letter-spacing:-.01em; text-decoration:none; cursor:pointer; }
.dlr-cta-label { max-width:74%; }
.dlr-wing-frame { position:absolute; inset:0; display:block; }
@container (max-width:767px) {
 .dlr-heading { padding-top:clamp(22px,5cqw,42px); }
 .dlr-cta { width:clamp(86px,14cqw,106px); height:clamp(86px,14cqw,106px); }
}
.dlr-picture, .dlr-wall { position:absolute; left:0; width:100cqw; }
.dlr-picture { aspect-ratio:5824 / 3264; bottom:0; }
.dlr-wall { top:0; bottom:0; }
@container (max-width:560px) {
 .dlr-content { min-height:clamp(460px,150cqw,100svh); padding:0 22px 24px; }
 .dlr-heading { padding-top:clamp(36px,10cqw,56px); font-size:clamp(2.4rem,11.8cqw,4rem); }
 .dlr-picture, .dlr-wall { width:182cqw; left:-62cqw; }
 .dlr-cta { width:96px; height:96px; }
}
.dlr-ink {
  display: block; padding: 0.12em 0; margin: -0.12em 0;
  background-image: ${HEADLINE_INK}; background-repeat: no-repeat;
  -webkit-background-clip: text; background-clip: text;
  color: transparent; -webkit-text-fill-color: transparent;
}

.dlr-cta { isolation: isolate; }
.dlr-cta .dlr-stone {
  position: absolute; inset: 0; z-index: -1; overflow: hidden;
  border-radius: 53% 47% 50% 50% / 47% 54% 46% 53%;
  background:
    radial-gradient(72% 64% at 33% 28%, #f8e4b4 0%, rgba(248, 228, 180, 0) 72%),
    radial-gradient(85% 80% at 72% 82%, #91652d 0%, rgba(145, 101, 45, 0) 74%),
    ${MOSS};
  transform: rotate(-9deg);
  animation: dlr-breathe 6.5s ease-in-out infinite alternate paused;
}
.dlr-cta .dlr-stone::before {
  content: ""; position: absolute; inset: 0;
  background: radial-gradient(80% 72% at 38% 30%, #e9c98d 0%, rgba(233, 201, 141, 0) 76%);
  opacity: 0; transition: opacity 600ms ease;
}
.dlr-cta .dlr-grain {
  position: absolute; inset: 0;
  background-image: ${GRAIN};
  mix-blend-mode: overlay; opacity: 0.16;
}
.dlr-cta:hover .dlr-stone, .dlr-cta:focus-visible .dlr-stone { animation-play-state: running; }
.dlr-cta:hover .dlr-stone::before, .dlr-cta:focus-visible .dlr-stone::before { opacity: 1; }
.dlr-cta:focus-visible { outline: none; }
.dlr-cta:focus-visible .dlr-stone { outline: 2px solid ${MOSS}; outline-offset: 5px; }
@keyframes dlr-breathe {
  0% { border-radius: 53% 47% 50% 50% / 47% 54% 46% 53%; }
  35% { border-radius: 48% 52% 46% 54% / 53% 47% 54% 46%; }
  70% { border-radius: 52% 48% 55% 45% / 46% 52% 49% 51%; }
  100% { border-radius: 47% 53% 50% 50% / 52% 46% 53% 48%; }
}

.dlr-bf { position: absolute; display: block; }
.dlr-half {
  position: absolute; top: 0; width: 50%; height: 100%;
  background-size: 200% 100%; background-repeat: no-repeat;
}
.dlr-half:first-child { left: 0; background-position: 0 0; transform-origin: 100% 50%; }
.dlr-half:last-child { left: 50%; background-position: 100% 0; transform-origin: 0 50%; }
.dlr-flier { left: 0; top: 0; will-change: transform, opacity; }
.dlr-bloom {
  position: absolute; left: 0; top: 0; display: block;
  background-size: contain; background-repeat: no-repeat; background-position: center;
  will-change: transform, opacity;
}

 .dlr-perch { left:50%; top:.4em; pointer-events:auto; z-index:5; border:0; padding:0; background:none; cursor:pointer; font:inherit; }
.dlr-perch:focus-visible { outline:2px solid #e9c98d; outline-offset:4px; border-radius:50%; }
.dlr-perch[data-flight="flying"] { pointer-events:none; }
.dlr-perch[data-flight="flying"] .dlr-takeoff { animation:dlr-takeoff 2.2s cubic-bezier(.2,.65,.3,1) both; }
.dlr-perch[data-flight="flying"] .dlr-half { animation:dlr-flap .15s ease-in-out infinite alternate; }
.dlr-perch[data-flight="away"] .dlr-takeoff { opacity:0; }
.dlr-perch[data-flight="resting"] .dlr-takeoff { animation:dlr-return .65s ease-out both; }
.dlr-takeoff { position:absolute; inset:0; display:block; pointer-events:none; }
@keyframes dlr-flap { from{transform:scaleX(1)} to{transform:scaleX(.18)} }
@keyframes dlr-takeoff {
 0% { transform:translate(0,0) rotate(0) scale(1); opacity:1; }
 22% { transform:translate(44px,-10px) rotate(15deg) scale(1.05); opacity:1; }
 47% { transform:translate(102px,-26px) rotate(-18deg) scale(.92); opacity:1; }
 72% { transform:translate(162px,-76px) rotate(28deg) scale(.8); opacity:.92; }
 100% { transform:translate(255px,-165px) rotate(10deg) scale(.45); opacity:0; }
}
@keyframes dlr-return { from{opacity:0} to{opacity:1} }
@media(prefers-reduced-motion:reduce) {
 .dlr-perch[data-flight="flying"] .dlr-takeoff { animation:dlr-return .15s reverse both; }
 .dlr-perch[data-flight="flying"] .dlr-half { animation:none; }
}

.dlr-perch .dlr-half { animation: dlr-bask var(--rest) ease-in-out var(--rest-delay) infinite; }
@keyframes dlr-bask {
  0%, 58% { transform: scaleX(1); }
  68% { transform: scaleX(0.22); }
  76% { transform: scaleX(0.9); }
  82% { transform: scaleX(0.45); }
  92%, 100% { transform: scaleX(1); }
}
@media (prefers-reduced-motion: reduce) {
  .dlr-perch .dlr-half { animation: none; }
  .dlr-cta .dlr-stone { animation: none; }
  .dlr-cta .dlr-stone::before { transition: none; }
}
`;
const EASE = [0.22, 1, 0.36, 1] as const;

const LINES = ["Bigger brands.", "Bolder ideas.", "Greater impact."];

function plantedY(x: number) {
  if (x <= PLANTED[0][0]) return PLANTED[0][1];
  for (let i = 1; i < PLANTED.length; i++) {
    const [x1, y1] = PLANTED[i];
    if (x <= x1) {
      const [x0, y0] = PLANTED[i - 1];
      return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return PLANTED[PLANTED.length - 1][1];
}

type Point = { x: number; y: number };

type Rise = (
  delay: number,
  from: Record<string, number | string>,
) => {
  initial: false | Record<string, number | string>;
  animate: Record<string, number | string>;
  transition: { duration: number; ease?: typeof EASE; delay?: number };
};

function Perched({
  sprite,
  size,
  tilt,
  x,
  y,
  rest,
  delay,
  rise,
}: (typeof PERCHED)[number] & { delay: number; rise: Rise }) {
  const { src, w, h } = BUTTERFLIES[sprite];
  const [flight, setFlight] = useState<"resting" | "flying" | "away">("resting");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const takeOff = () => {
    if (flight !== "resting") return;
    setFlight("flying");
    timer.current = window.setTimeout(() => {
      setFlight("away");
      timer.current = window.setTimeout(() => setFlight("resting"), 3200);
    }, 2200);
  };
  return (
    <button
      type="button"
      aria-label="Release butterfly"
      data-flight={flight}
      data-slot="daylight-butterfly"
      onClick={takeOff}
      onPointerDown={(e) => e.stopPropagation()}
      aria-disabled={flight !== "resting"}
      className="dlr-bf dlr-perch"
      style={
        {
          width: `max(24px, ${size}em)`,
          aspectRatio: `${w} / ${h}`,
          transform: `translate(calc(-50% + ${x}), calc(-50% + ${y})) rotate(${tilt}deg)`,
          "--rest": `${rest}s`,
          "--rest-delay": `${(delay + 1.2).toFixed(2)}s`,
        } as CSSProperties
      }
    >
      <span className="dlr-takeoff"><motion.span className="dlr-wing-frame" {...rise(delay, { opacity: 0, y: -18 })}>
        <span className="dlr-half" style={{ backgroundImage: `url(${src})` }} />
        <span className="dlr-half" style={{ backgroundImage: `url(${src})` }} />
      </motion.span></span>
    </button>
  );
}

export type DaylightRevealHeroProps = {
  bareImage?: string;
  floweringImage?: string;
  headline?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  revealRadius?: number;
  className?: string;
};
export function DaylightRevealHero({
  bareImage = BARE, floweringImage = FLOWERING,
  headline = LINES, ctaLabel = "Discuss your brand",
  ctaHref, revealRadius = 1, className = "",
}: DaylightRevealHeroProps = {}) {
  const reduced = !!useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const flowering = useRef<HTMLImageElement>(null);

  const target = useRef<Point>({ x: REST[0], y: REST[1] });
  const main = useRef<Point>({ x: REST[0], y: REST[1] });
  const trailA = useRef<Point>({ x: REST[0], y: REST[1] });
  const trailB = useRef<Point>({ x: REST[0], y: REST[1] });
  const radius = useRef(0);
  const steering = useRef(false);
  const releaseAt = useRef(0);
  const start = useRef<number | null>(null);
  const loaded = useRef(false);
  useEffect(() => { loaded.current = !!flowering.current?.complete && (flowering.current?.naturalWidth ?? 0) > 0; start.current = null; }, [floweringImage]);
  
  const view = useRef({ from: 0, to: 1, width: 0 });

  useEffect(() => {
    const box = picture.current;
    const host = section.current;
    if (!box || !host) return;
    const measure = () => {
      const width = box.offsetWidth;
      if (!width) return;
      const from = Math.max(0, -box.offsetLeft / width);
      const to = Math.min(1, (host.offsetWidth - box.offsetLeft) / width);
      view.current = { from, to, width: host.offsetWidth };
    };
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    observer.observe(box);
    measure();
    if (flowering.current?.complete && flowering.current.naturalWidth > 0) {
      loaded.current = true;
    }
    return () => observer.disconnect();
  }, []);

  const inView = useInView(section, { amount: 0.01 });

  useAnimationFrame((t) => {
    if (!inView || reduced) return;
    const el = flowering.current;
    const { from, to, width } = view.current;
    if (!el || !width) return;
    if (!reduced && start.current === null) {
      if (!loaded.current) return;
      start.current = t;
    }

    if (steering.current && releaseAt.current && performance.now() > releaseAt.current) {
      steering.current = false;
      releaseAt.current = 0;
    }

    const run =
      reduced || start.current === null
        ? 1
        : Math.max(0, Math.min(1, (t - start.current - 300) / 1300));
    const e = 1 - Math.pow(1 - run, 3);
    const full = Math.max(120, Math.min(330, width * 0.2)) * Math.max(0.25, Math.min(3, revealRadius));

    if (!steering.current) {
      if (reduced) {
        target.current.x = REST[0];
        target.current.y = REST[1];
      } else {
        
        const margin = (to - from) * 0.1;
        const lo = Math.max(PLANTED[0][0], from + margin);
        const hi = Math.min(PLANTED[PLANTED.length - 1][0], to - margin);
        const xi = lo + (hi - lo) * (0.5 + 0.5 * Math.sin(t / 5600 + 1.1));
        const yi = plantedY(xi) + Math.sin(t / 2400) * 0.045;
        target.current.x = REST[0] + (xi - REST[0]) * e;
        target.current.y = REST[1] + (yi - REST[1]) * e;
      }
    }
    const k = reduced ? 1 : 0.08;
    const m = main.current;
    m.x += (target.current.x - m.x) * k;
    m.y += (target.current.y - m.y) * k;
    const a = trailA.current;
    a.x += (m.x - a.x) * (reduced ? 1 : 0.06);
    a.y += (m.y - a.y) * (reduced ? 1 : 0.06);
    const b = trailB.current;
    b.x += (a.x - b.x) * (reduced ? 1 : 0.05);
    b.y += (a.y - b.y) * (reduced ? 1 : 0.05);
    radius.current = full * e;

    const s = el.style;
    s.setProperty("--sx", `${(m.x * 100).toFixed(2)}%`);
    s.setProperty("--sy", `${(m.y * 100).toFixed(2)}%`);
    s.setProperty("--ax", `${(a.x * 100).toFixed(2)}%`);
    s.setProperty("--ay", `${(a.y * 100).toFixed(2)}%`);
    s.setProperty("--bx", `${(b.x * 100).toFixed(2)}%`);
    s.setProperty("--by", `${(b.y * 100).toFixed(2)}%`);
    s.setProperty("--r", `${radius.current.toFixed(1)}px`);
    s.setProperty("--r1", `${(radius.current * 0.68).toFixed(1)}px`);
    s.setProperty("--r2", `${(radius.current * 0.44).toFixed(1)}px`);
  });

  const steer = (clientX: number, clientY: number, hold: number) => {
    const box = picture.current;
    if (!box) return;
    if (reduced) return;
    const r = box.getBoundingClientRect();
    if (!r.width || !r.height) return;
    steering.current = true;
    releaseAt.current = hold ? performance.now() + hold : 0;
    target.current.x = (clientX - r.left) / r.width;
    target.current.y = (clientY - r.top) / r.height;
  };

  const cta = useRef<HTMLAnchorElement>(null);
  const field = useRef<HTMLSpanElement>(null);
  const fliers = useRef<Flier[]>([]);
  const loop = useRef(0);
  const lastFrame = useRef(0);
  const trickle = useRef<number | undefined>(undefined);
  const lastSprite = useRef(-1);
  useEffect(() => {
    if (reduced) return;
    for (const s of [...BUTTERFLIES, ...BLOOMS]) {
      const img = new Image();
      img.src = s.src;
    }
  }, [reduced]);

  const fly = (now: number) => {
    const dt = Math.min(0.05, (now - lastFrame.current) / 1000);
    lastFrame.current = now;
    const alive: Flier[] = [];
    for (const f of fliers.current) {
      const age = (now - f.born) / 1000;
      if (age >= f.life) {
        f.el.remove();
        continue;
      }
      if (age < 0) {
        alive.push(f);
        continue;
      }
      const k = age / f.life;
      const fade = Math.min(1, age / 0.14) * (k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4);
      const appear = 1 - Math.pow(1 - Math.min(1, age / 0.32), 3);

      if (f.bloom) {
        
        f.vy += GRAVITY * dt;
        f.vx *= 1 - 1.2 * dt;
        f.vy *= 1 - 0.9 * dt;
        if (f.vy > FALL_MAX) f.vy += (FALL_MAX - f.vy) * Math.min(1, 5 * dt);
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.spin *= 1 - 0.5 * dt;
        f.rot += f.spin * dt;
        const sway = Math.sin(age * f.wander + f.phase) * 8 * Math.min(1, age);
        const turn = 0.72 + 0.28 * Math.cos(age * f.rate + f.phase);
        f.el.style.transform = `translate3d(${(f.x + sway).toFixed(1)}px, ${f.y.toFixed(1)}px, 0) rotate(${f.rot.toFixed(1)}deg) scale(${(0.6 + 0.4 * appear).toFixed(3)}) scaleX(${turn.toFixed(3)})`;
        f.el.style.opacity = fade.toFixed(3);
        alive.push(f);
        continue;
      }

      const gliding = now < f.glideUntil;
      if (!gliding && now > f.nextGlide) {
        f.glideUntil = now + 320 + Math.random() * 520;
        f.nextGlide = f.glideUntil + 900 + Math.random() * 1600;
      }
      
      const ease = Math.min(1, 1.5 * dt);
      f.vx += (f.drift - f.vx) * ease;
      f.vy += ((gliding ? 14 : -f.lift) - f.vy) * ease;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      const sway = Math.sin(age * f.wander + f.phase) * 16 * Math.min(1, age * 1.4);
      const dip = gliding ? 0 : Math.sin(f.wing) * 2.5;
      
      const hx = f.vx + Math.cos(age * f.wander + f.phase) * 16 * f.wander;
      const heading = (Math.atan2(f.vy, hx) * 180) / Math.PI + 90;
      const aim = Math.max(-70, Math.min(70, ((heading + 540) % 360) - 180));
      f.rot += (aim - f.rot) * Math.min(1, 3 * dt);
      f.wing += f.rate * Math.PI * 2 * dt;
      const beat = gliding ? 0.94 : 0.14 + 0.86 * Math.pow(0.5 + 0.5 * Math.cos(f.wing), 0.7);
      f.open += (beat - f.open) * Math.min(1, 30 * dt);
      const wing = `scaleX(${f.open.toFixed(3)})`;
      f.halves[0].style.transform = wing;
      f.halves[1].style.transform = wing;
      f.el.style.transform = `translate3d(${(f.x + sway).toFixed(1)}px, ${(f.y + dip).toFixed(1)}px, 0) rotate(${f.rot.toFixed(1)}deg) scale(${(0.55 + 0.45 * appear).toFixed(3)})`;
      f.el.style.opacity = fade.toFixed(3);
      alive.push(f);
    }
    fliers.current = alive;
    loop.current = alive.length ? requestAnimationFrame(fly) : 0;
  };

  const release = (butterflies: number, blooms: number) => {
    const layer = field.current;
    const button = cta.current;
    if (reduced || !layer || !button) return;
    
    const w = button.offsetWidth;
    const h = button.offsetHeight;
    const now = performance.now();
    const room = MAX_FLIERS - fliers.current.length;
    const kinds = [
      ...Array.from({ length: butterflies }, () => false),
      ...Array.from({ length: blooms }, () => true),
    ]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.max(0, room));
    kinds.forEach((bloom, i) => {
      const pool = bloom ? BLOOMS : BUTTERFLIES;
      let pick = Math.floor(Math.random() * pool.length);
      if (pick === lastSprite.current) pick = (pick + 1) % pool.length;
      lastSprite.current = pick;
      const sprite = pool[pick];
      const el = document.createElement("span");
      const halves: HTMLSpanElement[] = [];
      let width: number;
      let height: number;
      if (bloom) {
        height = 24 + Math.random() * 16;
        width = (height * sprite.w) / sprite.h;
        el.className = "dlr-bloom";
        el.style.backgroundImage = `url(${sprite.src})`;
      } else {
        width = 28 + Math.random() * 28;
        height = (width * sprite.h) / sprite.w;
        el.className = "dlr-bf dlr-flier";
        for (let j = 0; j < 2; j++) {
          const half = document.createElement("span");
          half.className = "dlr-half";
          half.style.backgroundImage = `url(${sprite.src})`;
          el.appendChild(half);
          halves.push(half);
        }
      }
      el.style.width = `${width.toFixed(1)}px`;
      el.style.height = `${height.toFixed(1)}px`;
      el.style.marginLeft = `${(-width / 2).toFixed(1)}px`;
      el.style.marginTop = `${(-height / 2).toFixed(1)}px`;
      
      const theta = -Math.PI * (bloom ? 0.42 + Math.random() * 0.5 : 0.4 + Math.random() * 0.55);
      const x = w / 2 + Math.cos(theta) * w * 0.24;
      const y = h / 2 + Math.sin(theta) * h * 0.24;
      const speed = bloom ? 170 + Math.random() * 110 : 140 + Math.random() * 90;
      const rot = bloom ? Math.random() * 360 : (theta * 180) / Math.PI + 90;
      el.style.opacity = "0";
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(0.55)`;
      layer.appendChild(el);
      fliers.current.push({
        bloom,
        el,
        halves,
        x,
        y,
        vx: Math.cos(theta) * speed,
        vy: Math.sin(theta) * speed,
        drift: 16 - Math.random() * 96,
        lift: 24 + Math.random() * 56,
        born: now + i * (butterflies + blooms > 1 ? 85 : 0),
        life: bloom ? 2.2 + Math.random() * 0.7 : 3 + Math.random() * 1.2,
        wander: 1.8 + Math.random() * 1.8,
        rate: bloom ? 2.5 + Math.random() * 3 : 7 + Math.random() * 6,
        wing: Math.random() * Math.PI * 2,
        open: 1,
        phase: Math.random() * Math.PI * 2,
        rot,
        spin: (Math.random() - 0.5) * 160,
        glideUntil: 0,
        nextGlide: now + 500 + Math.random() * 1400,
      });
    });
    if (!loop.current && fliers.current.length) {
      lastFrame.current = now;
      loop.current = requestAnimationFrame(fly);
    }
  };

  const stopTrickle = () => {
    window.clearInterval(trickle.current);
    trickle.current = undefined;
  };
  const flutter = () => {
    if (reduced) return;
    release(BURST, BURST_BLOOMS);
    stopTrickle();
    trickle.current = window.setInterval(
      () => release(1, Math.random() < 0.4 ? 1 : 0),
      TRICKLE_EVERY,
    );
  };

  useEffect(
    () => () => {
      window.clearInterval(trickle.current);
      trickle.current = undefined;
      cancelAnimationFrame(loop.current);
      loop.current = 0;
      for (const f of fliers.current) f.el.remove();
      fliers.current = [];
    },
    [],
  );

  const show = true;
  const settled: Record<string, number | string> = {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    clipPath: "inset(0% 0% 0% 0%)",
  };
  const rise = (delay: number, from: Record<string, number | string>) => ({
    initial: reduced ? (false as const) : from,
    animate: show ? Object.fromEntries(Object.keys(from).map((key) => [key, settled[key]])) : from,
    transition: reduced ? { duration: 0 } : { duration: 1.45, ease: EASE, delay },
  });

  return (
    <section
      ref={section}
      className={`dlr-root ${className}`}
      aria-labelledby="prime-title"
      style={{ background: "#080608", color: INK, fontFamily: SANS }}
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        if ((e.target as Element).closest("[data-dlr-text], .dlr-perch")) return;
        steer(e.clientX, e.clientY, 0);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "touch") return;
        releaseAt.current = performance.now() + 1400;
      }}
      onTouchStart={(e) => {
        const p = e.touches[0];
        if (p) steer(p.clientX, p.clientY, 2600);
      }}
      onTouchMove={(e) => {
        const p = e.touches[0];
        if (p) steer(p.clientX, p.clientY, 2600);
      }}
    >
      <style>{STYLES}</style>

      <div aria-hidden className="dlr-wall" style={{ background: WALL }} />

      <div
        ref={picture}
        aria-hidden
        className="dlr-picture"
        style={{ maskImage: PICTURE_FADE, WebkitMaskImage: PICTURE_FADE }}
      >
        <img
          src={bareImage}
          alt=""
          draggable={false}
          className="dlr-photo"
        />
        <img
          ref={flowering}
          src={floweringImage}
          alt=""
          draggable={false}
          onLoad={() => {
            loaded.current = true;
          }}
          className="dlr-photo"
          
          style={
            {
              maskImage: REVEAL,
              WebkitMaskImage: REVEAL,
              "--r": reduced ? "300px" : "0px",
              "--r1": reduced ? "204px" : "0px",
              "--r2": reduced ? "132px" : "0px",
            } as CSSProperties
          }
        />
      </div>

      <div className="dlr-content">
        {}
        <nav className="site-breadcrumb" aria-label="Breadcrumb" data-dlr-text><Link href="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Creatox Prime</span></nav>
        <p className="prime-wordmark" data-dlr-text>CREATOX <span>PRIME</span></p>
        <h1 id="prime-title" className="dlr-heading" aria-label={headline.join(" ")}>
          {headline.map((line, i) => {
            const perch = PERCHED.find((p) => p.line === i && p.at < line.length);
            return (
              <motion.span
                key={line}
                className="dlr-line"
                {...rise(0.06 + i * 0.11, { opacity: 0, y: "0.32em", filter: "blur(10px)" })}
              >
                <span className="dlr-ink">
                  {perch ? (
                    <>
                      {line.slice(0, perch.at)}
                      {}
                      <span className="dlr-relative">
                        {line[perch.at]}
                        <Perched {...perch} delay={0.85 + i * 0.16} rise={rise} />
                      </span>
                      {line.slice(perch.at + 1)}
                    </>
                  ) : (
                    line
                  )}
                </span>
              </motion.span>
            );
          })}
        </h1>

        <div className="prime-reveal-description" data-dlr-text>
          <p className="prime-hero-services">Premium Brand Services &middot; Large-Scale Marketing &middot; Integrated Campaigns</p>
          <p className="prime-lead">We bring strategy, creativity, technology and production together to deliver powerful marketing experiences for ambitious brands. From major brand launches to integrated marketing campaigns, Creatox Prime helps businesses strengthen their market presence, connect with larger audiences and create lasting impact.</p>
          <a className="prime-text-link" href="#prime-services">Explore services <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
        <motion.div
          data-dlr-text
          {...rise(0.5, { opacity: 0, y: 16 })}
          className="dlr-actions"
        >
          {}
          <span className="dlr-action-wrap">
            <span
              ref={field}
              aria-hidden
              className="dlr-field"
            />
            <a
              ref={cta}
              href={ctaHref || "#"}
              onClick={(event) => { if (!ctaHref) { event.preventDefault(); release(BURST, BURST_BLOOMS); } }}
              aria-label={ctaLabel}
              data-slot="daylight-cta"
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") flutter();
              }}
              onPointerLeave={stopTrickle}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) release(FOCUS_BURST, 2);
              }}
              className="dlr-cta"
              style={{ color: "#171017" }}
            >
              <span aria-hidden className="dlr-stone">
                <span className="dlr-grain" />
              </span>
              <span className="dlr-cta-label">{ctaLabel}</span>
            </a>
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default DaylightRevealHero;

