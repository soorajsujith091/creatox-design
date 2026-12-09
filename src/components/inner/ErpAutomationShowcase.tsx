"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import type { InnerService } from "@/data/inner-services";
import { SiriOrb } from "@/components/SiriOrb";
import { Reveal } from "./interactions";
import "./erp-automation-showcase.css";

interface ErpAutomationShowcaseProps {
  service: InnerService;
  otherServices: InnerService[];
}

export function ErpAutomationShowcase({ service, otherServices }: ErpAutomationShowcaseProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const exploreItems = otherServices.slice(0, 4);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  const kickerLines = service.kicker.split(".").map(part => part.trim()).filter(Boolean);

  return (
    <div className="service-detail-body-wrapper erp-showcase-wrapper">
      {/* =====================================================================
          SECTION 01: OVERVIEW SPLIT
      ===================================================================== */}
      <section className="ip-section erp-section" aria-labelledby={`${service.slug}-overview-heading`}>
        <div className="erp-container">
          <div className="erp-overview-grid">
            <Reveal className="erp-overview-left">
              <span className="erp-eyebrow">
                <span className="erp-eyebrow-dot" aria-hidden="true" />
                <span>01 / OVERVIEW</span>
              </span>

              <h2 id={`${service.slug}-overview-heading`} className="erp-overview-title">
                {kickerLines.length >= 2 ? (
                  <>
                    {kickerLines[0]}.
                    <br />
                    {kickerLines.slice(1).join(". ")}.
                  </>
                ) : (
                  service.kicker
                )}
              </h2>

              <Link href="/contact-us/" className="erp-cta-pill">
                <span>Let&apos;s discuss your project</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal delay={0.1} className="erp-overview-copy">
              {service.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: CAPABILITIES (2x2 CRIMSON-GLOW CARDS + NUMERALS)
      ===================================================================== */}
      <section className="ip-section erp-section" aria-labelledby={`${service.slug}-capabilities-heading`}>
        <div className="erp-container">
          <Reveal className="erp-section-header">
            <span className="erp-eyebrow">
              <span>02 / CAPABILITIES</span>
            </span>
            <h2 id={`${service.slug}-capabilities-heading`} className="erp-section-title">
              The right skills.
              <br />
              A clear direction.
            </h2>
          </Reveal>

          <div className="erp-capabilities-grid">
            {service.offerings.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="erp-capability-card">
                  <div className="erp-capability-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="erp-capability-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: PROCESS (HORIZONTAL PROGRESS STEPS + FLOATING ORB)
      ===================================================================== */}
      <section className="ip-section erp-section" aria-labelledby={`${service.slug}-process-heading`}>
        <div className="erp-container">
          <div className="erp-process-top">
            <Reveal className="erp-section-header erp-process-header">
              <span className="erp-eyebrow">
                <span>03 / PROCESS</span>
              </span>
              <h2 id={`${service.slug}-process-heading`} className="erp-section-title">
                From first conversation
                <br />
                to final detail.
              </h2>
            </Reveal>

            <div className="erp-process-orb" aria-hidden="true">
              <SiriOrb size={116} state="thinking" speed={1.35} className="erp-siri-orb" />
            </div>
          </div>

          <div className="erp-process-grid">
            {service.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08}>
                <article className="erp-process-step">
                  <span className="erp-process-num">{String(index + 1).padStart(2, "0")}</span>
                  <div className="erp-process-line" aria-hidden="true">
                    <span className="erp-process-line-fill" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: FAQ (MINIMAL DIVIDERS WITH CRIMSON PLUS)
      ===================================================================== */}
      <section
        className={`ip-section erp-section ${service.slug === "web-and-mobile-apps" ? "web-apps-faq-section" : ""}`.trim()}
        aria-labelledby={`${service.slug}-faq-heading`}
      >
        {service.slug === "web-and-mobile-apps" && (
          <div className="web-apps-faq-bg" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/web-mobile-faq-visual.jpg" alt="" />
          </div>
        )}
        <div className="erp-container">
          <Reveal className="erp-section-header">
            <span className="erp-eyebrow">
              <span>04 / FAQ</span>
            </span>
            <h2 id={`${service.slug}-faq-heading`} className="erp-section-title">
              Before we get started.
            </h2>
          </Reveal>

          <div className="erp-faq-list">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className={`erp-faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="erp-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="erp-faq-question">{faq.question}</span>
                    <span className="erp-faq-plus" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="erp-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: EXPLORE MORE (2x2 RELATED SERVICES GRID)
      ===================================================================== */}
      <section className="ip-section erp-section" aria-labelledby={`${service.slug}-explore-heading`}>
        <div className="erp-container">
          <Reveal className="erp-section-header">
            <span className="erp-eyebrow">
              <span>05 / EXPLORE MORE</span>
            </span>
            <h2 id={`${service.slug}-explore-heading`} className="erp-section-title">
              Better, together.
            </h2>
          </Reveal>

          <div className="erp-explore-grid">
            {exploreItems.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <Link href={`/service/${item.slug}/`} className="erp-explore-card">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="erp-explore-link">
                    <span>Explore service</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
