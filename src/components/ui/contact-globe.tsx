"use client";

import { useEffect, useRef } from "react";

type Coordinate = [longitude: number, latitude: number];
type Vector = [x: number, y: number, z: number];

const radians = Math.PI / 180;
function worldPoint(longitude: number, latitude: number): Vector {
  const lon = longitude * radians;
  const lat = latitude * radians;
  return [Math.sin(lon) * Math.cos(lat), Math.sin(lat), Math.cos(lon) * Math.cos(lat)];
}

const grid = [
  ...Array.from({ length: 12 }, (_, index) =>
    Array.from({ length: 91 }, (_, step) => worldPoint(index * 30, step * 2 - 90))),
  ...Array.from({ length: 11 }, (_, index) =>
    Array.from({ length: 181 }, (_, step) => worldPoint(step * 2 - 180, index * 15 - 75))),
];
const studio = worldPoint(75.37, 11.87);

export function ContactGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotation = useRef(75.37 * radians);
  const drag = useRef<number | null>(null);
  const redraw = useRef<() => void>(() => {});
  const paused = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    let borders: Vector[][] = [];
    let visible = false;
    let frame = 0;
    let previous = 0;
    let size = 0;
    const tiltSin = Math.sin(15 * radians);
    const tiltCos = Math.cos(15 * radians);

    function draw() {
      const center = size / 2;
      const radius = center * .9;
      if (!ctx || radius <= 0) return;
      const yawSin = Math.sin(rotation.current);
      const yawCos = Math.cos(rotation.current);
      const project = ([x, y, z]: Vector): Vector => {
        const depth = z * yawCos + x * yawSin;
        return [
          center + radius * (x * yawCos - z * yawSin),
          center - radius * (y * tiltCos - depth * tiltSin),
          depth * tiltCos + y * tiltSin,
        ];
      };

      ctx.clearRect(0, 0, size, size);
      const shade = ctx.createRadialGradient(center * .7, center * .56, 0, center, center, radius);
      shade.addColorStop(0, "#4c1426");
      shade.addColorStop(.7, "#230d1a");
      shade.addColorStop(1, "#110912");
      ctx.beginPath();
      ctx.arc(center, center, radius, 0, Math.PI * 2);
      ctx.fillStyle = shade;
      ctx.fill();
      ctx.strokeStyle = "#f183a578";
      ctx.stroke();

      function drawLines(lines: Vector[][], color: string) {
        if (!ctx) return;
        ctx.beginPath();
        for (const line of lines) {
          let previousPoint: Vector | undefined;
          for (const point of line) {
            const [x, y, depth] = project(point);
            if (depth >= 0) {
              if (previousPoint && previousPoint[2] >= 0) ctx.lineTo(x, y);
              else ctx.moveTo(x, y);
            }
            previousPoint = [x, y, depth];
          }
        }
        ctx.strokeStyle = color;
        ctx.stroke();
      }

      drawLines(grid, "#ef7d9b43");
      drawLines(borders, "#fca4b5a8");
      const [pinX, pinY, pinDepth] = project(studio);
      if (pinDepth > 0) {
        ctx.beginPath();
        ctx.arc(pinX, pinY, 7, 0, Math.PI * 2);
        ctx.fillStyle = "#ff415853";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pinX, pinY, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#ff9aab";
        ctx.fill();
      }
    }

    function tick(now: number) {
      frame = 0;
      if (!visible || media.matches || paused.current || drag.current !== null) return;
      if (previous) rotation.current += Math.min(now - previous, 50) * .00015;
      previous = now;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function refresh() {
      draw();
      if (!visible || media.matches || paused.current || drag.current !== null) {
        cancelAnimationFrame(frame);
        frame = previous = 0;
      } else if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    }
    redraw.current = refresh;

    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = Math.round(size * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    });
    resize.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    media.addEventListener("change", refresh);

    // Natural Earth boundaries via world-atlas, stored locally as quantized coordinates.
    fetch("/images/contact-world-borders.json", { signal: controller.signal })
      .then(async response => response.ok ? await response.json() as Coordinate[][] : [])
      .then(lines => {
        if (controller.signal.aborted) return;
        borders = lines.map(line => line.map(([lon, lat]) => worldPoint(lon / 100, lat / 100)));
        draw();
      })
      .catch(() => {});

    return () => {
      controller.abort();
      resize.disconnect();
      observer.disconnect();
      media.removeEventListener("change", refresh);
      cancelAnimationFrame(frame);
      redraw.current = () => {};
    };
  }, []);

  return (
    <figure className="cx-contact-globe">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        aria-label="Interactive globe. Drag or use the arrow keys to rotate. Press Space to pause or resume automatic rotation."
        onKeyDown={event => {
          if (event.key === " ") {
            event.preventDefault();
            if (event.repeat) return;
            paused.current = !paused.current;
          } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            rotation.current += event.key === "ArrowLeft" ? .12 : -.12;
          } else {
            return;
          }
          redraw.current();
        }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = event.clientX;
          redraw.current();
        }}
        onPointerMove={event => {
          if (!event.isPrimary || drag.current === null) return;
          rotation.current -= (event.clientX - drag.current) * .008;
          drag.current = event.clientX;
          redraw.current();
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          redraw.current();
        }}
      />
      <figcaption>Kannur, Kerala</figcaption>
    </figure>
  );
}
