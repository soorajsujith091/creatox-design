"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import type { InnerService } from "@/data/inner-services";
import { Reveal } from "./interactions";
import "./growth-service-showcase.css";

interface GrowthServiceShowcaseProps {
  service: InnerService;
  otherServices: InnerService[];
}

export function GrowthServiceShowcase({ service, otherServices }: GrowthServiceShowcaseProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const relatedServices = otherServices.slice(0, 4);
  const count = service.offerings.length;

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  const gridVariantClass =
    count === 7
      ? "is-grid-7"
      : count === 6
        ? "is-grid-6"
        : count === 5
          ? "is-grid-5"
          : "is-grid-4";

  const isFeaturedItem = (index: number) =>
    (count === 5 && index === 4) || (count === 7 && index === 0);

  return (
    <div className="service-detail-body-wrapper growth-showcase-wrapper">
      {/* =====================================================================
          SECTION 01: OVERVIEW SPLIT
      ===================================================================== */}
      <section className="ip-section growth-section" aria-labelledby={`${service.slug}-overview-heading`}>
        <div className="growth-container">
          <div className="growth-split-grid">
            <Reveal className="growth-split-left">
              <span className="growth-eyebrow">
                <span className="growth-eyebrow-dot" aria-hidden="true" />
                <span>01 / {service.title.toUpperCase()}</span>
              </span>

              <h2 id={`${service.slug}-overview-heading`} className="growth-overview-title">
                {service.kicker}
              </h2>

              <div className="growth-cta-row">
                <Link href="/contact-us/" className="growth-btn-primary">
                  <span>Let&apos;s discuss your project</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/contact-us/" className="growth-btn-secondary">
                  REACH OUT
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="growth-narrative-card">
              {service.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: CAPABILITIES (ADAPTIVE MULTI-COLUMN BENTO GRID)
      ===================================================================== */}
      <section className="ip-section growth-section" aria-labelledby={`${service.slug}-capabilities-heading`}>
        <div className="growth-container">
          <Reveal className="growth-section-header">
            <span className="growth-eyebrow">
              <span className="growth-eyebrow-dot" aria-hidden="true" />
              <span>02 / CAPABILITIES</span>
            </span>
            <h2 id={`${service.slug}-capabilities-heading`} className="growth-section-title">
              The right skills.
              <br />
              A clear direction.
            </h2>
          </Reveal>

          <div className={`growth-capabilities-grid ${gridVariantClass}`}>
            {service.offerings.map((item, index) => {
              const featured = isFeaturedItem(index);
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.05}
                  className={featured ? "is-featured-slot" : undefined}
                >
                  <article className={`growth-capability-card ${featured ? "is-featured" : ""}`}>
                    <div className="growth-capability-top">
                      <span className="growth-card-kicker">{String(index + 1).padStart(2, "0")}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <div className="growth-capability-footer">
                      {featured && (
                        <div className="growth-featured-spark" aria-hidden="true">
                          <svg viewBox="0 0 180 42" fill="none" preserveAspectRatio="none">
                            <path
                              d="M0 36 C28 34, 48 24, 78 26 C106 28, 126 12, 152 14 C164 15, 172 8, 178 4"
                              stroke="#DC0208"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                            <circle cx="176" cy="5" r="3.5" fill="#DC0208" />
                          </svg>
                        </div>
                      )}
                      <Link href="/contact-us/" className="growth-capability-link">
                        <span>Explore</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: THE JOURNEY (3 STEP CARDS WITH FLOW CONNECTORS)
      ===================================================================== */}
      <section className="ip-section growth-section" aria-labelledby={`${service.slug}-journey-heading`}>
        <div className="growth-container">
          <Reveal className="growth-section-header">
            <span className="growth-eyebrow">
              <span className="growth-eyebrow-dot" aria-hidden="true" />
              <span>03 / THE JOURNEY</span>
            </span>
            <h2 id={`${service.slug}-journey-heading`} className="growth-section-title">
              From first conversation to
              <br />
              final detail.
            </h2>
          </Reveal>

          <div className="growth-journey-grid">
            {service.process.map((step, index) => (
              <React.Fragment key={step.title}>
                <Reveal delay={index * 0.08} className="growth-journey-card-wrap">
                  <article className="growth-journey-card">
                    <span className="growth-step-number">0{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                </Reveal>

                {index < service.process.length - 1 && (
                  <div className="growth-journey-connector" aria-hidden="true">
                    <svg viewBox="0 0 84 120" fill="none" preserveAspectRatio="none">
                      <defs>
                        <filter id={`${service.slug}-glow-${index}`} x="-40%" y="-40%" width="180%" height="180%">
                          <feGaussianBlur stdDeviation="3.5" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      <path
                        d="M0 86 C 36 86, 44 26, 84 26"
                        stroke="rgba(220, 2, 8, 0.48)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        filter={`url(#${service.slug}-glow-${index})`}
                      />
                      <path
                        d="M0 86 C 36 86, 44 26, 84 26"
                        stroke="#DC0208"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle cx="4" cy="86" r="3.5" fill="#DC0208" />
                      <circle cx="80" cy="26" r="5" fill="#ef4444" filter={`url(#${service.slug}-glow-${index})`} />
                      <circle cx="80" cy="26" r="2.2" fill="#ffffff" />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: FAQ & ONBOARDING ACCORDION
      ===================================================================== */}
      <section className="ip-section growth-section" aria-labelledby={`${service.slug}-faq-heading`}>
        <div className="growth-container">
          <Reveal className="growth-section-header">
            <span className="growth-eyebrow">
              <span className="growth-eyebrow-dot" aria-hidden="true" />
              <span>04 / FAQ &amp; ONBOARDING</span>
            </span>
            <h2 id={`${service.slug}-faq-heading`} className="growth-section-title">
              Before we get started.
            </h2>
          </Reveal>

          <div className="growth-faq-list">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <Reveal key={faq.question} delay={index * 0.06}>
                  <div className={`growth-faq-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="growth-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(index)}
                    >
                      <span className="growth-faq-num">0{index + 1}</span>
                      <span className="growth-faq-question">{faq.question}</span>
                      <span className="growth-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="growth-faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: EXPLORE MORE (2x2 RELATED SERVICES GRID)
      ===================================================================== */}
      <section className="ip-section growth-section" aria-labelledby={`${service.slug}-explore-heading`}>
        <div className="growth-container">
          <Reveal className="growth-section-header">
            <span className="growth-eyebrow">
              <span className="growth-eyebrow-dot" aria-hidden="true" />
              <span>05 / MORE EXPERTISE</span>
            </span>
            <h2 id={`${service.slug}-explore-heading`} className="growth-section-title">
              Better, together.
            </h2>
          </Reveal>

          <div className="growth-explore-grid">
            {relatedServices.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.07}>
                <Link href={`/service/${item.slug}/`} className="growth-explore-card">
                  <span className="growth-explore-num">0{index + 1}</span>
                  <div className="growth-explore-body">
                    <div className="growth-explore-head">
                      <h3>{item.title}</h3>
                      <span className="growth-explore-circle-arrow" aria-hidden="true">
                        <ArrowRight size={15} />
                      </span>
                    </div>
                    <p>{item.description}</p>
                    <span className="growth-explore-cta">
                      <span>Explore service</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
