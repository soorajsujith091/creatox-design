"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function AetherFlowBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    const hero = canvas.closest("section");
    if (!ctx || !hero) return;

    let width = 1;
    let height = 1;
    let particles: Particle[] = [];
    let pointer: { x: number; y: number } | null = null;
    let visible = typeof IntersectionObserver === "undefined";
    let frame = 0;
    let lastPaint = 0;

    const paint = (step: number) => {
      ctx.clearRect(0, 0, width, height);
      const linkRadius = width < 600 ? 78 : 128;
      const linkRadiusSquared = linkRadius ** 2;
      ctx.lineWidth = .8;

      for (const particle of particles) {
        if (pointer) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 1 && distance < 128) {
            const push = .8 * (1 - distance / 128) * step / distance;
            particle.x += dx * push;
            particle.y += dy * push;
          }
        }
        particle.x = (particle.x + particle.vx * step + width) % width;
        particle.y = (particle.y + particle.vy * step + height) % height;
      }

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex];
          const distanceSquared = (particle.x - other.x) ** 2 + (particle.y - other.y) ** 2;
          if (distanceSquared >= linkRadiusSquared) continue;
          ctx.strokeStyle = `rgba(248, 52, 80, ${.45 * (1 - distanceSquared / linkRadiusSquared)})`;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        }

        ctx.fillStyle = "#ff788e";
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const count = Math.min(width < 600 ? 30 : 82, Math.max(18, Math.round(width * height / 9500)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - .5) * .36,
        vy: (Math.random() - .5) * .36,
        radius: .65 + Math.random() * .95,
      }));
      paint(0);
    };

    const tick = (now: number) => {
      if (now - lastPaint >= 32) {
        paint(lastPaint ? Math.min(2, (now - lastPaint) / 16.7) : 0);
        lastPaint = now;
      }
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      lastPaint = 0;
      frame = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const onPointerLeave = () => { pointer = null; };
    const visibility = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const size = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);

    resize();
    sync();
    visibility?.observe(hero);
    size?.observe(canvas);
    if (!size) window.addEventListener("resize", resize);
    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(frame);
      visibility?.disconnect();
      size?.disconnect();
      window.removeEventListener("resize", resize);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", sync);
      ctx.clearRect(0, 0, width, height);
    };
  }, [reducedMotion]);

  return (
    <div className="aether-flow-background" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
