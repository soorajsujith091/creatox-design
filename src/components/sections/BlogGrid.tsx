"use client";

/* cms-page-fields */
import { PageText, PageLink, PageImage } from "@/components/cms/PageContent";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { CmsArticles } from "@/components/CmsArticles";
import { SectionLabel } from "../SectionLabel";
import "./blog-insights.css";

const summaries: Record<string, string> = {
  "external-linking-seo": "Explore how relevant external links can support a useful content strategy and help readers discover trusted information.",
  "art-of-storytelling": "Discover how stories built around people can bring your brand closer to its audience through engaging video content.",
  "what-is-ppc": "Get familiar with pay-per-click advertising and the role paid campaigns can play in your digital marketing strategy.",
};

const categories: Record<string, string> = {
  "external-linking-seo": "SEO STRATEGY",
  "art-of-storytelling": "STORYTELLING",
  "what-is-ppc": "PPC & ADS",
};

const readTimes: Record<string, string> = {
  "external-linking-seo": "5 MIN READ",
  "art-of-storytelling": "4 MIN READ",
  "what-is-ppc": "6 MIN READ",
};

const dates: Record<string, string> = {
  "external-linking-seo": "2025-03-20",
  "art-of-storytelling": "2025-02-27",
  "what-is-ppc": "2025-02-14",
};

export function BlogGrid() {
  const reduced = useReducedMotion();
  const reveal = { hidden: { opacity: 0, y: reduced ? 0 : 32 }, visible: { opacity: 1, y: 0 } };
  const transition = { duration: reduced ? 0 : 1.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
  const [start, setStart] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <>
      <CmsArticles />
      <section className="blog-insights site-gutter" aria-labelledby="blog-insights-heading">
        <div className="blog-insights-layout">
          {/* LEFT COLUMN: INTRO & CONTROLS */}
          <motion.header
            className="blog-insights-intro"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: reduced ? 0 : 0.25 } } }}
          >
            <motion.div variants={reveal} transition={transition}>
              <SectionLabel text="BLOG & INSIGHTS" />
            </motion.div>

            <motion.h2 variants={reveal} transition={transition} id="blog-insights-heading">
              Our latest{" "}
              <span className="blog-heading-accent">
                <PageText field="7bc7002fd_1" section="Blog Grid" label="Text">
                  {"blogs."}
                </PageText>
              </span>
            </motion.h2>

            <motion.p variants={reveal} transition={transition}>
              Ideas, insights and stories from Creatox. Explore branding, digital marketing and the creative thinking that helps businesses grow.
            </motion.p>

            <motion.div variants={reveal} transition={transition}>
              <PageLink field="7bc7002fd_2" section="Blog Grid" href="/blog/" className="blog-insights-view-all">
                <PageText field="7bc7002fd_3" section="Blog Grid" label="Text">
                  {"View all posts"}
                </PageText>
                <ArrowUpRight size={15} aria-hidden="true" />
              </PageLink>
            </motion.div>

            {/* NAVIGATION BUTTONS */}
            <div className="blog-insights-nav-group">
              <div className="blog-insights-navigation">
                <button
                  type="button"
                  disabled={start === 0}
                  onClick={() => setStart(value => value - 1)}
                  aria-label="Previous articles"
                  aria-controls="blog-insights-articles"
                  className="blog-nav-btn blog-nav-btn-prev"
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={start >= blogPosts.length - 2}
                  onClick={() => setStart(value => value + 1)}
                  aria-label="Next articles"
                  aria-controls="blog-insights-articles"
                  className="blog-nav-btn blog-nav-btn-next"
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>

              {/* PROGRESS HUD BAR & STATUS COUNTER */}
              <div className="blog-insights-status-hud" role="status" aria-live="polite">
                <div className="blog-status-track">
                  <div
                    className="blog-status-bar"
                    style={{ width: `${((Math.min(start + 2, blogPosts.length)) / blogPosts.length) * 100}%` }}
                  />
                </div>
                <div className="blog-status-label-wrap">
                  <span className="blog-status-prefix">
                    <PageText field="7bc7002fd_4" section="Blog Grid" label="Text">
                      {"Articles "}
                    </PageText>
                  </span>
                  <span className="blog-status-nums">
                    <strong>
                      <PageText field="7bc7002fd_5" section="Blog Grid" label="Text">
                        {String(start + 1).padStart(2, "0")}
                      </PageText>
                      <PageText field="7bc7002fd_6" section="Blog Grid" label="Text">
                        {"–"}
                      </PageText>
                      <PageText field="7bc7002fd_7" section="Blog Grid" label="Text">
                        {String(Math.min(start + 2, blogPosts.length)).padStart(2, "0")}
                      </PageText>
                    </strong>
                    <span className="blog-status-sep">/</span>
                    <PageText field="7bc7002fd_8" section="Blog Grid" label="Text">
                      {"of "}
                    </PageText>
                    <PageText field="7bc7002fd_9" section="Blog Grid" label="Text">
                      {String(blogPosts.length).padStart(2, "0")}
                    </PageText>
                  </span>
                </div>
              </div>
            </div>
          </motion.header>

          {/* RIGHT COLUMN: LUXURY BENTO CARDS */}
          <div id="blog-insights-articles" className="blog-insights-articles">
            {blogPosts.map((post, index) => (
              <motion.article
                key={`${start}-${post.id}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={reveal}
                transition={{ ...transition, delay: reduced ? 0 : Math.max(0, index - start) * 0.2 }}
                className="blog-insights-card"
                hidden={index < start || index >= start + 2}
              >
                {/* IMAGE WINDOW WITH FLOATING HUD PILLS */}
                <PageLink
                  field="7bc7002fd_10"
                  section="Blog Grid"
                  href={post.link}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="blog-insights-image"
                >
                  <PageImage
                    field="7bc7002fd_11"
                    section="Blog Grid"
                    src={failedImages[post.id] ? "/images/creatox-our-story.png" : post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1000px) 50vw, 34vw"
                    unoptimized={!failedImages[post.id] && post.image.startsWith("https://")}
                    onError={() => setFailedImages(previous => previous[post.id] ? previous : { ...previous, [post.id]: true })}
                  />
                  <div className="blog-card-image-overlay" />
                  <div className="blog-card-badge-top">
                    <span className="blog-card-category-pill">
                      <span className="blog-category-dot" />
                      <span>{categories[post.id] || post.tags[0] || "INSIGHT"}</span>
                    </span>
                    <span className="blog-card-readtime-pill">
                      <Clock size={11} aria-hidden="true" />
                      <span>{readTimes[post.id] || "4 MIN READ"}</span>
                    </span>
                  </div>
                </PageLink>

                {/* CARD CONTENT BODY */}
                <div className="blog-card-content">
                  <div className="blog-card-meta">
                    <span className="blog-card-date">
                      <Calendar size={12} className="blog-meta-icon" aria-hidden="true" />
                      <time dateTime={dates[post.id]}>{post.date}</time>
                    </span>
                    <span className="blog-meta-sep">•</span>
                    <span className="blog-card-author">Creatox Studio</span>
                  </div>

                  <h3 className="blog-card-title">
                    <PageLink field="7bc7002fd_12" section="Blog Grid" href={post.link}>
                      <PageText field="7bc7002fd_13" section="Blog Grid" label="Text">
                        {post.title}
                      </PageText>
                    </PageLink>
                  </h3>

                  <p className="blog-card-excerpt">
                    <PageText field="7bc7002fd_14" section="Blog Grid" label="Text">
                      {summaries[post.id]}
                    </PageText>
                  </p>

                  <div className="blog-card-footer">
                    <PageLink
                      field="7bc7002fd_15"
                      section="Blog Grid"
                      href={post.link}
                      className="blog-insights-read"
                      aria-label={`Read article: ${post.title}`}
                    >
                      <span className="blog-read-text">
                        <PageText field="7bc7002fd_16" section="Blog Grid" label="Text">
                          {"Read article"}
                        </PageText>
                      </span>
                      <span className="blog-read-arrow-circle">
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </PageLink>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
