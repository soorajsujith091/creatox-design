"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import "./works-workflow-showcase.css";

export interface WorkflowProjectItem {
    slug: string;
    title: string;
    description: string;
    image: string;
    gallery?: string[];
    tags?: string[];
    href: string;
}

function isWideGridCard(index: number, total: number): boolean {
    if (total <= 1) return true;
    if (total === 2) return false;
    if (total % 3 === 0) return index % 3 === 0;
    if (total % 3 === 1) return index % 3 === 0 || index === total - 1;
    // total % 3 === 2 (e.g. 5, 8): lead wide card, then paired rows
    return index < total - 2 && index % 3 === 0;
}

function ProjectNameCard({
    project,
    isActive,
    className = "",
    hidden = false,
}: {
    project: WorkflowProjectItem;
    isActive: boolean;
    className?: string;
    hidden?: boolean;
}) {
    return (
        <Link
            href={project.href}
            aria-hidden={hidden || undefined}
            tabIndex={hidden ? -1 : undefined}
            className={`cx-works-name-plaque${isActive ? " is-active" : ""} ${className}`}
        >
            <h3 className="cx-works-name-plaque-title">
                {project.title}
            </h3>
            <span className="cx-works-name-plaque-ring" aria-hidden="true">
                <span className="cx-works-name-plaque-core">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7V15" />
                    </svg>
                </span>
            </span>
        </Link>
    );
}

export function WorksWorkflowShowcase({ projects }: { projects: WorkflowProjectItem[] }) {
    const reduced = useReducedMotion();
    const [activeIndex, setActiveIndex] = useState(0);
    const articleRefs = useRef<(HTMLElement | null)[]>([]);

    useEffect(() => {
        if (!projects.length) return;
        let rafId = 0;

        const updateActive = () => {
            rafId = 0;
            const triggerY = window.innerHeight * 0.45;
            let nextIdx = 0;

            for (let i = 0; i < articleRefs.current.length; i++) {
                const el = articleRefs.current[i];
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                if (rect.top <= triggerY) {
                    nextIdx = i;
                } else {
                    break;
                }
            }

            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        };

        const onScroll = () => {
            if (!rafId) {
                rafId = requestAnimationFrame(updateActive);
            }
        };

        updateActive();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [projects.length]);

    if (!projects.length) return null;

    return (
        <section
            className="relative w-full overflow-x-clip bg-[#08070a] text-white"
            aria-label="All client works showcase"
        >
            {/* PARENT STICKY BG IMAGE + LEFT-BLENDED HERO VISUAL THAT CROSSFADES ON SCROLL */}
            <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#08070a]">
                    {/* Fixed Parent Section Background Image */}
                    <Image
                        src="/images/works-section-bg.jpg"
                        alt=""
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                    />

                    {projects.map((project, idx) => {
                        const isActive = idx === activeIndex;
                        const isCutout = project.image.includes("-cutout.");
                        return (
                            <div
                                key={project.slug}
                                className={`absolute inset-0 transition-opacity duration-700 ease-out ${isActive ? "opacity-100" : "opacity-0"
                                    }`}
                            >
                                {/* Blended Left-Side Project Hero Image */}
                                <div className="absolute inset-y-0 left-0 w-full lg:w-[46%]">
                                    <div className="absolute inset-x-4 top-28 bottom-10 flex items-center justify-center sm:inset-x-6 lg:left-8 lg:right-4 lg:top-[304px] lg:bottom-8">
                                        <div
                                            className={`relative flex max-h-full max-w-full items-center justify-center ${
                                                isCutout ? "h-full w-full" : "inline-flex"
                                            }`}
                                            style={
                                                isCutout
                                                    ? undefined
                                                    : {
                                                          maskImage:
                                                              "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
                                                          maskComposite: "intersect",
                                                          WebkitMaskImage:
                                                              "linear-gradient(to right, transparent 0%, black 16%, black 84%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
                                                          WebkitMaskComposite: "source-in",
                                                      }
                                            }
                                        >
                                            <Image
                                                src={project.image}
                                                alt=""
                                                width={1200}
                                                height={900}
                                                sizes="(max-width: 1024px) 92vw, 44vw"
                                                className={`object-contain ${
                                                    isCutout
                                                        ? "h-auto max-h-[64svh] lg:max-h-[50svh] w-full max-w-[560px] opacity-35 drop-shadow-[0_28px_60px_rgba(0,0,0,0.85)] lg:opacity-100"
                                                        : "h-auto max-h-[68svh] lg:max-h-[50svh] w-auto max-w-full opacity-35 lg:opacity-95"
                                                }`}
                                                priority={idx < 2}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {/* Subtle Top & Bottom Edge Vignette */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                "linear-gradient(180deg, rgba(8,7,10,0.55) 0%, transparent 16%, transparent 84%, rgba(8,7,10,0.65) 100%)",
                        }}
                    />
                </div>
            </div>

            {/* FOREGROUND SCROLLING CONTENT OVER THE LEFT-BLENDED BLACK CANVAS */}
            <div className="relative z-10 mx-auto max-w-[1680px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
                <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
                    {/* DESKTOP STICKY PROJECT NAME CARD: Stays pinned and crossfades on scroll like the hero images */}
                    <div className="hidden lg:sticky lg:top-[132px] lg:col-span-4 lg:block lg:self-start lg:pt-16 lg:pl-[30px]">
                        <div className="grid">
                            {projects.map((project, idx) => {
                                const isActive = idx === activeIndex;
                                return (
                                    <ProjectNameCard
                                        key={project.slug}
                                        project={project}
                                        isActive={isActive}
                                        hidden={!isActive}
                                        className={`col-start-1 row-start-1 ${
                                            isActive
                                                ? "pointer-events-auto z-10 translate-y-0 opacity-100"
                                                : "pointer-events-none z-0 translate-y-2 opacity-0"
                                        }`}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex flex-col gap-16 sm:gap-24 lg:col-span-7 lg:col-start-6 lg:gap-32">
                        {projects.map((project, projectIndex) => {
                            const isActive = projectIndex === activeIndex;
                            const uniqueImages = Array.from(
                                new Set([project.image, ...(project.gallery || [])].filter(Boolean))
                            );
                            const coverImage = uniqueImages[0] ?? project.image;
                            const remainingImages = uniqueImages.length > 1 ? uniqueImages.slice(1) : [coverImage];

                            return (
                                <article
                                    key={project.slug}
                                    ref={(el) => {
                                        articleRefs.current[projectIndex] = el;
                                    }}
                                    className="flex min-h-[85svh] flex-col gap-10 border-t border-white/[0.12] pt-12 lg:block lg:pt-16"
                                >
                                    {/* MOBILE/TABLET PROJECT NAME CARD */}
                                    <div className="lg:hidden">
                                        <ProjectNameCard project={project} isActive={isActive} />
                                    </div>

                                    {/* RIGHT COLUMN: Borderless Matte Black Dot-Grid Container */}
                                    <div
                                        className="rounded-3xl bg-[#0b0b0d] p-4 shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-6"
                                        style={{
                                            backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
                                            backgroundSize: "18px 18px",
                                        }}
                                    >
                                    <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 sm:gap-5">
                                        {remainingImages.map((imgSrc, imgIdx) => {
                                            const isWide = isWideGridCard(imgIdx, remainingImages.length);
                                            return (
                                                <motion.div
                                                    key={`${project.slug}-${imgSrc}`}
                                                    initial={reduced ? false : { opacity: 0, y: 24 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true, amount: 0.12 }}
                                                    transition={{ duration: 0.45, delay: Math.min(imgIdx * 0.04, 0.16), ease: [0.16, 1, 0.3, 1] }}
                                                    className={`group/card w-full overflow-hidden rounded-2xl bg-transparent ${
                                                        isWide ? "sm:col-span-2" : "sm:col-span-1"
                                                    }`}
                                                >
                                                    <Link
                                                        href={project.href}
                                                        className="group relative flex w-full items-center justify-center overflow-hidden rounded-2xl"
                                                    >
                                                        <Image
                                                            src={imgSrc}
                                                            alt={`${project.title} showcase ${imgIdx + 1}`}
                                                            width={1400}
                                                            height={1050}
                                                            sizes={
                                                                isWide
                                                                    ? "(max-width: 1024px) 94vw, 58vw"
                                                                    : "(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 28vw"
                                                            }
                                                            className={`h-auto w-auto max-w-full rounded-2xl object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                                                                isWide ? "max-h-[58svh]" : "max-h-[340px]"
                                                            }`}
                                                        />
                                                    </Link>
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                    </div>
                </div>
            </div>
        </section>
    );
}
