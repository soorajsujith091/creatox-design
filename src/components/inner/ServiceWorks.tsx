import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectRecord } from "@/lib/inner-content";
import { PhotoWheel } from "@/components/ui/photo-wheel";
import "./service-works.css";

type Selection = {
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

const buildTransformServices = new Set([
  "web-and-mobile-apps",
  "e-commerce-development",
  "custom-software-development",
  "crm-solutions",
  "erp-business-automation",
  "api-integration",
]);

const webWorks = [
  { file: "web 1.png", title: "Fitness and wellness", href: "/projects/" },
  { file: "web 2.png", title: "Dubai Corporate Games", href: "/works/dubai-corporate-games/" },
  { file: "web 4.jpeg", title: "Industrial and construction", href: "/projects/" },
  { file: "webs 3.png", title: "Kamath Ceramics", href: "/works/kamath-ceramics/" },
  { file: "webs 4.png", title: "Freight and logistics", href: "/projects/" },
];

const selections: Record<string, Selection> = {
  "social-media-management": { slugs: [fizzy, sunitha, sheetal] },
  "ads-and-campaigns": { slugs: [sunitha, sheetal, bodhis] },
  seo: { slugs: [secura, grandBenale], related: true },
  advertising: { slugs: [sheetal, secura, amana] },
  "influencer-marketing-pr-pays": { slugs: [grandBenale, greenTrail, bodhis], related: true },
  "branding-and-design": { slugs: [fizzy, mistyLounge, "kannur-botanical-identity"] },
  "creative-branding": { slugs: [grandBenale, mistyLounge, "dubai-corporate-games"] },
  productions: { slugs: [sunitha, secura, bodhis] },
  "e-commerce-development": { slugs: [farmRich] },
  "web-and-mobile-apps": { slugs: [grandBenale, farmRich, mistyLounge], related: true },
  "custom-software-development": { slugs: [farmRich, grandBenale], related: true },
  "crm-solutions": { slugs: [grandBenale, "canice-branding-digital-marketing-case-study"], related: true },
  "erp-business-automation": { slugs: [farmRich, grandBenale], related: true },
  "api-integration": { slugs: [farmRich, "dubai-corporate-games"], related: true },
};

export function ServiceWorks({ slug, projects }: { slug: string; projects: ProjectRecord[] }) {
  const selection = selections[slug];
  const isBuildTransform = buildTransformServices.has(slug);
  const featured = (selection?.slugs ?? []).flatMap(projectSlug => {
    const project = projects.find(item => item.slug === projectSlug);
    return project ? [project] : [];
  });

  return (
    <section className="service-works" aria-labelledby="service-works-heading">
      <PhotoWheel showArrows={isBuildTransform} items={isBuildTransform ? webWorks.map(work => ({
          slug: work.file,
          title: work.title,
          image: `/images/works/web/${work.file}`,
          href: work.href,
          contain: true,
          imageClassName: "object-contain",
        })) : featured.map(project => ({
          slug: project.slug,
          title: project.title,
          image: project.slug === farmRich ? "/images/client-logo-kvn-farm-rich.png" : project.image,
          contain: project.slug === farmRich,
        }))}>
        {isBuildTransform ? (
          <>
            <h2 id="service-works-heading">Our Works</h2>
            <p>Digital experiences from our portfolio.</p>
          </>
        ) : <header className="service-works-header">
          <h2 id="service-works-heading">Our Works</h2>
          {selection?.related && <p>Related projects from our portfolio.</p>}
          <nav className="service-works-links" aria-label="Featured projects">
            {featured.map(project => <Link key={project.slug} href={`/works/${project.slug}/`}>{project.title}</Link>)}
            <Link href="/projects/" className="service-works-all">
              View all works <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </header>}
      </PhotoWheel>
    </section>
  );
}
