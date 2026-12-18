import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectRecord } from "@/lib/inner-content";
import { PhotoWheel } from "@/components/ui/photo-wheel";
import { ScrollStackingCards, type WebsiteProject } from "@/components/ui/scroll-stacking-cards";
import { MarketWorksGrid } from "./MarketWorksGrid";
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

const marketGrowServices = new Set(["social-media-management", "ads-and-campaigns", "seo", "advertising", "influencer-marketing-pr-pays"]);
const marketPortfolioSlugs = [sunitha, amana, bodhis, fizzy, sheetal, secura, "fathima-hospital", "nile-food-products", "kamath-ceramics", greenTrail];

const webWorks: Omit<WebsiteProject, "image">[] = [
  { name: "Lazaz Premium", url: "https://lazaz-premium.com/", summary: "Corporate website" },
  { name: "Kamath Ceramics", url: "https://kamathceramics.com/", summary: "Brand website" },
  { name: "PodCube Studio", url: "https://podcubestudio.com/", summary: "Studio website" },
  { name: "Open Acres", url: "https://openacres.co.in/", summary: "Real estate and property search platform" },
  { name: "NJS Logistics", url: "https://njslogistics.com/", summary: "Logistics website" },
  { name: "Pack N Fresh", url: "https://packnfreshuae.com/", summary: "E-commerce" },
  { name: "NKD Studios", url: "https://nkdstudios.com/", summary: "Online learning platform" },
  { name: "Nidhi Kumar Official", url: "https://nidhikumarofficial.com/", summary: "Digital products and e-commerce" },
  { name: "Fitnativ", url: "https://fitnativ.in/", summary: "E-commerce" },
  { name: "Orkidoz", url: "https://orkidoz.com/", summary: "E-commerce" },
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
  if (isBuildTransform) {
    const projects = webWorks.map(project => ({
      ...project,
      image: `/images/works/web/screenshots/${new URL(project.url).hostname}.png`,
    }));
    return (
      <section className="website-works" aria-labelledby="service-works-heading">
        <header className="service-works-header">
          <h2 id="service-works-heading">Our Works</h2>
          <p>Digital experiences from our portfolio.</p>
        </header>
        <ScrollStackingCards projects={projects} />
      </section>
    );
  }
  const featured = (selection?.slugs ?? []).flatMap(projectSlug => {
    const project = projects.find(item => item.slug === projectSlug);
    return project ? [project] : [];
  });

  if (marketGrowServices.has(slug)) {
    const additional = marketPortfolioSlugs.flatMap(projectSlug => {
      const project = projects.find(item => item.slug === projectSlug);
      return project && !featured.some(item => item.slug === projectSlug) ? [project] : [];
    });
    return <MarketWorksGrid projects={[...featured, ...additional]} related={selection?.related} />;
  }

  return (
    <section className="service-works" aria-labelledby="service-works-heading">
      <PhotoWheel items={featured.map(project => ({
          slug: project.slug,
          title: project.title,
          image: project.slug === farmRich ? "/images/client-logo-kvn-farm-rich.png" : project.image,
          contain: project.slug === farmRich,
        }))}>
        <header className="service-works-header">
          <h2 id="service-works-heading">Our Works</h2>
          {selection?.related && <p>Related projects from our portfolio.</p>}
          <nav className="service-works-links" aria-label="Featured projects">
            {featured.map(project => <Link key={project.slug} href={`/works/${project.slug}/`}>{project.title}</Link>)}
            <Link href="/projects/" className="service-works-all">
              View all works <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </header>
      </PhotoWheel>
    </section>
  );
}
