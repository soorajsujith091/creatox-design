"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageText, PageImage, PageLink } from "@/components/cms/PageContent";
import "./project-editorial.css";

interface ProjectBlock {
  type: string;
  text: string;
}

interface ProjectFact {
  label: string;
  value: string;
}

interface ProjectData {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags?: string[];
  facts?: ProjectFact[];
  blocks?: ProjectBlock[];
  gallery?: string[];
}

export function ProjectEditorialShowcase({ project }: { project: ProjectData }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    // Raivat IntersectionObserver scroll reveal engine
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      {
        rootMargin: "0px 0px -15% 0px",
        threshold: 0.1,
      }
    );

    const revealElements = root.querySelectorAll(
      ".fade-up, .curtain-wrapper, .line-expand"
    );
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [project]);

  const meaningful = (project.blocks || []).filter(
    (b) => b.text !== project.title && b.text !== project.description
  );

  return (
    <div ref={containerRef} className="project-editorial-page">
      <div className="project-editorial-meta-container">
        {/* Category Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="project-editorial-tags fade-up">
            {project.tags.map((tag) => (
              <span className="project-tag-pill" key={tag}>
                <PageText field="748fdfbe0_55" section="page content" label="Text">
                  {tag}
                </PageText>
              </span>
            ))}
          </div>
        )}

        {/* Raivat Architectural 1px Grid-Line Stats */}
        {project.facts && project.facts.length > 0 && (
          <div className="project-editorial-stats-grid fade-up">
            {project.facts.map((fact) => (
              <div key={fact.label} className="project-editorial-stat-cell">
                <div className="project-editorial-stat-label">
                  <PageText field="748fdfbe0_56" section="page content" label="Text">
                    {fact.label}
                  </PageText>
                </div>
                <div className="project-editorial-stat-value">
                  <PageText field="748fdfbe0_57" section="page content" label="Text">
                    {fact.value}
                  </PageText>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Editorial Story / Narrative Cadence */}
        <div className="project-editorial-narrative fade-up">
          {meaningful.length > 0 ? (
            <div className="ip-copy">
              {meaningful.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <div key={index} className="fade-up">
                      <h2>
                        <PageText field="748fdfbe0_1" section="page content" label="Heading">
                          {block.text}
                        </PageText>
                      </h2>
                      <span className="line-expand" />
                    </div>
                  );
                }
                if (block.type === "list") {
                  return (
                    <ul key={index} className="fade-up">
                      <li>
                        <PageText field="748fdfbe0_2" section="page content" label="Text">
                          {block.text}
                        </PageText>
                      </li>
                    </ul>
                  );
                }
                return (
                  <p key={index} className="fade-up">
                    <PageText field="748fdfbe0_3" section="page content" label="Text">
                      {block.text}
                    </PageText>
                  </p>
                );
              })}
            </div>
          ) : (
            <div className="ip-copy">
              <p>
                <PageText field="748fdfbe0_58" section="page content" label="Text">
                  {"Discover more about our work for "}
                </PageText>
                <PageText field="748fdfbe0_59" section="page content" label="Text">
                  {project.title}
                </PageText>
                <PageText field="748fdfbe0_60" section="page content" label="Text">
                  {". Contact the studio for the full project presentation."}
                </PageText>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Raivat Staggered Project Gallery with Curtain Reveals & Scale-Out */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="project-editorial-gallery-section">
          <div className="project-editorial-gallery-header fade-up">
            <span className="project-editorial-gallery-eyebrow">[ PROJECT GALLERY ]</span>
            <h2 className="project-editorial-gallery-title">The details make the difference.</h2>
            <span className="line-expand" />
          </div>

          <div className="project-editorial-gallery-grid">
            {Array.from(new Set(project.gallery))
              .filter((img) => !img.endsWith(".svg"))
              .map((image, index) => (
                <div key={image} className="gallery-item curtain-wrapper">
                  <div className="curtain-reveal" />
                  <div className="scale-out w-full h-full">
                    <PageImage
                      field="748fdfbe0_4"
                      section="page content"
                      src={image}
                      alt={`${project.title} — gallery view ${index + 1}`}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      unoptimized={image.startsWith("https://")}
                    />
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Luxury Red Editorial CTA Button */}
      <div className="project-editorial-cta-container fade-up">
        <PageLink
          field="748fdfbe0_61"
          section="page content"
          href="/case-studies/"
          className="project-editorial-cta-btn"
        >
          <PageText field="748fdfbe0_62" section="page content" label="Text">
            {"Explore more work"}
          </PageText>
          <ArrowUpRight size={18} />
        </PageLink>
      </div>
    </div>
  );
}

export default ProjectEditorialShowcase;
