"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./works-mosaic-grid.css";

export interface MosaicProjectItem {
  slug: string;
  title: string;
  description?: string;
  image: string;
  tags?: string[];
  href: string;
}

const bentoPattern = [
  "is-wide",      // 0: Row 1 Left (2 cols)
  "is-compact",   // 1: Row 1 Right (1 col)
  "is-tall",      // 2: Row 2 Left (1 col)
  "is-tall",      // 3: Row 2 Center (1 col)
  "is-spotlight", // 4: Row 2 Right (1 col editorial spotlight card)
  "is-compact",   // 5: Row 3 Left (1 col)
  "is-wide",      // 6: Row 3 Right (2 cols)
  "is-wide",      // 7: Row 4 Left (2 cols)
  "is-compact",   // 8: Row 4 Right (1 col)
] as const;

export function WorksMosaicGrid({ items }: { items: MosaicProjectItem[] }) {
  return (
    <section id="selected-work" className="cx-works-bento-section" aria-label="Selected client works gallery">
      <div className="cx-works-bento-container">
        <div className="cx-works-bento-grid">
          {items.map((project, index) => {
            const variant = bentoPattern[index % bentoPattern.length];
            const isWide = variant === "is-wide";
            const isSpotlight = variant === "is-spotlight";
            const primaryTag = project.tags?.length ? project.tags.slice(0, 2).join(" · ") : "Project";

            return (
              <Link
                key={project.slug}
                href={project.href}
                className={`cx-bento-card ${variant}`}
                aria-label={`Explore ${project.title}`}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} project showcase`}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 960px) 100vw, 66vw"
                      : "(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                  }
                  className="cx-bento-img"
                  priority={index < 3}
                />
                <div className="cx-bento-overlay" aria-hidden="true" />

                {isWide ? (
                  <span className="cx-bento-featured-pill">FEATURED</span>
                ) : !isSpotlight ? (
                  <span className="cx-bento-circle-icon" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                ) : null}

                {isSpotlight ? (
                  <div className="cx-bento-spotlight-copy">
                    <span className="cx-bento-kicker">{primaryTag}</span>
                    <h3 className="cx-bento-spotlight-title">{project.title}</h3>
                    {project.description && (
                      <p className="cx-bento-spotlight-desc">{project.description}</p>
                    )}
                    <span className="cx-bento-spotlight-link">
                      Explore case study <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                ) : (
                  <div className="cx-bento-copy">
                    <span className="cx-bento-kicker">{primaryTag}</span>
                    <h3 className="cx-bento-title">{project.title}</h3>
                    <div className="cx-bento-footer-meta">
                      <span className="cx-bento-index">
                        {String(index + 1).padStart(2, "0")} / CREATOX
                      </span>
                      <span className="cx-bento-open">
                        View project <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
