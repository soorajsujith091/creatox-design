"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { PageImage } from "@/components/cms/PageContent";

type WheelPhoto = { image: string; title: string; slug: string; contain: boolean; href?: string; imageClassName?: string };

const rings = [
  { className: "block sm:hidden", size: 44, radius: 150, x: 50, count: 19, pad: 30 },
  { className: "hidden sm:block lg:hidden", size: 28, radius: 120, x: 30, count: 24, pad: 28 },
  { className: "hidden lg:block", size: 19.5, radius: 103, x: 20, count: 29, pad: 8 },
];

export function PhotoWheel({ items, children, gallery = false, showArrows = false }: { items: WheelPhoto[]; children: ReactNode; gallery?: boolean; showArrows?: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const step = useRef<(direction: number) => void>(() => {});
  const pause = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    pause.current = paused;
  }, [paused]);

  useEffect(() => {
    const box = frame.current;
    if (!box || !items.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wheels = Array.from(box.querySelectorAll<HTMLElement>("[data-wheel]"), wheel => ({
      rotate: gsap.quickSetter(wheel, "rotation", "deg"),
      radius: Number(wheel.dataset.wheel),
    }));
    let visible = false;
    let hover = false;
    let direction = 1;
    let travel = 0;
    let goal = 0;
    let pace = 0;
    let dragX: number | undefined;
    let introPlayed = false;
    const intro = { angle: 0 };

    const render = () => {
      const width = Math.max(box.clientWidth, 1);
      wheels.forEach(wheel => wheel.rotate(intro.angle + travel / (width * wheel.radius / 100) * 180 / Math.PI));
    };

    const tick = (_time: number, delta: number) => {
      if (!visible) return;
      const seconds = Math.min(delta / 1000, .05);
      const speed = reduced.matches || pause.current || hover || dragX !== undefined ? 0 : direction * box.clientWidth * .04;
      pace += (speed - pace) * (1 - Math.exp(-seconds * 2.2));
      goal += pace * seconds;
      travel += (goal - travel) * (1 - Math.exp(-seconds * 5));
      render();
    };

    const context = gsap.context(() => {}, box);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) gsap.ticker.add(tick);
      else gsap.ticker.remove(tick);
      if (!visible || introPlayed || reduced.matches) return;
      introPlayed = true;
      context.add(() => {
        gsap.fromTo(intro, { angle: -55 }, { angle: 0, duration: 2.6, ease: "power4.out", onUpdate: render });
        gsap.fromTo(box.querySelectorAll("[data-wheel-photo]"), { scale: .65, opacity: 0 }, {
          scale: 1, opacity: 1, duration: 1.45, stagger: { each: .035, from: "center" }, ease: "power4.out",
        });
      });
    });
    observer.observe(box);

    const push = (distance: number) => {
      if (!distance) return;
      direction = Math.sign(distance);
      goal += distance;
      if (reduced.matches) {
        travel = goal;
        render();
      }
    };

    step.current = (direction) => {
      const activeRing = window.innerWidth < 640 ? rings[0] : window.innerWidth < 1024 ? rings[1] : rings[2];
      const distance = 2 * Math.PI * box.clientWidth * activeRing.radius / 100 / activeRing.count;
      push(direction * distance);
    };

    const onWheel = (event: WheelEvent) => {
      if (!event.shiftKey && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      push(event.deltaMode === 1 ? (event.deltaX || event.deltaY) * 16 : event.deltaX || event.deltaY);
    };
    const onPointerEnter = (event: PointerEvent) => { hover = event.pointerType !== "touch" && (event.target as Element).closest("[data-wheel-photo]") !== null; };
    const onPointerLeave = () => { hover = false; dragX = undefined; };
    const onPointerDown = (event: PointerEvent) => { if (event.pointerType === "touch") dragX = event.clientX; };
    const onPointerMove = (event: PointerEvent) => {
      if (dragX === undefined) return;
      push(dragX - event.clientX);
      dragX = event.clientX;
    };
    const onPointerEnd = () => { dragX = undefined; };

    box.addEventListener("wheel", onWheel, { passive: false });
    box.addEventListener("pointerover", onPointerEnter);
    box.addEventListener("pointerleave", onPointerLeave);
    box.addEventListener("pointerdown", onPointerDown);
    box.addEventListener("pointermove", onPointerMove);
    box.addEventListener("pointerup", onPointerEnd);
    box.addEventListener("pointercancel", onPointerEnd);
    return () => {
      step.current = () => {};
      gsap.ticker.remove(tick);
      observer.disconnect();
      context.revert();
      box.removeEventListener("wheel", onWheel);
      box.removeEventListener("pointerover", onPointerEnter);
      box.removeEventListener("pointerleave", onPointerLeave);
      box.removeEventListener("pointerdown", onPointerDown);
      box.removeEventListener("pointermove", onPointerMove);
      box.removeEventListener("pointerup", onPointerEnd);
      box.removeEventListener("pointercancel", onPointerEnd);
    };
  }, [items.length]);

  return (
    <div ref={frame} className="service-photo-wheel">
      {gallery || showArrows ? (
        <header className="service-works-header">
          {children}
          {items.length > 1 && (
            <div className="case-gallery-arrows" role="group" aria-label="Gallery navigation">
              <button type="button" aria-label="Previous image" onClick={() => step.current(-1)}><ArrowLeft size={16} aria-hidden="true" /></button>
              <button type="button" aria-label="Next image" onClick={() => step.current(1)}><ArrowRight size={16} aria-hidden="true" /></button>
            </div>
          )}
          <ul className="sr-only">
            {items.map((item, index) => <li key={index}>{item.title}</li>)}
          </ul>
        </header>
      ) : children}
      {items.length > 0 && rings.map(ring => (
        <div key={ring.radius} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${ring.className}`}>
          <div data-wheel={ring.radius} className="absolute" style={{ left: `${ring.x}cqw`, bottom: `calc(${ring.pad}svh + ${ring.size / 2 + ring.radius}cqw)` }}>
            {Array.from({ length: ring.count }, (_, index) => {
              const project = items[index % items.length];
              const angle = -(index * 360) / ring.count;
              return (
                <div key={index} className="absolute left-0 top-0 aspect-square origin-top-left" style={{ width: `${ring.size}cqw`, transform: `rotate(${angle}deg) translateY(${ring.radius}cqw) translate(-50%, -50%)` }}>
                  {gallery ? (
                    <div data-wheel-photo className="pointer-events-auto relative block size-full overflow-hidden">
                      <PageImage field="748fdfbe0_4" section="page content" src={project.image} alt={project.title} fill draggable={false} sizes="(max-width: 639px) 44vw, (max-width: 1023px) 28vw, 20vw" unoptimized={project.image.startsWith("https://")} className="object-contain" />
                    </div>
                  ) : (
                    <Link href={project.href ?? `/works/${project.slug}/`} tabIndex={-1} data-wheel-photo className={`pointer-events-auto relative block size-full overflow-hidden ${project.imageClassName ? "bg-transparent" : "bg-white/5"}`}>
                      <Image src={project.image} alt="" fill draggable={false} sizes="(max-width: 639px) 44vw, (max-width: 1023px) 28vw, 20vw" unoptimized={project.image.startsWith("https://")} className={project.imageClassName ?? (project.contain ? "bg-white object-contain p-6" : "object-cover")} />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {items.length > 0 && (
        <button type="button" className="service-photo-wheel-pause" aria-label={paused ? "Play photo wheel" : "Pause photo wheel"} onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  );
}
