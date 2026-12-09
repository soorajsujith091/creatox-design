"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Calendar, Clock, RotateCcw, Search, X } from "lucide-react";
import "./blog-editorial-grid.css";

export interface BlogGridArticleItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
  category?: string;
  href?: string;
}

import { InnerHeroNavigation } from "./hero-navigation";
import type { ReactNode } from "react";

interface BlogEditorialGridProps {
  latestArticles: ReactNode;
  articles: BlogGridArticleItem[];
}

const FILTER_CATEGORIES = [
  "All Articles",
  "SEO & Search",
  "Paid Ads & Growth",
  "Social & Influencer",
  "Content & Video",
  "Design, 3D & Tech",
] as const;

function resolveArticleTopic(item: BlogGridArticleItem): string {
  if (
    item.category &&
    FILTER_CATEGORIES.includes(item.category as (typeof FILTER_CATEGORIES)[number])
  ) {
    return item.category;
  }
  const text = `${item.title} ${item.description} ${item.category || ""}`.toLowerCase();

  if (text.includes("seo") || text.includes("linking") || text.includes("organic traffic")) {
    return "SEO & Search";
  }
  if (
    text.includes("ppc") ||
    text.includes("retargeting") ||
    text.includes("hyper-targeted") ||
    text.includes("fmcg") ||
    text.includes("consultant") ||
    text.includes("reach in digital") ||
    text.includes("ecommerce") ||
    text.includes("metaverse")
  ) {
    return "Paid Ads & Growth";
  }
  if (text.includes("influencer") || text.includes("instagram") || text.includes("social shakeup")) {
    return "Social & Influencer";
  }
  if (
    text.includes("storytelling") ||
    text.includes("video marketing") ||
    text.includes("blogging") ||
    text.includes("content pillars") ||
    text.includes("time management")
  ) {
    return "Content & Video";
  }
  return "Design, 3D & Tech";
}

function estimateReadTime(item: BlogGridArticleItem): string {
  const len = item.title.length + item.description.length;
  const mins = Math.max(4, Math.min(7, Math.round(len / 45)));
  return `${mins} min read`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function BlogEditorialGrid({ articles, latestArticles }: BlogEditorialGridProps) {
  const [heroBgImage, setHeroBgImage] = useState("/images/creatox-blog-hero-tunnel.webp");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All Articles");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    fetch("/api/images/", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Record<string, string>>) : ({} as Record<string, string>)))
      .then((data) => {
        if (active && data["hero_blog"]) {
          setHeroBgImage(data["hero_blog"]);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const enrichedArticles = useMemo(() => {
    const mapped = articles.map((article) => ({
      ...article,
      topic: resolveArticleTopic(article),
      readTime: estimateReadTime(article),
      timestamp: new Date(article.date).getTime() || 0,
    }));
    mapped.sort((a, b) => b.timestamp - a.timestamp);
    return mapped;
  }, [articles]);

  const latestPosts = useMemo(() => enrichedArticles.slice(0, 5), [enrichedArticles]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Articles": enrichedArticles.length };
    for (const cat of FILTER_CATEGORIES) {
      if (cat !== "All Articles") counts[cat] = 0;
    }
    for (const article of enrichedArticles) {
      counts[article.topic] = (counts[article.topic] || 0) + 1;
    }
    return counts;
  }, [enrichedArticles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = enrichedArticles.filter((article) => {
      const matchesCategory =
        activeCategory === "All Articles" || article.topic === activeCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.topic.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });

    if (sortOrder === "oldest") {
      return [...list].sort((a, b) => a.timestamp - b.timestamp);
    }
    return list;
  }, [enrichedArticles, activeCategory, searchQuery, sortOrder]);

  const hasActiveFilter = activeCategory !== "All Articles" || searchQuery.trim().length > 0;

  const handleReset = () => {
    setSearchQuery("");
    setActiveCategory("All Articles");
    setSortOrder("newest");
  };

  return (
    <div className="blog-light-backdrop">
      {/* Light Editorial Header with 3D Perspective Tunnel Hero Background */}
      <section className="blog-editorial-header" aria-label="Creatox blog editorial header">
        <InnerHeroNavigation overlay />
        <div className="blog-editorial-header-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroBgImage}
            alt="Creatox digital marketing and branding perspectives"
            className="blog-editorial-header-img"
          />
          <div className="blog-editorial-header-overlay" />
        </div>

        <div className="blog-light-container blog-editorial-header-inner">
          <div className="blog-hero-top-row">
            <nav className="blog-breadcrumb-light" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <ArrowRight size={12} aria-hidden="true" />
              <span aria-current="page">Blog & Insights</span>
            </nav>
          </div>

          <div className="blog-hero-masthead">
            <span className="blog-eyebrow-light">[ CREATOX INSIGHTS · IDEAS WORTH SHARING ]</span>
            <h1 className="blog-hero-main-title-light">
              Ideas worth <span className="blog-hero-serif-light">sharing.</span>
            </h1>
            <p className="blog-hero-description-light">
              Branding, design and digital marketing insights from Creatox. Explore our latest articles and practical perspectives.
            </p>
          </div>

          <div className="blog-hero-scroll-row">
            <a href="#articles-archive" className="blog-hero-scroll-prompt">
              <span>Scroll to explore articles</span>
              <ArrowDown size={14} className="blog-scroll-bounce-icon" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      {latestArticles}

      <section id="articles-archive" className="blog-light-surface" aria-label="Creatox blog articles and filters">
        <div className="blog-light-container">
          <div className="blog-layout-grid">
            {/* SEARCH & CATEGORY CONTROLS (Positioned at top of sidebar on desktop, top of page on mobile) */}
            <div className="blog-sidebar-controls">
              <div className="blog-sidebar-card">
                <h2 className="blog-sidebar-heading">Search Articles</h2>
                <div className="blog-light-search-box">
                  <Search size={16} className="blog-light-search-icon" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search SEO, branding, ads…"
                    aria-label="Search blog articles"
                    className="blog-light-search-input"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="blog-light-search-clear"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>

              <div className="blog-sidebar-card">
                <div className="blog-sidebar-head-row">
                  <h2 className="blog-sidebar-heading">Categories</h2>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      className="blog-clear-link"
                      onClick={handleReset}
                    >
                      Reset
                    </button>
                  )}
                </div>

                <ul className="blog-category-list" role="tablist" aria-label="Blog categories">
                  {FILTER_CATEGORIES.map((category) => {
                    const count = categoryCounts[category] ?? 0;
                    if (category !== "All Articles" && count === 0) return null;
                    const isActive = activeCategory === category;
                    return (
                      <li key={category}>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`blog-category-btn ${isActive ? "is-active" : ""}`}
                          onClick={() => setActiveCategory(category)}
                        >
                          <span>{category}</span>
                          <span className="blog-category-count">{count}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* MAIN READABLE ARTICLES GRID */}
            <div className="blog-main-column">
              <div className="blog-main-topbar">
                <div>
                  <h2 className="blog-main-title">{activeCategory}</h2>
                  <p className="blog-main-subtitle">
                    Showing <strong>{filteredArticles.length}</strong> of {enrichedArticles.length} articles
                    {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ""}
                  </p>
                </div>

                <div className="blog-main-actions">
                  {hasActiveFilter && (
                    <button
                      type="button"
                      className="blog-topbar-reset"
                      onClick={handleReset}
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      <span>Show all</span>
                    </button>
                  )}

                  <label className="blog-sort-label">
                    <span className="sr-only">Sort articles</span>
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
                      className="blog-sort-select"
                    >
                      <option value="newest">Newest first</option>
                      <option value="oldest">Oldest first</option>
                    </select>
                  </label>
                </div>
              </div>

              {filteredArticles.length > 0 ? (
                <div className="blog-readable-grid">
                  {filteredArticles.map((article) => {
                    const cardHref = article.href || `/${article.slug}/`;
                    const imageSrc = failedImages[article.slug]
                      ? "/images/creatox-our-story.png"
                      : article.image || "/images/creatox-our-story.png";

                    return (
                      <article key={article.slug} className="blog-readable-card">
                        <Link href={cardHref} className="blog-readable-media">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={imageSrc}
                            alt={article.title}
                            loading="lazy"
                            className="blog-readable-img"
                            onError={() =>
                              setFailedImages((prev) =>
                                prev[article.slug] ? prev : { ...prev, [article.slug]: true }
                              )
                            }
                          />
                        </Link>

                        <div className="blog-readable-body">
                          <div className="blog-readable-meta">
                            <span className="blog-readable-topic">{article.topic}</span>
                            <span className="blog-meta-dot" aria-hidden="true">•</span>
                            <span className="blog-readable-date">
                              <Calendar size={12} aria-hidden="true" />
                              <time dateTime={article.date}>{formatDate(article.date)}</time>
                            </span>
                            <span className="blog-meta-dot" aria-hidden="true">•</span>
                            <span className="blog-readable-time">
                              <Clock size={12} aria-hidden="true" />
                              <span>{article.readTime}</span>
                            </span>
                          </div>

                          <h3 className="blog-readable-title">
                            <Link href={cardHref}>{article.title}</Link>
                          </h3>

                          <p className="blog-readable-excerpt">{article.description}</p>

                          <div className="blog-readable-footer">
                            <Link href={cardHref} className="blog-readable-link">
                              <span>Read full article</span>
                              <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="blog-light-empty">
                  <h3 className="blog-light-empty-title">No articles found</h3>
                  <p className="blog-light-empty-text">
                    No insights matched your current search or category selection.
                  </p>
                  <button
                    type="button"
                    className="blog-light-empty-btn"
                    onClick={handleReset}
                  >
                    View all articles
                  </button>
                </div>
              )}
            </div>

            {/* SIDEBAR LATEST ARTICLES & STUDIO CTA */}
            <aside className="blog-sidebar-secondary" aria-label="Latest articles and studio contact">
              <div className="blog-sidebar-card">
                <h2 className="blog-sidebar-heading">Latest Articles</h2>
                <div className="blog-latest-list">
                  {latestPosts.map((post) => {
                    const postHref = post.href || `/${post.slug}/`;
                    const thumbSrc = failedImages[post.slug]
                      ? "/images/creatox-our-story.png"
                      : post.image || "/images/creatox-our-story.png";

                    return (
                      <Link key={post.slug} href={postHref} className="blog-latest-item">
                        <div className="blog-latest-thumb">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={thumbSrc}
                            alt={post.title}
                            loading="lazy"
                            onError={() =>
                              setFailedImages((prev) =>
                                prev[post.slug] ? prev : { ...prev, [post.slug]: true }
                              )
                            }
                          />
                        </div>
                        <div className="blog-latest-info">
                          <span className="blog-latest-date">{formatDate(post.date)}</span>
                          <h3 className="blog-latest-title">{post.title}</h3>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="blog-sidebar-cta">
                <span className="blog-cta-eyebrow">CREATOX STUDIO</span>
                <h3 className="blog-cta-title">Want ideas like these applied to your brand?</h3>
                <p className="blog-cta-desc">
                  Explore strategy, branding, and performance marketing built for growth.
                </p>
                <Link href="/contact-us/" className="blog-cta-btn">
                  <span>Start a conversation</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
