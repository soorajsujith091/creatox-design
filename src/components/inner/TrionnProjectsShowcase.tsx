"use client";

import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./trionn-projects.css";

export interface ProjectItem {
  slug: string;
  title: string;
  description?: string;
  image: string;
  tags?: string[];
  href?: string;
}

interface TrionnProjectsShowcaseProps {
  projects: ProjectItem[];
}

export function TrionnProjectsShowcase({ projects }: TrionnProjectsShowcaseProps) {
  // Primary Showcase State
  const [primaryCategory, setPrimaryCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(1200);

  // Drag state
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const currentDragDeltaRef = useRef(0);
  const [dragOffset, setDragOffset] = useState(0);

  const viewportRef = useRef<HTMLDivElement>(null);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => {
      if (viewportRef.current) {
        setContainerWidth(viewportRef.current.clientWidth);
      } else {
        setContainerWidth(window.innerWidth);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Filtered Primary Projects
  const filteredPrimary = useMemo(() => {
    return projects.filter(p => {
      return (
        primaryCategory === "All" ||
        p.tags?.some(t => t.toLowerCase() === primaryCategory.toLowerCase())
      );
    });
  }, [projects, primaryCategory]);

  useEffect(() => {
    setActiveIndex(0);
    setDragOffset(0);
  }, [primaryCategory]);

  const categories = ["All", "Branding", "Website", "Marketing"];

  // Carousel navigation handlers
  const handlePrev = useCallback(() => {
    setActiveIndex(prev => Math.max(0, prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex(prev => Math.min(filteredPrimary.length - 1, prev + 1));
  }, [filteredPrimary.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  // Touch and Mouse Drag Handlers
  const handlePointerDown = (clientX: number) => {
    isDraggingRef.current = true;
    startXRef.current = clientX;
    currentDragDeltaRef.current = 0;
  };

  const handlePointerMove = (clientX: number) => {
    if (!isDraggingRef.current) return;
    const delta = clientX - startXRef.current;
    currentDragDeltaRef.current = delta;
    setDragOffset(delta);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const delta = currentDragDeltaRef.current;
    setDragOffset(0);

    const threshold = 60;
    if (delta > threshold && activeIndex > 0) {
      handlePrev();
    } else if (delta < -threshold && activeIndex < filteredPrimary.length - 1) {
      handleNext();
    }
  };

  // Card & Track Dimensions
  const isMobile = containerWidth < 640;
  const isTablet = containerWidth >= 640 && containerWidth < 1024;
  const cardWidth = isMobile
    ? containerWidth * 0.85
    : isTablet
      ? Math.min(680, containerWidth * 0.72)
      : Math.min(840, containerWidth * 0.65);
  const cardGap = isMobile ? 20 : isTablet ? 32 : 44;

  const centerOffset = (containerWidth - cardWidth) / 2;
  const targetX = centerOffset - activeIndex * (cardWidth + cardGap) + dragOffset;

  return (
    <div className="trionn-showcase-wrapper">
      <div className="trionn-ambient-glow" aria-hidden="true" />
      <div className="trionn-ambient-glow-secondary" aria-hidden="true" />

      {/* =========================================================================
          SECTION 1: TRIONN HORIZONTAL 3D PERSPECTIVE SHOWCASE (Exact Match)
          ========================================================================= */}
      <section className="trionn-carousel-section" aria-label="Selected Works Showcase">
        {/* Top Filter & Navigation Bar */}
        <div className="trionn-top-controls">
          <div className="trionn-filter-pills" role="tablist" aria-label="Filter featured projects">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={primaryCategory === cat}
                className={`trionn-pill-btn ${primaryCategory === cat ? "active" : ""}`}
                onClick={() => setPrimaryCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="trionn-carousel-nav">
            <span className="trionn-counter-pill">
              <span className="trionn-counter-current">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(filteredPrimary.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              className="trionn-nav-arrow-btn"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous project"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              className="trionn-nav-arrow-btn"
              onClick={handleNext}
              disabled={activeIndex === filteredPrimary.length - 1}
              aria-label="Next project"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* 3D Runway Viewport */}
        <div
          ref={viewportRef}
          className="trionn-carousel-viewport"
          onMouseDown={e => handlePointerDown(e.clientX)}
          onMouseMove={e => handlePointerMove(e.clientX)}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={e => handlePointerDown(e.touches[0].clientX)}
          onTouchMove={e => handlePointerMove(e.touches[0].clientX)}
          onTouchEnd={handlePointerUp}
        >
          <div
            className="trionn-carousel-track"
            style={{
              transform: `translate3d(${targetX}px, 0, 0)`,
            }}
          >
            {filteredPrimary.map((project, idx) => {
              const isActive = idx === activeIndex;
              const dist = idx - activeIndex;
              const absDist = Math.abs(dist);

              // 3D Perspective Scaling & Tilt
              const scale = isActive ? 1 : Math.max(0.86, 1 - absDist * 0.12);
              const rotateY = dist * -4.5;
              const zIndex = 50 - absDist;

              return (
                <div
                  key={project.slug}
                  className={`trionn-carousel-slide ${isActive ? "trionn-slide-active" : "trionn-slide-inactive"}`}
                  style={{
                    width: `${cardWidth}px`,
                    zIndex,
                    transform: `scale(${scale}) rotateY(${rotateY}deg)`,
                  }}
                  onClick={() => {
                    if (!isActive) setActiveIndex(idx);
                  }}
                >
                  {/* Media Box */}
                  <div className="trionn-slide-media-wrap">
                    <div className="trionn-slide-glow" />
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 90vw, 840px"
                      className="trionn-slide-img"
                      priority={idx <= 1}
                    />
                    <div className="trionn-slide-vignette" />
                  </div>

                  {/* Footer Metadata Matching User Screenshot */}
                  <div className="trionn-slide-footer">
                    <div className="trionn-slide-info-left">
                      <h3 className="trionn-slide-title">{project.title}</h3>
                      <p className="trionn-slide-desc">
                        {project.description
                          ? project.description.slice(0, 85) + "..."
                          : "A motion-led digital experience and brand transformation system."}
                      </p>
                    </div>

                    <Link
                      href={`/portfolio/${project.slug}/`}
                      className="trionn-slide-link-right"
                      onClick={e => e.stopPropagation()}
                    >
                      <span>EXPLORE PROJECT</span>
                      <ArrowRight size={14} className="trionn-arrow-inline" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Bottom HUD (Progress Dots & Action) */}
        <div className="trionn-carousel-bottom-hud">
          <div className="trionn-carousel-dots" role="tablist">
            {filteredPrimary.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`trionn-dot ${i === activeIndex ? "active" : ""}`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Jump to project ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
