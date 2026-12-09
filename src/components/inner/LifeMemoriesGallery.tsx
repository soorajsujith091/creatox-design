"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

type ImageSpaceTone = "stone" | "dark" | "terracotta";

interface ImageSpaceProps {
  label: string;
  className?: string;
  tone?: ImageSpaceTone;
  rounded?: string;
}

function ImageSpace({
  label,
  className = "",
  tone = "stone",
  rounded = "rounded-sm",
}: ImageSpaceProps) {
  const toneClasses: Record<ImageSpaceTone, string> = {
    stone: "bg-[#DFD9D1] border-[#171513]/20 text-[#171513]/70",
    dark: "bg-[#211E1B] border-white/15 text-white/60",
    terracotta: "bg-[#B67B55] border-[#171513]/25 text-[#171513]/80",
  };

  return (
    <div
      className={`relative flex items-center justify-center border border-dashed select-none overflow-hidden ${rounded} ${toneClasses[tone]} ${className}`}
    >
      <span className="px-3 py-1.5 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] leading-snug">
        {label}
      </span>
    </div>
  );
}

interface TrailTile {
  id: number;
  x: number;
  y: number;
  label: string;
}

const SERVICES = [
  {
    num: "01",
    title: "Residential Interiors",
    tags: ["Living Spaces", "Kitchen & Bath", "Bedroom Sanctuaries"],
    imageLabel: "[IMAGE SPACE: Residential Interiors]",
    copy: "Designing homes that reflect how you actually live — through thoughtful layouts, natural materials, and considered details.",
  },
  {
    num: "02",
    title: "Commercial Spaces",
    tags: ["Office Design", "Hospitality Interiors", "Retail Environments"],
    imageLabel: "[IMAGE SPACE: Commercial Spaces]",
    copy: "Creating workplaces and commercial environments that inspire productivity, impress clients, and define your brand.",
  },
  {
    num: "03",
    title: "Furniture Curation",
    tags: ["Custom Pieces", "Vintage Sourcing", "Artisan Collaborations"],
    imageLabel: "[IMAGE SPACE: Furniture Curation]",
    copy: "Sourcing and specifying furniture that combines comfort, aesthetics, and lasting quality.",
  },
  {
    num: "04",
    title: "Spatial Planning",
    tags: ["Layout Optimization", "Flow & Circulation", "Space Efficiency"],
    imageLabel: "[IMAGE SPACE: Spatial Planning]",
    copy: "Optimizing spatial arrangements to enhance how you live, work, and interact with your environment.",
  },
];

const SELECTED_PROJECTS = [
  {
    meta: "MELBOURNE, AUSTRALIA / 2,800 SQ FT / 18 WEEKS",
    label: "[IMAGE SPACE: Project Melbourne]",
  },
  {
    meta: "TOKYO, JAPAN / 3,200 SQ FT / 14 WEEKS",
    label: "[IMAGE SPACE: Project Tokyo]",
  },
  {
    meta: "SOUTH COAST, AUSTRALIA / 3,600 SQ FT / 16 WEEKS",
    label: "[IMAGE SPACE: Project South Coast]",
  },
];

const REVIEWS = [
  {
    id: 0,
    sliceLabel: "[IMAGE SPACE: Client Slice 1]",
    name: "CLARA VANCE",
    role: "PRIVATE CLIENT",
    brand: "LOGOIPSUM",
    project: "TRIBECA LOFT",
    quote:
      "Every room feels calm, intentional, and deeply personal. The material palette alone transformed how we experience morning light.",
  },
  {
    id: 1,
    sliceLabel: "[IMAGE SPACE: Client Slice 2]",
    name: "MARCUS CHEN",
    role: "HOSPITALITY PARTNER",
    brand: "LOGOIPSUM",
    project: "KYOTO PAVILION",
    quote:
      "They balanced architectural restraint with genuine warmth. Our guests notice the spatial flow before anything else.",
  },
  {
    id: 2,
    sliceLabel: "[IMAGE SPACE: Client Slice 3]",
    name: "RYAN KAPLAN",
    role: "PRIVATE CLIENT",
    brand: "LOGOIPSUM",
    project: "PARK LANE PENTHOUSE",
    quote:
      "It finally feels like somewhere I want to come home to. The bronze screens, the views, the way light moves through the space — nothing was accidental.",
  },
  {
    id: 3,
    sliceLabel: "[IMAGE SPACE: Client Slice 4]",
    name: "ELENA ROSTOVA",
    role: "CREATIVE DIRECTOR",
    brand: "LOGOIPSUM",
    project: "SOHO ATELIER",
    quote:
      "From the initial spatial study to the final custom millwork, the process was transparent, calm, and extraordinarily thorough.",
  },
  {
    id: 4,
    sliceLabel: "[IMAGE SPACE: Client Slice 5]",
    name: "DAVID MERCER",
    role: "PRIVATE CLIENT",
    brand: "LOGOIPSUM",
    project: "COASTAL RESIDENCE",
    quote:
      "A rare studio that listens first and designs second. Every corner earns its place without ever feeling over-designed.",
  },
];

export function LifeMemoriesGallery() {
  const [clock, setClock] = useState("15:47:16");
  const [dateStr, setDateStr] = useState("Tuesday, December 8, 2026");

  const galleryRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const philosophyRef = useRef<HTMLElement | null>(null);
  const trailCounter = useRef(0);
  const lastSpawnTime = useRef(0);
  const [trailTiles, setTrailTiles] = useState<TrailTile[]>([]);

  const [activeReview, setActiveReview] = useState(2);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      setClock(`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`);
      setDateStr(
        now.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleDragStart = (e: MouseEvent<HTMLDivElement>) => {
    if (!galleryRef.current) return;
    dragState.current = {
      active: true,
      startX: e.pageX - galleryRef.current.offsetLeft,
      scrollLeft: galleryRef.current.scrollLeft,
    };
  };

  const handleDragMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !galleryRef.current) return;
    e.preventDefault();
    const x = e.pageX - galleryRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    galleryRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleDragEnd = () => {
    dragState.current.active = false;
  };

  const spawnPhilosophyTile = (clientX: number, clientY: number) => {
    const now = Date.now();
    if (now - lastSpawnTime.current < 130) return;
    if (!philosophyRef.current) return;
    lastSpawnTime.current = now;

    const rect = philosophyRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const id = ++trailCounter.current;
    const num = String(((id - 1) % 10) + 1).padStart(2, "0");

    setTrailTiles((prev) => [
      ...prev.slice(-7),
      { id, x, y, label: `[IMAGE SPACE: Philosophy Tile ${num}]` },
    ]);

    setTimeout(() => {
      setTrailTiles((prev) => prev.filter((t) => t.id !== id));
    }, 1100);
  };

  return (
    <div
      className="w-full text-[#171513] antialiased"
      style={{ fontFamily: "'Plus Jakarta Sans', var(--font-body), sans-serif" }}
    >
      {/* 1. STICKY TOP BAR */}
      <div className="sticky top-0 z-40 h-14 bg-[#EAE5DF]/95 backdrop-blur-sm border-b border-[#171513]/15">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-8 text-[11px] font-mono uppercase tracking-[0.16em] text-[#171513]">
          <div className="flex items-center gap-3">
            <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-label="Studio geometric mark">
              <path d="M2 16L8 2" stroke="#171513" strokeWidth="2.2" strokeLinecap="square" />
              <path d="M9 16L15 2" stroke="#171513" strokeWidth="2.2" strokeLinecap="square" />
              <path d="M16 16L22 2" stroke="#171513" strokeWidth="2.2" strokeLinecap="square" />
            </svg>
          </div>
          <div className="hidden sm:block">BROOKLYN • NEW YORK</div>
          <div className="hidden md:block text-[#171513]/75">{dateStr}</div>
          <div className="tabular-nums font-medium">{clock}</div>
        </div>
      </div>

      {/* 2. HERO SECTION & DRAGGABLE GALLERY STRIP */}
      <section className="bg-[#EAE5DF] text-[#171513] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="inline-block h-2 w-2 rounded-full bg-[#171513]" />
                SHOW REEL
              </div>
              <ImageSpace label="[IMAGE SPACE: Hero Leather Lounge Chair]" tone="stone" className="w-full aspect-[4/3]" />
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#171513]/75">
                <span>BROOKLYN, NY</span>
                <span>• Residential</span>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3 flex-1 max-w-md">
                  <ImageSpace label="[IMAGE SPACE: Hero Tile Collage 1]" tone="stone" className="aspect-square translate-y-4" />
                  <ImageSpace label="[IMAGE SPACE: Hero Tile Collage 2]" tone="stone" className="aspect-[3/4]" />
                  <ImageSpace label="[IMAGE SPACE: Hero Tile Collage 3]" tone="stone" className="aspect-square translate-y-6" />
                  <ImageSpace label="[IMAGE SPACE: Hero Tile Collage 4]" tone="stone" className="aspect-[3/4] translate-y-2" />
                </div>
                <ImageSpace label="[IMAGE SPACE: Ultra Design Badge]" tone="stone" className="h-20 w-20 shrink-0 self-end sm:self-start" />
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1 text-[#C58A64] text-sm" aria-label="5 stars">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <div className="flex -space-x-2">
                  <ImageSpace label="A1" tone="stone" rounded="rounded-full" className="h-8 w-8 text-[9px]" />
                  <ImageSpace label="A2" tone="stone" rounded="rounded-full" className="h-8 w-8 text-[9px]" />
                  <ImageSpace label="A3" tone="stone" rounded="rounded-full" className="h-8 w-8 text-[9px]" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#171513]/80">
                  TRUSTED BY 200+ HOMEOWNERS
                </span>
              </div>

              <h1 className="mt-6 text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-[#171513]">
                Transform your space into a haven where luxury meets livability through timeless design excellence.
              </h1>

              <div className="mt-8">
                <a
                  href="#services"
                  className="inline-block border-b border-[#171513] pb-1 font-mono text-xs uppercase tracking-[0.18em] text-[#171513] hover:opacity-70 transition-opacity"
                >
                  EXPLORE SERVICES →
                </a>
              </div>
            </div>
          </div>

          <div className="relative mt-16">
            <div
              ref={galleryRef}
              onMouseDown={handleDragStart}
              onMouseMove={handleDragMove}
              onMouseUp={handleDragEnd}
              onMouseLeave={handleDragEnd}
              className="overflow-x-auto cursor-grab active:cursor-grabbing select-none pb-2 [scrollbar-width:none] [-ms-overflow-style:none]"
            >
              <div className="grid grid-rows-2 grid-flow-col gap-4 w-max">
                {Array.from({ length: 8 }).map((_, i) => {
                  const num = String(i + 1).padStart(2, "0");
                  return (
                    <ImageSpace
                      key={num}
                      label={`[IMAGE SPACE: Gallery ${num}]`}
                      tone="stone"
                      className="w-[240px] sm:w-[300px] h-[150px] sm:h-[180px]"
                    />
                  );
                })}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="pointer-events-auto rounded-full bg-[#171513] px-5 py-2.5 text-xs font-medium text-[#EAE5DF] shadow-lg">
                Drag to Explore our Latest Work
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. "WHAT WE DO" & SERVICES SECTION */}
      <section id="services" className="bg-[#171513] text-[#EAE5DF] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-white/10">
            <div className="lg:col-span-4 font-mono text-xs uppercase tracking-[0.18em] text-[#EAE5DF]/70">
              [ WHAT WE DO ]
            </div>
            <div className="lg:col-span-8">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-white">
                Full-Spectrum Interior Design Excellence
              </h2>
              <p className="mt-4 max-w-2xl text-base text-[#EAE5DF]/75">
                From concept to completion, we design spaces that elevate how you live, work, and feel — every day.
              </p>
              <a
                href="#selected-work"
                className="mt-6 inline-block border-b border-white/40 pb-1 font-mono text-xs uppercase tracking-[0.18em] text-white hover:border-white transition-colors"
              >
                VIEW ALL SERVICES →
              </a>
            </div>
          </div>

          <div className="divide-y divide-white/10 border-b border-white/10">
            {SERVICES.map((svc) => (
              <div key={svc.num} className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 items-start">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EAE5DF]/60 mb-4">[ SCOPE ]</p>
                  <div className="flex flex-wrap gap-2">
                    {svc.tags.map((tag) => (
                      <span key={tag} className="border border-white/15 px-2.5 py-1 font-mono text-[11px] text-[#EAE5DF]/80">
                        [{tag}]
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-4">
                  <ImageSpace label={svc.imageLabel} tone="dark" className="w-full max-w-[300px] aspect-[3/4]" />
                </div>
                <div className="lg:col-span-4 flex flex-col justify-between h-full">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C58A64]">[ {svc.num} / SERVICE ]</p>
                    <h3 className="mt-3 text-2xl sm:text-3xl font-medium text-white">{svc.title}</h3>
                    <p className="mt-4 text-sm sm:text-base text-[#EAE5DF]/75 leading-relaxed">{svc.copy}</p>
                  </div>
                  <div className="mt-8">
                    <a href="#selected-work" className="inline-block border-b border-white/30 pb-1 font-mono text-xs uppercase tracking-[0.18em] text-white hover:border-white transition-colors">
                      LEARN MORE →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "OUR PHILOSOPHY" INTERACTIVE SECTION */}
      <section
        ref={philosophyRef}
        onMouseMove={(e) => spawnPhilosophyTile(e.clientX, e.clientY)}
        className="relative overflow-hidden bg-[#C58A64] text-[#171513] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="relative flex items-center justify-between border-t border-[#171513]/30 pt-3 mb-16 font-mono text-xs text-[#171513]/70">
            <span>+</span><span>+</span><span>+</span>
          </div>
          <div className="relative z-10 mx-auto max-w-4xl text-center py-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#171513]/80 mb-5">[ OUR PHILOSOPHY ]</p>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
              Where Every Details Matters &amp; Every Space Has A Soul!
            </h2>
          </div>
          <div className="relative flex items-center justify-between border-b border-[#171513]/30 pb-3 mt-16 font-mono text-xs text-[#171513]/70">
            <span>+</span><span>+</span><span>+</span>
          </div>
        </div>

        {trailTiles.map((tile) => (
          <div
            key={tile.id}
            style={{ left: `${tile.x}px`, top: `${tile.y}px`, transform: "translate(-50%, -50%)" }}
            className="pointer-events-none absolute z-0 transition-opacity duration-700"
          >
            <ImageSpace label={tile.label} tone="terracotta" className="w-32 h-40 shadow-md" />
          </div>
        ))}
      </section>

      {/* 5. FOUNDER'S NOTE & "OUR STORY" SECTION */}
      <section className="bg-[#EAE5DF] text-[#171513] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#171513]/15">
            <div className="lg:col-span-4 font-mono text-xs uppercase tracking-[0.18em] text-[#171513]/70">
              [ FOUNDER&apos;S NOTE ]
            </div>
            <div className="lg:col-span-8">
              <blockquote className="text-2xl sm:text-4xl font-medium leading-[1.2] tracking-tight text-[#171513]">
                Our mission is to craft interiors that don&apos;t just look beautiful,{" "}
                <span className="text-[#171513]/45">
                  but feel like home — where design serves life, not the other way around.
                </span>
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <ImageSpace label="[IMAGE SPACE: Alex Thompson Avatar]" tone="stone" rounded="rounded-full" className="h-14 w-14 shrink-0 text-[8px]" />
                <div>
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">ALEX THOMPSON</div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#171513]/65">FOUNDER &amp; CREATIVE DIRECTOR</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-16 items-center">
            <div className="lg:col-span-6">
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight">Our Story</h3>
              <p className="mt-6 text-base text-[#171513]/80 leading-relaxed">
                Founded in 2020, our studio grew from a simple belief: great interiors start with listening. Before a single material is selected or a wall is sketched, we spend time understanding how light moves through your rooms and how your life unfolds inside them.
              </p>
              <p className="mt-4 text-base text-[#171513]/80 leading-relaxed">
                Over the past six years, our multidisciplinary team of architects, interior designers, and furniture curators has shaped private residences and boutique commercial spaces across twelve cities — always guided by warmth, proportion, and lasting craft.
              </p>
              <a href="/about-us/" className="mt-8 inline-block border-b border-[#171513] pb-1 font-mono text-xs uppercase tracking-[0.18em] text-[#171513] hover:opacity-70 transition-opacity">
                MORE ABOUT US →
              </a>
            </div>
            <div className="lg:col-span-6">
              <ImageSpace label="[IMAGE SPACE: Our Story Studio Space]" tone="stone" className="w-full aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. SELECTED WORK SHOWCASE */}
      <section id="selected-work" className="bg-[#171513] text-[#EAE5DF] py-20 sm:py-28 border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#EAE5DF]/70">[ SELECTED WORK ]</div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">Projects That Speak for Themselves</h2>
            <a href="/case-studies/" className="inline-block border-b border-white/40 pb-1 font-mono text-xs uppercase tracking-[0.18em] text-white self-start md:self-auto">
              VIEW ALL WORK →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELECTED_PROJECTS.map((proj) => (
              <div key={proj.meta}>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#EAE5DF]/70 mb-3">{proj.meta}</p>
                <ImageSpace label={proj.label} tone="dark" className="w-full aspect-[3/4]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MILESTONE BANNER & FROSTED STATS OVERLAY */}
      <section className="bg-[#171513] text-[#EAE5DF] pt-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C58A64] mb-4">[ 2020–2026 ]</p>
          <h2 className="max-w-4xl text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
            Five years of transforming spaces into stories worth living in.
          </h2>
        </div>

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 pb-20">
          <div className="relative">
            <ImageSpace label="[IMAGE SPACE: 2020-2026 Full Backdrop]" tone="dark" className="w-full min-h-[480px] sm:min-h-[540px]" />
            <div className="relative sm:absolute sm:inset-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-8 items-center">
              <div className="border border-white/20 bg-black/50 backdrop-blur-md p-6 sm:-translate-y-8">
                <div className="text-4xl sm:text-5xl font-semibold text-white">250+</div>
                <p className="mt-3 text-xs sm:text-sm text-[#EAE5DF]/80">Projects completed with meticulous attention to detail</p>
              </div>
              <div className="border border-white/20 bg-black/50 backdrop-blur-md p-6 sm:translate-y-8">
                <div className="text-4xl sm:text-5xl font-semibold text-white">15+</div>
                <p className="mt-3 text-xs sm:text-sm text-[#EAE5DF]/80">Industry awards recognizing design excellence</p>
              </div>
              <div className="border border-white/20 bg-black/50 backdrop-blur-md p-6 sm:-translate-y-4">
                <div className="text-4xl sm:text-5xl font-semibold text-white">98%</div>
                <p className="mt-3 text-xs sm:text-sm text-[#EAE5DF]/80">Client satisfaction rate across residential &amp; commercial work</p>
              </div>
              <div className="border border-white/20 bg-black/50 backdrop-blur-md p-6 sm:translate-y-10">
                <div className="text-4xl sm:text-5xl font-semibold text-white">5yrs</div>
                <p className="mt-3 text-xs sm:text-sm text-[#EAE5DF]/80">Delivering timeless interiors for over five years</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE EXPANDABLE CLIENT TESTIMONIALS */}
      <section className="bg-[#171513] text-[#EAE5DF] py-20 border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="text-center mb-12">
            <a href="/contact-us/" className="inline-block border-b border-white/40 pb-1 font-mono text-xs uppercase tracking-[0.18em] text-white">
              VIEW ALL REVIEWS →
            </a>
          </div>
          <div className="flex flex-col lg:flex-row gap-3 min-h-[380px]">
            {REVIEWS.map((rev) => {
              const isActive = activeReview === rev.id;
              return (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setActiveReview(rev.id)}
                  className={`text-left transition-all duration-500 border border-white/15 overflow-hidden ${
                    isActive
                      ? "lg:flex-[4] bg-[#211E1B] p-6 sm:p-8 flex flex-col justify-between min-h-[340px]"
                      : "lg:flex-1 bg-[#1B1816] hover:border-white/35 min-h-[90px] lg:min-h-[340px] flex items-center justify-center p-3"
                  }`}
                >
                  {isActive ? (
                    <>
                      <div className="flex items-start justify-between gap-4 w-full">
                        <div>
                          <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">{rev.name}</div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#EAE5DF]/60 mt-1">{rev.role}</div>
                        </div>
                        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#EAE5DF]/70">{rev.brand}</span>
                      </div>
                      <blockquote className="my-8 text-lg sm:text-2xl font-medium leading-snug text-white">&ldquo;{rev.quote}&rdquo;</blockquote>
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C58A64]">[ {rev.project} ]</div>
                    </>
                  ) : (
                    <ImageSpace label={rev.sliceLabel} tone="dark" className="w-full h-full min-h-[70px]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CLIENT LOGO STRIP & "HOW WE WORK" HEADER */}
      <section className="bg-[#171513] text-[#EAE5DF] py-20 border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <p className="text-center font-mono text-xs uppercase tracking-[0.18em] text-[#EAE5DF]/75 mb-10">
            Trusted by Homeowners &amp; Brands Across 12+ Cities
          </p>
          <div className="mx-auto max-w-4xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 justify-items-center mb-16">
            {Array.from({ length: 9 }).map((_, i) => {
              const num = String(i + 1).padStart(2, "0");
              return <ImageSpace key={num} label={`[IMAGE SPACE: Partner Logo ${num}]`} tone="dark" className="w-full h-16" />;
            })}
          </div>
          <div className="border-t border-white/10 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C58A64] mb-3">[ HOW WE WORK ]</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">A Clear Path From Vision to Reality</h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base text-[#EAE5DF]/75 leading-relaxed">
                Every project follows a structured phase process — so you always know what&apos;s happening and what comes next.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
