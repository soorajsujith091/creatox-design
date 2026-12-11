"use client";

import Image from "next/image";
import { Activity, ArrowUpRight, AudioLines, BarChart3, Megaphone, Pause, Play, Search, Sparkles, Users } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";
import "./orbit-cards-hero.css";

const cards = [
  { angle: -18, height: -34, label: "Strategy", detail: "Find your direction", Icon: Sparkles },
  { angle: -5, height: 102, label: "Content", detail: "Create a connection", Icon: Activity },
  { angle: 47, height: 44, label: "Campaigns", detail: "Reach the right people", Icon: Megaphone },
  { angle: -42, height: 86, image: "/images/expertise/social-connections.png" },
  { angle: 54, height: 156, image: "/images/expertise/campaign-momentum.jpeg" },
  { angle: -104, height: -30, label: "Search", detail: "Help people find you", Icon: Search },
  { angle: 112, height: -22, image: "/images/expertise/branding-glass.jpeg" },
  { angle: 117, height: 120, label: "Audience", detail: "Build lasting reach", Icon: Users },
  { angle: 166, height: 20, label: "Performance", detail: "Measure what matters", Icon: BarChart3 },
];

export function OrbitCardsHeroScene() {
  const badgePathId = useId();
  const [paused, setPaused] = useState(false);

  return (
    <div className="cx-orbit-scene" data-paused={paused}>
      <div className="cx-orbit-art" aria-hidden="true">
        <svg className="cx-orbit-connectors" viewBox="0 0 1200 540" preserveAspectRatio="none">
          <path pathLength="1" d="M167 179C170 263 234 300 397 318" />
          <path pathLength="1" d="M1030 225C1024 313 938 344 807 361" />
        </svg>
        <div className="cx-orbit-world">
          <Image
            className="cx-orbit-portrait"
            src="/images/market-grow-orbit-portrait.webp"
            alt=""
            width={720}
            height={537}
            sizes="(max-width: 600px) 84vw, 640px"
            priority
          />
          <div className="cx-orbit-ring">
            <div className="cx-orbit-track" />
            <div className="cx-orbit-spin">
              {cards.map(({ angle, height, label, detail, Icon, image }) => (
                <div
                  key={angle}
                  className="cx-orbit-card-position"
                  style={{ "--angle": `${angle}deg`, "--height": height } as CSSProperties}
                >
                  {image ? (
                    <div className="cx-orbit-panel cx-orbit-panel-image" style={{ backgroundImage: `url(${image})` }} />
                  ) : (
                    <div className="cx-orbit-panel">
                      {Icon && <Icon className="cx-orbit-panel-icon" />}
                      <span><strong>{label}</strong><small>{detail}</small></span>
                    </div>
                  )}
                  <div className="cx-orbit-panel cx-orbit-panel-back" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="cx-orbit-float cx-orbit-float-left">
          <AudioLines />
          <strong>Reach the right people.</strong>
          <small>Strategy with a clear purpose.</small>
        </div>
        <div className="cx-orbit-float cx-orbit-float-right">
          <ArrowUpRight />
          <strong>Turn attention into growth.</strong>
          <small>Make every campaign count.</small>
        </div>
        <div className="cx-orbit-badge">
          <svg viewBox="0 0 100 100">
            <defs><path id={badgePathId} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0" /></defs>
            <text><textPath href={`#${badgePathId}`} textLength="237">CREATOX · MARKET &amp; GROW · </textPath></text>
          </svg>
          <Sparkles />
        </div>
      </div>
      <button className="cx-orbit-toggle" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play hero animation" : "Pause hero animation"}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}
