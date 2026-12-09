"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Search, X } from "lucide-react";
import "./vertical-card-deck.css";

export interface DeckArticleItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
  category?: string;
  href?: string;
}

interface VerticalCardDeckTransitionProps {
  articles: DeckArticleItem[];
}

export function VerticalCardDeckTransition({ articles }: VerticalCardDeckTransitionProps) {
  // Search state for live dynamic filtering of the 18 articles
  const [searchQuery, setSearchQuery] = useState("");

  // Base 18 curated articles filtered by search query
  const deckArticles = useMemo(() => {
    const base = articles.slice(0, 18);
    if (!searchQuery.trim()) return base;
    const q = searchQuery.toLowerCase().trim();
    return base.filter((item) => {
      const t = item.title.toLowerCase();
      const d = item.description.toLowerCase();
      const cat = (item.category || "").toLowerCase();
      return t.includes(q) || d.includes(q) || cat.includes(q);
    });
  }, [articles, searchQuery]);

  const total = deckArticles.length;

  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const rafId = useRef<number | null>(null);

  // Wheel debounce / 1-second reading gap ref
  const lastWheelTime = useRef<number>(0);
  const isWheelLocked = useRef<boolean>(false);

  // Bespoke category label for all 18 articles
  const getCategory = useCallback((item?: DeckArticleItem) => {
    if (!item) return "DIGITAL INSIGHTS";
    if (item.category) return item.category;
    const t = item.title.toLowerCase();
    if (t.includes("seo") || t.includes("linking")) return "SEO & SEARCH STRATEGY";
    if (t.includes("storytelling") || t.includes("videos drive")) return "STORYTELLING & VIDEO";
    if (t.includes("ppc")) return "PAID MARKETING & PPC";
    if (t.includes("consultant") || t.includes("mistakes")) return "MARKETING CONSULTING";
    if (t.includes("cgi")) return "CGI & FUTURE MARKETING";
    if (t.includes("reach")) return "DIGITAL REACH & GROWTH";
    if (t.includes("retargeting")) return "PERFORMANCE RETARGETING";
    if (t.includes("3d in web") || t.includes("realism")) return "3D & IMMERSIVE DESIGN";
    if (t.includes("influencer")) return "INFLUENCER MARKETING 2025";
    if (t.includes("blogging")) return "CONTENT & BLOGGING";
    if (t.includes("pillars")) return "CONTENT PILLARS";
    if (t.includes("video marketing")) return "VIDEO MARKETING 2025";
    if (t.includes("ui/ux")) return "UI/UX & DIGITAL DESIGN";
    if (t.includes("fmcg")) return "FMCG BRAND STRATEGY";
    if (t.includes("hyper-targeted") || t.includes("advertising")) return "PRECISION ADVERTISING";
    if (t.includes("metaverse")) return "METAVERSE MARKETING";
    if (t.includes("social shakeup") || t.includes("platform")) return "SOCIAL MEDIA UPDATES";
    if (t.includes("meta ai") || t.includes("llama")) return "AI & CREATIVE TECH";
    return "DIGITAL INSIGHTS";
  }, []);

  // Continuous window scroll tracking through the track
  useEffect(() => {
    const handleScroll = () => {
      if (!trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      targetProgress.current = rawProgress;
    };

    let isRunning = true;
    const animate = () => {
      if (!isRunning) return;
      // Smooth lerp damping for buttery luxury inertia
      const diff = targetProgress.current - currentProgress.current;
      if (Math.abs(diff) > 0.00015) {
        currentProgress.current += diff * 0.12;
        setScrollProgress(currentProgress.current);
      }
      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();
    rafId.current = requestAnimationFrame(animate);

    return () => {
      isRunning = false;
      if (rafId.current) cancelAnimationFrame(rafId.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  /* =========================================================================
     RESTING PLATEAU MATH (1 SEC / READING GAP ON EVERY CARD)
     50% of each card's scroll travel is spent completely still in the active hero
     position, allowing the user to comfortably read the full card!
     ========================================================================= */
  const computePlateauIndex = useCallback((progress: number) => {
    if (total <= 1) return 0;
    const scaled = progress * total;
    const baseIdx = Math.floor(scaled);
    const frac = scaled - baseIdx;

    // Resting plateau ratio: 0.50 (50% stationary rest, 50% smooth transition)
    const restRatio = 0.50;
    let smoothFrac = 0;

    if (frac > restRatio) {
      const t = (frac - restRatio) / (1 - restRatio);
      smoothFrac = t * t * (3 - 2 * t);
    }

    return baseIdx + smoothFrac;
  }, [total]);

  const continuousIndex = computePlateauIndex(scrollProgress);
  const activeIndex = total > 0 ? Math.min(total - 1, Math.max(0, Math.floor(continuousIndex))) : 0;
  const nextArticle = total > 0 ? (deckArticles[Math.min(total - 1, activeIndex + 1)] || deckArticles[total - 1]) : null;

  // Helper to jump to a specific card index or next section
  const scrollToCard = useCallback((index: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const scrollDistance = rect.height - window.innerHeight;
    if (scrollDistance <= 0) return;

    if (index >= total) {
      const targetY = window.scrollY + rect.top;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }

    const clampedIndex = Math.max(0, index);
    // Position within the resting plateau of that card
    const targetY = window.scrollY + rect.top + ((clampedIndex + 0.25) / total) * scrollDistance;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    if (activeIndex < total - 1) {
      scrollToCard(activeIndex + 1);
    }
  }, [activeIndex, total, scrollToCard]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    if (activeIndex > 0) {
      scrollToCard(activeIndex - 1);
    }
  }, [activeIndex, total, scrollToCard]);

  // Handle Search Input Change
  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    targetProgress.current = 0;
    currentProgress.current = 0;
    setScrollProgress(0);
    if (trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      if (rect.top < -50) {
        const targetY = window.scrollY + rect.top;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  }, []);

  /* =========================================================================
     1-SECOND WHEEL SCROLL GAP LOCK
     Enforces a 1000ms pause after every card transition when scrolling via wheel.
     ========================================================================= */
  useEffect(() => {
    const el = trackRef.current;
    if (!el || total <= 1) return;

    const handleWheel = (e: WheelEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > 0 || rect.bottom < window.innerHeight) return;

      const now = Date.now();
      if (now - lastWheelTime.current < 1000 || isWheelLocked.current) {
        return;
      }

      if (Math.abs(e.deltaY) > 28) {
        lastWheelTime.current = now;
        isWheelLocked.current = true;
        setTimeout(() => {
          isWheelLocked.current = false;
        }, 1000);

        if (e.deltaY > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [handleNext, handlePrev, total]);

  // Track height scales with number of cards in view
  const trackHeightVh = total <= 1 ? 120 : Math.max(380, total * 38 + 100);

  return (
    <div
      ref={trackRef}
      className="vertical-deck-scroll-track"
      style={{ height: `${trackHeightVh}vh` }}
      aria-label="Interactive Vertical Card Deck Sticky Track"
    >
      <section className="vertical-deck-stage">
        {/* Dynamic Background Atmosphere (Black & Crimson Red) */}
        <div className="vertical-deck-ambient-mesh" aria-hidden="true" />

        {/* TOP HEADER & SEARCH BAR (Located at the top for maximum ergonomics & aesthetics) */}
        <header className="vertical-deck-header site-gutter">
          <div className="deck-header-left">
            <div className="deck-eyebrow-wrap">
              <span className="deck-live-pulse" />
              <span className="deck-eyebrow-text">CREATOX EDITORIAL DECK</span>
            </div>
            <div className="deck-filter-pill-wrap">
              <button
                type="button"
                className={`deck-pill-btn ${!searchQuery ? "active" : ""}`}
                onClick={() => handleSearchChange("")}
                title="Show all articles"
              >
                All
              </button>
              <span className="deck-total-count">
                {total} {total === 1 ? "article" : "articles"}
              </span>
            </div>
          </div>

          <div className="deck-header-right">
            {/* Sleek Obsidian Search Bar */}
            <div className="deck-search-bar" role="search">
              <Search size={15} className="deck-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search articles..."
                className="deck-search-input"
                aria-label="Search articles"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  className="deck-search-clear"
                  aria-label="Clear search"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* Top-Right Corner Badge with Icon */}
            <div className="deck-corner-badge">
              <span className="corner-badge-dot" />
              <span className="corner-badge-label">CURATED ARTICLES</span>
              <span className="corner-badge-icon">
                <BookOpen size={13} />
              </span>
            </div>
          </div>
        </header>

        {/* MAIN VERTICAL CARD DECK STAGE */}
        <div className="vertical-deck-viewport">
          <div className="deck-cards-stage">
            {/* Empty State when search returns 0 results */}
            {total === 0 && (
              <div className="deck-no-results-card">
                <div className="no-results-icon-wrap">
                  <Search size={28} />
                </div>
                <h3 className="no-results-title">No articles found</h3>
                <p className="no-results-desc">
                  No articles matched &ldquo;{searchQuery}&rdquo;. Try searching for SEO, CGI, PPC, Branding, or 3D.
                </p>
                <button
                  type="button"
                  className="no-results-reset-btn"
                  onClick={() => handleSearchChange("")}
                >
                  Reset to all 18 articles
                </button>
              </div>
            )}

            {/* Transitioning Card Items */}
            {deckArticles.map((article, idx) => {
              // Delta: difference between this card's index and the continuous plateau progress
              const delta = idx - continuousIndex;
              let translateY = 0;
              let scale = 1;
              let opacity = 1;
              let isVisible = true;
              let isCoveredBySheen = false;

              if (delta < 0) {
                // Card has passed active slot and glides smoothly DOWNWARDS
                const absD = Math.abs(delta);
                if (absD > 1.35) {
                  isVisible = false;
                } else {
                  translateY = absD * 420; // Glides downward and exits
                  scale = Math.max(0.85, 1.0 - absD * 0.07);
                  opacity = Math.max(0, 1.0 - Math.pow(absD, 1.25) * 1.15);
                }
              } else if (delta === 0) {
                // Exactly active in hero spotlight
                translateY = 0;
                scale = 1.0;
                opacity = 1.0;
              } else {
                // Card is in the receding top stack, sliding DOWN towards active
                const dClamped = Math.min(3, delta);
                if (delta > 3.2) {
                  isVisible = false;
                } else {
                  translateY = -(dClamped * 26);
                  scale = 1.0 - dClamped * 0.055;
                  opacity = Math.max(0, 1.0 - dClamped * 0.28);
                  isCoveredBySheen = delta > 0.35;
                }
              }

              if (!isVisible) return null;

              const isCurrentActive = idx === activeIndex;
              const cardHref = article.href || `/${article.slug}/`;

              // Z-Index: Active card is always at 50, stack cards at 40-..., exiting cards at 20-...
              const cardZIndex = isCurrentActive
                ? 50
                : delta > 0
                ? Math.max(25, 45 - Math.ceil(delta))
                : Math.max(10, 20 - Math.ceil(Math.abs(delta)));

              return (
                <a
                  key={`deck-card-${article.slug}`}
                  href={cardHref}
                  className={`deck-card-item ${isCurrentActive ? "is-active-card" : ""}`}
                  style={{
                    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                    opacity,
                    zIndex: cardZIndex,
                    cursor: "pointer",
                    textDecoration: "none",
                  }}
                  onClick={() => {
                    // Direct navigation guarantee: Clicking this card takes you to its internal page!
                    window.location.assign(cardHref);
                  }}
                  aria-label={`Read article: ${article.title}`}
                >
                  {/* Sheen overlay for stacked cards behind */}
                  {isCoveredBySheen && <div className="deck-card-sheen" aria-hidden="true" />}

                  {/* Image Window */}
                  <div className="active-card-media">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 768px) 90vw, 520px"
                      className="active-card-img"
                    />
                    <div className="active-card-gradient-overlay" />

                    {/* Date & Tag Badges */}
                    <div className="active-card-floating-meta">
                      <span className="active-date-pill">
                        {new Date(article.date).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                      <span className="active-read-time">5 MIN READ</span>
                    </div>
                  </div>

                  {/* Content Body - Unobstructed and Highly Legible */}
                  <div className="active-card-content">
                    <div>
                      <h3 className="active-card-title">
                        <span>{article.title}</span>
                      </h3>
                      <p className="active-card-desc">{article.description}</p>
                    </div>

                    <div className="active-card-footer">
                      <div className="active-card-cta">
                        <span>Read full article</span>
                        <span className="active-cta-arrow">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>

                      <div className="active-card-counter">
                        <strong>{String(idx + 1).padStart(2, "0")}</strong>
                        <span className="counter-divider">/</span>
                        <span>{String(total).padStart(2, "0")}</span>
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          {/* =========================================================================
              CATEGORY PILL & LOWER INCOMING CARD
              Z-Index is kept below active card so the active card is 100% visible!
             ========================================================================= */}
          {total > 1 && activeIndex < total - 1 && nextArticle && (
            <div
              className="lower-incoming-card-anchor"
              aria-hidden="true"
              onClick={handleNext}
              title="Click to view next article"
            >
              {/* Rounded Category Pill with Crisp White Border */}
              <div className="lower-category-pill">
                <span className="category-pill-dot" />
                <span className="category-pill-text">
                  {getCategory(nextArticle)}
                </span>
              </div>

              {/* Incoming Card Peeking Up From Bottom */}
              <div className="lower-incoming-card">
                <div className="incoming-card-inner">
                  <Image
                    src={nextArticle.image}
                    alt={nextArticle.title}
                    fill
                    sizes="420px"
                    className="incoming-card-img"
                  />
                  <div className="incoming-card-gradient" />
                  <div className="incoming-card-title-preview">
                    <span>Next: {nextArticle.title}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* STAGE FOOTER & INTERACTIVE CONTROLS */}
        <footer className="vertical-deck-controls site-gutter">
          <div className="deck-scroll-indicator">
            <span className="scroll-indicator-mouse">
              <span className="mouse-wheel-dot" />
            </span>
            <span className="scroll-indicator-text">
              SCROLL DOWN TO REVEAL CARDS (1S READING GAP)
            </span>
          </div>

          {/* Scrubber Dots for articles in deck */}
          {total > 1 && (
            <div className="deck-scrubber-dots" aria-label="Deck navigation pagination">
              {deckArticles.map((_, i) => (
                <button
                  key={`dot-${i}`}
                  type="button"
                  className={`scrubber-dot ${activeIndex === i ? "active" : ""}`}
                  onClick={() => scrollToCard(i)}
                  aria-label={`Go to card ${i + 1}`}
                />
              ))}
            </div>
          )}
        </footer>
      </section>
    </div>
  );
}
