"use client";

// Selected Work Scroll by Dot: https://bydot.co/component/selected-work-scroll

import {
  Fragment,
  useEffect,
  useRef,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
} from "react";

/**
 * Selected Work Scroll — a "selected work" section. Each project is a row with its title, year and
 * role on the left and its picture on the right. The picture starts small in the top-right corner
 * of its box and grows to fill it as the row scrolls up into view, settling from a close crop to
 * the full frame, then shrinks again as the row leaves. Titles slide up line by line the first
 * time a row is seen. It follows the page or any scrolling box it sits in, only works while it's
 * on screen, and holds still for reduced motion.
 */

export interface SelectedWorkProject {
  /** " / " starts a new line */
  title: string;
  year?: string;
  role?: string;
  description?: string;
  image?: string;
  /** Describes the picture for screen readers; leave empty when the title says enough */
  alt?: string;
  /** Makes the whole row a link */
  href?: string;
}

export interface SelectedWorkScrollProps {
  /** The projects; when set, `titles`, `years`, `roles`, `descriptions`, `images` and `links` are ignored */
  projects?: SelectedWorkProject[];
  /** Project titles, separated by commas; " / " inside a title starts a new line */
  titles?: string;
  /** Each project's year (or any short label), separated by commas */
  years?: string;
  /** Each project's role or services, separated by " | " */
  roles?: string;
  /** A sentence about each project, separated by " | "; empty hides them */
  descriptions?: string;
  /** Each project's picture, in order */
  images?: string[];
  /** Each project's link, separated by commas; empty leaves the row plain */
  links?: string;
  /** The section title; " / " starts a new line */
  heading?: string;
  /** The small line above the title */
  kicker?: string;
  /** The link beside the title; empty hides it */
  ctaLabel?: string;
  ctaHref?: string;
  /** Show the project number (01) above each title and the count beside the heading */
  showIndex?: boolean;
  /** Width of the text column, as % of the row */
  textWidth?: number;
  /** How small the picture starts, as a share of its box (1 turns the growing off) */
  minScale?: number;
  /** Where the picture is full: how far the row's top has risen, as % from the top of the screen */
  fillAt?: number;
  /** Shrink the picture again as the row scrolls away at the top */
  shrinkOnExit?: boolean;
  /** Picture width ÷ height */
  aspect?: number;
  /** Picture corner radius, in px */
  radius?: number;
  /** How softly the pictures follow the scroll: 0 is direct, 1 is very smooth */
  smoothness?: number;
  /** How closely a small picture is cropped before it settles to the full frame (0 keeps it still) */
  zoom?: number;
  /** Titles slide up line by line the first time a row is seen */
  intro?: boolean;
  /** The picture leans in and the title nudges over on hover */
  hoverZoom?: boolean;
  backgroundColor?: string;
  inkColor?: string;
  /** Project numbers, the count and the hover arrow */
  accentColor?: string;
  /** CSS font stack for headings and titles */
  titleFont?: string;
  titleWeight?: number;
  /** Font for everything else; empty uses the title font */
  fontFamily?: string;
  className?: string;
  style?: CSSProperties;
}

const SANS = "var(--font-body), sans-serif";
// Below this width (px) the row stacks: title, picture, then the rest
const NARROW = 760;

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (onChange: () => void) => {
  const mq = window.matchMedia(motionQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );

/** The nearest ancestor that scrolls, or null for the page */
function scrollParent(el: HTMLElement | null): HTMLElement | null {
  for (
    let n = el?.parentElement ?? null;
    n && n !== document.body && n !== document.documentElement;
    n = n.parentElement
  ) {
    const oy = getComputedStyle(n).overflowY;
    if (oy === "auto" || oy === "scroll" || oy === "overlay") return n;
  }
  return null;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => v * v * (3 - 2 * v);
const pad2 = (n: number) => String(n).padStart(2, "0");
const split = (text: string | undefined, sep: RegExp) =>
  (text ?? "").split(sep).map((s) => s.trim());

interface ResolvedProject {
  lines: string[];
  label: string;
  year: string;
  role: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

const titleLines = (title: string) => title.split(/\s+\/\s+/).filter(Boolean);

function buildProjects(
  props: Pick<
    SelectedWorkScrollProps,
    | "projects"
    | "titles"
    | "years"
    | "roles"
    | "descriptions"
    | "images"
    | "links"
  >,
): ResolvedProject[] {
  const resolve = (p: SelectedWorkProject): ResolvedProject => {
    const lines = titleLines(p.title ?? "");
    return {
      lines,
      label: lines.join(" "),
      year: p.year ?? "",
      role: p.role ?? "",
      description: p.description ?? "",
      image: p.image ?? "",
      alt: p.alt ?? "",
      href: p.href ?? "",
    };
  };
  if (props.projects)
    return props.projects.map(resolve);
  const titles = split(props.titles, /\s*,\s*/).filter(Boolean);
  const years = split(props.years, /\s*,\s*/);
  const roles = split(props.roles, /\s*\|\s*/);
  const descriptions = split(props.descriptions, /\s*\|\s*/);
  const links = split(props.links, /\s*,\s*/);
  const images = (props.images ?? []).filter(Boolean);
  return titles.map((title, i) =>
    resolve({
      title,
      year: years[i],
      role: roles[i],
      description: descriptions[i],
      image: images.length ? images[i % images.length] : "",
      href: links[i],
    }),
  );
}

const CSS = `
.sws{--sws-small:clamp(13px,0.95cqw,15px);position:relative;box-sizing:border-box;width:100%;container-type:inline-size;background:var(--sws-bg);color:var(--sws-ink);font-family:var(--sws-body);-webkit-font-smoothing:antialiased}
.sws-in{padding:clamp(32px,4cqw,64px) clamp(16px,3.4cqw,52px) clamp(40px,5cqw,80px)}
.sws *,.sws *::before,.sws *::after{box-sizing:border-box}
.sws :where(p,h2,h3,ol){margin:0;padding:0}
.sws-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding-bottom:clamp(20px,3cqw,40px)}
.sws-kicker{font-size:clamp(11px,0.85cqw,13px);line-height:1.4;color:var(--sws-accent);margin-bottom:clamp(10px,1.4cqw,18px)}
.sws-heading{font-family:var(--sws-title);font-weight:var(--sws-weight);font-size:clamp(30px,4.5cqw,68px);line-height:.92;letter-spacing:-.04em}
.sws-heading .sws-hl{display:block}
.sws-count{font-size:.2em;letter-spacing:0;vertical-align:top;margin-left:.35em;color:var(--sws-accent);font-variant-numeric:tabular-nums;position:relative;top:.55em}
.sws-cta{flex:none;display:inline-flex;align-items:center;gap:8px;color:inherit;text-decoration:none;font-size:var(--sws-small);line-height:1.3;padding-bottom:4px;border-bottom:1px solid currentColor;transition:color .25s ease}
.sws-cta svg{transition:transform .35s cubic-bezier(.2,.7,.1,1)}
.sws-cta:hover{color:var(--sws-accent)}
.sws-cta:hover svg{transform:translateX(4px)}
.sws-cta:focus-visible{outline:2px solid var(--sws-accent);outline-offset:4px}
.sws-list{list-style:none;border-bottom:1px solid var(--sws-line)}
.sws-row{position:relative;display:grid;grid-template-columns:var(--sws-text) minmax(0,1fr);column-gap:clamp(20px,3cqw,48px);padding:clamp(14px,1.4cqw,22px) 0 clamp(18px,2cqw,32px);border-top:1px solid var(--sws-line)}
.sws-copy{display:flex;flex-direction:column;align-items:flex-start;min-width:0;font-size:var(--sws-small);line-height:1.45}
.sws-top{display:flex;gap:1.6em;line-height:1;margin:-.08em 0 clamp(10px,1.2cqw,18px);font-variant-numeric:tabular-nums}
.sws-index{color:var(--sws-accent)}
.sws-year{color:var(--sws-muted)}
.sws-title{font-family:var(--sws-title);font-weight:var(--sws-weight);font-size:clamp(23px,2.4cqw,38px);line-height:1;letter-spacing:-.03em}
.sws-line{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
.sws-line>span{display:block;transition:transform .95s cubic-bezier(.2,.7,.1,1);transition-delay:calc(var(--k,0) * 80ms)}
.sws-link{color:inherit;text-decoration:none;outline:none}
.sws-link::after{content:"";position:absolute;inset:0;z-index:1}
.sws-link:focus-visible::after{outline:2px solid var(--sws-accent);outline-offset:8px}
.sws-role{margin-top:clamp(12px,1.2cqw,18px)}
.sws-foot{margin-top:auto;display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding-top:16px}
.sws-desc{color:var(--sws-muted);max-width:34ch}
.sws-go{display:inline-flex;align-items:center;gap:8px;line-height:1.3;padding-bottom:3px;border-bottom:1px solid currentColor;transition:color .25s ease}
.sws-go svg{transition:transform .35s cubic-bezier(.2,.7,.1,1)}
.sws-fade{transition:opacity .8s ease,transform .9s cubic-bezier(.2,.7,.1,1);transition-delay:.18s}
.sws-media{position:relative;width:100%;aspect-ratio:var(--sws-aspect);min-width:0;max-width:780px;justify-self:end}
.sws-frame{position:absolute;inset:0;overflow:hidden;border-radius:var(--sws-radius);transform-origin:100% 0;background:var(--sws-wash);will-change:transform;backface-visibility:hidden}
.sws-zoom{width:100%;height:100%;transition:scale 1s cubic-bezier(.2,.7,.1,1)}
.sws-img{display:block;width:100%;height:100%;object-fit:cover;will-change:transform;user-select:none;-webkit-user-drag:none}
.sws-empty{width:100%;height:100%;background:linear-gradient(135deg,var(--sws-wash),transparent)}
.sws[data-ready] .sws-row:not([data-in]) .sws-line>span{transform:translateY(105%)}
.sws[data-ready] .sws-row:not([data-in]) .sws-fade{opacity:0;transform:translateY(10px)}
@media (hover:hover){
.sws[data-hover] .sws-row:hover .sws-zoom{scale:1.045}
.sws[data-hover] .sws-row:hover .sws-go{color:var(--sws-accent)}
.sws[data-hover] .sws-row:hover .sws-go svg{transform:translateX(4px)}
}
.sws[data-hover] .sws-row:focus-within .sws-zoom{scale:1.045}
@container (max-width:${NARROW - 1}px){
.sws-head{flex-wrap:wrap;align-items:flex-start}
.sws-row{grid-template-columns:minmax(0,1fr)}
.sws-copy{display:contents}
.sws-top{margin-bottom:14px}
.sws-role{margin-top:10px}
.sws-media{margin-top:14px;max-width:none}
.sws-foot{order:1;margin-top:0;padding-top:18px}
}
@media (prefers-reduced-motion:reduce){
.sws .sws-frame,.sws .sws-img{transform:none!important}
.sws .sws-line>span,.sws .sws-fade{transform:none!important;opacity:1!important;transition:none!important}
.sws .sws-zoom{transition:none}
}
`;

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      focusable="false"
    >
      <path
        d="M1 7h11M8 3l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * A selected-work list whose pictures grow from the top-right corner to fill their box as each
 * row scrolls into view.
 */
export function SelectedWorkScroll({
  projects,
  titles = "",
  years = "",
  roles = "",
  descriptions = "",
  images = [],
  links = "",
  heading = "Selected / work",
  kicker = "",
  ctaLabel = "All projects",
  ctaHref = "#",
  showIndex = true,
  textWidth = 32,
  minScale = 0.4,
  fillAt = 30,
  shrinkOnExit = true,
  aspect = 1.6,
  radius = 0,
  smoothness = 0.5,
  zoom = 0.25,
  intro = true,
  hoverZoom = true,
  backgroundColor = "#F3F1EC",
  inkColor = "#141414",
  accentColor = "#FF5A1F",
  titleFont = "",
  titleWeight = 500,
  fontFamily = "",
  className,
  style,
}: SelectedWorkScrollProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const reduce = usePrefersReducedMotion();
  const list = buildProjects({
    projects,
    titles,
    years,
    roles,
    descriptions,
    images,
    links,
  });
  const count = list.length;
  const imageKey = list.map((p) => (p.image ? 1 : 0)).join("");

  const lo = Math.min(1, Math.max(0.1, Number(minScale) || 0));
  const zoomAmount = Math.min(0.8, Math.max(0, Number(zoom) || 0));
  const fill = Math.min(0.9, Math.max(0, (Number(fillAt) || 0) / 100));
  const soft = Math.min(1, Math.max(0, Number(smoothness) || 0));

  const family = titleFont?.trim();

  // Pictures follow the scroll: each row's target size comes from where it sits on screen, and the
  // drawn size eases toward it. Work happens only on scroll or resize while the section is visible.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".sws-row"));
    const frames = rows.map((r) => r.querySelector<HTMLElement>(".sws-frame"));
    const pics = rows.map((r) => r.querySelector<HTMLElement>(".sws-img"));
    const draw = (i: number, s: number, min: number) => {
      const frame = frames[i];
      if (frame) frame.style.transform = `scale(${s.toFixed(4)})`;
      const pic = pics[i];
      if (pic)
        pic.style.transform = `scale(${(1 + zoomAmount * (min < 1 ? clamp01((1 - s) / (1 - min)) : 0)).toFixed(4)})`;
    };
    if (reduce) {
      rows.forEach((_, i) => draw(i, 1, 1));
      return;
    }

    const scroller = scrollParent(root);
    const eventTarget: HTMLElement | Window = scroller ?? window;
    const current = rows.map(() => 1);
    const rate = 34 - soft * 28;
    let visible = true;
    let raf = 0;
    let last = 0;

    const minNow = () => (root.clientWidth < NARROW ? Math.max(lo, 0.62) : lo);
    const targets = () => {
      const view = scroller
        ? scroller.getBoundingClientRect()
        : { top: 0, height: window.innerHeight };
      const h = view.height || 1;
      const min = minNow();
      return rows.map((row) => {
        const box = row.getBoundingClientRect();
        const top = box.top - view.top;
        const tall = box.height || 1;
        // Full once the row's top reaches the fill line, or once the whole row is on screen if it's tall
        const fullAt = Math.max(0, Math.min(h * fill, h - tall));
        const grow = smooth(clamp01((h - top) / Math.max(1, h - fullAt)));
        const leave = shrinkOnExit
          ? smooth(clamp01((-tall * 0.08 - top) / (tall * 0.85)))
          : 0;
        return min + (1 - min) * grow * (1 - leave);
      });
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      const goal = targets();
      const min = minNow();
      const k = 1 - Math.exp(-dt * rate);
      let moving = false;
      goal.forEach((g, i) => {
        const next = current[i] + (g - current[i]) * k;
        current[i] = Math.abs(g - next) < 0.0006 ? g : next;
        if (current[i] !== g) moving = true;
        draw(i, current[i], min);
      });
      if (moving && visible) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    rows.forEach((_, i) => draw(i, current[i], minNow()));
    kick();
    eventTarget.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) kick();
      },
      { root: scroller, rootMargin: "15% 0px" },
    );
    io.observe(root);
    const ro = new ResizeObserver(kick);
    ro.observe(root);
    return () => {
      cancelAnimationFrame(raf);
      eventTarget.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      io.disconnect();
      ro.disconnect();
    };
  }, [reduce, count, imageKey, lo, fill, soft, zoomAmount, shrinkOnExit]);

  // Titles slide up the first time each row comes into view
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !intro || reduce) return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".sws-row"));
    root.setAttribute("data-ready", "");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        });
      },
      { root: scrollParent(root), threshold: 0.12 },
    );
    rows.forEach((row) => {
      if (!row.hasAttribute("data-in")) io.observe(row);
    });
    return () => {
      io.disconnect();
      root.removeAttribute("data-ready");
    };
  }, [intro, reduce, count]);

  // Keyboard users land on rows before they've scrolled into view; show them straight away
  const reveal = (e: FocusEvent<HTMLElement>) =>
    e.currentTarget.setAttribute("data-in", "");

  const headingLines = titleLines(heading);
  const headingId = `sws-${
    headingLines
      .join("-")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 32) || "work"
  }`;
  const titleStack = family || "var(--font-heading), sans-serif";
  const vars = {
    "--sws-bg": backgroundColor,
    "--sws-ink": inkColor,
    "--sws-accent": accentColor,
    "--sws-muted": `color-mix(in srgb, ${inkColor} 58%, transparent)`,
    "--sws-line": `color-mix(in srgb, ${inkColor} 18%, transparent)`,
    "--sws-wash": `color-mix(in srgb, ${inkColor} 7%, transparent)`,
    "--sws-title": titleStack,
    "--sws-body": fontFamily || titleStack,
    "--sws-weight": titleWeight,
    "--sws-text": `${Math.min(50, Math.max(20, Number(textWidth) || 32))}%`,
    "--sws-aspect": String(Math.max(0.4, Number(aspect) || 1.6)),
    "--sws-radius": `${Math.max(0, Number(radius) || 0)}px`,
  } as CSSProperties;

  return (
    <section
      ref={rootRef}
      className={["sws", className].filter(Boolean).join(" ")}
      id="case-study-gallery" aria-labelledby={headingLines.length ? headingId : undefined}
      data-hover={hoverZoom ? "" : undefined}
      style={{ ...vars, ...style }}
    >
      <style>{CSS}</style>
      <div className="sws-in">
        {(headingLines.length > 0 || kicker || ctaLabel) && (
          <header className="sws-head">
            <div>
              {kicker && <p className="sws-kicker">{kicker}</p>}
              {headingLines.length > 0 && (
                <h2 className="sws-heading" id={headingId}>
                  {headingLines.map((line, k) => (
                    <Fragment key={k}>
                      {k > 0 && " "}
                      <span className="sws-hl">
                        {line}
                        {showIndex &&
                          k === headingLines.length - 1 &&
                          count > 0 && (
                            <span className="sws-count" aria-hidden>
                              ({pad2(count)})
                            </span>
                          )}
                      </span>
                    </Fragment>
                  ))}
                </h2>
              )}
            </div>
            {ctaLabel && (
              <a className="sws-cta" href={ctaHref || "#"}>
                {ctaLabel}
                <Arrow />
              </a>
            )}
          </header>
        )}
        <ol className="sws-list">
          {list.map((p, i) => {
            const title = p.lines.map((line, k) => (
              <Fragment key={k}>
                {k > 0 && " "}
                <span className="sws-line">
                  <span style={{ "--k": k } as CSSProperties}>{line}</span>
                </span>
              </Fragment>
            ));
            return (
              <li key={i} className="sws-row" onFocus={reveal}>
                <div className="sws-copy">
                  {(showIndex || p.year) && (
                    <div className="sws-top sws-fade">
                      {showIndex && (
                        <span className="sws-index" aria-hidden>
                          {pad2(i + 1)}
                        </span>
                      )}
                      {p.year && <span className="sws-year">{p.year}</span>}
                    </div>
                  )}
                  <h3 className="sws-title">
                    {p.href ? (
                      <a className="sws-link" href={p.href}>
                        {title}
                      </a>
                    ) : (
                      title
                    )}
                  </h3>
                  {p.role && <p className="sws-role sws-fade">{p.role}</p>}
                  {(p.description || p.href) && (
                    <div className="sws-foot sws-fade">
                      {p.description && (
                        <p className="sws-desc">{p.description}</p>
                      )}
                      {p.href && (
                        <span className="sws-go" aria-hidden>
                          View project
                          <Arrow />
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div className="sws-media">
                  <div
                    className="sws-frame"
                    
                  >
                    <div className="sws-zoom">
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element -- any image URL, on any site
                        <img
                          className="sws-img"
                          src={p.image}
                          alt={p.alt}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          
                        />
                      ) : (
                        <div className="sws-empty" />
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default SelectedWorkScroll;
