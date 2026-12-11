"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { CmsImage } from "@/components/CmsImage";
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

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}


const fallbackImage = "/images/creatox-our-story.png";

function ArticleCover({ src }: { src: string }) {
  // The heading within the same link supplies the accessible name.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src || fallbackImage}
      alt=""
      loading="lazy"
      decoding="async"
      onError={({ currentTarget }) => {
        if (currentTarget.getAttribute("src") !== fallbackImage) currentTarget.src = fallbackImage;
      }}
    />
  );
}

export function BlogEditorialGrid({ articles, latestArticles }: BlogEditorialGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All Articles");
  const [sortOrder, setSortOrder] = useState("newest");

  const posts = useMemo(() => articles.map(article => ({
    ...article,
    topic: resolveArticleTopic(article),
    timestamp: Date.parse(article.date) || 0,
    href: article.href || `/${article.slug}/`,
  })).sort((a, b) => b.timestamp - a.timestamp), [articles]);

  const featured = posts[0];
  const query = searchQuery.trim().toLowerCase();
  const matching = posts.filter(post =>
    (activeCategory === "All Articles" || post.topic === activeCategory) &&
    (!query || `${post.title} ${post.description} ${post.topic}`.toLowerCase().includes(query))
  );
  if (sortOrder === "oldest") matching.reverse();

  function resetFilters() {
    setSearchQuery("");
    setActiveCategory("All Articles");
    setSortOrder("newest");
  }

  return (
    <div className="cx-blog-index">
      <header className="cx-blog-hero">
        <InnerHeroNavigation overlay />
        <div className="cx-blog-hero-art" aria-hidden="true">
          <CmsImage slot="hero_blog" src="/images/creatox-blog-hero-tunnel.webp" alt="" fill priority sizes="100vw" />
        </div>
        <div className="cx-blog-wrap cx-blog-hero-inner">
          <nav className="cx-blog-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Blog</span>
          </nav>
          <h1>Blog &amp; <em>insights.</em></h1>
          <p>Ideas from the Creatox studio on branding, design and digital marketing.</p>
          <a className="cx-blog-button" href="#articles-archive">Browse articles <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </header>

      {featured && (
        <section className="cx-blog-wrap cx-blog-feature" aria-labelledby="blog-feature-heading">
          <h2 id="blog-feature-heading">Featured article</h2>
          <article>
            <Link href={featured.href} className="cx-blog-feature-link">
              <div className="cx-blog-cover"><ArticleCover key={featured.image} src={featured.image} /></div>
              <div className="cx-blog-feature-copy">
                <div className="cx-blog-meta"><span>{featured.topic}</span><time dateTime={featured.date}>{formatDate(featured.date)}</time></div>
                <h3>{featured.title}</h3>
                <p>{featured.description}</p>
                <span className="cx-blog-read" aria-hidden="true">Read article <ArrowUpRight size={17} /></span>
              </div>
            </Link>
          </article>
        </section>
      )}

      <section id="articles-archive" className="cx-blog-wrap cx-blog-archive" aria-labelledby="blog-archive-heading">
        <div className="cx-blog-archive-top">
          <h2 id="blog-archive-heading">Explore the archive</h2>
          <div className="cx-blog-controls">
            <div className="cx-blog-search">
              <Search size={17} aria-hidden="true" />
              <input type="search" aria-label="Search articles" placeholder="Search articles" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} />
              {searchQuery && <button type="button" aria-label="Clear search" onClick={() => setSearchQuery("")}><X size={17} aria-hidden="true" /></button>}
            </div>
            <select aria-label="Sort articles" value={sortOrder} onChange={event => setSortOrder(event.target.value)}>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>
        <div className="cx-blog-topics" role="group" aria-label="Filter by topic">
          {FILTER_CATEGORIES.filter(category => category === "All Articles" || posts.some(post => post.topic === category)).map(category => (
            <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>
          ))}
        </div>
        <p className="cx-blog-count" role="status">{matching.length} {matching.length === 1 ? "article" : "articles"}</p>

        {matching.length ? (
          <div className="cx-blog-posts">
            {matching.map(post => (
              <article key={post.slug}>
                <Link href={post.href} className="cx-blog-card">
                  <div className="cx-blog-cover"><ArticleCover key={post.image} src={post.image} /></div>
                  <div className="cx-blog-card-copy">
                    <div className="cx-blog-meta"><span>{post.topic}</span><time dateTime={post.date}>{formatDate(post.date)}</time></div>
                    <h3>{post.title}</h3>
                    <p>{post.description}</p>
                    <span className="cx-blog-read" aria-hidden="true">Read article <ArrowUpRight size={15} /></span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="cx-blog-empty">
            <h3>No matching articles</h3>
            <p>Try a different search or choose another topic.</p>
            <button type="button" className="cx-blog-button" onClick={resetFilters}>Clear filters</button>
          </div>
        )}
      </section>
      {latestArticles}
    </div>
  );
}
