"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Film,
  Plus,
  Play,
  Sparkles,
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
          <Reveal className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 id="prod-expertise-heading" className="prod-section-heading mb-5">Our Capabilities</h2>
              <ul className="space-y-3 text-[15px] text-white/80">
                {["Creative direction and concept development", "Scriptwriting and visual storytelling", "Professional cinematography", "Multi-camera production", "Commercial photography", "Studio and on-location production", "Professional lighting and audio", "Aerial cinematography", "AI-assisted content creation", "Advanced post-production"].map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="prod-section-heading mb-5">Who We Work With</h2>
              <ul className="space-y-3 text-[15px] text-white/80">
                {["Corporate brands", "Advertising and marketing agencies", "Retail and lifestyle brands", "Healthcare institutions", "Hospitality brands", "Educational institutions", "Event organisers", "Content creators", "Entrepreneurs"].map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="ip-section prod-section" aria-labelledby="prod-why-heading">
        <div className="prod-container">
          <Reveal><h2 id="prod-why-heading" className="prod-section-heading mb-8">Why Creatox Productions?</h2></Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Creativity Meets Technology", "We combine creative storytelling with modern production techniques."],
              ["End-to-End Production", "From concept development to final delivery, we bring every stage of production together."],
              ["Professional Visual Standards", "We focus on quality, composition, storytelling and attention to detail."],
              ["Brand-Focused Storytelling", "Every production is developed with your brand identity, audience and communication objectives in mind."],
              ["Versatile Production Capabilities", "From short-form digital content to corporate films and large-scale commercial productions."],
              ["Collaborative Approach", "We work closely with brands, agencies and creative partners to bring ideas to life."]
            ].map(([title, description]) => (
              <Reveal key={title}><article className="prod-ecosystem-card rounded-2xl border border-white/10 p-6">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-[15px] text-white/75">{description}</p>
              </article></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="production-showreel" className="ip-section prod-section" aria-labelledby="prod-showreel-heading">
        <div className="prod-container">
          <Reveal>
            <span className="prod-kicker">Our Showreel</span>
            <h2 id="prod-showreel-heading" className="prod-section-heading mt-3">Every Frame Has a Purpose.</h2>
            <p className="my-5 text-[15px] text-white/80">Explore our creative productions, commercial films, corporate stories, photography and digital content.</p>
            <video id="production-showreel-video" className="w-full rounded-2xl" src="/videos/creatox-agency-film-web.mp4" controls playsInline preload="none" poster="/images/agency-film-poster.webp" aria-label="Creatox showreel" />
            <h3 className="prod-section-heading mt-10">Have a Story to Tell?</h3>
            <p className="my-5 max-w-2xl text-[15px] text-white/80">A powerful idea deserves an equally powerful visual experience. Whether you are planning a commercial, corporate film, brand campaign or creative content series, we are ready to bring your vision to life.</p>
            <div className="flex flex-wrap gap-3">
              <Link className="prod-btn-primary rounded-full bg-[#DC2626] px-6 py-3 text-white" href="/contact-us/">Start Your Production</Link>
              <Link className="rounded-full border border-white/20 px-6 py-3" href="/projects/">Explore Our Portfolio</Link>
              <Link className="rounded-full border border-white/20 px-6 py-3" href="/contact-us/">Discuss Your Project</Link>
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
                    <div
                      className={`prod-faq-pill overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                        isOpen
                          ? "border-[#DC2626]/55 bg-white/[0.05] shadow-[0_14px_34px_rgba(0,0,0,0.55),0_0_24px_rgba(220,38,38,0.16)]"
                          : "border-white/[0.08] bg-white/[0.03] hover:border-[#DC2626]/40 hover:bg-white/[0.045]"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleFaq(index)}
                        className="flex w-full items-center gap-4 px-5 py-4 text-left"
                      >
                        <span className="inline-flex h-6 min-w-[30px] items-center justify-center rounded-full bg-[#DC2626] px-2 font-mono text-[10.5px] font-semibold text-white">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 text-[14.5px] font-semibold tracking-[-0.015em] text-white">
                          {faq.question}
                        </span>
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition-transform duration-300 ${
                            isOpen ? "rotate-45 border-[#DC2626]/60 text-white" : ""
                          }`}
                          aria-hidden="true"
                        >
                          <Plus size={15} />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-white/[0.06] px-5 pb-4 pt-3 pl-[62px]">
                          <p className="text-[13.5px] leading-relaxed text-[#94A3B8]">
                            {faq.answer}
                          </p>
                        </div>
                      )}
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

          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
            {relatedServices.map((item, index) => (
              <Reveal
                key={item.slug}
                delay={index * 0.06}
                className={index % 2 === 1 ? "md:mt-6" : undefined}
              >
                <article className="prod-ecosystem-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#DC2626]/55">
                  <div className="prod-ecosystem-glow" aria-hidden="true" />
                  <div className="relative z-10">
                    <h3 className="text-[19px] font-semibold tracking-[-0.025em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6">
                    <Link
                      href={`/service/${item.slug}/`}
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-[12px] font-medium text-white/90 backdrop-blur-md transition-all duration-300 group-hover:border-[#DC2626]/65 group-hover:bg-[#DC2626] group-hover:text-white"
                    >
                      <span>Explore service</span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
