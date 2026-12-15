"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { InnerHeroNavigation } from "./hero-navigation";
import "./works-detail-gallery.css";

export interface WorksGalleryImage {
  src: string;
  w: number;
  h: number;
}

export interface WorksGalleryProject {
  slug: string;
  title: string;
  description: string;
  tags?: string[];
  images: WorksGalleryImage[];
}

export function WorksDetailGallery({ project }: { project: WorksGalleryProject }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const allImages = project.images;
  const heroImage = allImages[0];
  const galleryImages = allImages.slice(1);

  const manifestoLines = [
    ...(project.tags?.slice(0, 2).map(t => `${t}.`) || []),
    "Visual craft.",
    "Pure storytelling.",
    "Creative direction.",
    "Built with purpose.",
  ].slice(0, 4);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex(i => (i === null ? null : (i + 1) % allImages.length));
      if (e.key === "ArrowLeft") setLightboxIndex(i => (i === null ? null : (i - 1 + allImages.length) % allImages.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, allImages.length]);

  const openImage = (src: string) => {
    const idx = allImages.findIndex(img => img.src === src);
    if (idx >= 0) setLightboxIndex(idx);
  };

  // Pick optimal column count for galleryImages so cards stay big (440px–700px+)
  const gridColsClass =
    galleryImages.length === 1
      ? "is-single"
      : galleryImages.length === 2 || galleryImages.length === 4
      ? "is-cols-2"
      : "is-cols-3";

  return (
    <div className="cx-work-detail-page">
      <div className="cx-work-detail-container">
        <section aria-label="Project overview">
          <InnerHeroNavigation />
          <nav className="cx-work-breadcrumb site-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ArrowRight size={12} aria-hidden="true" />
            <Link href="/projects/">Works</Link>
            <ArrowRight size={12} aria-hidden="true" />
            <span aria-current="page">{project.title}</span>
          </nav>

          {/* Top Editorial Showcase: Header + Focus Points + Large Hero Cover Image */}
          <div className="cx-work-hero-split">
            <div className="cx-work-hero-info">
              <h1 className="cx-work-detail-title">{project.title}</h1>
              <p className="cx-work-detail-lead">{project.description}</p>

              <ul className="cx-work-manifesto" aria-label="Project focus">
                {manifestoLines.map(line => (
                  <li key={line}>
                    <ArrowUpRight size={14} aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <Link href="/projects/" className="cx-work-back-btn">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to Works</span>
              </Link>
            </div>

            {heroImage && (
              <div className="cx-work-hero-media">
                <button
                  type="button"
                  className={`cx-gallery-frame cx-gallery-frame-hero ${heroImage.h > heroImage.w ? "is-portrait" : ""}`}
                  onClick={() => openImage(heroImage.src)}
                  aria-label={`View ${project.title} main visual full screen`}
                >
                  <Image
                    src={heroImage.src}
                    alt={`${project.title} featured showcase`}
                    width={heroImage.w}
                    height={heroImage.h}
                    sizes="(max-width: 1024px) 100vw, 64vw"
                    className="cx-gallery-img"
                    priority
                  />
                  <span className="cx-gallery-zoom-badge" aria-hidden="true">
                    <Maximize2 size={14} />
                  </span>
                </button>
              </div>
            )}
          </div>

        </section>

        {/* Large Stepped Creative Pure-Image Grid */}
        {galleryImages.length > 0 && (
          <div className={`cx-work-large-grid ${gridColsClass}`}>
            {galleryImages.map((img, idx) => {
              const ratio = img.w / img.h;
              const isUltraWide = ratio >= 1.85 && galleryImages.length >= 3 && gridColsClass === "is-cols-3";
              const isStepped = idx % 3 === 1 && !isUltraWide && gridColsClass === "is-cols-3";
              const isStaggeredTwoCol = idx % 2 === 1 && gridColsClass === "is-cols-2";

              return (
                <div
                  key={img.src}
                  className={[
                    "cx-work-grid-cell",
                    isUltraWide ? "is-span-2" : "",
                    isStepped || isStaggeredTwoCol ? "is-stepped-offset" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <button
                    type="button"
                    className="cx-gallery-frame"
                    onClick={() => openImage(img.src)}
                    aria-label={`View ${project.title} image ${idx + 2} full screen`}
                  >
                    <Image
                      src={img.src}
                      alt={`${project.title} visual ${idx + 2}`}
                      width={img.w}
                      height={img.h}
                      sizes={
                        isUltraWide
                          ? "(max-width: 767px) 100vw, 66vw"
                          : gridColsClass === "is-cols-2"
                          ? "(max-width: 767px) 100vw, 48vw"
                          : "(max-width: 767px) 100vw, (max-width: 1120px) 48vw, 32vw"
                      }
                      className="cx-gallery-img"
                      priority={idx < 2}
                    />
                    <span className="cx-gallery-zoom-badge" aria-hidden="true">
                      <Maximize2 size={14} />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Viewer */}
      {lightboxIndex !== null && allImages[lightboxIndex] && (
        <div
          className="cx-work-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image viewer`}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="cx-work-lightbox-close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image viewer"
          >
            <X size={20} />
          </button>
          {allImages.length > 1 && (
            <>
              <button
                type="button"
                className="cx-work-lightbox-nav prev"
                onClick={e => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + allImages.length) % allImages.length);
                }}
                aria-label="Previous image"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                type="button"
                className="cx-work-lightbox-nav next"
                onClick={e => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % allImages.length);
                }}
                aria-label="Next image"
              >
                <ArrowRight size={20} />
              </button>
            </>
          )}
          <div className="cx-work-lightbox-frame" onClick={e => e.stopPropagation()}>
            <Image
              src={allImages[lightboxIndex].src}
              alt={`${project.title} full view ${lightboxIndex + 1}`}
              width={allImages[lightboxIndex].w}
              height={allImages[lightboxIndex].h}
              sizes="92vw"
              className="cx-work-lightbox-img"
            />
          </div>
        </div>
      )}
    </div>
  );
}
