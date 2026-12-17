import { notFound, permanentRedirect } from "next/navigation";
import { AboutPage, ArticlePage, BlogPage, CareerPage, ClientsPage, ContactPage, ExpoPage, FaqPage, LifePage, MalabarJalolsavamPage, ProjectPage, ServicePage, ServicesPage, TeamPage, WorkPage } from "@/components/inner/page-content";
import { PageHero } from "@/components/inner/shell";
import { SocialMediaShowcase } from "@/components/inner/SocialMediaShowcase";
import { ErpAutomationShowcase } from "@/components/inner/ErpAutomationShowcase";
import { GlowHorizon } from "@/components/ui/glow-horizon";
import { GrowthServiceShowcase } from "@/components/inner/GrowthServiceShowcase";
import { MarketGrowHero } from "@/components/inner/market-grow-hero";
import { ProductionsShowcase } from "@/components/inner/ProductionsShowcase";
import { BrandingShowcase } from "@/components/inner/BrandingShowcase";
import { DesignExperienceHero } from "@/components/inner/design-experience-hero";
import { ServiceWorks } from "@/components/inner/ServiceWorks";
import { PrimePage } from "@/components/inner/PrimePage";
import { ProductionLensHero } from "@/components/ui/aperture-scroll-driven-3d-lens";
import { aliases, allPaths, companyPages, getProjects, innerServices, JsonLd, pageMetadata, siteUrl } from "@/lib/inner-content";

const erpLayoutServiceSlugs = new Set([
  "erp-business-automation",
  "crm-solutions",
  "custom-software-development",
  "api-integration",
  "web-and-mobile-apps",
  "e-commerce-development",
]);

const growthLayoutServiceSlugs = new Set([
  "seo",
  "advertising",
  "influencer-marketing-pr-pays",
  "ads-and-campaigns",
]);

export function generateStaticParams() { return allPaths().map(path=>({slug:path.split("/")})); }
export function generateMetadata({ params }: { params: { slug: string[] } }) { const path=params.slug.join("/");return pageMetadata(aliases[path] || path); }
export default function InnerPage({ params }: { params: { slug: string[] } }) {
  const path=params.slug.join("/");
  if(aliases[path]) permanentRedirect(`/${aliases[path]}/`);
  if(!allPaths().includes(path)) notFound();
  let content;
  if(path === "service/social-media-management") {
    const smService = innerServices.find(s => s.slug === "social-media-management")!;
    const otherServices = innerServices.filter(s => s.slug !== "social-media-management");
    content = (
      <>
        <MarketGrowHero
          title={smService.title}
          description={smService.description}
          capabilitiesId="sm-capabilities-heading"
        />
        <SocialMediaShowcase service={smService} otherServices={otherServices} />
      </>
    );
  } else if(path.startsWith("service/") && erpLayoutServiceSlugs.has(params.slug[1])) {
    const matched = innerServices.find(s => s.slug === params.slug[1])!;
    const otherServices = innerServices.filter(s => s.slug !== matched.slug);
    content = (
      <>
        <PageHero
          serviceBreadcrumb
          hideEyebrow
          eyebrow={matched.title}
          title={matched.title}
          description={matched.description}
          backdrop={<GlowHorizon />}
          className="ip-hero-build-transform"
        />
        <ErpAutomationShowcase service={matched} otherServices={otherServices} />
      </>
    );
  } else if(path.startsWith("service/") && growthLayoutServiceSlugs.has(params.slug[1])) {
    const matched = innerServices.find(s => s.slug === params.slug[1])!;
    const otherServices = innerServices.filter(s => s.slug !== matched.slug);
    content = (
      <>
        <MarketGrowHero
          title={matched.title}
          description={matched.description}
          capabilitiesId={`${matched.slug}-capabilities-heading`}
        />
        <GrowthServiceShowcase service={matched} otherServices={otherServices} />
      </>
    );
  } else if(path === "service/productions") {
    const prodService = innerServices.find(s => s.slug === "productions")!;
    const otherServices = innerServices.filter(s => s.slug !== "productions");
    content = (
      <>
        <ProductionLensHero title={prodService.title} description={prodService.description} />
        <ProductionsShowcase service={prodService} otherServices={otherServices} />
      </>
    );
  } else if(path === "service/branding-and-design") {
    const brandService = innerServices.find(s => s.slug === "branding-and-design")!;
    const otherServices = innerServices.filter(s => s.slug !== "branding-and-design");
    content = (
      <>
        <DesignExperienceHero
          title={brandService.title}
          description={brandService.description}
          capabilitiesId="brand-capabilities-heading"
        />
        <BrandingShowcase service={brandService} otherServices={otherServices} />
      </>
    );
  } else if(path.startsWith("service/")) content=<ServicePage slug={params.slug[1]}/>;
  else if(path.startsWith("portfolio/")) content=<ProjectPage slug={params.slug[1]}/>;
  else switch(path) {
    case "prime":content=<PrimePage/>;break;
    case "about-us":content=<AboutPage/>;break;
    case "services":content=<ServicesPage/>;break;
    case "our-clients":content=<ClientsPage/>;break;
    case "our-team":content=<TeamPage/>;break;
    case "lifecreatox":content=<LifePage/>;break;
    case "career":content=<CareerPage/>;break;
    case "contact-us":content=<ContactPage/>;break;
    case "projects":content=<WorkPage/>;break;
    case "case-studies":content=<WorkPage cases/>;break;
    case "blog":content=<BlogPage />;break;
    case "grand-malabar-expo":content=<ExpoPage/>;break;
    case "malabar-jalolsavam":content=<MalabarJalolsavamPage/>;break;
    case "faq":content=<FaqPage/>;break;
    default:content=<ArticlePage slug={path}/>;
  }
  const label=companyPages[path]?.title || path.split("/").pop()?.replace(/-/g," ") || "Creatox";
  const matchedService = path.startsWith("service/") ? innerServices.find(s => s.slug === params.slug[1]) : undefined;
  const matchedProject = path.startsWith("portfolio/") ? getProjects().find(p => p.slug === params.slug[1]) : undefined;
  const faqEntries = path === "faq" ? innerServices.flatMap(s => s.faqs) : matchedService?.faqs || [];
  const faqSchema = faqEntries.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntries.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  } : null;
  const serviceSchema = matchedService ? {
    "@context": "https://schema.org",
    "@type": "Service",
    name: matchedService.title,
    description: matchedService.description,
    url: `${siteUrl}/service/${matchedService.slug}/`,
    provider: { "@type": "Organization", name: "Creatox Designs", url: `${siteUrl}/` },
    areaServed: { "@type": "Place", name: "Kannur, Kerala" },
  } : null;
  const projectSchema = matchedProject ? {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: matchedProject.title,
    description: matchedProject.description,
    url: `${siteUrl}/portfolio/${matchedProject.slug}/`,
    image: matchedProject.image.startsWith("http") ? matchedProject.image : `${siteUrl}${matchedProject.image}`,
    creator: { "@type": "Organization", name: "Creatox Designs", url: `${siteUrl}/` },
  } : null;
  return <>
    <JsonLd value={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:`${siteUrl}/`},...(matchedProject ? [{"@type":"ListItem",position:2,name:"Case studies",item:`${siteUrl}/case-studies/`}] : matchedService ? [{"@type":"ListItem",position:2,name:"Services",item:`${siteUrl}/services/`}] : []),{"@type":"ListItem",position:matchedProject || matchedService ? 3 : 2,name:matchedProject?.title || matchedService?.title || label,item:`${siteUrl}/${path}/`}]}}/>
    {serviceSchema && <JsonLd value={serviceSchema} />}
    {faqSchema && <JsonLd value={faqSchema} />}
    {projectSchema && <JsonLd value={projectSchema} />}
    {content}
    {matchedService && <ServiceWorks slug={matchedService.slug} projects={getProjects()} />}
  </>;
}
