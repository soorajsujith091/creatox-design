"use client";

import React from "react";
import type { ReactNode } from "react";

interface ContactHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  children: ReactNode;
}

export function ContactHero({
  eyebrow = "Get in touch",
  title,
  description,
  children,
}: ContactHeroProps) {
  const words = title.split(" ");
  const shimmerStartIndex = Math.max(0, words.length - 3);

  return (
    <section className="ip-hero ip-hero-compact ip-hero-contact relative overflow-hidden">
      {children}
      <style>{`
        @keyframes cxContactGridDrift {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 0 64px;
          }
        }
        @keyframes cxContactOrbFloat {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.85;
          }
          100% {
            transform: translate3d(-24px, 18px, 0) scale(1.12);
            opacity: 1;
          }
        }
        @keyframes cxContactDropIn {
          0% {
            transform: translateY(-48px) rotateX(-22deg);
            opacity: 0;
          }
          100% {
            transform: translateY(0) rotateX(0deg);
            opacity: 1;
          }
        }
        @keyframes cxContactTagDropIn {
          0% {
            transform: translateY(-48px) rotateX(-22deg);
            letter-spacing: 0.14em;
            opacity: 0;
          }
          100% {
            transform: translateY(0) rotateX(0deg);
            letter-spacing: 0.24em;
            opacity: 1;
          }
        }
        @keyframes cxContactWarmShimmer {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 100% 50%;
          }
        }
        .cx-contact-grid {
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 64px 64px;
          transform: perspective(900px) rotateX(60deg);
          transform-origin: center top;
          mask-image: radial-gradient(ellipse 75% 75% at 50% 35%, black 25%, transparent 90%);
          -webkit-mask-image: radial-gradient(ellipse 75% 75% at 50% 35%, black 25%, transparent 90%);
          animation: cxContactGridDrift 22s linear infinite;
        }
        .cx-contact-orb {
          background: rgba(217, 78, 59, 0.14);
          filter: blur(120px);
          animation: cxContactOrbFloat 8s ease-in-out infinite alternate;
        }
        .cx-contact-tag {
          animation: cxContactTagDropIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;
        }
        .cx-contact-word {
          display: inline-block;
          animation: cxContactDropIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cx-contact-shimmer {
          background-image: linear-gradient(90deg, #FFFFFF 0%, #F4A28C 35%, #D94E3B 65%, #FFFFFF 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation:
            cxContactDropIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) both,
            cxContactWarmShimmer 5s ease-in-out 1.4s infinite alternate;
        }
        .cx-contact-sub {
          animation: cxContactDropIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.60s both;
        }
        @media (prefers-reduced-motion: reduce) {
          .cx-contact-grid,
          .cx-contact-orb,
          .cx-contact-tag,
          .cx-contact-word,
          .cx-contact-shimmer,
          .cx-contact-sub {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Ambient 3D Perspective Architectural Grid */}
      <div
        aria-hidden="true"
        className="cx-contact-grid pointer-events-none absolute inset-x-0 -top-24 bottom-0 z-0"
      />

      {/* Ambient Terracotta Radial Glow Orb */}
      <div
        aria-hidden="true"
        className="cx-contact-orb pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full z-0"
      />

      {/* Hero Text Container */}
      <div
        className="relative z-10 site-gutter"
        style={{ perspective: "1000px" }}
      >
        <span className="ip-eyebrow cx-contact-tag inline-block font-mono">
          [ {eyebrow.toUpperCase()} ]
        </span>
        <h1>
          {words.map((word, idx) => {
            const delay = `${(0.15 + idx * 0.065).toFixed(3)}s`;
            const isShimmer = idx >= shimmerStartIndex;
            return (
              <React.Fragment key={`${word}-${idx}`}>
                <span
                  className={isShimmer ? "cx-contact-shimmer inline-block" : "cx-contact-word"}
                  style={{ animationDelay: isShimmer ? `${delay}, 1.4s` : delay }}
                >
                  {word}
                </span>
                {idx < words.length - 1 ? " " : ""}
              </React.Fragment>
            );
          })}
        </h1>
        <p className="cx-contact-sub">{description}</p>
      </div>
    </section>
  );
}
