"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export interface CaseStudyItem {
  id?: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  tags?: string[];
  client?: string;
  href?: string;
}

interface CaseStudies3DRotatingCarouselProps {
  items: CaseStudyItem[];
}

export function CaseStudies3DRotatingCarousel({
  items,
}: CaseStudies3DRotatingCarouselProps) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [targetIndex, setTargetIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);

  const total = items.length;

  // Smooth lerp interpolation for buttery 60fps 3D rotation
  useEffect(() => {
    let current = activeIndex;
    const animate = () => {
      const diff = targetIndex - current;
      if (Math.abs(diff) > 0.001) {
        current += diff * 0.12; // Smooth easing towards target
        setActiveIndex(current);
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        current = targetIndex;
        setActiveIndex(current);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [targetIndex]);

  // GSAP ScrollTrigger to drive targetIndex from vertical scroll
  useEffect(() => {
    if (typeof window === "undefined" || !trackRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const track = trackRef.current;
    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        // Clamp scroll progress [0, 1] strictly across items
        const rawProgress = Math.max(0, Math.min(1, self.progress));
        const indexVal = rawProgress * (total - 1);
        setTargetIndex(indexVal);
      },
    });

    return () => {
      st.kill();
    };
  }, [total]);

  const handlePrev = useCallback(() => {
    setTargetIndex((prev) => Math.max(0, Math.round(prev) - 1));
  }, []);

  const handleNext = useCallback(() => {
    setTargetIndex((prev) => Math.min(total - 1, Math.round(prev) + 1));
  }, [total]);

  const handleCardClick = useCallback((index: number, href: string) => {
    const delta = index - activeIndex;
    if (Math.abs(delta) < 0.45) {
      router.push(href);
    } else {
      setTargetIndex(index);
    }
  }, [activeIndex, router]);

  const roundedActive = Math.max(0, Math.min(total - 1, Math.round(activeIndex)));
  const activeItem = items[roundedActive] || items[0];

  return (
    <div
      ref={trackRef}
      id="case-study-gallery"
      className="case-studies-3d-track"
      style={{
        position: "relative",
        height: `${Math.max(320, total * 28)}vh`, // Responsive scroll track across all items
        backgroundColor: "#0d0b0c",
      }}
    >
      {/* Sticky Full-Viewport 3D Architectural Stage */}
      <div
        ref={stageRef}
        className="case-studies-3d-stage"
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "clamp(20px, 3.5vw, 40px) clamp(20px, 4vw, 56px)",
          boxSizing: "border-box",
          overflow: "hidden",
          background:
            "radial-gradient(ellipse 90% 65% at 50% 45%, #181416 0%, #0d0a0b 70%, #070506 100%)",
        }}
      >
        {/* Minimalist Studio Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            zIndex: 30,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "#DC0208",
                textTransform: "uppercase",
              }}
            >
              CREATOX // CASE STUDIES
            </span>
            <span
              style={{
                display: "inline-block",
                width: "4px",
                height: "4px",
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.3)",
              }}
            />
            <span
              style={{
                fontSize: "12px",
                color: "rgba(255, 255, 255, 0.45)",
                letterSpacing: "0.08em",
              }}
            >
              3D ROTATING ARCHIVE
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontFamily: "var(--font-mono, monospace)",
              fontSize: "12px",
              color: "rgba(255, 255, 255, 0.6)",
              letterSpacing: "0.1em",
            }}
          >
            <span>SELECTED STORIES</span>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: "999px",
                backgroundColor: "rgba(220, 2, 8, 0.12)",
                border: "1px solid rgba(220, 2, 8, 0.3)",
                color: "#ff4d4d",
                fontWeight: 600,
              }}
            >
              {String(roundedActive + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* 3D Cylindrical Perspective Arena */}
        <div
          className="carousel-3d-arena"
          style={{
            position: "relative",
            width: "100%",
            height: "58vh",
            minHeight: "380px",
            perspective: "1300px",
            perspectiveOrigin: "50% 48%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          {items.map((item, index) => {
            const delta = index - activeIndex;
            // Only render cards reasonably within field of view
            if (Math.abs(delta) > 3.5) return null;

            // 3D perspective geometry
            const rotateY = delta * -26; // Degrees inward tilt
            const translateX = delta * 340; // Horizontal distribution
            const translateZ = -Math.abs(delta) * 140; // Receding depth
            const scale = Math.max(0.72, 1 - Math.abs(delta) * 0.1);
            const opacity = Math.max(0.2, 1 - Math.abs(delta) * 0.28);
            const zIndex = Math.round(100 - Math.abs(delta) * 10);
            const isActive = Math.abs(delta) < 0.4;

            const targetHref = item.href || `/portfolio/${item.slug}/`;

            return (
              <div
                key={item.slug || index}
                onClick={() => handleCardClick(index, targetHref)}
                className={`carousel-card-plate ${isActive ? "is-active" : ""}`}
                title={isActive ? `Click to open ${item.title} case study` : `Click to view ${item.title}`}
                style={{
                  position: "absolute",
                  width: "clamp(260px, 24vw, 360px)",
                  height: "clamp(350px, 50vh, 480px)",
                  cursor: "pointer",
                  transformStyle: "preserve-3d",
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition: "border-color 0.4s ease, box-shadow 0.4s ease",
                }}
              >
                {/* Outer Satin Architectural Frame */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: "22px",
                    overflow: "hidden",
                    backgroundColor: "#161314",
                    border: isActive
                      ? "1px solid rgba(220, 2, 8, 0.45)"
                      : "1px solid rgba(255, 255, 255, 0.1)",
                    boxShadow: isActive
                      ? "0 30px 80px -15px rgba(0, 0, 0, 0.9), 0 0 40px -10px rgba(220, 2, 8, 0.35), 0 0 1px 1px rgba(255, 255, 255, 0.12) inset"
                      : "0 20px 50px -15px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(255, 255, 255, 0.05) inset",
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 280px, 360px"
                    className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                    priority={Math.abs(delta) < 1.5}
                    unoptimized={item.image.endsWith(".svg")}
                  />

                  {/* Top Red Laser Glow Edge on Active Card */}
                  {isActive && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "3px",
                        background:
                          "linear-gradient(90deg, transparent 0%, #DC0208 40%, #ff4d4d 50%, #DC0208 60%, transparent 100%)",
                        zIndex: 4,
                      }}
                    />
                  )}

                  {/* Gradient Overlay for Readability */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, transparent 40%, rgba(10, 8, 9, 0.85) 100%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Floating Action Prompt on Active Card Hover */}
                  {isActive && (
                    <div
                      className="card-explore-pill"
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        backgroundColor: "#DC0208",
                        color: "#ffffff",
                        padding: "10px 20px",
                        borderRadius: "999px",
                        fontSize: "13px",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        boxShadow: "0 8px 30px rgba(220, 2, 8, 0.6)",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        zIndex: 6,
                        opacity: 0,
                        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                        pointerEvents: "none",
                      }}
                    >
                      <span>Explore Project</span>
                      <ArrowUpRight size={16} />
                    </div>
                  )}

                  {/* Card Bottom Tag Details */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      left: "18px",
                      right: "18px",
                      zIndex: 3,
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: "11px",
                          fontFamily: "var(--font-mono, monospace)",
                          color: "#DC0208",
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          display: "block",
                          marginBottom: "4px",
                        }}
                      >
                        {String(index + 1).padStart(2, "0")} / STORY
                      </span>
                      <h4
                        style={{
                          fontSize: "16px",
                          fontWeight: 600,
                          color: "#ffffff",
                          margin: 0,
                          lineHeight: 1.2,
                        }}
                      >
                        {item.title}
                      </h4>
                    </div>

                    <Link
                      href={item.href || `/portfolio/${item.slug}/`}
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        backgroundColor: isActive
                          ? "#DC0208"
                          : "rgba(255, 255, 255, 0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#ffffff",
                        transition: "all 0.3s ease",
                        textDecoration: "none",
                      }}
                      aria-label={`View ${item.title} case study`}
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>

                {/* Soft Floor Reflection for Active Card */}
                {isActive && (
                  <div
                    className="card-reflection"
                    style={{
                      position: "absolute",
                      bottom: "-38px",
                      left: "10%",
                      right: "10%",
                      height: "36px",
                      background:
                        "radial-gradient(ellipse at center, rgba(220, 2, 8, 0.28) 0%, rgba(255, 255, 255, 0.1) 40%, transparent 75%)",
                      filter: "blur(12px)",
                      pointerEvents: "none",
                      zIndex: -1,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Architectural Bottom Bar & Interactive Controls */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr auto 1.2fr",
            alignItems: "flex-end",
            width: "100%",
            zIndex: 30,
            paddingTop: "16px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          {/* Bottom-Left: Active Project Editorial Label */}
          <div>
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "12px",
                color: "#DC0208",
                letterSpacing: "0.14em",
                fontWeight: 600,
                textTransform: "uppercase",
                display: "block",
                marginBottom: "6px",
              }}
            >
              {String(roundedActive + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} &nbsp;{"//"} &nbsp;
              {activeItem.tags?.[0] || "CASE STUDY"}
            </span>
            <Link
              href={activeItem.href || `/portfolio/${activeItem.slug}/`}
              style={{ textDecoration: "none", color: "inherit", display: "inline-block" }}
              aria-label={`Open ${activeItem.title} case study`}
            >
              <h3
                style={{
                  fontSize: "clamp(22px, 2.5vw, 34px)",
                  fontWeight: 600,
                  color: "#ffffff",
                  margin: 0,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  cursor: "pointer",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#ff4d4d")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
              >
                {activeItem.title}
              </h3>
            </Link>
            <p
              style={{
                fontSize: "13px",
                color: "rgba(255, 255, 255, 0.55)",
                margin: "4px 0 0",
                maxWidth: "380px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {activeItem.description}
            </p>
          </div>

          {/* Center: Tactile Navigation Controls (< View study >) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <button
              type="button"
              onClick={handlePrev}
              disabled={roundedActive === 0}
              aria-label="Previous case study"
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: roundedActive === 0 ? "rgba(255, 255, 255, 0.25)" : "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: roundedActive === 0 ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <Link
              href={activeItem.href || `/portfolio/${activeItem.slug}/`}
              style={{
                padding: "12px 24px",
                borderRadius: "999px",
                backgroundColor: "#DC0208",
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.04em",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 20px rgba(220, 2, 8, 0.4)",
                transition: "all 0.3s ease",
              }}
            >
              <span>View study</span>
              <ArrowUpRight size={16} />
            </Link>

            <button
              type="button"
              onClick={handleNext}
              disabled={roundedActive === total - 1}
              aria-label="Next case study"
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color:
                  roundedActive === total - 1
                    ? "rgba(255, 255, 255, 0.25)"
                    : "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor:
                  roundedActive === total - 1 ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Bottom-Right: Scroll Progress Tracker */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "11px",
                color: "rgba(255, 255, 255, 0.4)",
                letterSpacing: "0.12em",
              }}
            >
              SCROLL TO ROTATE
            </span>
            <div
              style={{
                width: "120px",
                height: "3px",
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderRadius: "999px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${((roundedActive + 1) / total) * 100}%`,
                  backgroundColor: "#DC0208",
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Responsive adjustments for tablet and mobile */}
      <style jsx global>{`
        .carousel-card-plate.is-active:hover .card-explore-pill {
          opacity: 1 !important;
          transform: translate(-50%, -50%) scale(1.05) !important;
        }
        @media (max-width: 768px) {
          .case-studies-3d-stage {
            padding: 18px 16px !important;
          }
          .case-studies-3d-stage > div:last-child {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .case-studies-3d-stage > div:last-child > div:last-child {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
