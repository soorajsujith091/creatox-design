import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readImageDimensions } from "@/lib/image-dimensions";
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

const tileSizes = "(max-width: 600px) 49vw, (max-width: 1024px) 33vw, 25vw";

export function WorksWorkflowShowcase({ projects }: { projects: WorkflowProjectItem[] }) {
  const usedImages = new Set<string>();
  const covers = projects.map(project => ({ project, image: project.image }));
  const gallery = projects.flatMap(project => (project.gallery ?? []).map(image => ({ project, image })));
  const tiles = [...covers, ...gallery].filter(({ image }) => {
    if (!image || usedImages.has(image)) return false;
    usedImages.add(image);
    return true;
  });

  return (
    <section id="selected-work" className="works-parallax" aria-labelledby="works-parallax-heading">
      <h2 id="works-parallax-heading">Selected projects</h2>
      <div className="works-masonry-grid">
        {tiles.map(({ project, image }) => {
          const { w, h } = readImageDimensions(image);
          return (
          <Link
            key={image}
            href={project.href}
            className="works-masonry-tile"
            aria-label={`View ${project.title} project`}
            title={project.title}
          >
            <Image src={image} alt={`${project.title} portfolio artwork`} width={w} height={h} sizes={tileSizes} unoptimized={image.startsWith("http")} />
            <span className="works-masonry-caption">
              <span>{project.title}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </Link>
          );
        })}
      </div>
    </section>
  );
}
