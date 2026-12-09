"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "./interactions";
import { PageText } from "@/components/cms/PageContent";

export interface ServiceOffering {
  title: string;
  description: string;
}

interface ServiceOfferingsGridProps {
  offerings: ServiceOffering[];
  serviceSlug: string;
}

interface SpotlightModalData {
  title: string;
  image: string;
  description: string;
  quoteSubject: string;
}

const SPOTLIGHT_SERVICES: Record<string, SpotlightModalData> = {
  "logo-design": {
    title: "Logo Design",
    image: "/images/service-logo-design-feature.webp",
    description:
      "Creatox knows that a logo is the face of a business that creates brand recognition and recall. We create simple and unique logos that represent your brand by considering your requirements.",
    quoteSubject: "Logo Design Quote Request",
  },
};

export function ServiceOfferingsGrid({ offerings }: ServiceOfferingsGridProps) {
  const [activeSpotlight, setActiveSpotlight] = useState<SpotlightModalData | null>(null);

  const closeModal = useCallback(() => {
    setActiveSpotlight(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    if (activeSpotlight) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeSpotlight, closeModal]);

  const handleCardClick = (title: string) => {
    const key = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    if (SPOTLIGHT_SERVICES[key]) {
      setActiveSpotlight(SPOTLIGHT_SERVICES[key]);
    }
  };

  return (
    <>
      <div className="ip-feature-grid about-story-grid">
        {offerings.map((item, index) => {
          const key = item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          const hasSpotlight = Boolean(SPOTLIGHT_SERVICES[key]);

          return (
            <Reveal key={item.title}>
              <article
                className={`ip-feature about-story-card ${hasSpotlight ? "has-spotlight-modal" : ""}`}
                onClick={() => hasSpotlight && handleCardClick(item.title)}
                style={
                  hasSpotlight
                    ? {
                        cursor: "pointer",
                        position: "relative",
                        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                      }
                    : undefined
                }
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span>
                    <PageText field="748fdfbe0_14" section="page content" label="Text">
                      {"0"}
                    </PageText>
                    <PageText field="748fdfbe0_15" section="page content" label="Text">
                      {String(index + 1)}
                    </PageText>
                  </span>

                  {hasSpotlight && (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        fontSize: "11px",
                        fontFamily: "var(--font-mono, monospace)",
                        color: "#DC0208",
                        backgroundColor: "rgba(220, 2, 8, 0.1)",
                        border: "1px solid rgba(220, 2, 8, 0.25)",
                        padding: "3px 10px",
                        borderRadius: "999px",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                      }}
                    >
                      <Sparkles size={11} />
                      <span>View Spotlight ↗</span>
                    </span>
                  )}
                </div>

                <h3>
                  <PageText field="748fdfbe0_16" section="page content" label="Heading">
                    {item.title}
                  </PageText>
                </h3>
                <p>
                  <PageText field="748fdfbe0_17" section="page content" label="Text">
                    {item.description}
                  </PageText>
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>

      {activeSpotlight && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="spotlight-modal-title"
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(16px, 3vw, 36px)",
            boxSizing: "border-box",
            animation: "spotlightBackdropFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "760px",
              maxHeight: "92vh",
              overflowY: "auto",
              backgroundColor: "#131012",
              borderRadius: "28px",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              boxShadow:
                "0 35px 90px -15px rgba(0, 0, 0, 0.95), 0 0 40px -10px rgba(220, 2, 8, 0.25), 0 0 1px 1px rgba(255, 255, 255, 0.08) inset",
              display: "flex",
              flexDirection: "column",
              animation: "spotlightCardScaleUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "40px",
                right: "40px",
                height: "2px",
                background:
                  "linear-gradient(90deg, transparent 0%, #DC0208 40%, #ff4d4d 50%, #DC0208 60%, transparent 100%)",
                zIndex: 10,
              }}
            />

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "24px 28px 16px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    backgroundColor: "#DC0208",
                    boxShadow: "0 0 10px #DC0208",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: "rgba(255, 255, 255, 0.7)",
                    textTransform: "uppercase",
                  }}
                >
                  BRANDING &amp; DESIGN // SPOTLIGHT
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close dialog"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ padding: "clamp(20px, 3.5vw, 32px)", display: "flex", flexDirection: "column", gap: "24px" }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  maxHeight: "380px",
                  borderRadius: "18px",
                  overflow: "hidden",
                  backgroundColor: "#0a0809",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  boxShadow: "0 15px 40px -10px rgba(0, 0, 0, 0.8)",
                }}
              >
                <Image
                  src={activeSpotlight.image}
                  alt={activeSpotlight.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  className="object-cover"
                  priority
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <h3
                  id="spotlight-modal-title"
                  style={{
                    fontSize: "clamp(26px, 3vw, 36px)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: "#ffffff",
                    margin: 0,
                    lineHeight: 1.15,
                  }}
                >
                  {activeSpotlight.title}
                </h3>
                <p
                  style={{
                    fontSize: "15px",
                    lineHeight: 1.65,
                    color: "rgba(255, 255, 255, 0.75)",
                    margin: 0,
                  }}
                >
                  {activeSpotlight.description}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "14px",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  marginTop: "8px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "11px",
                    color: "rgba(255, 255, 255, 0.4)",
                  }}
                >
                  Press ESC or click outside to dismiss
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <button
                    type="button"
                    onClick={closeModal}
                    style={{
                      padding: "10px 20px",
                      borderRadius: "999px",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      color: "rgba(255, 255, 255, 0.8)",
                      fontSize: "13px",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    Close
                  </button>

                  <Link
                    href={`/contact-us/?subject=${encodeURIComponent(activeSpotlight.quoteSubject)}`}
                    onClick={closeModal}
                    style={{
                      padding: "11px 24px",
                      borderRadius: "999px",
                      backgroundColor: "#DC0208",
                      color: "#ffffff",
                      fontSize: "13px",
                      fontWeight: 600,
                      letterSpacing: "0.03em",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      boxShadow: "0 6px 25px rgba(220, 2, 8, 0.45)",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <span>Request Logo Quote</span>
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ServiceOfferingsGrid;

