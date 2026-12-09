"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import type { InnerService } from "@/data/inner-services";
import { Reveal } from "./interactions";
import "./branding-showcase.css";

interface BrandingShowcaseProps {
  service: InnerService;
  otherServices: InnerService[];
}

const CAPABILITY_META = [
  { tag: "01 // CORE IDENTITY", spanClass: "lg:col-span-7" },
  { tag: "02 // PRINT & EDITORIAL", spanClass: "lg:col-span-5" },
  { tag: "03 // TACTILE & RETAIL", spanClass: "lg:col-span-5" },
  { tag: "04 // TRANSFORMATION", spanClass: "lg:col-span-7" },
];

function CapabilityWireframe({ index }: { index: number }) {
  if (index === 0) {
    // Golden-ratio geometric logo construction grid
    return (
      <svg
        className="brand-wireframe h-24 w-24 sm:h-28 sm:w-28"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1" />
        <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="1" />
        <circle cx="76" cy="46" r="14" stroke="#DC2626" strokeOpacity="0.65" strokeWidth="1" />
        <rect x="26" y="26" width="68" height="68" stroke="currentColor" strokeOpacity="0.55" strokeWidth="0.9" />
        <line x1="8" y1="60" x2="112" y2="60" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.85" />
        <line x1="60" y1="8" x2="60" y2="112" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.85" />
      </svg>
    );
  }
  if (index === 1) {
    // Minimal editorial spread wireframe
    return (
      <svg
        className="brand-wireframe h-20 w-24 sm:h-24 sm:w-28"
        viewBox="0 0 120 96"
        fill="none"
        aria-hidden="true"
      >
        <rect x="12" y="14" width="46" height="68" rx="3" stroke="currentColor" strokeWidth="1" />
        <rect x="62" y="14" width="46" height="68" rx="3" stroke="currentColor" strokeWidth="1" />
        <rect x="20" y="24" width="28" height="18" stroke="currentColor" strokeOpacity="0.65" strokeWidth="0.9" />
        <line x1="20" y1="52" x2="48" y2="52" stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.9" />
        <line x1="20" y1="60" x2="42" y2="60" stroke="currentColor" strokeOpacity="0.4" strokeWidth="0.9" />
        <rect x="70" y="24" width="30" height="30" stroke="#DC2626" strokeOpacity="0.6" strokeWidth="1" />
        <line x1="70" y1="64" x2="96" y2="64" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.9" />
      </svg>
    );
  }
  if (index === 2) {
    // Isometric box packaging dieline wireframe
    return (
      <svg
        className="brand-wireframe h-24 w-24 sm:h-28 sm:w-28"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M60 16 L98 37 V81 L60 102 L22 81 V37 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d="M22 37 L60 58 L98 37" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
        <line x1="60" y1="58" x2="60" y2="102" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1" />
        <path d="M40 27 L78 48" stroke="#DC2626" strokeOpacity="0.6" strokeWidth="0.95" strokeDasharray="3 3" />
      </svg>
    );
  }
  // Evolution arc accent for Rebranding
  return (
    <svg
      className="brand-wireframe h-20 w-28 sm:h-24 sm:w-32"
      viewBox="0 0 132 88"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="30" cy="54" r="14" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M48 48 C66 28, 86 24, 102 36" stroke="#DC2626" strokeOpacity="0.75" strokeWidth="1.2" />
      <circle cx="104" cy="38" r="18" stroke="#DC2626" strokeOpacity="0.7" strokeWidth="1.1" />
      <circle cx="104" cy="38" r="7" fill="#DC2626" fillOpacity="0.35" />
    </svg>
  );
}

export function BrandingShowcase({ service, otherServices }: BrandingShowcaseProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [showLogoModal, setShowLogoModal] = useState(false);

  const relatedServices = otherServices.slice(0, 4);
  const words = service.kicker.trim().split(/\s+/);
  const kickerLine1 = words.slice(0, 2).join(" ") || service.kicker;
  const kickerLine2 = words.slice(2).join(" ");

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  const closeModal = useCallback(() => {
    setShowLogoModal(false);
  }, []);

  useEffect(() => {
    if (!showLogoModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showLogoModal, closeModal]);

  return (
    <div className="service-detail-body-wrapper brand-showcase-wrapper">
      {/* =====================================================================
          SECTION 01: BRANDING OVERVIEW (OPEN ASYMMETRIC SPLIT)
      ===================================================================== */}
      <section className="ip-section brand-section" aria-labelledby="brand-overview-heading">
        <div className="brand-container">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <span className="brand-pill-badge inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
                <span className="brand-badge-dot" aria-hidden="true" />
                <span>01 / BRANDING — VISUAL IDENTITY &amp; DESIGN</span>
              </span>

              <h2
                id="brand-overview-heading"
                className="brand-display-heading mt-6 text-[38px] leading-[1.02] tracking-[-0.04em] sm:text-[50px] lg:text-[58px]"
              >
                <span className="block font-medium text-white">{kickerLine1}</span>
                {kickerLine2 && (
                  <span className="brand-crimson-glow block font-extrabold text-[#DC2626]">
                    {kickerLine2.endsWith(".") ? kickerLine2 : `${kickerLine2}.`}
                  </span>
                )}
              </h2>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us/"
                  className="brand-btn-primary inline-flex items-center gap-2.5 rounded-full bg-[#DC2626] px-6 py-3 text-[13px] font-semibold text-white transition-all duration-300"
                >
                  <span>Let&apos;s discuss your project</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/projects/"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-3 text-[13px] font-medium text-white/90 backdrop-blur-md transition-all duration-300 hover:border-[#DC2626]/55 hover:bg-white/[0.07]"
                >
                  <span>View brand work</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 lg:self-end">
              <div className="space-y-4 border-l border-[#DC2626]/50 pl-6 text-[14.5px] leading-[1.75] text-[#94A3B8]">
                {service.paragraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? "text-white/85" : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: CAPABILITIES (12-COL ASYMMETRIC 4-CARD BRAND BENTO)
      ===================================================================== */}
      <section className="ip-section brand-section" aria-labelledby="brand-capabilities-heading">
        <div className="brand-container">
          <Reveal className="mb-10">
            <span className="brand-mono-kicker block">
              [ 02 / CAPABILITIES ] <span className="text-[#DC2626]">•</span> BRAND ARCHITECTURE
            </span>
            <h2
              id="brand-capabilities-heading"
              className="brand-section-heading mt-3 text-[30px] leading-[1.04] tracking-[-0.04em] sm:text-[42px]"
            >
              <span className="block font-semibold text-white">The right skills.</span>
              <span className="block font-semibold text-[#94A3B8]">A clear direction.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {service.offerings.map((item, index) => {
              const meta = CAPABILITY_META[index] ?? {
                tag: `0${index + 1} // CAPABILITY`,
                spanClass: "lg:col-span-6",
              };
              const isLogoCard = index === 0;
              return (
                <Reveal key={item.title} delay={index * 0.06} className={`${meta.spanClass} h-full`}>
                  <div className="brand-bento-frame h-full w-full">
                    <article className="brand-bento-inner group flex h-full items-center justify-between gap-6 p-6 sm:p-7">
                      <div className="flex h-full flex-col justify-between gap-6">
                        <div>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#DC2626]">
                            {meta.tag}
                          </span>
                          <h3 className="mt-3 text-[21px] font-semibold tracking-[-0.03em] text-white">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 max-w-[440px] text-[13.5px] leading-relaxed text-[#94A3B8]">
                            {item.description}
                          </p>
                        </div>

                        <div>
                          {isLogoCard ? (
                            <button
                              type="button"
                              onClick={() => setShowLogoModal(true)}
                              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/90 transition-colors hover:text-[#DC2626]"
                            >
                              <span>Explore</span>
                              <ArrowRight
                                size={13}
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </button>
                          ) : (
                            <Link
                              href="/contact-us/"
                              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-white/90 transition-colors hover:text-[#DC2626]"
                            >
                              <span>Explore</span>
                              <ArrowRight
                                size={13}
                                className="transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          )}
                        </div>
                      </div>

                      <div className="hidden shrink-0 items-center justify-center text-white/35 transition-colors duration-300 group-hover:text-white/65 sm:flex">
                        <CapabilityWireframe index={index} />
                      </div>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: THE PROCESS (OPEN 4-COLUMN ARCHITECTURAL BLUEPRINT)
      ===================================================================== */}
      <section className="ip-section brand-section" aria-labelledby="brand-process-heading">
        <div className="brand-container">
          <Reveal className="mb-10">
            <span className="brand-mono-kicker block">
              [ 03 / THE PROCESS ] <span className="text-[#DC2626]">•</span> METHODOLOGY
            </span>
            <h2
              id="brand-process-heading"
              className="brand-section-heading mt-3 text-[30px] leading-[1.04] tracking-[-0.04em] sm:text-[42px]"
            >
              <span className="block font-semibold text-white">From first conversation</span>
              <span className="block font-semibold text-[#94A3B8]">to final detail.</span>
            </h2>
          </Reveal>

          <div className="h-[1.5px] w-full bg-gradient-to-r from-[#DC2626] via-[#DC2626]/55 to-white/15" />

          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {service.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.07}>
                <article className="px-0 py-7 sm:px-5 lg:px-6 lg:first:pl-0 lg:last:pr-0">
                  <span className="font-mono text-[12px] tracking-[0.18em] text-[#DC2626]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#94A3B8]">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: DISCOVERY / FAQ (ASYMMETRIC SPLIT + CAPSULE ACCORDIONS)
      ===================================================================== */}
      <section className="ip-section brand-section" aria-labelledby="brand-faq-heading">
        <div className="brand-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <span className="brand-mono-kicker block">
                [ 04 / DISCOVERY ] <span className="text-[#DC2626]">•</span> FAQ
              </span>
              <h2
                id="brand-faq-heading"
                className="brand-section-heading mt-3 text-[30px] leading-[1.04] tracking-[-0.04em] text-white sm:text-[40px]"
              >
                Before we get started.
              </h2>
            </Reveal>

            <div className="space-y-3.5 lg:col-span-7">
              {service.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <Reveal key={faq.question} delay={index * 0.06}>
                    <div
                      className={`overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 ${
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
                        <span className="inline-flex h-6 min-w-[30px] items-center justify-center rounded-md bg-[#DC2626]/20 px-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#DC2626] border border-[#DC2626]/40">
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
      <section className="ip-section brand-section" aria-labelledby="brand-services-heading">
        <div className="brand-container">
          <Reveal className="mb-10">
            <span className="brand-mono-kicker block">
              [ 05 / ECOSYSTEM ] <span className="text-[#DC2626]">•</span> SERVICES
            </span>
            <h2
              id="brand-services-heading"
              className="brand-section-heading mt-3 text-[30px] leading-[1.04] tracking-[-0.04em] text-white sm:text-[42px]"
            >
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
                <article className="brand-ecosystem-card group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#DC2626]/55">
                  <div className="brand-ecosystem-glow" aria-hidden="true" />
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

      {/* Preserved Logo Design Spotlight Modal */}
      {showLogoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brand-logo-spotlight-title"
          onClick={closeModal}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#080608]/85 p-5 backdrop-blur-lg"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[740px] flex-col overflow-y-auto rounded-[24px] border border-white/15 bg-[#131012] shadow-[0_35px_90px_-15px_rgba(0,0,0,0.95),0_0_40px_-10px_rgba(220,38,38,0.28)]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-7 py-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#DC2626] shadow-[0_0_10px_#DC2626]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
                  BRANDING &amp; DESIGN // SPOTLIGHT
                </span>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close dialog"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15"
              >
                <X size={17} />
              </button>
            </div>

            <div className="flex flex-col gap-6 p-6 sm:p-8">
              <div className="relative aspect-[16/9] max-h-[360px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0809]">
                <Image
                  src="/images/service-logo-design-feature.webp"
                  alt="Logo Design by Creatox"
                  fill
                  sizes="(max-width: 768px) 100vw, 740px"
                  className="object-cover"
                  priority
                />
              </div>

              <div>
                <h3 id="brand-logo-spotlight-title" className="text-[28px] font-semibold tracking-[-0.03em] text-white">
                  Logo Design
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#94A3B8]">
                  Creatox knows that a logo is the face of a business that creates brand recognition and recall. We
                  create simple and unique logos that represent your brand by considering your requirements.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                <span className="font-mono text-[11px] text-white/40">Press ESC or click outside to dismiss</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-[13px] font-medium text-white/85 transition hover:bg-white/10"
                  >
                    Close
                  </button>
                  <Link
                    href="/contact-us/?subject=Logo%20Design%20Quote%20Request"
                    onClick={closeModal}
                    className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-6 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_24px_rgba(220,38,38,0.45)] transition hover:bg-[#b91c1c]"
                  >
                    <span>Request Logo Quote</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
