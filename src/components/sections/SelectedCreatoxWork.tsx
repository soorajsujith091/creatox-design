"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpRight } from "lucide-react";
import { PageAnchor, PageText } from "@/components/cms/PageContent";
import type { Project } from "@/data/projects";
import "./selected-work-drum.css";

const formatNumber = (number: number) => String(number).padStart(2, "0");

const photoVariants = {
  enter: (direction: number) => ({ scale: direction < 0 ? .2 : 1.08, zIndex: direction < 0 ? 2 : 0 }),
  present: (direction: number) => ({ scale: 1, zIndex: direction < 0 ? 2 : 0 }),
  exit: (direction: number) => ({ scale: direction > 0 ? 0 : 1, zIndex: 1 }),
};

export function SelectedCreatoxWork({ projects }: { projects: Omit<Project, "layout">[] }) {
  const total = projects.length;
  const last = total - 1;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [{ index, direction }, setSelection] = useState({ index: 0, direction: 1 });
  const project = projects[index];

  const select = (next: number) => {
    setSelection(current => current.index === next
      ? current
      : { index: next, direction: next > current.index ? 1 : -1 });
  };

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || reducedMotion || last < 1) return;

    let frame = 0;
    const sync = () => {
      frame = 0;
      const distance = section.offsetHeight - stage.offsetHeight;
      if (distance <= 0) return;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
      select(Math.round(progress * last));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [last, reducedMotion]);

  const goTo = (next: number) => {
    const target = Math.min(last, Math.max(0, next));
    if (target === index) return;
    select(target);

    const section = sectionRef.current;
    const stage = stageRef.current;
    if (reducedMotion || !section || !stage || last < 1) return;

    const distance = section.offsetHeight - stage.offsetHeight;
    if (distance <= 0) return;
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top + distance * target / last,
      behavior: "instant",
    });
  };

  if (!project) return null;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="selected-work-drum"
      aria-labelledby="selected-work-heading"
      style={{ "--drum-steps": last } as React.CSSProperties}
    >
      <motion.div
        ref={stageRef}
        className="selected-work-drum-stage"
        tabIndex={0}
        aria-roledescription="carousel"
        role="group"
        aria-label="Selected projects. Use the arrow keys to browse."
        onKeyDown={event => {
          if (event.target !== event.currentTarget) return;
          const key = event.key;
          if (key !== "ArrowDown" && key !== "ArrowRight" && key !== "ArrowUp" && key !== "ArrowLeft") return;
          event.preventDefault();
          goTo(index + (key === "ArrowDown" || key === "ArrowRight" ? 1 : -1));
        }}
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 40 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) {
            goTo(index + (info.offset.x < 0 ? 1 : -1));
          }
        }}
      >
        <div className="selected-work-drum-photos">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={project.id}
              className="selected-work-drum-photo"
              variants={photoVariants}
              custom={direction}
              initial={reducedMotion ? false : "enter"}
              animate="present"
              exit={reducedMotion ? undefined : "exit"}
              transition={{ duration: reducedMotion ? 0 : .72, ease: [.5, 0, .3, 1] }}
              aria-hidden="true"
            >
              <Image src={project.image} alt="" sizes="100vw" fill draggable={false} />
            </motion.div>
          </AnimatePresence>
        </div>

        <header className="selected-work-drum-header">
          <div>
            <h2 id="selected-work-heading">
              <PageText field="ddc9870e9_1" section="Selected Creatox Work" label="Text">/ SELECTED CREATOX WORK</PageText>
            </h2>
            <p>Good design. <PageText field="ddc9870e9_3" section="Selected Creatox Work" label="Text">Real connections.</PageText></p>
          </div>
          <PageAnchor field="anchor_373817ea2_1" section="SelectedCreatoxWork" href="#services">
            <PageText field="ddc9870e9_2" section="Selected Creatox Work" label="Text">DESIGN &amp; DIGITAL SERVICES</PageText>
            <ArrowUpRight size={14} aria-hidden="true" />
          </PageAnchor>
        </header>

        <div className="selected-work-drum-window">
          <div className="selected-work-drum-titles" aria-hidden="true">
            {projects.map((item, position) => {
              const delta = position - index;
              return (
                <span
                  key={item.id}
                  data-active={delta === 0}
                  style={{ "--drum-angle": delta * -22 + "deg", "--drum-distance": Math.abs(delta) } as React.CSSProperties}
                >
                  {item.title}
                </span>
              );
            })}
          </div>
        </div>

        <div className="selected-work-drum-caption">
          <p>{project.tags.map(tag => tag.charAt(0).toUpperCase() + tag.slice(1)).join(" · ")}</p>
          <p aria-live="polite"><span className="sr-only">{project.title}. </span>{project.description}</p>
          <div className="selected-work-drum-links">
            <Link href={project.link}>View project <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link className="selected-work-drum-more" href="/projects/">
              See more works <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="selected-work-drum-controls">
          <span aria-hidden="true">{formatNumber(index + 1)} / {formatNumber(total)}</span>
          <div className="selected-work-drum-steps">
            {projects.map((item, position) => (
              <button key={item.id} type="button" aria-label={`Show ${item.title}`} aria-current={position === index ? "true" : undefined} onClick={() => goTo(position)} />
            ))}
          </div>
          <button type="button" aria-label="Previous project" onClick={() => goTo(index - 1)} disabled={index === 0}><ArrowUp size={17} aria-hidden="true" /></button>
          <button type="button" aria-label="Next project" onClick={() => goTo(index + 1)} disabled={index === last}><ArrowDown size={17} aria-hidden="true" /></button>
        </div>
      </motion.div>
    </section>
  );
}
