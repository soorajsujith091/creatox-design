import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectRecord } from "@/lib/inner-content";
import { Reveal } from "./interactions";
import "./service-works.css";

type Selection = {
  layout: "feature" | "gallery" | "rows";
  slugs: string[];
  related?: boolean;
};

const sunitha = "sunitha-furniture-social-media-marketing";
const bodhis = "bodhis-salon-social-media-marketing";
const sheetal = "sheetal-refrigeration-social-media-marketing";
const secura = "secura-greensmart-digital-marketing";
const greenTrail = "green-trail-holidays-social-media-marketing";
const grandBenale = "hotel-grand-benale-website-launch-campaign";
const mistyLounge = "misty-lounge-resort-branding-website";
const farmRich = "kvn-farm-rich-website-development";
const fizzy = "fizzy-ice-creams";
const amana = "amana-toyota-digital-marketing-case-study";

const selections: Record<string, Selection> = {
  "social-media-management": { layout: "feature", slugs: [fizzy, sunitha, sheetal] },
  "ads-and-campaigns": { layout: "feature", slugs: [sunitha, sheetal, bodhis] },
  seo: { layout: "rows", slugs: [secura, grandBenale], related: true },
  advertising: { layout: "gallery", slugs: [sheetal, secura, amana] },
  "influencer-marketing-pr-pays": { layout: "feature", slugs: [grandBenale, greenTrail, bodhis], related: true },
  "branding-and-design": { layout: "gallery", slugs: [fizzy, mistyLounge, "kannur-botanical-identity"] },
  "creative-branding": { layout: "feature", slugs: [grandBenale, mistyLounge, "dubai-corporate-games"] },
  productions: { layout: "gallery", slugs: [sunitha, secura, bodhis] },
  "e-commerce-development": { layout: "rows", slugs: [farmRich] },
  "web-and-mobile-apps": { layout: "rows", slugs: [grandBenale, farmRich, mistyLounge], related: true },
  "custom-software-development": { layout: "rows", slugs: [farmRich, grandBenale], related: true },
  "crm-solutions": { layout: "rows", slugs: [grandBenale, "canice-branding-digital-marketing-case-study"], related: true },
  "erp-business-automation": { layout: "rows", slugs: [farmRich, grandBenale], related: true },
  "api-integration": { layout: "rows", slugs: [farmRich, "dubai-corporate-games"], related: true },
};

const revealEffects = { feature: "rise", gallery: "scale", rows: "slide" } as const;

export function ServiceWorks({ slug, projects }: { slug: string; projects: ProjectRecord[] }) {
  const selection = selections[slug];
  const layout = selection?.layout ?? "gallery";
  const featured = (selection?.slugs ?? []).flatMap(projectSlug => {
    const project = projects.find(item => item.slug === projectSlug);
    return project ? [project] : [];
  });

  return (
    <section className="service-works ip-section" aria-labelledby="service-works-heading">
      <header className="service-works-header">
        <div>
          <h2 id="service-works-heading">Our Works</h2>
          {selection?.related && <p>Related projects from our portfolio.</p>}
        </div>
        <Link href="/projects/" className="service-works-all">
          View all works <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </header>
      {!!featured.length && (
        <div className="service-works-grid" data-layout={layout}>
          {featured.map((project, index) => {
            const useLogo = project.slug === farmRich;
            const image = useLogo ? "/images/client-logo-kvn-farm-rich.png" : project.image;
            return (
              <Reveal key={project.slug} effect={revealEffects[layout]} delay={index * .08}>
                <Link className="service-work-card" href={`/works/${project.slug}/`}>
                  <div className="service-work-image" data-logo={useLogo || undefined}>
                    <Image src={image} alt="" fill sizes="(max-width: 600px) 90vw, (max-width: 960px) 45vw, 40vw" unoptimized={image.startsWith("https://")} />
                  </div>
                  <div className="service-work-caption">
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.tags.join(" · ")}</p>
                    </div>
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
