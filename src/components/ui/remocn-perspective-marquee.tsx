"use client";

/* cms-page-fields */
import { PageNativeImage } from "@/components/cms/PageContent";

export interface PerspectiveMarqueeProps {
  items: { name: string; file?: string; sunitha?: boolean }[];
  rotateY?: number;
  rotateX?: number;
  perspective?: number;
  pixelsPerFrame?: number;
  speed?: number;
  paused?: boolean;
  reverse?: boolean;
}

export function PerspectiveMarquee({ items, rotateY = -28, rotateX = 8, perspective = 1200, pixelsPerFrame = 2, speed = 1, paused = false, reverse = false }: PerspectiveMarqueeProps) {
  const itemWidth = 190;
  const duration = items.length * itemWidth / Math.max(1, 30 * pixelsPerFrame * speed);
  return <div style={{ position: "absolute", inset: 0, background: "transparent", display: "flex", alignItems: "center", overflow: "hidden", perspective, maskImage: "linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent),linear-gradient(180deg,transparent,#000 25%,#000 75%,transparent)", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}>
    <div style={{ width: "100%", transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`, transformStyle: "preserve-3d" }}>
      <div className="brand-perspective-track" style={{ display: "flex", width: "max-content", animationName: "brand-perspective-scroll", animationTimingFunction: "linear", animationIterationCount: "infinite", animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal", animationPlayState: paused ? "paused" : "running" }}>
        {[...items, ...items, ...items].map((item, index) => {
          return <div key={`${index}-${item.name}`} style={{ width: itemWidth, flexShrink: 0, padding: "0 10px" }}>
            <div style={{ height: 88, background: "#ffffff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", padding: "12px 16px", boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)", border: "1px solid rgba(0, 0, 0, 0.05)" }}>
              {item.sunitha ? <span className="home-marquee-sunitha-logo" role="img" aria-label={item.name} /> : item.file ? <PageNativeImage field="87a7c7ac9_1" section="remocn perspective marquee" src={`/images/${item.file}`} alt={item.name} width={144} height={64} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", maxHeight: 56, objectFit: "contain" }} /> : <span className="home-marquee-client-name">{item.name}</span>}
            </div>
          </div>;
        })}
      </div>
    </div>
  </div>;
}

export default PerspectiveMarquee;
