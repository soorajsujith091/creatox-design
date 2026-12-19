"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Aperture,
  Camera,
  Check,
  Clapperboard,
  Film,
  Layers3,
  Megaphone,
  MessageCircle,
  Plus,
  Play,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import type { InnerService } from "@/data/inner-services";
import { Reveal } from "./interactions";
import "./productions-showcase.css";

interface ProductionsShowcaseProps {
  service: InnerService;
  otherServices: InnerService[];
}

const CAPABILITY_PREVIEWS = [
  { src: "/images/service-productions-hero.jpg", tag: "COMMERCIAL / 01", caption: "Creative advertising" },
  { src: "/images/creatox-team-full-studio.webp", tag: "BRAND FILM / 02", caption: "Corporate storytelling" },
  { src: "/images/expo-concert-friends-celebration.webp", tag: "DIGITAL / 03", caption: "Social media content" },
  { src: "/images/expo-theyyam-night-roof.webp", tag: "PHOTO / 04", caption: "Professional photography" },
  { src: "/images/expo-celebration-aaha-armaadam.webp", tag: "EVENT / 05", caption: "Event productions" },
  { src: "/images/service-productions-hero.jpg", tag: "PODCAST / 06", caption: "Interview productions" },
  { src: "/images/creatox-immersive-brand-studio-hero.png", tag: "AI / 07", caption: "AI-powered content" },
  { src: "/images/agency-film-poster.webp", tag: "EDIT / 08", caption: "Post-production" },
  { src: "/images/creatox-team-full-studio.webp", tag: "PARTNER / 09", caption: "Creative partnerships" },
];

const PROCESS_ICONS = [Clapperboard, Film, Sparkles];
const WHY_ICONS = [Sparkles, Layers3, Aperture, Target, Camera, Users];
const RELATED_ICONS = [MessageCircle, Target, Search, Megaphone];

export function ProductionsShowcase({ service, otherServices }: ProductionsShowcaseProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activeRow, setActiveRow] = useState<number | null>(null);
  const [previewCoords, setPreviewCoords] = useState({ x: 0, y: 0, rotate: -5 });

  const listRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();

  const relatedServices = otherServices.slice(0, 4);
  const kickerWords = service.kicker.trim().split(/\s+/);
  const lineOneText = kickerWords.slice(0, 2).join(" ") || service.kicker;
  const lineTwoText = kickerWords.slice(2).join(" ");

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  const updatePreviewPosition = (index: number, clientX?: number) => {
    const listEl = listRef.current;
    const rowEl = rowRefs.current[index];
    if (!listEl || !rowEl) return;

    const listRect = listEl.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();
    const centerY = rowRect.top - listRect.top + rowRect.height / 2;

    if (typeof clientX === "number" && listRect.width > 0) {
      const relX = (clientX - listRect.left) / listRect.width;
      const clampedShift = Math.max(-72, Math.min(48, (relX - 0.55) * 140));
      const dynamicRotate = Math.max(-9, Math.min(6, -5 + (relX - 0.5) * 14));
      setPreviewCoords({ x: clampedShift, y: centerY, rotate: dynamicRotate });
    } else {
      setPreviewCoords({ x: 0, y: centerY, rotate: -5 });
    }
  };

  const handleRowEnter = (index: number, event?: React.MouseEvent<HTMLDivElement>) => {
    setActiveRow(index);
    updatePreviewPosition(index, event?.clientX);
  };

  const handleRowMove = (index: number, event: React.MouseEvent<HTMLDivElement>) => {
    if (activeRow !== index) setActiveRow(index);
    updatePreviewPosition(index, event.clientX);
  };

  const activePreview = activeRow !== null ? CAPABILITY_PREVIEWS[activeRow % CAPABILITY_PREVIEWS.length] : null;

  return (
    <div className="service-detail-body-wrapper prod-showcase-wrapper">
      {/* =====================================================================
          SECTION 01: OVERVIEW SPLIT (OPEN RIGHT TYPOGRAPHY, NO CARD BOX)
      ===================================================================== */}
      <section className="ip-section prod-section" aria-labelledby="prod-overview-heading">
        <div className="prod-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <span className="prod-pill-badge inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
                <span className="prod-badge-dot" aria-hidden="true" />
                <span>About Creatox Productions</span>
              </span>

              <h2 id="prod-overview-heading" className="prod-display-heading mt-6">
                <span className="block text-white">{lineOneText}</span>
                {lineTwoText && (
                  <span className="prod-crimson-glow block text-[#DC2626]">
                    {lineTwoText.endsWith(".") ? lineTwoText : `${lineTwoText}.`}
                  </span>
                )}
              </h2>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us/"
                  className="prod-btn-primary inline-flex items-center gap-2.5 rounded-full bg-[#DC2626] px-6 py-3 text-[13px] font-semibold text-white transition-all duration-300"
                >
                  <span>Start Your Production</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/contact-us/"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-3 text-[13px] font-medium text-white/90 backdrop-blur-md transition-all duration-300 hover:border-[#DC2626]/55 hover:bg-white/[0.07]"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 lg:pt-8">
              <div className="space-y-5 text-[15px] leading-[1.75] text-[#94A3B8]">
                {service.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "text-[16px] text-white/85" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: CAPABILITIES (7 INTERACTIVE ROWS + CURSOR-TRACKED PREVIEW)
      ===================================================================== */}
      <section className="ip-section prod-section" aria-labelledby="prod-capabilities-heading">
        <div className="prod-container">
          <Reveal className="mb-10">
            <span className="prod-kicker block">
              02 / CAPABILITIES <span className="text-[#DC2626]">•</span> OUR PRODUCTION SPECIALTIES
            </span>
            <h2 id="prod-capabilities-heading" className="prod-section-heading mt-3">
              Our Services
            </h2>
          </Reveal>

          <div
            ref={listRef}
            className="prod-capabilities-list relative border-t border-white/10"
            onMouseLeave={() => setActiveRow(null)}
          >
            {/* Floating Mouse-Tracked Vertical Preview Frame across all 7 rows */}
            <motion.div
              className="prod-preview-stage pointer-events-none hidden md:block"
              aria-hidden="true"
              initial={false}
              animate={{
                opacity: activePreview ? 1 : 0,
                scale: activePreview ? 1 : 0.86,
                x: previewCoords.x,
                y: previewCoords.y,
                rotate: reduced ? 0 : previewCoords.rotate,
              }}
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      y: { type: "spring", stiffness: 280, damping: 26, mass: 0.7 },
                      x: { type: "spring", stiffness: 220, damping: 24 },
                      rotate: { type: "spring", stiffness: 240, damping: 22 },
                      opacity: { duration: 0.22 },
                      scale: { duration: 0.24 },
                    }
              }
            >
              {activePreview && (
                <motion.div
                  key={activeRow}
                  initial={reduced ? false : { opacity: 0.35, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: reduced ? 0 : 0.22, ease: "easeOut" }}
                  className="prod-preview-card"
                >
                  <Image
                    src={activePreview.src}
                    alt=""
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                  <div className="prod-preview-overlay" />
                  <div className="prod-preview-badge">
                    <span className="prod-preview-play">
                      <Play size={10} fill="currentColor" />
                    </span>
                    <span>{activePreview.tag}</span>
                  </div>
                  <span className="prod-preview-caption">{activePreview.caption}</span>
                </motion.div>
              )}
            </motion.div>

            {service.offerings.map((item, index) => {
              const isActive = activeRow === index;
              return (
                <div
                  key={item.title}
                  ref={el => {
                    rowRefs.current[index] = el;
                  }}
                  onMouseEnter={e => handleRowEnter(index, e)}
                  onMouseMove={e => handleRowMove(index, e)}
                  onFocus={() => handleRowEnter(index)}
                  className={`prod-capability-row group relative grid grid-cols-1 items-center gap-3 border-b border-white/10 px-4 py-6 transition-colors duration-300 md:grid-cols-[52px_minmax(190px,0.9fr)_minmax(0,1.5fr)_110px] md:gap-6 md:px-5 md:py-6 ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  <span className="prod-row-num font-mono text-[12px] tracking-[0.12em]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-white transition-colors duration-200 group-hover:text-white">
                    {item.title}
                  </h3>

                  <p className="text-[13.5px] leading-relaxed text-[#94A3B8] transition-colors duration-200 group-hover:text-white/80">
                    {item.description}
                  </p>

                  <div className="flex md:justify-end">
                    <Link
                      href="/contact-us/"
                      className="relative z-10 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/80 transition-colors duration-200 group-hover:text-[#DC2626]"
                    >
                      <span>Explore</span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: THE PROCESS (STEPPED NOTCHED CHAMFERED STAGE CARDS)
      ===================================================================== */}
      <section className="ip-section prod-section" aria-labelledby="prod-process-heading">
        <div className="prod-container">
          <Reveal className="mb-10">
            <span className="prod-kicker block">
              03 / THE PROCESS <span className="text-[#DC2626]">•</span> WORKFLOW
            </span>
            <h2 id="prod-process-heading" className="prod-section-heading mt-3">
              Our Production Process
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
            {service.process.map((step, index) => {
              const Icon = PROCESS_ICONS[index % PROCESS_ICONS.length];
              const stepOffsetClass =
                index === 1 ? "md:mt-4" : index === 2 ? "md:mt-8" : "md:mt-0";
              return (
                <Reveal key={step.title} delay={index * 0.08} className={stepOffsetClass}>
                  <div className="prod-step-frame">
                    <article className="prod-step-inner flex h-full flex-col justify-between p-6">
                      <div className="mb-8 flex items-center justify-between gap-4">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-white/80">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-[#DC2626] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_0_16px_rgba(220,38,38,0.45)]">
                          STEP {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-white">
                          <span className="mr-2 font-mono text-[14px] text-[#DC2626]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#94A3B8]">
                          {step.description}
                        </p>
                      </div>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ip-section prod-section" aria-labelledby="prod-expertise-heading">
        <div className="prod-container">
          <Reveal className="prod-expertise-grid">
            <div className="prod-expertise-panel">
              <Aperture className="prod-panel-icon" size={26} aria-hidden="true" />
              <h2 id="prod-expertise-heading" className="prod-section-heading">Our Capabilities</h2>
              <ul className="prod-capability-checklist">
                {["Creative direction and concept development", "Scriptwriting and visual storytelling", "Professional cinematography", "Multi-camera production", "Commercial photography", "Studio and on-location production", "Professional lighting and audio", "Aerial cinematography", "AI-assisted content creation", "Advanced post-production"].map(item => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}
              </ul>
            </div>
            <div className="prod-expertise-panel prod-audience-panel">
              <Users className="prod-panel-icon" size={26} aria-hidden="true" />
              <h2 className="prod-section-heading">Who We Work With</h2>
              <ul className="prod-audience-list">
                {["Corporate brands", "Advertising and marketing agencies", "Retail and lifestyle brands", "Healthcare institutions", "Hospitality brands", "Educational institutions", "Event organisers", "Content creators", "Entrepreneurs"].map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="ip-section prod-section" aria-labelledby="prod-why-heading">
        <div className="prod-container">
          <Reveal className="prod-editorial-heading"><h2 id="prod-why-heading" className="prod-section-heading">Why Creatox Productions?</h2></Reveal>
          <div className="prod-why-grid">
            {[
              ["Creativity Meets Technology", "We combine creative storytelling with modern production techniques."],
              ["End-to-End Production", "From concept development to final delivery, we bring every stage of production together."],
              ["Professional Visual Standards", "We focus on quality, composition, storytelling and attention to detail."],
              ["Brand-Focused Storytelling", "Every production is developed with your brand identity, audience and communication objectives in mind."],
              ["Versatile Production Capabilities", "From short-form digital content to corporate films and large-scale commercial productions."],
              ["Collaborative Approach", "We work closely with brands, agencies and creative partners to bring ideas to life."]
            ].map(([title, description], index) => {
              const Icon = WHY_ICONS[index];
              return <Reveal key={title} delay={index * .06}><article className="prod-why-card">
                <Icon className="prod-panel-icon" size={24} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article></Reveal>;
            })}
          </div>
        </div>
      </section>
      <section id="production-showreel" className="ip-section prod-section" aria-labelledby="prod-showreel-heading">
        <div className="prod-container">
          <Reveal className="prod-reel-header">
            <div><span className="prod-kicker">Our Showreel</span><h2 id="prod-showreel-heading" className="prod-section-heading">Every Frame Has a Purpose.</h2></div>
            <p>Explore our creative productions, commercial films, corporate stories, photography and digital content.</p>
          </Reveal>
          <Reveal className="prod-reel-frame">
            <video id="production-showreel-video" src="/videos/creatox-agency-film-web.mp4" controls playsInline preload="none" poster="/images/agency-film-poster.webp" aria-label="Creatox showreel" />
          </Reveal>
          <Reveal className="prod-story-panel">
            <h3 className="prod-section-heading">Have a Story to Tell?</h3>
            <div><p>A powerful idea deserves an equally powerful visual experience. Whether you are planning a commercial, corporate film, brand campaign or creative content series, we are ready to bring your vision to life.</p>
              <div className="prod-story-actions">
                <Link className="prod-story-primary" href="/contact-us/">Start Your Production <ArrowUpRight size={17} aria-hidden="true" /></Link>
                <Link href="/projects/">Explore Our Portfolio <ArrowUpRight size={15} aria-hidden="true" /></Link>
                <Link href="/contact-us/">Discuss Your Project <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: DISCOVERY / FAQ (ASYMMETRIC SPLIT + CAPSULE ACCORDIONS)
      ===================================================================== */}
      <section className="ip-section prod-section" aria-labelledby="prod-faq-heading">
        <div className="prod-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <span className="prod-kicker block">
                04 / DISCOVERY <span className="text-[#DC2626]">•</span> FAQ
              </span>
              <h2 id="prod-faq-heading" className="prod-section-heading mt-3">
                Before we get started.
              </h2>
            </Reveal>

            <div className="space-y-3.5 lg:col-span-7">
              {service.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <Reveal key={faq.question} delay={index * 0.06}>
                    <div className={`prod-faq-card${isOpen ? " is-open" : ""}`}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`prod-faq-answer-${index}`}
                        onClick={() => toggleFaq(index)}
                        className="prod-faq-question"
                      >
                        <span className="prod-faq-number" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="prod-faq-label">
                          {faq.question}
                        </span>
                        <span
                          className="prod-faq-icon"
                          aria-hidden="true"
                        >
                          <Plus size={15} />
                        </span>
                      </button>

                        <div id={`prod-faq-answer-${index}`} className="prod-faq-answer" hidden={!isOpen}>
                          <p>
                            {faq.answer}
                          </p>
                        </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: ECOSYSTEM / SERVICES (STAGGERED 2x2 GLASS CARDS, NO NUMBERS)
      ===================================================================== */}
      <section className="ip-section prod-section" aria-labelledby="prod-services-heading">
        <div className="prod-container">
          <Reveal className="mb-10">
            <span className="prod-kicker block">
              05 / ECOSYSTEM <span className="text-[#DC2626]">•</span> SERVICES
            </span>
            <h2 id="prod-services-heading" className="prod-section-heading mt-3">
              Better, together.
            </h2>
          </Reveal>

          <div className="prod-related-grid">
            {relatedServices.map((item, index) => {
              const Icon = RELATED_ICONS[index % RELATED_ICONS.length];
              return (
              <Reveal
                key={item.slug}
                delay={index * 0.06}
              >
                <Link href={`/service/${item.slug}/`} className="prod-related-card">
                  <Icon size={24} className="prod-panel-icon" aria-hidden="true" />
                  <div>
                    <h3>
                      {item.title}
                    </h3>
                    <p>
                      {item.description}
                    </p>
                  </div>

                  <span className="prod-related-link">Explore service <ArrowUpRight size={17} aria-hidden="true" /></span>
                </Link>
              </Reveal>
            ); })}
          </div>
        </div>
      </section>
    </div>
  );
}
