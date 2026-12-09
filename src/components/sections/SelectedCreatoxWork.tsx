"use client";

/* cms-native-links */
import { PageAnchor, PageText } from "@/components/cms/PageContent";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { projectCoverImages } from "@/data/project-cover-images";

const PROJECT_WATERMARKS: Record<string, { watermark: string; accent: string; secondary: string }> = {
  "best-western-plus": {
    watermark: "WESTERN",
    accent: "rgba(255, 30, 39, 0.28)",
    secondary: "rgba(153, 27, 27, 0.22)",
  },
  "desham-brings": {
    watermark: "DESHAM",
    accent: "rgba(56, 189, 248, 0.26)",
    secondary: "rgba(14, 116, 144, 0.22)",
  },
  "humble-jo": {
    watermark: "HUMBLE",
    accent: "rgba(192, 38, 211, 0.26)",
    secondary: "rgba(107, 33, 168, 0.22)",
  },
  "amana-toyota": {
    watermark: "TOYOTA",
    accent: "rgba(255, 30, 39, 0.30)",
    secondary: "rgba(220, 38, 38, 0.20)",
  },
};

const EASE_SWEEP = "cubic-bezier(0.16, 1, 0.3, 1)";
const TRANSITION_MS = 1000;

export function SelectedCreatoxWork() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<"forward" | "reverse">("forward");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Pointer drag scrubbing
  const dragStartX = useRef<number | null>(null);
  const dragMoved = useRef(false);
  const [dragProgress, setDragProgress] = useState(0); // -1 to 1

  // Cursor parallax & split-screen hover side
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState<{ x: number; y: number; side: "left" | "right" | null }>({
    x: 0,
    y: 0,
    side: null,
  });

  const total = projects.length;
  const activeProject = projects[activeIndex];
  const nextIndex = (activeIndex + 1) % total;
  const nextProject = projects[nextIndex];
  const outgoingProject = outgoingIndex !== null ? projects[outgoingIndex] : null;

  const activeTheme = useMemo(
    () => PROJECT_WATERMARKS[activeProject.id] ?? PROJECT_WATERMARKS["best-western-plus"],
    [activeProject.id]
  );

  const getProjectImage = (id: string, fallback: string) =>
    projectCoverImages[id] ?? fallback;

  const transitionTo = useCallback(
    (targetIdx: number, dir: "forward" | "reverse") => {
      if (isTransitioning || targetIdx === activeIndex) return;
      const normalized = ((targetIdx % total) + total) % total;
      setDirection(dir);
      setOutgoingIndex(activeIndex);
      setActiveIndex(normalized);
      setIsTransitioning(true);
      setTimeout(() => {
        setOutgoingIndex(null);
        setIsTransitioning(false);
      }, TRANSITION_MS);
    },
    [activeIndex, isTransitioning, total]
  );

  const handleNext = useCallback(() => {
    transitionTo(activeIndex + 1, "forward");
  }, [activeIndex, transitionTo]);

  const handleLeftAction = useCallback(() => {
    if (activeIndex === 0) {
      transitionTo(total - 1, "reverse");
    } else {
      transitionTo(0, "reverse");
    }
  }, [activeIndex, total, transitionTo]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handleLeftAction();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleLeftAction, handleNext]);

  // Auto-moving carousel (pauses during drag or drawer hover)
  useEffect(() => {
    if (isTransitioning || drawerOpen || dragProgress !== 0) return;
    const timer = setInterval(() => {
      handleNext();
    }, 3000);
    return () => clearInterval(timer);
  }, [handleNext, isTransitioning, drawerOpen, dragProgress]);

  // Mouse parallax + split-screen cursor pill
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 8, y: nx * 10 });
    const side = e.clientX >= window.innerWidth * 0.5 ? "right" : "left";
    setCursor({ x: e.clientX, y: e.clientY, side });
    setDrawerOpen(side === "right" && e.clientX >= window.innerWidth - 140);
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setDrawerOpen(false);
    setCursor((prev) => ({ ...prev, side: null }));
  };

  // Pointer drag scrubbing
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-ignore-stage-click]")) return;
    dragStartX.current = e.clientX;
    dragMoved.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || isTransitioning) return;
    const dx = dragStartX.current - e.clientX;
    if (Math.abs(dx) > 8) dragMoved.current = true;
    setDragProgress(Math.max(-1, Math.min(1, dx / 260)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    if (dragMoved.current) {
      if (dragProgress > 0.25) {
        setDragProgress(0);
        handleNext();
      } else if (dragProgress < -0.25) {
        setDragProgress(0);
        handleLeftAction();
      } else {
        setDragProgress(0);
      }
    } else if (!(e.target as HTMLElement).closest("[data-ignore-stage-click]")) {
      // Pure split-screen click
      if (e.clientX >= window.innerWidth * 0.5) {
        handleNext();
      } else {
        handleLeftAction();
      }
    }
    dragStartX.current = null;
    dragMoved.current = false;
  };

  const formatNum = (n: number) => `0${n + 1}`;

  return (
    <section
      id="work"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStartX.current = null;
        setDragProgress(0);
      }}
      aria-labelledby="selected-work-heading"
      className="relative w-full min-h-[100dvh] lg:h-[100dvh] overflow-hidden bg-[#0A0A0B] text-white select-none flex flex-col justify-between cursor-pointer"
      style={{ perspective: "1800px", transformStyle: "preserve-3d" }}
    >
      <style>{`
        @keyframes creatox3dInForward {
          0% {
            transform: translate3d(72%, 0, -320px) rotateY(-38deg) scale(0.86);
            opacity: 0;
          }
          100% {
            transform: translate3d(0, 0, 0) rotateY(0deg) scale(1);
            opacity: 1;
          }
        }
        @keyframes creatox3dInReverse {
          0% {
            transform: translate3d(-72%, 0, -320px) rotateY(38deg) scale(0.86);
            opacity: 0;
          }
          100% {
            transform: translate3d(0, 0, 0) rotateY(0deg) scale(1);
            opacity: 1;
          }
        }
        @keyframes creatox3dOutForward {
          0% {
            transform: translate3d(0, 0, 0) rotateY(0deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate3d(-38%, 0, -280px) rotateY(26deg) scale(0.84);
            opacity: 0;
          }
        }
        @keyframes creatox3dOutReverse {
          0% {
            transform: translate3d(0, 0, 0) rotateY(0deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate3d(38%, 0, -280px) rotateY(-26deg) scale(0.84);
            opacity: 0;
          }
        }
      `}</style>
      {/* Ambient Radial Light Blooms (Cross-fade per project) */}
      {projects.map((p, idx) => {
        const theme = PROJECT_WATERMARKS[p.id] ?? PROJECT_WATERMARKS["best-western-plus"];
        return (
          <div
            key={`bloom-${p.id}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-out"
            style={{
              opacity: idx === activeIndex ? 1 : 0,
              background: `radial-gradient(circle at 62% 50%, ${theme.accent}, transparent 58%), radial-gradient(circle at 20% 28%, ${theme.secondary}, transparent 52%)`,
            }}
          />
        );
      })}

      {/* Giant Low-Opacity Editorial Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{
          transform: `translate3d(${tilt.y * -2.2}px, ${tilt.x * 2.2}px, -120px)`,
          transition: "transform 300ms ease-out",
        }}
      >
        <span className="font-black uppercase tracking-[-0.04em] text-[18vw] leading-none text-white/[0.04] whitespace-nowrap">
          {activeTheme.watermark}
        </span>
      </div>

      {/* Top Header */}
      <header className="relative z-30 flex items-center justify-between gap-3 px-4 sm:px-10 lg:px-14 pt-5 sm:pt-8 text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.22em] uppercase">
        <span className="text-[#FF1E27]/90 font-medium">
          <PageText field="ddc9870e9_1" section="Selected Creatox Work" label="Text">
            {"/ SELECTED CREATOX WORK"}
          </PageText>
        </span>
        <div data-ignore-stage-click className="cursor-auto">
          <PageAnchor
            field="anchor_373817ea2_1"
            section="SelectedCreatoxWork"
            href="#services"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
          >
            <PageText field="ddc9870e9_2" section="Selected Creatox Work" label="Text">
              {"DESIGN & DIGITAL SERVICES "}
            </PageText>
            <ArrowUpRight size={14} aria-hidden="true" />
          </PageAnchor>
        </div>
      </header>

      {/* Main 3D Stage */}
      <div
        className="relative z-20 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center px-4 sm:px-10 lg:px-14 py-3 sm:py-4 gap-4 sm:gap-6"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Left Column: Headline & Active Project */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-4 sm:space-y-6 z-30 pointer-events-none">
          <div>
            <h2
              id="selected-work-heading"
              className="text-3xl sm:text-5xl xl:text-6xl font-normal tracking-[-0.045em] leading-[0.98]"
            >
              Good design.
              <br />
              <span className="text-[#FF1E27]">
                <PageText field="ddc9870e9_3" section="Selected Creatox Work" label="Text">
                  {"Real connections."}
                </PageText>
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/65 max-w-md leading-relaxed">
              We blend creativity, strategy and technology to build brands that look premium and perform with purpose.
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3 max-w-md">
            <div className="text-xs tracking-[0.2em] uppercase text-[#FF1E27] font-semibold">
              {formatNum(activeIndex)} / {activeProject.tags.join(" • ")}
            </div>
            <h3 className="text-2xl sm:text-3xl font-normal tracking-[-0.035em] leading-[1.05] text-white">
              {activeProject.title}
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              {activeProject.description}
            </p>
          </div>
        </div>

        {/* Right/Center Column: 3D Blended Artwork & Floating Secondary Visual */}
        <div
          className="lg:col-span-7 relative h-[34vh] sm:h-[50vh] lg:h-[68vh] flex items-center justify-center pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Outgoing Project (3D Recede) */}
          {outgoingProject && (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                animation: `${direction === "forward" ? "creatox3dOutForward" : "creatox3dOutReverse"
                  } ${TRANSITION_MS}ms ${EASE_SWEEP} forwards`,
              }}
            >
              <img
                src={getProjectImage(outgoingProject.id, outgoingProject.image)}
                alt={outgoingProject.title}
                className="w-full h-full object-cover"
                style={{
                  maskImage: "radial-gradient(ellipse 72% 72% at 50% 50%, black 42%, transparent 96%)",
                  WebkitMaskImage: "radial-gradient(ellipse 72% 72% at 50% 50%, black 42%, transparent 96%)",
                }}
              />
            </div>
          )}

          {/* Active Centerpiece Blended Image */}
          <div
            key={activeProject.id}
            className="absolute inset-0 flex items-center justify-center"
            style={{
              animation: isTransitioning
                ? `${direction === "forward" ? "creatox3dInForward" : "creatox3dInReverse"
                } ${TRANSITION_MS}ms ${EASE_SWEEP} forwards`
                : undefined,
              transform:
                dragProgress !== 0
                  ? `translate3d(${-dragProgress * 38}%, 0, ${-Math.abs(dragProgress) * 280}px) rotateY(${dragProgress * 26}deg) scale(${1 - Math.abs(dragProgress) * 0.14})`
                  : !isTransitioning
                    ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1)`
                    : undefined,
              opacity: dragProgress !== 0 ? 1 - Math.abs(dragProgress) * 0.65 : undefined,
              transition:
                dragProgress !== 0
                  ? "none"
                  : `transform 300ms ease-out`,
              willChange: "transform, opacity",
              transformStyle: "preserve-3d",
            }}
          >
            <img
              src={getProjectImage(activeProject.id, activeProject.image)}
              alt={`${activeProject.title} showcase`}
              className="w-full h-full object-cover"
              style={{
                maskImage: "radial-gradient(ellipse 74% 74% at 50% 50%, black 45%, transparent 96%)",
                WebkitMaskImage: "radial-gradient(ellipse 74% 74% at 50% 50%, black 45%, transparent 96%)",
              }}
            />
          </div>

          {/* Floating Right-Hand Project Visual */}
          <div
            className="relative z-20 w-[52%] sm:w-[44%] h-[48%] ml-auto mr-2 sm:mr-6 self-end"
            style={{
              transform: `translate3d(${tilt.y * 1.4}px, ${tilt.x * -1.4 + 50}px, 90px)`,
              transition: `transform ${TRANSITION_MS}ms ${EASE_SWEEP}`,
              transformStyle: "preserve-3d",
            }}
          >
            <img
              src={getProjectImage(activeProject.id, activeProject.image)}
              alt={`${activeProject.title} secondary`}
              className="w-full h-full object-cover"
              style={{
                maskImage: "radial-gradient(ellipse 76% 76% at 50% 50%, black 48%, transparent 98%)",
                WebkitMaskImage: "radial-gradient(ellipse 76% 76% at 50% 50%, black 48%, transparent 98%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Right-Edge Hinged Sidebar Drawer */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:flex fixed sm:absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-40 items-center justify-end"
        style={{ perspective: "1200px" }}
      >
        <div
          className="relative h-[66vh] w-56 sm:w-64 bg-[#0A0A0B]/90 backdrop-blur-md border-l border-[#FF1E27]/40 shadow-[-12px_0_40px_rgba(255,30,39,0.18)] flex flex-col justify-between p-5"
          style={{
            transformOrigin: "right center",
            transform: drawerOpen
              ? "translate3d(0, 0, 0) rotateY(0deg)"
              : "translate3d(82%, 0, 0) rotateY(-42deg)",
            transition: `transform 520ms ${EASE_SWEEP}`,
          }}
        >
          <div className="text-[11px] tracking-[0.2em] uppercase text-[#FF1E27] font-semibold">
            Next — {formatNum(nextIndex)}
          </div>
          <div className="relative h-44 w-full my-3">
            <img
              src={getProjectImage(nextProject.id, nextProject.image)}
              alt={nextProject.title}
              className="w-full h-full object-cover"
              style={{
                maskImage: "radial-gradient(ellipse 74% 74% at 50% 50%, black 45%, transparent 96%)",
                WebkitMaskImage: "radial-gradient(ellipse 74% 74% at 50% 50%, black 45%, transparent 96%)",
              }}
            />
          </div>
          <div className="text-lg font-semibold text-white">{nextProject.title}</div>
        </div>
      </div>

      {/* Bottom Bar */}
      <footer className="relative z-30 flex items-center justify-between px-6 sm:px-10 lg:px-14 pb-6 sm:pb-8 text-xs tracking-[0.2em] uppercase">
        <span className="font-semibold text-white">
          {formatNum(activeIndex)} / 0{total}
        </span>

        <div data-ignore-stage-click className="flex items-center gap-2 cursor-auto">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => transitionTo(idx, idx >= activeIndex ? "forward" : "reverse")}
              aria-label={`Go to ${p.title}`}
              className={`h-1.5 rounded-full transition-all ${idx === activeIndex ? "w-8 bg-[#FF1E27]" : "w-2 bg-white/25 hover:bg-white/50"
                }`}
            />
          ))}
        </div>
      </footer>
    </section>
  );
}
