"use client";

/* cms-page-fields */
import { PageNativeImage } from "@/components/cms/PageContent";
import { useEffect, useRef, useState } from "react";

export interface PerspectiveMarqueeProps {
  items: { name: string; file: string }[];
  rotateY?: number;
  rotateX?: number;
  perspective?: number;
  pixelsPerFrame?: number;
  speed?: number;
  paused?: boolean;
}

export function PerspectiveMarquee({ items, rotateY = -28, rotateX = 8, perspective = 1200, pixelsPerFrame = 2, speed = 1, paused = false }: PerspectiveMarqueeProps) {
  const [frame, setFrame] = useState(0);
  const elapsed = useRef(0);
  useEffect(() => {
    if (paused) return;
    let request = 0;
    let previous: number | undefined;
    const animate = (time: number) => {
      if (previous !== undefined && !document.hidden) elapsed.current += Math.min(time - previous, 64);
      previous = time;
      setFrame(elapsed.current * .03);
      request = requestAnimationFrame(animate);
    };
    request = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(request);
  }, [paused]);
  const itemWidth = 240;
  const totalWidth = items.length * itemWidth;
  const offset = totalWidth ? -((frame * pixelsPerFrame * speed) % totalWidth) : 0;
  return <div style={{ position: "absolute", inset: 0, background: "transparent", display: "flex", alignItems: "center", overflow: "hidden", perspective, maskImage: "linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent),linear-gradient(180deg,transparent,#000 25%,#000 75%,transparent)", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}>
    <div style={{ width: "100%", transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`, transformStyle: "preserve-3d" }}>
      <div style={{ display: "flex", width: "max-content", transform: `translateX(${offset}px)` }}>
        {[...items, ...items, ...items].map((item, index) => {
          const center = index * itemWidth + itemWidth / 2 + offset;
          const distance = Math.min(1, Math.abs((center - 600) / 600));
          const edgeBlur = distance > 0.88 ? (distance - 0.88) * 6 : 0;
          return <div key={`${index}-${item.name}`} style={{ width: itemWidth, flexShrink: 0, padding: "0 14px", filter: edgeBlur > 0 ? `blur(${edgeBlur.toFixed(1)}px)` : "none", opacity: Math.max(0.4, 1 - distance * 0.4) }}>
            <div style={{ height: 112, background: "#ffffff", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 20px", boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)", border: "1px solid rgba(0, 0, 0, 0.05)" }}>
              <PageNativeImage field="87a7c7ac9_1" section="remocn perspective marquee" src={`/images/${item.file}`} alt={item.name} width={180} height={80} style={{ width: "100%", height: "100%", maxHeight: 72, objectFit: "contain" }} />
            </div>
          </div>;
        })}
      </div>
    </div>
  </div>;
}

export default PerspectiveMarquee;
