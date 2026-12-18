import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectRecord } from "@/lib/inner-content";
import "./market-works-grid.css";

export function MarketWorksGrid({ projects, related = false }: { projects: ProjectRecord[]; related?: boolean }) {
  const uniqueImages = new Set<string>();
  const images = projects.flatMap(project => [project.image, ...project.gallery].flatMap(image => {
    if (!image || uniqueImages.has(image)) return [];
    uniqueImages.add(image);
    return [{ image, title: project.title, slug: project.slug }];
  })).slice(0, 40);

  return (
    <section className="market-works" aria-labelledby="service-works-heading">
      <div className="market-works-inner">
        <header className="market-works-header">
          <div>
            <h2 id="service-works-heading">Our Works</h2>
            {related && <p>Related projects from our portfolio.</p>}
          </div>
          <Link href="/projects/" className="market-works-all">View all works <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </header>
        <div className="market-works-grid">
          {images.map(({ image, title, slug }) => (
            <div key={image} className="market-works-cell">
              <Link href={`/works/${slug}/`} className="market-works-photo" aria-label={`View ${title} project`}>
                <Image src={image} alt={`${title} portfolio artwork`} fill sizes="(max-width: 360px) 50vw, (max-width: 600px) 25vw, (max-width: 1024px) 20vw, 13vw" />
                <span className="market-works-photo-label"><span>{title}</span><ArrowUpRight size={14} aria-hidden="true" /></span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
