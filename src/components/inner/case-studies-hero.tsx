"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { PageText } from "@/components/cms/PageContent";
import type { CaseStudyItem } from "./CaseStudies3DRotatingCarousel";
import { InnerHeroNavigation } from "./hero-navigation";
import "./case-studies-hero.css";

const slots = [
  { left: 1, top: 18, width: 17, ratio: 4 / 5, drift: 36 },
  { left: 21, top: 2, width: 11, ratio: 4 / 5, drift: 52 },
  { left: 11, top: 69, width: 13, ratio: 4 / 3, drift: 22 },
  { left: 68, top: 8, width: 11, ratio: 1, drift: 48 },
  { left: 81, top: 16, width: 17, ratio: 4 / 5, drift: 32 },
  { left: 74, top: 69, width: 14, ratio: 4 / 3, drift: 40 },
];

function ScatteredPhoto({ project, slot, progress, reduced }: {
  project: CaseStudyItem;
  slot: typeof slots[number];
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const offset = useTransform(progress, [0, 1], ["0px", `-${slot.drift}px`]);
  const style = {
    "--case-photo-left": `${slot.left}%`,
    "--case-photo-top": `${slot.top}%`,
    "--case-photo-width": `${slot.width}%`,
    "--case-photo-ratio": slot.ratio,
    "--case-photo-offset": reduced ? "0px" : offset,
  } as MotionStyle;
  return (
    <motion.li className="scattered-case-photo" style={style}>
      <Link href={project.href ?? `/portfolio/${project.slug}/`}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 899px) 62vw, 18vw"
          unoptimized={project.image.startsWith("http")}
        />
      </Link>
    </motion.li>
  );
}

export function CaseStudiesHero({ title, description, projects }: {
  title: string;
  description: string;
  projects: CaseStudyItem[];
}) {
  const hero = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });

  return (
    <section ref={hero} className="scattered-case-hero" aria-labelledby="case-studies-hero-heading">
      <InnerHeroNavigation overlay />
      <div className="scattered-case-stage">
        <motion.div
          className="scattered-case-copy"
          initial={reduced ? false : { opacity: .65, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : .75, ease: [.22, 1, .36, 1] }}
        >
          <nav className="site-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><ArrowRight size={12} aria-hidden="true" /><span aria-current="page">Case studies</span></nav>
          <h1 id="case-studies-hero-heading">
            <PageText field="35bbb6e58_22" section="shell" label="Heading">{title}</PageText>
          </h1>
          <p><PageText field="35bbb6e58_23" section="shell" label="Text">{description}</PageText></p>
          <a className="scattered-case-cta" href="#case-study-gallery">Explore case studies <ArrowDown size={16} aria-hidden="true" /></a>
        </motion.div>
        <ul className="scattered-case-photos" aria-label="Featured case studies">
          {projects.slice(0, slots.length).map((project, index) => (
            <ScatteredPhoto key={project.slug} project={project} slot={slots[index]} progress={scrollYProgress} reduced={reduced} />
          ))}
        </ul>
      </div>
    </section>
  );
}
