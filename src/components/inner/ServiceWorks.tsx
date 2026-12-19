import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectRecord } from "@/lib/inner-content";
import { PhotoWheel } from "@/components/ui/photo-wheel";
import { ScrollStackingCards, type WebsiteProject } from "@/components/ui/scroll-stacking-cards";
import { MarketWorksGrid } from "./MarketWorksGrid";
import { PhoneCarousel, type ImageItem } from "@/components/ui/phone-mockups-1-utils/phone-carousel";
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

const socialProfileServices = new Set(["social-media-management", "ads-and-campaigns", "advertising"]);
const socialProfiles: ImageItem[] = [
  { src: "/images/social media profiles/social media profile (6).jpeg", alt: "Sunitha Furniture Instagram profile", title: "Sunitha Furniture", href: `/works/${sunitha}/` },
  { src: "/images/social media profiles/social media profile (7).jpeg", alt: "Bodhis Hair and Beauty Instagram profile", title: "Bodhis Salon", href: `/works/${bodhis}/` },
  { src: "/images/social media profiles/social media profile (8).jpeg", alt: "Amana Toyota Kannur Instagram profile", title: "Amana Toyota", href: `/works/${amana}/` },
  { src: "/images/social media profiles/social media profile (9).jpeg", alt: "Green Trail Holidays Instagram profile", title: "Green Trail Holidays", href: `/works/${greenTrail}/` },
  { src: "/images/social media profiles/social media profile (10).jpeg", alt: "Fathima Hospital Instagram profile", title: "Fathima Hospital", href: "/works/fathima-hospital/" },
  { src: "/images/social media profiles/social media profile (1).jpeg", alt: "A K Brothers Pump Shop Instagram profile", title: "A K Brothers" },
  { src: "/images/social media profiles/social media profile (2).jpeg", alt: "Secura Green Smart LLP Instagram profile", title: "Secura Green Smart LLP", href: `/works/${secura}/` },
  { src: "/images/social media profiles/social media profile (3).jpeg", alt: "Fovels Instagram profile", title: "Fovels" },
  { src: "/images/social media profiles/social media profile (4).jpeg", alt: "Sunitha Furniture Instagram reels gallery", title: "Sunitha Furniture Reels", href: `/works/${sunitha}/` },
  { src: "/images/social media profiles/social media profile (5).jpeg", alt: "Fathima Hospital Instagram content gallery", title: "Fathima Hospital Content", href: "/works/fathima-hospital/" },
];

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
const designPortfolioSlugs: Record<string, string[]> = {
  "branding-and-design": ["humble-jo", "pink-papilio", "best-western-plus", "nile-food-products", "desham-brings", "canice-branding-digital-marketing-case-study", "kamath-ceramics"],
  "creative-branding": [farmRich, "pack-n-fresh-website-development", "best-western-premier", "humble-jo", "canice-branding-digital-marketing-case-study", "desham-brings"],
  productions: [amana, greenTrail, sheetal, "fathima-hospital", "nile-food-products", "edusia"],
};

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

export const websiteProjects: WebsiteProject[] = webWorks.map(project => ({
  ...project,
  image: `/images/works/web/screenshots/${new URL(project.url).hostname}.png`,
}));

function WebsiteWorks() {
  return (
    <section className="website-works" aria-labelledby="service-works-heading">
      <header className="service-works-header">
        <h2 id="service-works-heading">Our Works</h2>
        <p>Digital experiences from our portfolio.</p>
      </header>
      <ScrollStackingCards projects={websiteProjects} />
    </section>
  );
}

export function ServiceWorks({ slug, projects }: { slug: string; projects: ProjectRecord[] }) {
  const selection = selections[slug];
  if (socialProfileServices.has(slug)) {
    return (
      <section className="social-profile-works" aria-labelledby="service-works-heading">
        <header className="social-profile-header">
          <h2 id="service-works-heading">Our Works</h2>
          <Link href="/projects/">View all works <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </header>
        <PhoneCarousel images={socialProfiles} />
      </section>
    );
  }
  if (buildTransformServices.has(slug)) {
    return <WebsiteWorks />;
  }
  const featured = (selection?.slugs ?? []).flatMap(projectSlug => {
    const project = projects.find(item => item.slug === projectSlug);
    return project ? [project] : [];
  });

  const gallerySlugs = marketGrowServices.has(slug) ? marketPortfolioSlugs : designPortfolioSlugs[slug];
  if (gallerySlugs) {
    const additional = gallerySlugs.flatMap(projectSlug => {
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
