"use client";

import { useEffect, useRef } from "react";
import { technologies } from "./technology-stack";
import "./technology-icon-cloud.css";

const icons = Object.values(technologies);
const goldenAngle = Math.PI * (3 - Math.sqrt(5));
const points = icons.map((_, index) => {
  const y = 1 - (2 * index + 1) / icons.length;
  const radius = Math.sqrt(1 - y * y);
  const angle = index * goldenAngle;
  return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
});

function project(point: (typeof points)[number], yaw: number, pitch: number) {
  const x = point.x * Math.cos(yaw) + point.z * Math.sin(yaw);
  const z = -point.x * Math.sin(yaw) + point.z * Math.cos(yaw);
  const y = point.y * Math.cos(pitch) - z * Math.sin(pitch);
  const depth = (point.y * Math.sin(pitch) + z * Math.cos(pitch) + 1) / 2;
  const perspective = 0.85 + depth * 0.15;
  return {
    transform: `translate3d(calc(-50% + ${x * 39 * perspective}cqw), calc(-50% + ${y * 39 * perspective}cqw), 0) scale(${0.55 + depth * 0.45})`,
    opacity: 0.28 + depth * 0.72,
    zIndex: Math.round(depth * 100),
  };
}

export function TechnologyIconCloud() {
  const cloudRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cloud = cloudRef.current;
    if (!cloud) return;
    const items = Array.from(cloud.querySelectorAll<HTMLElement>(".technology-cloud-icon"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let yaw = 0;
    let pitch = -0.28;
    let frame = 0;
    let lastTime = 0;
    let visible = false;
    let pointerX = 0;
    let pointerY = 0;
    let speed = 0.00045;

    const draw = () => items.forEach((item, index) => {
      const style = project(points[index], yaw, pitch);
      item.style.transform = style.transform;
      item.style.opacity = String(style.opacity);
      const depth = String(style.zIndex);
      if (item.style.zIndex !== depth) item.style.zIndex = depth;
    });

    const animate = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
      const easing = 1 - Math.exp(-elapsed / 220);
      speed += (0.00045 + pointerX * 0.00018 - speed) * easing;
      yaw = (yaw + elapsed * speed) % (Math.PI * 2);
      pitch += (-0.28 + pointerY * 0.45 - pitch) * easing;
      draw();
      lastTime = time;
      frame = requestAnimationFrame(animate);
    };

    const updateAnimation = () => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible && !document.hidden && !reducedMotion.matches) frame = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });
    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = cloud.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
      pointerY = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    };
    const pointerLeave = () => { pointerX = 0; pointerY = 0; };

    observer.observe(cloud);
    document.addEventListener("visibilitychange", updateAnimation);
    reducedMotion.addEventListener("change", updateAnimation);
    cloud.addEventListener("pointermove", pointerMove);
    cloud.addEventListener("pointerleave", pointerLeave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateAnimation);
      reducedMotion.removeEventListener("change", updateAnimation);
      cloud.removeEventListener("pointermove", pointerMove);
      cloud.removeEventListener("pointerleave", pointerLeave);
    };
  }, []);

  return (
    <div ref={cloudRef} className="technology-icon-cloud" aria-hidden="true">
      {icons.map(({ name, Logo }, index) => (
        <span className="technology-cloud-icon" key={name} title={name} style={project(points[index], 0, -0.28)}>
          <Logo focusable="false" />
        </span>
      ))}
    </div>
  );
}
