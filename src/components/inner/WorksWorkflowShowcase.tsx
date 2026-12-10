import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ParallaxScrollFeature } from "@/components/ui/parallax-scroll-feature-section";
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

const coverSizes = "(max-width: 767px) 92vw, (max-width: 1300px) 45vw, 610px";

export function WorksWorkflowShowcase({ projects }: { projects: WorkflowProjectItem[] }) {
  return (
    <section id="selected-work" className="works-parallax" aria-labelledby="works-parallax-heading">
      <h2 id="works-parallax-heading">Selected projects</h2>
      {projects.map((project, index) => {
        const gallery = Array.from(new Set(project.gallery)).filter(image => image && image !== project.image);

        return (
          <ParallaxScrollFeature
            key={project.slug}
            reverse={index % 2 === 1}
            animateOnMobile
            className="works-parallax-row"
            media={
              <div>
                <div className="works-parallax-cover">
                  <Image
                    src={project.image}
                    alt={`${project.title} project cover`}
                    fill
                    sizes={coverSizes}
                    unoptimized={project.image.startsWith("http")}
                  />
                </div>
                {gallery.length > 0 && (
                  <ul className="works-parallax-gallery" aria-label={`${project.title} project images`}>
                    {gallery.map((image, imageIndex) => (
                      <li key={image}>
                        <Image
                          src={image}
                          alt={`${project.title}, project image ${imageIndex + 1}`}
                          fill
                          sizes={gallery.length === 1 ? coverSizes : "(max-width: 767px) 45vw, (max-width: 1100px) 22vw, 205px"}
                          unoptimized={image.startsWith("http")}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            }
          >
            {project.tags?.length ? <p className="works-parallax-tags">{project.tags.join(" · ")}</p> : null}
            <h3>{project.title}</h3>
            <p className="works-parallax-description">{project.description}</p>
            <Link className="works-parallax-link" aria-label={`View ${project.title}`} href={project.href}>
              View project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </ParallaxScrollFeature>
        );
      })}
    </section>
  );
}
