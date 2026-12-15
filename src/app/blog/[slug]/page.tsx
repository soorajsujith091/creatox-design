import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { configured, db } from "@/lib/cms/server";
import type { Post } from "@/lib/cms/types";
import { Footer } from "@/components/sections/Footer";
import { InnerHeroNavigation } from "@/components/inner/hero-navigation";
import { JsonLd, siteUrl } from "@/lib/inner-content";
import "@/components/inner/blog-editorial-grid.css";

export const dynamic = "force-dynamic";

async function getPost(slug: string): Promise<Post | undefined> {
  if (!configured() || !/^[a-z0-9-]+$/.test(slug)) return;
  const posts = await db(`/rest/v1/cms_posts?slug=eq.${slug}&status=eq.published&select=*&limit=1`);
  return posts[0];
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) {
    return { title: "Article not found | Creatox Insights", robots: { index: false, follow: false } };
  }
  const description = (post.excerpt || "Read insights from Creatox Designs.").slice(0, 155);
  const coverImage = post.image || "/images/creatox-immersive-brand-studio-hero.png";
  const canonicalUrl = `${siteUrl}/blog/${post.slug}/`;
  return {
    title: `${post.title} | Creatox Insights`,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: canonicalUrl },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      title: `${post.title} | Creatox Insights`,
      description,
      url: canonicalUrl,
      type: "article",
      publishedTime: post.created_at,
      images: [{ url: coverImage, alt: post.title }],
      siteName: "Creatox Designs",
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Creatox Insights`,
      description,
      images: [coverImage],
    },
  };
}

export default async function Article({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();
  const coverUrl = post.image ? (post.image.startsWith("http") ? post.image : `${siteUrl}${post.image}`) : `${siteUrl}/images/creatox-immersive-brand-studio-hero.png`;
  return (
    <>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: (post.excerpt || "").slice(0, 155),
          image: coverUrl,
          datePublished: post.created_at,
          author: { "@type": "Organization", name: "Creatox Designs", url: `${siteUrl}/` },
          publisher: { "@type": "Organization", name: "Creatox Designs" },
          mainEntityOfPage: `${siteUrl}/blog/${post.slug}/`,
        }}
      />
      <div className="inner-site">
        <div className="blog-article-read-backdrop" style={{ minHeight: "80vh" }}>
          <InnerHeroNavigation />
          <div className="blog-article-read-container" style={{ maxWidth: 960 }}>
            <div className="blog-article-top-nav">
              <nav className="site-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <ArrowRight size={12} aria-hidden="true" />
                <Link href="/blog/">Blog &amp; Insights</Link>
                <ArrowRight size={12} aria-hidden="true" />
                <span aria-current="page">Article</span>
              </nav>
            </div>
            <div className="blog-article-read-header">
              <span className="blog-article-meta-badge">{post.category || "CREATOX INSIGHTS"}</span>
              <time className="blog-article-meta-date" style={{ marginLeft: 14 }}>
                {new Date(post.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </time>
              <h1 className="blog-article-main-title-light">
                {post.title}
              </h1>
              {post.excerpt && (
                <p className="blog-article-main-lead-light">
                  {post.excerpt}
                </p>
              )}
              {post.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: "100%", maxHeight: 520, objectFit: "cover", borderRadius: 16, margin: "24px 0 44px", border: "1px solid #e2ded7" }}
                />
              )}
            </div>
            <div className="blog-article-read-body">
              {post.body.split(/\n\s*\n/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="blog-article-read-bottom-bar" style={{ marginTop: 56, paddingTop: 28, borderTop: "1px solid #e2ded7" }}>
              <a href="/blog/" className="blog-article-back-pill">← Back to all articles</a>
              <div className="blog-article-share-cta">
                <span>Looking to scale your brand?</span>
                <a href="/contact-us/" className="blog-article-cta-btn">Talk to our team →</a>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
