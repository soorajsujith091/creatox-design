"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import type { InnerService } from "@/data/inner-services";
import { Reveal } from "./interactions";
import "./social-media-showcase.css";

interface SocialMediaShowcaseProps {
  service: InnerService;
  otherServices: InnerService[];
}

const platformCodes = ["01 / FB", "02 / IG", "03 / LN", "04 / YT"];

export function SocialMediaShowcase({ service, otherServices }: SocialMediaShowcaseProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const specialties = otherServices.slice(0, 4);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className="service-detail-body-wrapper sm-showcase-wrapper">
      {/* =====================================================================
          SECTION 01: CONNECT WITH YOUR COMMUNITY
      ===================================================================== */}
      <section className="ip-section sm-section sm-section-intro" aria-labelledby="sm-community-heading">
        <div className="sm-container">
          <div className="sm-split-grid">
            <Reveal className="sm-split-left">
              <span className="sm-eyebrow">
                <span className="sm-eyebrow-dot" aria-hidden="true" />
                <span>01 / {service.kicker.toUpperCase()}</span>
              </span>

              <h2 id="sm-community-heading" className="sm-hero-title">
                Connect with
                <br />
                your <span className="sm-hero-title-accent">community</span>
              </h2>

              <div className="sm-cta-row">
                <Link href="/contact-us/" className="sm-btn-primary">
                  <span>Let&apos;s discuss your project</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/contact-us/" className="sm-btn-pill-secondary">
                  REACH OUT
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="sm-narrative-card">
              {service.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: CAPABILITIES (4 PLATFORM CARDS)
      ===================================================================== */}
      <section className="ip-section sm-section" aria-labelledby="sm-capabilities-heading">
        <div className="sm-container">
          <Reveal className="sm-section-header">
            <span className="sm-eyebrow">
              <span className="sm-eyebrow-dot" aria-hidden="true" />
              <span>02 / CAPABILITIES</span>
            </span>
            <h2 id="sm-capabilities-heading" className="sm-section-title">
              The right skills.
              <br />
              A clear direction.
            </h2>
          </Reveal>

          <div className="sm-capabilities-grid">
            {service.offerings.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className={`sm-capability-card ${index === 0 ? "is-featured-chart" : ""}`}>
                  <div className="sm-capability-top">
                    <span className="sm-card-kicker">{platformCodes[index] || `0${index + 1}`}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  {index === 0 && (
                    <div className="sm-chart-visual" aria-hidden="true">
                      <svg viewBox="0 0 260 88" fill="none" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="smGrowthGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                          </linearGradient>
                          <filter id="smDotGlow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feMerge>
                              <feMergeNode in="blur" />
                              <feMergeNode in="SourceGraphic" />
                            </feMerge>
                          </filter>
                        </defs>
                        <path
                          d="M0 78 C36 74, 58 58, 92 64 C126 70, 152 44, 186 48 C218 52, 238 22, 254 14 L254 88 L0 88 Z"
                          fill="url(#smGrowthGrad)"
                        />
                        <path
                          d="M0 78 C36 74, 58 58, 92 64 C126 70, 152 44, 186 48 C218 52, 238 22, 254 14"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                        <circle cx="250" cy="16" r="4.5" fill="#ef4444" filter="url(#smDotGlow)" />
                      </svg>
                    </div>
                  )}

                  <Link href="/contact-us/" className="sm-capability-link">
                    <span>Explore</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: THE JOURNEY (3 STEP CARDS WITH CONNECTING LINES)
      ===================================================================== */}
      <section className="ip-section sm-section" aria-labelledby="sm-journey-heading">
        <div className="sm-container">
          <Reveal className="sm-section-header">
            <span className="sm-eyebrow">
              <span className="sm-eyebrow-dot" aria-hidden="true" />
              <span>03 / THE JOURNEY</span>
            </span>
            <h2 id="sm-journey-heading" className="sm-section-title">
              From first conversation to
              <br />
              final detail.
            </h2>
          </Reveal>

          <div className="sm-journey-grid">
            {service.process.map((step, index) => (
              <React.Fragment key={step.title}>
                <Reveal delay={index * 0.08} className="sm-journey-card-wrap">
                  <article className="sm-journey-card">
                    <span className="sm-step-number">0{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                </Reveal>
                {index < service.process.length - 1 && (
                  <div className="sm-journey-connector" aria-hidden="true">
                    <svg viewBox="0 0 84 120" fill="none" preserveAspectRatio="none">
                      <defs>
                        <filter id={`smJourneyGlow-${index}`} x="-40%" y="-40%" width="180%" height="180%">
                          <feGaussianBlur stdDeviation="3.5" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>
                      {/* Soft Outer Crimson Halo */}
                      <path
                        d="M0 86 C 36 86, 44 26, 84 26"
                        stroke="rgba(239, 68, 68, 0.45)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        filter={`url(#smJourneyGlow-${index})`}
                      />
                      {/* Crisp High-Contrast Crimson Core */}
                      <path
                        d="M0 86 C 36 86, 44 26, 84 26"
                        stroke="#ef4444"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      {/* Start & End Glowing Nodes */}
                      <circle cx="4" cy="86" r="3.5" fill="#ef4444" />
                      <circle cx="80" cy="26" r="5" fill="#ff3b3b" filter={`url(#smJourneyGlow-${index})`} />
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
          SECTION 04: FAQ & ONBOARDING
      ===================================================================== */}
      <section className="ip-section sm-section" aria-labelledby="sm-faq-heading">
        <div className="sm-container">
          <Reveal className="sm-section-header">
            <span className="sm-eyebrow">
              <span className="sm-eyebrow-dot" aria-hidden="true" />
              <span>04 / FAQ &amp; ONBOARDING</span>
            </span>
            <h2 id="sm-faq-heading" className="sm-section-title">
              Before we get started.
            </h2>
          </Reveal>

          <div className="sm-faq-list">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <Reveal key={faq.question} delay={index * 0.06}>
                  <div className={`sm-faq-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="sm-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(index)}
                    >
                      <span className="sm-faq-num">0{index + 1}</span>
                      <span className="sm-faq-question">{faq.question}</span>
                      <span className="sm-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="sm-faq-answer">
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
          SECTION 05: OUR SPECIALTIES (2x2 RELATED SERVICES)
      ===================================================================== */}
      <section className="ip-section sm-section" aria-labelledby="sm-specialties-heading">
        <div className="sm-container">
          <Reveal className="sm-section-header">
            <span className="sm-eyebrow">
              <span className="sm-eyebrow-dot" aria-hidden="true" />
              <span>05 / OUR SPECIALTIES</span>
            </span>
            <h2 id="sm-specialties-heading" className="sm-section-title">
              Better, together.
            </h2>
          </Reveal>

          <div className="sm-specialties-grid">
            {specialties.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.07}>
                <Link href={`/service/${item.slug}/`} className="sm-specialty-card">
                  <span className="sm-specialty-num">0{index + 1}</span>
                  <div className="sm-specialty-body">
                    <div className="sm-specialty-head">
                      <h3>{item.title}</h3>
                      <span className="sm-specialty-circle-arrow" aria-hidden="true">
                        <ArrowRight size={15} />
                      </span>
                    </div>
                    <p>{item.description}</p>
                    <span className="sm-specialty-cta">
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
