"use client";

import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, Sliders } from "lucide-react";
import "./services-layered-scroll.css";

export interface InnerServiceItem {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  source: string;
}

interface Services3DLayeredScrollProps {
  services: InnerServiceItem[];
}

// Quintic smootherstep for zero-jerk organic motion
function smootherstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

export function Services3DLayeredScroll({ services }: Services3DLayeredScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number | null>(null);

  // Physics state refs (mutated in rAF with zero React re-renders)
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const manualProgressRef = useRef<number | null>(null);
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });
  const windowWidthRef = useRef(1200);

  // Direct DOM refs for 120fps GPU updates
  const stageRef = useRef<HTMLDivElement>(null);
  const rotatorRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const row1CardRefs = useRef<(HTMLElement | null)[]>([]);
  const row2CardRefs = useRef<(HTMLElement | null)[]>([]);
  const ringOuterRef = useRef<HTMLDivElement>(null);
  const ringMiddleRef = useRef<HTMLDivElement>(null);
  const coreGlowRef = useRef<HTMLDivElement>(null);
  const scrubberInputRef = useRef<HTMLInputElement>(null);
  const scrubberValRef = useRef<HTMLSpanElement>(null);
  const counterNumRef = useRef<HTMLSpanElement>(null);
  const statusTextRef = useRef<HTMLSpanElement>(null);

  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [isExpandedUI, setIsExpandedUI] = useState(false);

  const categories = ["ALL", "MARKETING & CAMPAIGNS", "DESIGN & BRANDING", "TECH & SOFTWARE"];

  const filteredServices = useMemo(() => {
    if (activeCategory === "ALL") return services;
    if (activeCategory === "MARKETING & CAMPAIGNS") {
      return services.filter(s =>
        [
          "social-media-management",
          "ads-and-campaigns",
          "seo",
          "advertising",
          "influencer-marketing-pr-pays",
        ].includes(s.slug)
      );
    }
    if (activeCategory === "DESIGN & BRANDING") {
      return services.filter(s =>
        ["branding-and-design", "creative-branding", "productions"].includes(s.slug)
      );
    }
    return services.filter(s =>
      [
        "e-commerce-development",
        "web-and-mobile-apps",
        "custom-software",
        "crm-solutions",
        "erp-business-automation",
        "api-integration",
      ].includes(s.slug)
    );
  }, [services, activeCategory]);

  const halfLength = Math.ceil(filteredServices.length / 2);
  const row1Services = filteredServices.slice(0, halfLength);
  const row2Services = filteredServices.slice(halfLength);

  // Smoothly scroll the section to a normalized progress [0, 1]
  const scrollToProgress = useCallback((progress: number) => {
    manualProgressRef.current = null;
    if (window.innerWidth <= 768) {
      rotatorRef.current?.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (!trackRef.current) {
      targetProgressRef.current = progress;
      return;
    }
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const totalScrollable = rect.height - window.innerHeight;
    if (totalScrollable <= 0) {
      targetProgressRef.current = progress;
      return;
    }
    window.scrollTo({
      top: trackTop + totalScrollable * Math.max(0, Math.min(1, progress)),
      behavior: "smooth",
    });
  }, []);

  // Main 60/120fps Zero-Rerender Physics & GPU Transform Loop
  useEffect(() => {
    const handleResize = () => {
      windowWidthRef.current = window.innerWidth;
    };
    handleResize();

    const handleScroll = () => {
      if (!trackRef.current) return;
      manualProgressRef.current = null;
      const rect = trackRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;
      const raw = Math.max(0, Math.min(1, -rect.top / totalScrollable));
      targetProgressRef.current = raw;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      targetTiltRef.current.x = normY * -2.8;
      targetTiltRef.current.y = normX * 2.8;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    handleScroll();

    let lastTime = performance.now();
    let lastExpandedState = false;

    const applyFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Frame-rate independent exponential smoothing
      const progressAlpha = 1 - Math.exp(-dt * 8.5);
      const tiltAlpha = 1 - Math.exp(-dt * 6.0);

      const targetP = manualProgressRef.current !== null ? manualProgressRef.current : targetProgressRef.current;
      currentProgressRef.current += (targetP - currentProgressRef.current) * progressAlpha;
      if (Math.abs(targetP - currentProgressRef.current) < 0.00015) {
        currentProgressRef.current = targetP;
      }

      currentTiltRef.current.x += (targetTiltRef.current.x - currentTiltRef.current.x) * tiltAlpha;
      currentTiltRef.current.y += (targetTiltRef.current.y - currentTiltRef.current.y) * tiltAlpha;

      const p = currentProgressRef.current;
      const ww = windowWidthRef.current;
      const isMobileCards = ww <= 768;

      if (isMobileCards) {
        if (rotatorRef.current) rotatorRef.current.style.transform = "";
        if (row1Ref.current) {
          row1Ref.current.style.transform = "";
          row1Ref.current.style.height = "";
          row1Ref.current.style.marginTop = "";
        }
        if (row2Ref.current) {
          row2Ref.current.style.transform = "";
          row2Ref.current.style.height = "";
          row2Ref.current.style.marginTop = "";
        }
        for (const el of row1CardRefs.current) {
          if (el) el.style.transform = "";
        }
        for (const el of row2CardRefs.current) {
          if (el) el.style.transform = "";
        }
        if (stageRef.current) stageRef.current.style.removeProperty("--deck-card-height");
        if (statusTextRef.current) {
          statusTextRef.current.textContent = `SWIPE CARDS TO EXPLORE // ${filteredServices.length} SERVICES`;
        }
        if (counterNumRef.current) {
          counterNumRef.current.textContent = String(filteredServices.length).padStart(2, "0");
        }
        rafIdRef.current = requestAnimationFrame(applyFrame);
        return;
      }

      // Seamless quintic phase blending
      const splitProgress = smootherstep(p / 0.42);
      const horizontalProgress = smootherstep((p - 0.22) / 0.78);

      const isTablet = ww < 1024;
      const cardWidth = isTablet ? 305 : Math.max(280, Math.min(340, Math.round(ww * 0.225)));
      const cardGap = 24;
      const stackStep = isTablet ? 34 : 42;
      const sidePadding = isTablet ? 45 : 80;

      // Measure actual stage height so 2 rows always sit cleanly between console HUD & footer without overlap
      const stageH = stageRef.current?.clientHeight || Math.max(460, window.innerHeight - 180);
      const usableH = Math.max(400, stageH - 18);
      const rowGap = Math.max(16, Math.min(24, Math.round(usableH * 0.04)));
      const cardHeight = Math.max(210, Math.min(300, Math.floor((usableH - rowGap) / 2)));

      if (stageRef.current) {
        stageRef.current.style.setProperty("--deck-card-height", `${cardHeight}px`);
      }

      const verticalSpread = cardHeight / 2 + rowGap / 2;
      const row1Y = -verticalSpread * splitProgress;
      const row2Y = verticalSpread * splitProgress;
      const row2Stagger = (cardWidth + cardGap) * 0.35;
      const cardScale = 0.96 + splitProgress * 0.04;

      const rotY = -6 * (1 - splitProgress) + currentTiltRef.current.y * (1 - splitProgress * 0.45);
      const rotX = 3.5 * (1 - splitProgress) + currentTiltRef.current.x * (1 - splitProgress * 0.45);

      const r1Len = row1Services.length;
      const r2Len = row2Services.length;
      const row1TotalWidth = r1Len * cardWidth + Math.max(0, r1Len - 1) * cardGap;
      const row2TotalWidth = r2Len * cardWidth + Math.max(0, r2Len - 1) * cardGap + row2Stagger;

      const maxPan1 = Math.max(0, row1TotalWidth - (ww - 2 * sidePadding));
      const maxPan2 = Math.max(0, row2TotalWidth - (ww - 2 * sidePadding));

      const unpackedStartX = -(ww / 2) + sidePadding;
      const baseRowX = unpackedStartX * splitProgress;

      const finalRow1X = baseRowX - maxPan1 * horizontalProgress;
      const finalRow2X = baseRowX - maxPan2 * horizontalProgress;

      // Apply GPU transforms directly
      if (rotatorRef.current) {
        rotatorRef.current.style.transform = `rotateY(${rotY.toFixed(3)}deg) rotateX(${rotX.toFixed(3)}deg)`;
      }
      if (row1Ref.current) {
        row1Ref.current.style.height = `${cardHeight}px`;
        row1Ref.current.style.marginTop = `${-(cardHeight / 2)}px`;
        row1Ref.current.style.transform = `translate3d(${finalRow1X.toFixed(2)}px, ${row1Y.toFixed(2)}px, 0)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.height = `${cardHeight}px`;
        row2Ref.current.style.marginTop = `${-(cardHeight / 2)}px`;
        row2Ref.current.style.transform = `translate3d(${finalRow2X.toFixed(2)}px, ${row2Y.toFixed(2)}px, 0)`;
      }

      // Row 1 Cards
      const mid1 = (r1Len - 1) / 2;
      for (let i = 0; i < r1Len; i++) {
        const el = row1CardRefs.current[i];
        if (!el) continue;
        const offset = i - mid1;
        const stackedX = offset * stackStep - cardWidth / 2;
        const unpackedX = i * (cardWidth + cardGap);
        const cx = stackedX * (1 - splitProgress) + unpackedX * splitProgress;
        const cy = Math.pow(Math.abs(offset), 1.55) * 6.5 * (1 - splitProgress);
        const cz = (r1Len - Math.abs(offset)) * 6 * (1 - splitProgress);
        const rz = offset * 3.4 * (1 - splitProgress);
        const ry = offset * -2.2 * (1 - splitProgress);
        el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, ${cz.toFixed(2)}px) scale(${cardScale.toFixed(4)}) rotateZ(${rz.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
      }

      // Row 2 Cards
      const mid2 = (r2Len - 1) / 2;
      for (let i = 0; i < r2Len; i++) {
        const el = row2CardRefs.current[i];
        if (!el) continue;
        const offset = i - mid2;
        const stackedX = offset * stackStep - cardWidth / 2;
        const unpackedX = i * (cardWidth + cardGap) + row2Stagger;
        const cx = stackedX * (1 - splitProgress) + unpackedX * splitProgress;
        const cy = Math.pow(Math.abs(offset), 1.55) * 6.5 * (1 - splitProgress);
        const cz = (r2Len - Math.abs(offset)) * 6 * (1 - splitProgress);
        const rz = offset * -3.4 * (1 - splitProgress);
        const ry = offset * -2.2 * (1 - splitProgress);
        el.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, ${cz.toFixed(2)}px) scale(${cardScale.toFixed(4)}) rotateZ(${rz.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`;
      }

      // Ambient celestial artwork
      if (ringOuterRef.current) {
        ringOuterRef.current.style.transform = `scale(${(1 + splitProgress * 0.08).toFixed(4)})`;
      }
      if (ringMiddleRef.current) {
        ringMiddleRef.current.style.transform = `scale(${(1 + splitProgress * 0.05).toFixed(4)})`;
      }
      if (coreGlowRef.current) {
        coreGlowRef.current.style.opacity = (0.7 + splitProgress * 0.3).toFixed(3);
      }

      // HUD telemetry updates without React re-renders
      if (scrubberInputRef.current && document.activeElement !== scrubberInputRef.current) {
        scrubberInputRef.current.value = p.toFixed(4);
      }
      if (scrubberValRef.current) {
        scrubberValRef.current.textContent = `${Math.round(p * 100)}%`;
      }
      if (counterNumRef.current) {
        const count = p < 0.25 ? 1 : Math.min(filteredServices.length, Math.round(p * filteredServices.length) || 1);
        counterNumRef.current.textContent = String(count).padStart(2, "0");
      }
      if (statusTextRef.current) {
        statusTextRef.current.textContent =
          p < 0.22
            ? "SCROLL DOWN TO UNPACK STACK INTO 2 ROWS"
            : `SCROLLING 2 ROWS // ALL ${filteredServices.length} SERVICES`;
      }

      const nowExpanded = p > 0.5;
      if (nowExpanded !== lastExpandedState) {
        lastExpandedState = nowExpanded;
        setIsExpandedUI(nowExpanded);
      }

      rafIdRef.current = requestAnimationFrame(applyFrame);
    };

    rafIdRef.current = requestAnimationFrame(applyFrame);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [row1Services.length, row2Services.length, filteredServices.length]);

  return (
    <section id="services-showcase" ref={trackRef} className="layered-scroll-track" aria-label="Interactive 2-Row 3D Services Showcase">
      <div className="layered-scroll-sticky">
        {/* KINETIC CELESTIAL STUDIO ARTWORK */}
        <div className="layered-celestial-art" aria-hidden="true">
          <div ref={ringOuterRef} className="celestial-ring ring-outer" />
          <div ref={ringMiddleRef} className="celestial-ring ring-middle" />
          <div className="celestial-ring ring-inner" />
          <div className="celestial-axis axis-horizontal" />
          <div className="celestial-axis axis-vertical" />
          <div ref={coreGlowRef} className="celestial-core-glow" />
          <div className="celestial-spec-label">CREATOX // {services.length} CAPABILITIES SPECTRUM</div>
        </div>

        {/* TOP HUD CONSOLE */}
        <header className="layered-scroll-console site-gutter">
          <div className="console-controls-right">
            <div className="console-category-filter">
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`console-filter-pill ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    scrollToProgress(0.45);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="console-interactive-actions">
              <button
                type="button"
                className={`console-action-btn ${isExpandedUI ? "active" : ""}`}
                onClick={() => scrollToProgress(isExpandedUI ? 0 : 0.45)}
              >
                <Layers size={14} />
                <span>{isExpandedUI ? "Stack in Center" : "Expand 2 Rows"}</span>
              </button>

              <div className="console-slider-wrap">
                <Sliders size={13} className="console-slider-icon" />
                <input
                  ref={scrubberInputRef}
                  type="range"
                  min="0"
                  max="1"
                  step="0.002"
                  defaultValue="0"
                  onChange={e => {
                    const val = parseFloat(e.target.value);
                    manualProgressRef.current = val;
                  }}
                  onMouseUp={e => {
                    const val = parseFloat((e.target as HTMLInputElement).value);
                    scrollToProgress(val);
                  }}
                  onTouchEnd={e => {
                    const val = parseFloat((e.target as HTMLInputElement).value);
                    scrollToProgress(val);
                  }}
                  aria-label="3D card spread progress"
                  className="console-scrubber-range"
                />
                <span ref={scrubberValRef} className="console-scrubber-val">0%</span>
              </div>
            </div>
          </div>
        </header>

        {/* 3D PERSPECTIVE STACK CONTAINER */}
        <div ref={stageRef} className="layered-perspective-container">
          <div ref={rotatorRef} className="layered-cards-rotator hardware-accel">
            {/* ROW 1 */}
            <div ref={row1Ref} className="layered-cards-row row-1 hardware-accel">
              {row1Services.map((service, index) => (
                <article
                  key={service.slug}
                  ref={el => { row1CardRefs.current[index] = el; }}
                  className="layered-deck-card glass-panel"
                  style={{ zIndex: 50 + index * 3, cursor: "pointer" }}
                  onClick={() => window.location.assign(`/service/${service.slug}/`)}
                  title={`Explore ${service.title}`}
                >
                  <div className="deck-card-image-wrap">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 280px, 340px"
                      className="deck-card-image"
                      priority={index < 3}
                    />
                    <div className="deck-card-image-gradient" />
                    <span className="deck-card-index-badge">
                      <span className="deck-badge-dot" />
                      <span>{String(index + 1).padStart(2, "0")} / EXPERTISE</span>
                    </span>
                  </div>

                  <div className="deck-card-body">
                    <h3 className="deck-card-title">{service.title}</h3>
                    <p className="deck-card-desc">{service.description}</p>
                    <div className="deck-card-footer">
                      <Link
                        href={`/service/${service.slug}/`}
                        className="deck-card-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>Explore service</span>
                        <span className="deck-card-arrow-circle">
                          <ArrowUpRight size={15} />
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* ROW 2 */}
            <div ref={row2Ref} className="layered-cards-row row-2 hardware-accel">
              {row2Services.map((service, index) => {
                const globalIndex = halfLength + index;
                return (
                  <article
                    key={service.slug}
                    ref={el => { row2CardRefs.current[index] = el; }}
                    className="layered-deck-card glass-panel"
                    style={{ zIndex: 20 + index * 3, cursor: "pointer" }}
                    onClick={() => window.location.assign(`/service/${service.slug}/`)}
                    title={`Explore ${service.title}`}
                  >
                    <div className="deck-card-image-wrap">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 280px, 340px"
                        className="deck-card-image"
                      />
                      <div className="deck-card-image-gradient" />
                      <span className="deck-card-index-badge">
                        <span className="deck-badge-dot" />
                        <span>{String(globalIndex + 1).padStart(2, "0")} / EXPERTISE</span>
                      </span>
                    </div>

                    <div className="deck-card-body">
                      <h3 className="deck-card-title">{service.title}</h3>
                      <p className="deck-card-desc">{service.description}</p>
                      <div className="deck-card-footer">
                        <Link
                          href={`/service/${service.slug}/`}
                          className="deck-card-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>Explore service</span>
                          <span className="deck-card-arrow-circle">
                            <ArrowUpRight size={15} />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM PROGRESS HUD & SCROLL HINT */}
        <footer className="layered-scroll-footer site-gutter" aria-hidden="true">
          <div className="footer-status-pill">
            <span className="footer-dot-indicator" />
            <span ref={statusTextRef}>SCROLL DOWN TO UNPACK STACK INTO 2 ROWS</span>
          </div>

          <div className="layered-scroll-hint">
            <div className="scroll-hint-line">
              <span className="scroll-hint-dot" />
            </div>
          </div>

          <div className="footer-cards-counter">
            <span ref={counterNumRef} className="counter-current">01</span>
            <span className="counter-sep">/</span>
            <span className="counter-total">{filteredServices.length} SERVICES</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
