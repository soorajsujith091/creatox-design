"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { SiriOrb } from "@/components/SiriOrb";
import "./service-editorial.css";

export interface ServiceDetailData {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  paragraphs: string[];
  offerings: { title: string; description: string }[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

interface OtherServiceData {
  slug: string;
  title: string;
  description: string;
}

interface ServiceEditorialShowcaseProps {
  service: ServiceDetailData;
  otherServices: OtherServiceData[];
}

export function ServiceEditorialShowcase({ service, otherServices }: ServiceEditorialShowcaseProps) {
  const [hoveredOffering, setHoveredOffering] = useState<number | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className="service-editorial-wrapper">
      {/* Background Architectural Grid Lines */}
      <div className="editorial-bg-grid-overlay" aria-hidden="true">
        <div className="editorial-vertical-guide-left" />
        <div className="editorial-vertical-guide-center" />
        <div className="editorial-vertical-guide-right" />
      </div>

      {/* =========================================================================
          SECTION 1: [ THE BIG PICTURE ]
      ========================================================================= */}
      <section className="service-section section-big-picture">
        <div className="service-container">
          <div className="big-picture-grid">
            {/* Left Column: Eyebrow + Large Title + Red CTA Button */}
            <div className="big-picture-left">
              <span className="service-eyebrow-tag">[ THE BIG PICTURE ]</span>
              <h2 className="service-title-lg">{service.kicker}</h2>

              <Link href="/contact-us/" className="big-picture-cta-btn">
                <span>Let’s discuss your project</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Right Column: Architectural HUD Glass Card */}
            <div className="hud-glass-card">
              <div className="hud-corner-tl" />
              <div className="hud-corner-tr" />
              <div className="hud-corner-bl" />
              <div className="hud-corner-br" />
              <div className="hud-sheen-line" />

              <div className="hud-meta-header">
                <span className="hud-coord-tag">+ 01.00 // FMT-24</span>
                <span className="hud-coord-status">SYS.RDY</span>
              </div>

              {service.paragraphs.map((p, idx) => (
                <p key={idx} className="hud-glass-text">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: [ WHAT WE DO ] - STACKED NUMERALS & SATIN RED BANNERS
      ========================================================================= */}
      <section id="web-design-capabilities" className="service-section section-what-we-do">
        <div className="service-container">
          <span className="service-eyebrow-tag">[ WHAT WE DO ]</span>
          <h2 className="service-title-lg">The right skills. A clear direction.</h2>

          <div className="what-we-do-layout">
            {/* Giant Stacked Outlined Numerals on the Left */}
            <div className="giant-numerals-col">
              {service.offerings.map((_, idx) => {
                const isNumActive =
                  hoveredOffering !== null
                    ? hoveredOffering === idx
                    : idx === 0 || idx === 2;

                return (
                  <span
                    key={idx}
                    className={`giant-numeral-item ${isNumActive ? "is-active" : ""}`}
                    onMouseEnter={() => setHoveredOffering(idx)}
                    onMouseLeave={() => setHoveredOffering(null)}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                );
              })}
            </div>

            {/* Horizontal Offering Rows */}
            <div className="offerings-rows-stack">
              {service.offerings.map((item, idx) => {
                // In reference: row 1 & row 3 have the red satin banner at rest.
                // When hovered, the hovered row becomes active red banner!
                const isHighlighted =
                  hoveredOffering !== null
                    ? hoveredOffering === idx
                    : idx === 0 || idx === 2;

                return (
                  <div
                    key={item.title}
                    className={`offering-row-card ${isHighlighted ? "is-red-banner" : ""}`}
                    onMouseEnter={() => setHoveredOffering(idx)}
                    onMouseLeave={() => setHoveredOffering(null)}
                  >
                    <div className="offering-col-title">
                      <h3 className="offering-title">{item.title}</h3>
                    </div>
                    <div className="offering-col-desc">
                      <p className="offering-desc">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: [ OUR PROCESS ] - ORBITAL SYSTEM WITH CRIMSON ORB (NO WHITE ROTATING DOT)
      ========================================================================= */}
      <section className="service-section section-our-process">
        <div className="service-container">
          <span className="service-eyebrow-tag">[ OUR PROCESS ]</span>
          <h2 className="service-title-lg">From first conversation to final detail.</h2>

          <div className="process-orbital-stage">
            {/* Ambient Radial Glow Behind Center Orb */}
            <div className="orbital-ambient-glow" />

            {/* Central 3D Crimson Animation Ball (SiriOrb) */}
            <div className="orbital-center-orb">
              <SiriOrb size={130} state="idle" />
            </div>

            {/* SVG Elliptical Planetary Orbit Connecting the Process Nodes */}
            <svg
              className="orbital-svg-track"
              viewBox="0 0 1000 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="orbitRedGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DC0208" stopOpacity="0.85" />
                  <stop offset="40%" stopColor="#ff4d4d" stopOpacity="0.95" />
                  <stop offset="70%" stopColor="#DC0208" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#7a0105" stopOpacity="0.85" />
                </linearGradient>

                <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Tilted 3D Orbiting Outer Ellipse Ring */}
              <ellipse
                cx="500"
                cy="240"
                rx="420"
                ry="110"
                transform="rotate(-18 500 240)"
                stroke="url(#orbitRedGlow)"
                strokeWidth="2.5"
                filter="url(#glowEffect)"
                opacity="0.9"
              />

              {/* Inner Core Solid Orbit Path */}
              <ellipse
                cx="500"
                cy="240"
                rx="418"
                ry="108"
                transform="rotate(-18 500 240)"
                stroke="#DC0208"
                strokeWidth="1.2"
                opacity="0.5"
              />
            </svg>

            {/* 3 Tech HUD Process Nodes Positioned Along the Planetary Orbit */}
            <div className="orbital-nodes-grid">
              {service.process.map((step, idx) => {
                const nodeClass = `node-0${idx + 1}`;
                const stepNumber = String(idx + 1).padStart(2, "0");

                return (
                  <div key={step.title} className={`process-node ${nodeClass}`}>
                    <div className="node-radar-dial">
                      <div className="node-radar-ring" />
                      <div className="node-center-dot" />
                    </div>

                    <div className="node-meta-copy">
                      <span className="node-step-tag">{stepNumber}</span>
                      <h4 className="node-heading">{step.title}</h4>
                      <p className="node-desc">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: [ FAQS ] - CLEAN ARCHITECTURAL ACCORDION
      ========================================================================= */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="service-section section-faqs">
          <div className="service-container">
            <span className="service-eyebrow-tag">[ FAQS ]</span>
            <h2 className="service-title-lg">Before we get started.</h2>

            <div className="faq-accordion-list">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;

                return (
                  <div key={faq.question} className="faq-accordion-item">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="faq-accordion-trigger"
                    >
                      <span>{faq.question}</span>
                      <span className="faq-icon-indicator">
                        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="faq-accordion-body">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          SECTION 5: [ MORE EXPERTISE ] - 2x2 ARCHITECTURAL CROSSHAIR GRID
      ========================================================================= */}
      {otherServices && otherServices.length > 0 && (
        <section className="service-section section-more-expertise">
          <div className="service-container">
            <span className="service-eyebrow-tag">[ MORE EXPERTISE ]</span>
            <h2 className="service-title-lg">Better, together.</h2>

            <div className="more-expertise-crosshair-wrap">
              {/* Central Glowing Laser Intersection */}
              <div className="expertise-crosshair-center-glow" aria-hidden="true">
                <span className="expertise-laser-core" />
              </div>

              <div className="more-expertise-grid">
                {otherServices.slice(0, 4).map((s, index) => {
                  const isLeftColumn = index % 2 === 0;

                  return (
                    <div key={s.slug} className={`expertise-cell cell-index-${index}`}>
                      <div className="expertise-cell-inner">
                        <div className="expertise-cell-content">
                          <h3 className="expertise-cell-title">{s.title}</h3>
                          <p className="expertise-cell-desc">{s.description}</p>
                        </div>

                        {/* Large paired angled graphic arrows for the left column */}
                        {isLeftColumn && (
                          <div className="expertise-paired-arrows" aria-hidden="true">
                            <svg className="paired-arrow arrow-up" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <line x1="7" y1="17" x2="17" y2="7" />
                              <polyline points="7 7 17 7 17 17" />
                            </svg>
                            <svg className="paired-arrow arrow-down" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <line x1="7" y1="7" x2="17" y2="17" />
                              <polyline points="7 17 17 17 17 7" />
                            </svg>
                          </div>
                        )}
                      </div>

                      <Link href={`/service/${s.slug}/`} className="expertise-cell-link">
                        <span>Explore service</span>
                        <ArrowUpRight size={14} className="expertise-link-arrow" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default ServiceEditorialShowcase;
