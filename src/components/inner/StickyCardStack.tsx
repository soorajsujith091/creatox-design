"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface StackCardItem {
  id?: string;
  image: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  tags?: string[];
}

interface StickyCardStackProps {
  items: (StackCardItem | string)[];
  sectionTitle?: string;
  sectionEyebrow?: string;
  className?: string;
  imageOnly?: boolean;
  albumMode?: boolean;
}

export function StickyCardStack({
  items,
  sectionTitle,
  sectionEyebrow,
  className = "",
  imageOnly = false,
  albumMode = false,
}: StickyCardStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Normalize items to StackCardItem format
  const normalizedItems: StackCardItem[] = items.map((item, index) => {
    if (typeof item === "string") {
      return {
        id: `card-${index}`,
        image: item,
      };
    }
    return item;
  });

  const isAlbum = albumMode || imageOnly;

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const cards = container.querySelectorAll<HTMLElement>(".card-item");
    if (!cards || cards.length === 0) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          const inner = card.querySelector<HTMLElement>(".card-inner") || card;
          const nextCard = cards[index + 1];

          // Card folding animation on scroll - crystal clear visibility, NO dark shading
          const animProps: gsap.TweenVars = isAlbum
            ? {
                scale: 0.95,
                rotateX: 4,
                y: -12,
                opacity: 1, // Keep 100% vivid opacity, zero dark shade
                ease: "none",
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top bottom",
                  end: "top 10vh",
                  scrub: true,
                },
              }
            : {
                scale: 0.94,
                opacity: 0.85,
                ease: "none",
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top bottom",
                  end: "top 10vh",
                  scrub: true,
                },
              };

          gsap.to(inner, animProps);
        }
      });
    }, container);

    return () => ctx.revert();
  }, [items, isAlbum]);

  const maxCardWidth = isAlbum ? "1280px" : "1200px";
  const cardHeight = isAlbum ? "clamp(480px, 82vh, 760px)" : "80vh";

  return (
    <div
      ref={containerRef}
      className={`stack-section ${className}`}
      style={{
        backgroundColor: "var(--stack-section-background, #121212)",
        padding: "80px 0 140px",
        position: "relative",
        overflow: "visible",
        perspective: isAlbum ? "1400px" : undefined,
      }}
    >
      {(sectionTitle || sectionEyebrow) && (
        <div
          style={{
            maxWidth: maxCardWidth,
            margin: "0 auto 60px",
            padding: "0 24px",
          }}
        >
          {sectionEyebrow && (
            <span
              style={{
                display: "inline-block",
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "12px",
                letterSpacing: "0.18em",
                color: "#DC0208",
                textTransform: "uppercase",
                marginBottom: "12px",
                fontWeight: 600,
              }}
            >
              {sectionEyebrow}
            </span>
          )}
          {sectionTitle && (
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 600,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              {sectionTitle}
            </h2>
          )}
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: isAlbum ? "48px" : "40px",
          position: "relative",
        }}
      >
        {normalizedItems.map((item, index) => {
          // Subtle organic tilt for stacked album look (-0.7deg, 0.7deg, etc.)
          const naturalTilt = isAlbum
            ? index % 2 === 0
              ? "-0.6deg"
              : "0.6deg"
            : "0deg";

          return (
            <div
              key={item.id || item.image || index}
              className="card-item group"
              style={{
                position: "sticky",
                top: "10vh",
                height: cardHeight,
                maxWidth: maxCardWidth,
                width: "100%",
                margin: "0 auto",
                padding: "0 24px",
                boxSizing: "border-box",
                zIndex: index + 1,
              }}
            >
              <div
                className="card-inner"
                style={{
                  height: "100%",
                  borderRadius: isAlbum ? "24px" : "28px",
                  overflow: "hidden",
                  backgroundColor: "#161314",
                  border: isAlbum
                    ? "1px solid rgba(255, 255, 255, 0.12)"
                    : "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: isAlbum
                    ? "0 35px 80px -15px rgba(0, 0, 0, 0.88), 0 0 1px 1px rgba(255, 255, 255, 0.1) inset"
                    : "0 25px 60px -15px rgba(0, 0, 0, 0.75), 0 0 1px 1px rgba(255, 255, 255, 0.06) inset",
                  display: isAlbum ? "block" : "grid",
                  gridTemplateColumns: isAlbum ? undefined : "1fr 1.2fr",
                  position: "relative",
                  transformOrigin: "center top",
                  transform: isAlbum ? `rotateZ(${naturalTilt})` : undefined,
                  willChange: "transform, opacity, filter",
                }}
              >
                {isAlbum ? (
                  /* Photographic Album Sheet Layout - Complete Uncropped View */
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      overflow: "hidden",
                      backgroundColor: "#0c0a0b",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {/* Atmospheric Ambient Fill Behind Photo */}
                    <div
                      style={{
                        position: "absolute",
                        inset: "-24px",
                        backgroundImage: `url(${item.image})`,
                        backgroundPosition: "center",
                        backgroundSize: "cover",
                        filter: "blur(40px) brightness(0.45) saturate(1.2)",
                        opacity: 0.4,
                        pointerEvents: "none",
                      }}
                    />

                    {/* Uncropped Photo Canvas - Full Aspect Ratio Preserved */}
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        padding: "clamp(16px, 2.5vw, 32px)",
                        boxSizing: "border-box",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 2,
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={`Creatox Album moment ${index + 1}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 90vw"
                        className="object-contain transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                        priority={index === 0}
                        unoptimized={item.image.endsWith(".svg")}
                      />
                    </div>

                    {/* Album Embossed Corner Badge */}
                    <div
                      style={{
                        position: "absolute",
                        top: "22px",
                        left: "24px",
                        background: "rgba(18, 14, 16, 0.75)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                        border: "1px solid rgba(255, 255, 255, 0.14)",
                        padding: "7px 16px",
                        borderRadius: "999px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.5)",
                        pointerEvents: "none",
                        zIndex: 4,
                      }}
                    >
                      <span
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          backgroundColor: "#DC0208",
                          boxShadow: "0 0 10px #DC0208",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: "var(--font-mono, monospace)",
                          fontSize: "11px",
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          color: "rgba(255, 255, 255, 0.95)",
                          textTransform: "uppercase",
                        }}
                      >
                        ALBUM // SHEET {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Sheet Counter Pill (Top-Right) */}
                    <div
                      style={{
                        position: "absolute",
                        top: "22px",
                        right: "24px",
                        background: "rgba(18, 14, 16, 0.75)",
                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",
                        border: "1px solid rgba(255, 255, 255, 0.14)",
                        padding: "7px 14px",
                        borderRadius: "999px",
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "rgba(255, 255, 255, 0.75)",
                        letterSpacing: "0.1em",
                        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.5)",
                        pointerEvents: "none",
                        zIndex: 4,
                      }}
                    >
                      {String(index + 1).padStart(2, "0")} / {String(normalizedItems.length).padStart(2, "0")}
                    </div>
                  </div>
                ) : (
                  /* 2-Column Editorial Card Layout */
                  <>
                    {/* Left Column: Details & Metadata */}
                    <div
                      style={{
                        padding: "clamp(28px, 5vw, 56px)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        background:
                          "linear-gradient(135deg, rgba(28, 22, 24, 0.8) 0%, rgba(18, 14, 15, 0.95) 100%)",
                        position: "relative",
                        zIndex: 2,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            marginBottom: "24px",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "var(--font-mono, monospace)",
                              fontSize: "13px",
                              letterSpacing: "0.16em",
                              color: "#DC0208",
                              fontWeight: 700,
                              textTransform: "uppercase",
                            }}
                          >
                            {item.eyebrow || `${String(index + 1).padStart(2, "0")} / ARCHIVE`}
                          </span>
                          <span
                            style={{
                              fontSize: "12px",
                              color: "rgba(255, 255, 255, 0.35)",
                              fontFamily: "var(--font-mono, monospace)",
                            }}
                          >
                            {String(index + 1).padStart(2, "0")} of {String(normalizedItems.length).padStart(2, "0")}
                          </span>
                        </div>

                        <h3
                          style={{
                            fontSize: "clamp(24px, 3.2vw, 38px)",
                            fontWeight: 600,
                            color: "#ffffff",
                            lineHeight: 1.2,
                            letterSpacing: "-0.02em",
                            marginBottom: "20px",
                          }}
                        >
                          {item.title}
                        </h3>

                        <p
                          style={{
                            fontSize: "clamp(14px, 1.2vw, 16px)",
                            color: "rgba(255, 255, 255, 0.68)",
                            lineHeight: 1.65,
                            margin: 0,
                          }}
                        >
                          {item.description}
                        </p>
                      </div>

                      {item.tags && item.tags.length > 0 && (
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "8px",
                            marginTop: "32px",
                          }}
                        >
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              style={{
                                fontSize: "12px",
                                fontWeight: 500,
                                padding: "6px 14px",
                                borderRadius: "999px",
                                backgroundColor: "rgba(255, 255, 255, 0.05)",
                                color: "rgba(255, 255, 255, 0.8)",
                                border: "1px solid rgba(255, 255, 255, 0.08)",
                                letterSpacing: "0.02em",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right Column: Full-Bleed Image Container */}
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        overflow: "hidden",
                        backgroundColor: "#0d0b0c",
                      }}
                    >
                      <div
                        className="card-image-wrap"
                        style={{
                          position: "relative",
                          width: "100%",
                          height: "100%",
                        }}
                      >
                        <Image
                          src={item.image}
                          alt={item.title || "Creatox showcase"}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
                          priority={index === 0}
                          unoptimized={item.image.endsWith(".svg")}
                        />
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background:
                              "linear-gradient(90deg, rgba(24, 21, 22, 0.4) 0%, transparent 20%, transparent 80%, rgba(0, 0, 0, 0.3) 100%)",
                            pointerEvents: "none",
                          }}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Responsive Styles for Mobile Viewports */}
      <style jsx global>{`
        @media (max-width: 860px) {
          .card-item {
            top: 8vh !important;
            height: 78vh !important;
            padding: 0 16px !important;
          }
          .card-inner {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
