"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { PageLink, PageText } from "@/components/cms/PageContent";

interface StoryCardItem {
  index: string;
  spanClass: string;
  title: string;
  subtitle: string;
  href: string;
  eyebrow: string;
  modalHeadline: string;
  modalSummary: string;
  highlights: string[];
  ctaLabel: string;
}

const STORY_CARDS: StoryCardItem[] = [
  {
    index: "01",
    spanClass: "about-bento-span-7",
    title: "Our team",
    subtitle: "Meet the creative people behind our work.",
    href: "/our-team/",
    eyebrow: "[ 01 // OUR TEAM ]",
    modalHeadline: "Different talents. One creative purpose.",
    modalSummary:
      "Meet the strategists, visual designers, developers, and marketers based in Kannur, Kerala behind Creatox’s brand, web, and digital growth work.",
    highlights: [
      "Leadership: Mithun Kana Veettil (Founder & CEO) & Sreya Mithun (Director)",
      "Multi-disciplinary studio across Design, Development, Marketing & Productions",
      "Unified brand-to-execution workflow from concept to launch",
    ],
    ctaLabel: "Explore Our team",
  },
  {
    index: "02",
    spanClass: "about-bento-span-5",
    title: "Life at Creatox",
    subtitle: "Learning, building and enjoying the journey together.",
    href: "/lifecreatox/",
    eyebrow: "[ 02 // STUDIO CULTURE ]",
    modalHeadline: "Room for ideas. Space to be you.",
    modalSummary:
      "Our studio brings together curiosity, craft, and shared momentum—celebrating thoughtful critique, collaborative sprints, and lasting camaraderie.",
    highlights: [
      "Studio Album: Life through our lens in Kannur",
      "Hands-on experimentation across UI/UX, 3D motion & brand storytelling",
      "A creative space built for open ideas and continuous learning",
    ],
    ctaLabel: "Explore Life at Creatox",
  },
  {
    index: "03",
    spanClass: "about-bento-span-5",
    title: "Our clients",
    subtitle: "Relationships built around a shared purpose.",
    href: "/our-clients/",
    eyebrow: "[ 03 // PARTNERSHIPS ]",
    modalHeadline: "Trust is our favourite starting point.",
    modalSummary:
      "We partner closely with ambitious regional and international brands across hospitality, healthcare, retail, automotive, and large-scale events.",
    highlights: [
      "Featured partners: Dubai Corporate Games, Best Western Premier & Kamath Ceramics",
      "Long-term collaborations with Amana Toyota, Fathima Hospital & Grand Malabar Expo",
      "Strategy-first execution designed for measurable brand equity",
    ],
    ctaLabel: "Explore Our clients",
  },
  {
    index: "04",
    spanClass: "about-bento-span-7",
    title: "Careers",
    subtitle: "Bring your ideas and grow with us.",
    href: "/career/",
    eyebrow: "[ 04 // OPEN ROLES ]",
    modalHeadline: "Build meaningful work alongside driven creators.",
    modalSummary:
      "We look for curious thinkers, visual storytellers, and digital builders ready to shape standout brands and campaigns.",
    highlights: [
      "Active teams: Video Editing, Motion Design & Social Media Strategy",
      "Open roles include Senior Video Editor & Social Media Manager",
      "Collaborative agency studio at Chovva Bank Building, Kannur",
    ],
    ctaLabel: "Explore Careers",
  },
];

function BentoArtwork({ index }: { index: string }) {
  if (index === "01") {
    // Interconnected studio nodes (Team)
    return (
      <svg className="about-bento-svg" viewBox="0 0 180 96" fill="none" aria-hidden="true">
        <path d="M18 76H162" stroke="#2E2E3A" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="52" cy="48" r="24" stroke="#2E2E3A" strokeWidth="1.2" />
        <circle cx="96" cy="48" r="24" stroke="#3F3F4C" strokeWidth="1.2" />
        <circle cx="140" cy="48" r="24" stroke="#2E2E3A" strokeWidth="1.2" />
        <path d="M52 24V72M96 16V80M140 24V72" stroke="#2E2E3A" strokeWidth="1" />
        <circle cx="96" cy="48" r="5" fill="#E61E2A" />
        <circle cx="52" cy="48" r="3" stroke="#E61E2A" strokeWidth="1.4" />
        <circle cx="140" cy="48" r="3" stroke="#E61E2A" strokeWidth="1.4" />
      </svg>
    );
  }
  if (index === "02") {
    // Architectural aperture & creative sparks (Life at Creatox)
    return (
      <svg className="about-bento-svg" viewBox="0 0 160 96" fill="none" aria-hidden="true">
        <rect x="28" y="14" width="104" height="68" rx="8" stroke="#2E2E3A" strokeWidth="1.2" />
        <path d="M28 36H132M72 14V82" stroke="#2E2E3A" strokeWidth="1" />
        <circle cx="102" cy="59" r="14" stroke="#E61E2A" strokeWidth="1.4" />
        <circle cx="102" cy="59" r="3.5" fill="#E61E2A" />
        <path d="M44 54L54 64M54 54L44 64" stroke="#3F3F4C" strokeWidth="1.2" />
      </svg>
    );
  }
  if (index === "03") {
    // Orbital partnership rings (Our clients)
    return (
      <svg className="about-bento-svg" viewBox="0 0 160 96" fill="none" aria-hidden="true">
        <ellipse cx="80" cy="48" rx="54" ry="22" transform="rotate(-14 80 48)" stroke="#2E2E3A" strokeWidth="1.2" />
        <ellipse cx="80" cy="48" rx="54" ry="22" transform="rotate(14 80 48)" stroke="#3F3F4C" strokeWidth="1.2" />
        <circle cx="80" cy="48" r="7" stroke="#E61E2A" strokeWidth="1.4" />
        <circle cx="80" cy="48" r="2.5" fill="#E61E2A" />
        <circle cx="128" cy="36" r="3" fill="#E61E2A" />
      </svg>
    );
  }
  // Ascending blueprint steps (Careers)
  return (
    <svg className="about-bento-svg" viewBox="0 0 180 96" fill="none" aria-hidden="true">
      <path d="M20 76H60V56H100V36H140V16H164" stroke="#2E2E3A" strokeWidth="1.3" />
      <path d="M126 16H164V54" stroke="#3F3F4C" strokeWidth="1" strokeDasharray="3 4" />
      <path d="M100 36H140V16" stroke="#E61E2A" strokeWidth="1.5" />
      <circle cx="140" cy="16" r="4" fill="#E61E2A" />
      <circle cx="60" cy="56" r="2.5" fill="#3F3F4C" />
      <circle cx="100" cy="36" r="2.5" stroke="#E61E2A" strokeWidth="1.2" />
    </svg>
  );
}

export function AboutStoryBento() {
  const [activeCard, setActiveCard] = useState<StoryCardItem | null>(null);

  useEffect(() => {
    if (!activeCard) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCard(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCard]);

  return (
    <section className="ip-section about-story-section about-bento-section" aria-labelledby="about-bento-heading">
      <div className="about-bento-dots" aria-hidden="true" />

      <header className="about-bento-header">
        <span className="about-bento-eyebrow">
          <span className="about-bento-bracket">[</span>{" "}
          <PageText field="35bbb6e58_25" section="shell" label="Text">
            {"GET TO KNOW US"}
          </PageText>{" "}
          <span className="about-bento-bracket">]</span>
        </span>
        <h2 id="about-bento-heading">
          <PageText field="35bbb6e58_27" section="shell" label="Heading">
            {"There’s more to the story."}
          </PageText>
        </h2>
      </header>

      <div className="about-bento-grid">
        {STORY_CARDS.map((item) => (
          <article
            key={item.index}
            role="button"
            tabIndex={0}
            aria-label={`${item.title} — Open editorial details`}
            className={`about-bento-card ${item.spanClass}`}
            onClick={() => setActiveCard(item)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveCard(item);
              }
            }}
          >
            <div className="about-bento-card-top">
              <span className="about-bento-index">{item.index}</span>
              <BentoArtwork index={item.index} />
            </div>

            <div className="about-bento-card-body">
              <h3>
                <PageText field="748fdfbe0_26" section="page content" label="Heading">
                  {item.title}
                </PageText>
              </h3>
              <p>
                <PageText field="748fdfbe0_27" section="page content" label="Text">
                  {item.subtitle}
                </PageText>
              </p>
              <PageLink
                field="748fdfbe0_28"
                section="page content"
                href={item.href}
                className="about-bento-cta"
                onClick={(e) => e.stopPropagation()}
              >
                <PageText field="748fdfbe0_29" section="page content" label="Text">
                  {"Take a look"}
                </PageText>
                <ArrowUpRight size={16} aria-hidden="true" />
              </PageLink>
            </div>
          </article>
        ))}
      </div>

      {activeCard && (
        <div
          className="about-bento-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-bento-modal-title"
          onClick={() => setActiveCard(null)}
        >
          <div className="about-bento-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="about-bento-modal-close"
              aria-label="Close detail view"
              onClick={() => setActiveCard(null)}
            >
              <X size={18} />
            </button>

            <div className="about-bento-modal-top">
              <span className="about-bento-eyebrow">{activeCard.eyebrow}</span>
              <BentoArtwork index={activeCard.index} />
            </div>

            <h3 id="about-bento-modal-title">{activeCard.modalHeadline}</h3>
            <p className="about-bento-modal-copy">{activeCard.modalSummary}</p>

            <ul className="about-bento-highlights">
              {activeCard.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="about-bento-modal-actions">
              <Link href={activeCard.href} className="about-bento-modal-btn" onClick={() => setActiveCard(null)}>
                {activeCard.ctaLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <button type="button" className="about-bento-modal-dismiss" onClick={() => setActiveCard(null)}>
                Close (ESC)
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
