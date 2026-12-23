"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { PageText, PageImage, PageLink } from "@/components/cms/PageContent";
import type { ProjectRecord } from "@/lib/inner-content";
import { InnerHeroNavigation } from "./hero-navigation";
import "./service-works.css";
import "./market-works-grid.css";
import "./project-editorial.css";

export function ProjectEditorialShowcase({ project, heroImage }: {
  project: ProjectRecord;
  heroImage: string;
}) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-visible", "");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    root.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
    root.setAttribute("data-motion", "");
    return () => {
      observer.disconnect();
      root.removeAttribute("data-motion");
    };
  }, [project.slug]);

  const blocks = (project.blocks || []).filter(block =>
    block.text !== project.title && block.text !== project.description
  );
  const headings = blocks.flatMap((block, index) =>
    block.type === "heading" ? [{ text: block.text, id: `case-chapter-${index}` }] : []
  );
  const gallery = Array.from(new Set(project.gallery || [])).filter(image => !image.endsWith(".svg"));

  return (
    <article ref={containerRef} className="project-editorial-page">
      <header className="case-detail-hero">
        <InnerHeroNavigation overlay />
        <div className="case-detail-wrap case-detail-intro">
          <nav className="site-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><ArrowRight size={12} aria-hidden="true" />
            <Link href="/case-studies/">Case studies</Link><ArrowRight size={12} aria-hidden="true" />
            <span aria-current="page">{project.title}</span>
          </nav>
          <div className="case-detail-hero-grid">
            <div className="case-detail-title">
              <span className="case-detail-label"><PageText field="35bbb6e58_20" section="shell">Case study</PageText></span>
              <h1><PageText field="35bbb6e58_22" section="shell" label="Heading">{project.title}</PageText></h1>
              <div className="case-detail-lead">
                <p><PageText field="35bbb6e58_23" section="shell">{project.description}</PageText></p>
                <a href="#case-overview">Explore the project <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="case-detail-cover">
              <PageImage field="35bbb6e58_15" section="shell" src={heroImage} alt={`${project.title} project by Creatox`} fill priority sizes="(max-width: 767px) 92vw, 46vw" />
            </div>
          </div>
        </div>
      </header>

      <section id="case-overview" aria-labelledby="case-overview-heading" className="case-detail-wrap case-detail-overview">
        <div className="case-detail-section-head" data-reveal>
          <span className="case-detail-label">Project overview</span>
          <h2 id="case-overview-heading">The project.</h2>
          <div className="case-detail-tags">
            {project.tags?.map(tag => (
              <span key={tag}><PageText field="748fdfbe0_55" section="page content">{tag}</PageText></span>
            ))}
          </div>
        </div>
        <div className="case-detail-story">
          <aside className="case-detail-sidebar">
            {!!project.facts?.length && (
              <dl className="case-detail-facts">
                {project.facts.map((fact, index) => (
                  <div key={index}>
                    <dt><PageText field="748fdfbe0_56" section="page content">{fact.label}</PageText></dt>
                    <dd><PageText field="748fdfbe0_57" section="page content">{fact.value}</PageText></dd>
                  </div>
                ))}
              </dl>
            )}
            {!!headings.length && (
              <nav className="case-detail-chapters" aria-label="Project chapters">
                <span className="case-detail-label">In this case study</span>
                {headings.map(heading => <a key={heading.id} href={`#${heading.id}`}>{heading.text}<ArrowUpRight size={13} aria-hidden="true" /></a>)}
              </nav>
            )}
          </aside>
          <div className="case-detail-copy">
            {blocks.length ? blocks.map((block, index) => {
              if (block.type === "heading") return (
                <h3 id={`case-chapter-${index}`} key={index} data-reveal>
                  <PageText field="748fdfbe0_1" section="page content" label="Heading">{block.text}</PageText>
                </h3>
              );
              if (block.type === "list") return (
                <ul key={index} data-reveal><li><PageText field="748fdfbe0_2" section="page content">{block.text}</PageText></li></ul>
              );
              return <p key={index} data-reveal><PageText field="748fdfbe0_3" section="page content">{block.text}</PageText></p>;
            }) : (
              <p><PageText field="748fdfbe0_58" section="page content">Discover more about our work for </PageText><PageText field="748fdfbe0_59" section="page content">{project.title}</PageText><PageText field="748fdfbe0_60" section="page content">. Contact the studio for the full project presentation.</PageText></p>
            )}
          </div>
        </div>
      </section>

      {!!gallery.length && (
        <section className="market-works case-detail-gallery" aria-labelledby="case-gallery-heading">
          <div className="market-works-inner">
            <header className="market-works-header">
              <div>
                <span className="case-detail-label">Project gallery</span>
                <h2 id="case-gallery-heading">The work in detail.</h2>
              </div>
            </header>
            <div className="market-works-grid">
              {gallery.map((image, index) => (
                <figure className="market-works-cell" key={`${image}-${index}`}>
                  <a className="market-works-photo" href={image} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} gallery image ${index + 1}`}>
                    <Image src={image} alt={`${project.title} project gallery image ${index + 1}`} fill sizes="(max-width: 360px) 50vw, (max-width: 600px) 25vw, (max-width: 1024px) 20vw, 13vw" />
                    <span className="market-works-photo-label"><span>{project.title}</span><ArrowUpRight size={14} aria-hidden="true" /></span>
                  </a>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav className="case-detail-wrap case-detail-end" aria-label="More projects" data-reveal>
        <PageLink field="748fdfbe0_61" section="page content" href="/case-studies/" className="case-detail-back">
          <PageText field="748fdfbe0_62" section="page content">Explore more work</PageText><ArrowUpRight aria-hidden="true" size={20} />
        </PageLink>
        <Link href="/contact-us/" className="case-detail-contact">Start a project <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </nav>
    </article>
  );
}

export default ProjectEditorialShowcase;
