"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageAnchor, PageText } from "@/components/cms/PageContent";
import { ArcGallery } from "@/components/ui/arc-gallery";
import type { Project } from "@/data/projects";
import "./selected-work-drum.css";

export function SelectedCreatoxWork({ projects }: { projects: Omit<Project, "layout">[] }) {
  const items = useMemo(() => projects.map(project => ({
    image: project.image,
    title: project.title,
    caption: project.description,
    href: project.link,
  })), [projects]);

  if (!items.length) return null;

  return (
    <section id="work" className="selected-work-arc" aria-labelledby="selected-work-heading">
      <header className="selected-work-arc-header site-gutter">
        <div>
          <p className="selected-work-arc-label">
            <PageText field="ddc9870e9_1" section="Selected Creatox Work" label="Text">/ SELECTED CREATOX WORK</PageText>
          </p>
          <h2 id="selected-work-heading">Good design. <PageText field="ddc9870e9_3" section="Selected Creatox Work" label="Text">Real connections.</PageText></h2>
        </div>
        <PageAnchor field="anchor_373817ea2_1" section="SelectedCreatoxWork" href="#services">
          <PageText field="ddc9870e9_2" section="Selected Creatox Work" label="Text">DESIGN &amp; DIGITAL SERVICES</PageText>
          <ArrowUpRight size={14} aria-hidden="true" />
        </PageAnchor>
      </header>
      <ArcGallery
        items={items}
        ratio={16 / 9}
        curve={1}
        split={0.8}
        parallax={0.85}
        accent="#f8f5f4"
        ink="#c2b9be"
        titleWeight={500}
        cursor={<span className="selected-work-arc-cursor">View <ArrowUpRight size={16} aria-hidden="true" /></span>}
      />
      <footer className="selected-work-arc-footer site-gutter">
        <p className="selected-work-arc-desktop-hint">Scroll or drag to browse</p>
        <p className="selected-work-arc-touch-hint">Swipe to browse</p>
        <Link href="/projects/" className="selected-work-arc-more">See more works <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </footer>
    </section>
  );
}
