"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Search, X } from "lucide-react";
import magazine from "@/data/blog-magazine.json";
import { blogCategories } from "@/data/blog-categories";
import { CmsImage } from "@/components/CmsImage";
import { BrandLogo } from "@/components/BrandLogo";
import { InnerHeroNavigation } from "./hero-navigation";
import "./blog-index.css";

export interface BlogGridArticleItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  date: string;
  category?: string;
  href?: string;
}



const FILTER_CATEGORIES = ["All Articles", ...blogCategories] as const;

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

type Article = BlogGridArticleItem & { topic: string };
type PublishedPost = { slug: string; title: string; excerpt: string; image: string; category?: string; date?: string; created_at?: string };
const artwork: Record<string, { category: string; image: string }> = magazine;
const magazineOrder = new Map(Object.keys(magazine).map((slug, index) => [slug, index]));
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function ArticleDate({ value }: { value: string }) {
  const time = Date.parse(value);
  return Number.isFinite(time) ? <time dateTime={value}>{dateFormat.format(time)}</time> : null;
}

function Cover({ post }: { post: Article }) {
  const fallback = "/images/creatox-our-story.png";
  return (
    <div className="cx-mag-cover">
      {/* The article heading supplies the link name. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={post.image || fallback} alt="" loading="lazy" decoding="async" onError={({ currentTarget }) => {
        if (currentTarget.getAttribute("src") !== fallback) currentTarget.src = fallback;
      }} />
    </div>
  );
}

function Story({ post, variant = "card" }: { post: Article; variant?: "feature" | "stack" | "brief" | "card" | "detail" }) {
  const isFeature = variant === "feature";
  const showsExcerpt = isFeature || variant === "brief" || variant === "detail";
  const Heading = isFeature ? "h2" : "h3";
  return (
    <article className={`cx-mag-story cx-mag-${variant}`}>
      <Link href={post.href || `/${post.slug}/`}>
        {variant !== "brief" && <Cover post={post} />}
        {isFeature && <span className="cx-mag-topic">{post.topic}</span>}
        <Heading>{post.title}</Heading>
        {showsExcerpt && <p>{post.description}</p>}
        <div className="cx-mag-byline">
          {(isFeature || variant === "detail") && <span>by <strong>Creatox Team</strong></span>}
          {variant === "stack" && <strong>{post.topic}</strong>}
          <ArticleDate value={post.date} />
        </div>
      </Link>
    </article>
  );
}

export function BlogEditorialGrid({ articles }: { articles: BlogGridArticleItem[] }) {
  const [category, setCategory] = useState<string>("All Articles");
  const [search, setSearch] = useState("");
  const [published, setPublished] = useState<PublishedPost[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/articles/", { signal: controller.signal })
      .then(response => response.ok ? response.json() : [])
      .then(items => { if (Array.isArray(items)) setPublished(items); })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const magazinePosts = useMemo<Article[]>(() => articles.map(post => ({
    ...post,
    image: artwork[post.slug]?.image || post.image,
    topic: artwork[post.slug]?.category || resolveArticleTopic(post),
  })).sort((a, b) => (magazineOrder.get(a.slug) ?? Infinity) - (magazineOrder.get(b.slug) ?? Infinity)), [articles]);

  const posts = useMemo(() => {
    const knownSlugs = new Set(magazinePosts.map(post => post.slug));
    const extra = published.filter(post => post.slug && post.title && !knownSlugs.has(post.slug)).map(post => {
      const item = { ...post, description: post.excerpt || "", date: post.date || post.created_at || "", href: `/blog/${post.slug}/` };
      return { ...item, topic: resolveArticleTopic(item) };
    });
    return [...magazinePosts, ...extra];
  }, [magazinePosts, published]);

  const query = search.trim().toLowerCase();
  const defaultView = category === "All Articles" && !query;
  const matches = posts.filter(post =>
    (category === "All Articles" || post.topic === category) &&
    (!query || `${post.title} ${post.description} ${post.topic}`.toLowerCase().includes(query))
  );
  function selectTopic(topic: string) {
    setCategory(topic);
    setSearch("");
    document.getElementById("articles-section")?.scrollIntoView();
  }

  return (
    <div className="cx-blog-mag">
      <header className="cx-mag-hero">
        <div className="cx-mag-hero-stage">
          <div className="cx-mag-site-nav"><InnerHeroNavigation /></div>
          <div className="cx-mag-hero-art" aria-hidden="true">
            <CmsImage slot="hero_blog" src="/images/blog-magazine/hero-analytics.jpg" alt="" fill priority sizes="55vw" />
          </div>
          <div className="cx-mag-wrap cx-mag-hero-copy">
            <nav className="site-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Blog</span></nav>
            <h1>Blog &amp; <span>insights.</span></h1>
            <p>Ideas from the Creatox studio on branding, design and digital marketing.</p>
            <a href="#articles-section">Browse articles <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </header>

      <div className="cx-mag-masthead">
        <div className="cx-mag-wrap">
          <div className="cx-mag-masthead-top">
            <Link href="/" className="cx-mag-brand" aria-label="Creatox Insights home">
              <BrandLogo className="cx-mag-brand-image" />
              <span className="cx-mag-brand-label">Insights</span>
            </Link>
            <label className="cx-mag-search">
              <span className="sr-only">Search articles</span>
              <Search size={16} aria-hidden="true" />
              <input type="search" placeholder="Search articles..." value={search} onChange={event => setSearch(event.target.value)} />
            </label>
          </div>
          <div className="cx-mag-masthead-bottom">
            <div className="cx-mag-categories" role="group" aria-label="Article categories">
              {FILTER_CATEGORIES.map(topic => (
                <button type="button" key={topic} aria-pressed={category === topic} onClick={() => {
                  setCategory(topic);
                  if (topic === "All Articles") setSearch("");
                }}>{topic === "All Articles" ? "Home" : topic}</button>
              ))}
            </div>
            <span className="cx-mag-count" role="status">{matches.length} {matches.length === 1 ? "article" : "articles"}</span>
          </div>
        </div>
      </div>

      <div id="articles-section" className="cx-mag-wrap cx-mag-content">
        {!defaultView ? (
          <section aria-labelledby="blog-results">
            <div className="cx-mag-section-head">
              <h2 id="blog-results">{query ? `Search results for “${search.trim()}”` : category}</h2>
              <button type="button" onClick={() => selectTopic("All Articles")}><X size={14} aria-hidden="true" /> Clear filters</button>
            </div>
            {matches.length ? (
              <div className="cx-mag-results">{matches.map(post => <Story key={post.slug} post={post} variant="detail" />)}</div>
            ) : <p className="cx-mag-empty">No articles found.</p>}
          </section>
        ) : (
          <>
            {posts.length > 0 && <section className="cx-mag-feature-grid" aria-label="Featured stories">
              <Story post={posts[0]} variant="feature" />
              <div className="cx-mag-stack-column">{posts.slice(1, 3).map(post => <Story key={post.slug} post={post} variant="stack" />)}</div>
              <div className="cx-mag-brief-column">{posts.slice(3, 7).map(post => <Story key={post.slug} post={post} variant="brief" />)}</div>
            </section>}
            <div className="cx-mag-lower">
              <div>
                <section className="cx-mag-collection">
                  <div className="cx-mag-section-head">
                    <h2>Marketing &amp; Growth</h2>
                    <button type="button" onClick={() => selectTopic("Paid Ads & Growth")}>View all <ArrowRight size={13} aria-hidden="true" /></button>
                  </div>
                  <div className="cx-mag-story-grid">{posts.slice(7, 15).map(post => <Story key={post.slug} post={post} />)}</div>
                </section>
                <section className="cx-mag-collection">
                  <div className="cx-mag-section-head">
                    <h2>Strategy, Design &amp; Tech</h2>
                    <button type="button" onClick={() => selectTopic("Design, 3D & Tech")}>View all <ArrowRight size={13} aria-hidden="true" /></button>
                  </div>
                  <div className="cx-mag-story-grid">{posts.slice(15).map(post => <Story key={post.slug} post={post} variant="detail" />)}</div>
                </section>
              </div>
              <aside className="cx-mag-sidebar" aria-label="Discover more articles">
                <section>
                  <h2>Latest blogs</h2>
                  {posts.slice(0, 4).map(post => <Link key={post.slug} href={post.href || `/${post.slug}/`} className="cx-mag-sidebar-story">
                    <Cover post={post} /><div><div className="cx-mag-sidebar-meta"><span className="cx-mag-topic">{post.topic}</span><ArticleDate value={post.date} /></div><h3>{post.title}</h3></div>
                  </Link>)}
                </section>
                <section>
                  <h2>Topics</h2>
                  {FILTER_CATEGORIES.slice(1).map(topic => <button type="button" key={topic} className="cx-mag-sidebar-topic" onClick={() => selectTopic(topic)}>
                    {topic}<span>{posts.filter(post => post.topic === topic).length}</span>
                  </button>)}
                </section>
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
