"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import "./scroll-stacking-cards.css";

export type WebsiteProject = {
  name: string;
  summary: string;
  url: string;
  image: string;
};

function ProjectCard({ project, index, count }: { project: WebsiteProject; index: number; count: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 95, damping: 25 });
  const rotateX = useTransform(progress, [0, 0.42, 0.65, 1], [22, 0, 0, index === count - 1 ? 0 : -6]);
  const scale = useTransform(progress, [0, 0.42, 0.65, 1], [0.9, 1, 1, index === count - 1 ? 1 : 0.94]);
  const filter = useTransform(progress, [0, 0.42, 0.65, 1], ["blur(5px) brightness(1)", "blur(0px) brightness(1)", "blur(0px) brightness(1)", index === count - 1 ? "blur(0px) brightness(1)" : "blur(0px) brightness(0.7)"]);

  return (
    <li ref={ref} className="website-deck-item" style={{ zIndex: index + 1 }}>
      <motion.article className="website-deck-card" style={reduced ? undefined : { rotateX, scale, filter }}>
        <div className="website-deck-image">
          <Image src={project.image} alt={`${project.name} website homepage`} fill sizes="(max-width: 767px) 94vw, 85vw" />
        </div>
        <a className="website-deck-visit" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} website (opens in a new tab)`}>
          <span className="website-deck-copy">
            <strong>{project.name}</strong>
            <span>{project.summary} · {new URL(project.url).hostname}</span>
          </span>
          <span className="website-deck-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span>
        </a>
        <span className="website-deck-count" aria-hidden="true">{String(index + 1).padStart(2, "0")} / {count}</span>
      </motion.article>
    </li>
  );
}

export function ScrollStackingCards({ projects }: { projects: WebsiteProject[] }) {
  return <ol className="website-deck">{projects.map((project, index) => <ProjectCard key={project.url} project={project} index={index} count={projects.length} />)}</ol>;
}
