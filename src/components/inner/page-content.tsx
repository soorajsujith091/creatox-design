/* cms-native-links */
import { PageAnchor } from "@/components/cms/PageContent";
/* cms-page-fields */
import { PageText, PageImage, PageLink } from "@/components/cms/PageContent";
import { StoryCircles } from "./story-circles";
import { ReferenceHome } from "@/components/sections/ReferenceHome";
import { AboutStudioRobot } from "./about-studio-robot";
import { GoogleReviews } from "./GoogleReviews";
import { AboutStoryBento } from "./AboutStoryBento";
import Team01 from "@/components/ui/team-01";
import { DesignExperienceHero } from "@/components/inner/design-experience-hero";
import { ClientsLogoHero } from "@/components/inner/clients-logo-hero";
import { WorksLampHero } from "@/components/inner/works-lamp-hero";
import AgencyHistory from "@/components/ui/agency-history";


import fs from "fs";
import path from "path";
import Link from "next/link";
import teamSeedData from "@/data/website/team.json";
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { PageHero, SectionIntro } from "./shell";
import { InnerHeroNavigation } from "./hero-navigation";
import { EnquiryForm, MagneticLink } from "./interactions";
import { articles, companyPages, getProjects, innerServices, JsonLd, siteUrl, sourcePages } from "@/lib/inner-content";
import { AgencyPrinciples } from "./agency-principles";
import { companyInfo } from "@/data/stats";
import { ProjectEditorialShowcase } from "./ProjectEditorialShowcase";
import { LifeEditorial } from "./life-editorial";
import { SelectedWorkScroll } from "../ui/selected-work-scroll";
import { websiteProjects } from "./ServiceWorks";
import { CaseStudiesHero } from "./case-studies-hero";
import { ContactGlobe } from "@/components/ui/contact-globe";
import { CmsImage } from "@/components/CmsImage";
import "./contact-hello.css";
import { CareersBentoShowcase } from "./CareersBentoShowcase";
import { ServiceOfferingsGrid } from "./ServiceOfferingsGrid";
import { ServiceEditorialShowcase } from "./ServiceEditorialShowcase";
import { Services3DLayeredScroll } from "./Services3DLayeredScroll";
import { BlogEditorialGrid } from "./BlogEditorialGrid";
import "./blog-editorial-grid.css";
import "./team-hero.css";
import { WorksMosaicGrid } from "./WorksMosaicGrid";
import { WorksWorkflowShowcase } from "./WorksWorkflowShowcase";
import { StickyCardStack, type StackCardItem } from "./StickyCardStack";
import { SiriOrb } from "@/components/SiriOrb";
import GlowHorizonFM from "@/components/ui/glow-horizon";

type Block = { type: string; text: string };
function Blocks({ blocks }: { blocks: Block[] }) {
  return <div className="ip-copy">{blocks.map((block, index) => block.type === "heading" ? <h2 key={index}><PageText field="748fdfbe0_1" section="page content" label="Heading">{block.text}</PageText></h2> : block.type === "list" ? <ul key={index}><li><PageText field="748fdfbe0_2" section="page content" label="Text">{block.text}</PageText></li></ul> : <p key={index}><PageText field="748fdfbe0_3" section="page content" label="Text">{block.text}</PageText></p>)}</div>;
}

export function ServicesPage() {
  return (
    <>
      <DesignExperienceHero
        title={companyPages.services.title}
        description={companyPages.services.description}
        capabilitiesId="services-showcase"
      />

      {/* Interactive 3D Layered Scroll Showcase - 2 Rows Animated Fan-Out */}
      <Services3DLayeredScroll services={innerServices} />
    </>
  );
}
export function ServicePage({ slug }: { slug: string }) {
  const service = innerServices.find(service => service.slug === slug)!;
  const otherServices = innerServices.filter(s => s.slug !== slug);

  // Exact editorial showcase applied strictly to creative-branding as requested
  if (slug === "creative-branding") {
    return (
      <>
        <DesignExperienceHero
          title={service.title}
          description={service.description}
          capabilitiesId="web-design-capabilities"
        />
        <JsonLd
          value={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.description,
            url: `${siteUrl}/service/${slug}/`,
            provider: { "@type": "Organization", name: "Creatox Designs", url: siteUrl },
            areaServed: { "@type": "Place", name: "Kannur, Kerala" },
          }}
        />
        <ServiceEditorialShowcase service={service} otherServices={otherServices} />
      </>
    );
  }

  // All other service pages retain their standard layout
  return (
    <>
      <PageHero
        eyebrow={service.title}
        serviceBreadcrumb
        hideEyebrow
        title={service.title}
        description={service.description}
        image={service.image}
        imageAlt={service.title}
        className={slug === "advertising" ? "ip-hero-advertising" : ""}
      />
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: `${siteUrl}/service/${slug}/`,
          provider: { "@type": "Organization", name: "Creatox Designs", url: siteUrl },
          areaServed: { "@type": "Place", name: "Kannur, Kerala" },
        }}
      />
      <div className="service-detail-body-wrapper">
        <section className="ip-section">
          <SectionIntro label="The big picture" title={service.kicker}>
            <div>
              {service.paragraphs.map(p => (
                <p key={p}>
                  <PageText field="748fdfbe0_13" section="page content" label="Text">
                    {p}
                  </PageText>
                </p>
              ))}
            </div>
          </SectionIntro>
          <MagneticLink href="/contact-us/">Let’s discuss your project</MagneticLink>
        </section>
        <section className="ip-section about-story-section">
          <SectionIntro label="What we do" title="The right skills. A clear direction." />
          <ServiceOfferingsGrid offerings={service.offerings} serviceSlug={slug} />
        </section>
        <section className="ip-section">
          <SectionIntro label="Our process" title="From first conversation to final detail.">
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", width: "100%", paddingRight: "20px", transform: "translateY(-20px)" }}>
              <SiriOrb size={96} state="idle" />
            </div>
          </SectionIntro>
          <div className="ip-process">
            {service.process.map(item => (
              <article key={item.title}>
                <h3>
                  <PageText field="748fdfbe0_18" section="page content" label="Heading">
                    {item.title}
                  </PageText>
                </h3>
                <p>
                  <PageText field="748fdfbe0_19" section="page content" label="Text">
                    {item.description}
                  </PageText>
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className={`ip-section ${slug === "web-and-mobile-apps" ? "web-apps-faq-section" : ""}`}>
          {slug === "web-and-mobile-apps" && (
            <div className="web-apps-faq-bg" aria-hidden="true">
              <img src="/images/web-mobile-faq-visual.jpg" alt="" />
            </div>
          )}
          <SectionIntro label="FAQs" title="Before we get started." />
          <div className="ip-faq">
            {service.faqs.map(faq => (
              <details key={faq.question}>
                <summary>
                  <PageText field="748fdfbe0_20" section="page content" label="Text">
                    {faq.question}
                  </PageText>
                </summary>
                <p>
                  <PageText field="748fdfbe0_21" section="page content" label="Text">
                    {faq.answer}
                  </PageText>
                </p>
              </details>
            ))}
          </div>
        </section>
        <section className="ip-section about-story-section">
          <SectionIntro label="More expertise" title="Better, together." />
          <div className="ip-feature-grid about-story-grid">
            {otherServices.slice(0, 4).map(s => (
              <article className="ip-feature about-story-card" key={s.slug}>
                <h3>
                  <PageText field="748fdfbe0_22" section="page content" label="Heading">
                    {s.title}
                  </PageText>
                </h3>
                <p>
                  <PageText field="748fdfbe0_23" section="page content" label="Text">
                    {s.description}
                  </PageText>
                </p>
                <PageLink field="748fdfbe0_24" section="page content" href={`/service/${s.slug}/`}>
                  <PageText field="748fdfbe0_25" section="page content" label="Text">
                    {"Explore service"}
                  </PageText>
                  <ArrowUpRight size={16} />
                </PageLink>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
export function AboutPage() {
  return (
    <div className="about-page">
      <ReferenceHome
        heroOnly
        showNavigation
        heroImage="/images/creatox-blog-hero-studio.jpg"
        heroClassName="ref-hero-about-page"
        showHeroBottom={false}
      />
      <StoryCircles />
      <AboutStudioRobot />
      <AgencyHistory />
      <AgencyPrinciples />
      <AboutStoryBento />
      <GoogleReviews />
    </div>
  );
}
export function ClientsPage() {
  const source = sourcePages.find(page => page.slug === "our-clients")!;
  const topClients = [
    { image: "/images/client-logo-bodhys.png", name: "Bodhis Salon" },
    { image: "/images/client-logo-fathima-hospital.png", name: "Fathima Hospital" },
    { image: "/images/client-logo-amana-toyota.png", name: "Amana Toyota" },
    { image: "/images/client-logo-grand-malabar-expo-2025.png", name: "Grand Malabar Expo" },
    { image: "/images/Logo/Pack N Fresh-Logo-01.png", name: "Pack N Fresh" },
  ];
  const remainingLogos = source.images.filter(image => image !== "/images/client-logo-v-circle.png" && !topClients.some(client => client.image === image));
  return <>
    <ClientsLogoHero title={companyPages["our-clients"].title} description={companyPages["our-clients"].description} />
    <section id="client-brands" className="ip-section">
      <SectionIntro label="Brands we’ve worked with" title="Trust is our favourite starting point." />
      <div className="ip-client-grid">
        <div><span className="client-sunitha-logo" role="img" aria-label="Sunitha Furniture" /></div>
        {topClients.map(client => <div key={client.image}><PageImage field="748fdfbe0_30" section="page content" src={client.image} alt={client.name} width={180} height={90} unoptimized /></div>)}
        {remainingLogos.map((image, index) => <div key={image}><PageImage field="748fdfbe0_30" section="page content" src={image} alt={`Client brand ${index + 1}`} width={180} height={90} unoptimized /></div>)}
      </div>
    </section>
    <section className="ip-section"><SectionIntro label="The work behind the relationships" title="See what we make together." /><MagneticLink href="/case-studies/">Explore case studies</MagneticLink></section>
  </>;
}
export function TeamPage() {
  let rows: Array<{ id: number; name: string; role?: string; department?: string; image?: string; linkedin?: string; website?: string; order?: number; active?: boolean }> = teamSeedData;
  try {
    const filePath = path.join(process.cwd(), "src/data/website/team.json");
    rows = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    rows = teamSeedData;
  }
  const members = rows
    .filter((m) => m.active !== false)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || (a.id ?? 0) - (b.id ?? 0))
    .map((m) => ({
      id: m.id,
      name: m.name,
      role: m.role || undefined,
      department: m.department || undefined,
      image: m.image || undefined,
      socials:
        m.website || m.linkedin
          ? { website: m.website || undefined, linkedin: m.linkedin || undefined }
          : undefined,
    }));
  return (
    <>
      <section className="team-hero" aria-labelledby="team-hero-title">
        <InnerHeroNavigation overlay />
        <div className="team-hero-art" aria-hidden="true">
          <CmsImage slot="hero_our_team" src="/images/team/creatox team image .jpg.jpeg" alt="" fill sizes="100vw" priority />
        </div>
        <div className="team-hero-copy">
          <h1 id="team-hero-title"><span>Our</span>{" "}<span className="team-hero-metallic">Strength</span></h1>
          <p>The force behind every project.</p>
          <a href="#creatox-team-heading" className="team-hero-link">
            Meet the team <span><ArrowDown size={16} aria-hidden="true" /></span>
          </a>
        </div>
      </section>
      <Team01 members={members} />
    </>
  );
}
export function LifePage() {
  const source = sourcePages.find(page => page.slug === "lifecreatox")!;
  return <LifeEditorial title={companyPages.lifecreatox.title} description={companyPages.lifecreatox.description} images={source.images} />;
}
export function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        hideEyebrow
        title={companyPages.career.title}
        description={companyPages.career.description}
        image="/images/creatox-careers-studio.jpg"
        className="ip-hero-careers"
        compact
        action={<div className="careers-hero-actions"><a href="#open-roles" className="careers-hero-primary">Explore open positions <ArrowDown size={17} aria-hidden="true" /></a><a href="/lifecreatox/" className="careers-hero-secondary">Life at Creatox <ArrowUpRight size={17} aria-hidden="true" /></a></div>}
      />
      <CareersBentoShowcase />
    </>
  );
}
export function ContactPage() {
  return (
    <>
      <section className="ip-section cx-contact-hello" aria-labelledby="contact-hello-heading">
        <InnerHeroNavigation overlay />
        <header className="cx-contact-heading">
          <h1 id="contact-hello-heading"><PageText field="748fdfbe0_39" section="page content" label="Heading">Good things start with a conversation.</PageText></h1>
          <p>Tell us about your next project, or connect directly with our team in Kannur.</p>
        </header>
        <div className="cx-contact-hello-grid">
          <div className="cx-contact-hello-form" id="enquiry">
            <h2><PageText field="748fdfbe0_54" section="page content" label="Heading">Tell us what you have in mind.</PageText></h2>
            <p className="cx-contact-form-hint">Fields marked with an asterisk are required.</p>
            <EnquiryForm />
          </div>
          <aside className="cx-contact-hello-details" aria-labelledby="contact-details-heading">
            <h2 id="contact-details-heading">Get in touch.</h2>
            <dl className="ip-directory">
              <div>
                <Mail className="cx-contact-icon" size={21} aria-hidden="true" />
                <dt><PageText field="748fdfbe0_40" section="page content" label="Text">Email</PageText></dt>
                <dd><PageAnchor field="anchor_7f7329be6_2" section="page-content" href={`mailto:${companyInfo.email}`}><PageText field="748fdfbe0_41" section="page content" label="Text">{companyInfo.email}</PageText><ArrowUpRight size={15} aria-hidden="true" /></PageAnchor></dd>
              </div>
              <div>
                <Phone className="cx-contact-icon" size={21} aria-hidden="true" />
                <dt><PageText field="748fdfbe0_42" section="page content" label="Text">Call us</PageText></dt>
                <dd>
                  <PageAnchor field="anchor_7f7329be6_3" section="page-content" href="tel:+918086082888"><PageText field="748fdfbe0_43" section="page content" label="Text">{companyInfo.phone1}</PageText></PageAnchor>
                  <PageAnchor field="anchor_7f7329be6_4" section="page-content" href="tel:+919613882888"><PageText field="748fdfbe0_44" section="page content" label="Text">{companyInfo.phone2}</PageText></PageAnchor>
                </dd>
              </div>
              <div>
                <Clock3 className="cx-contact-icon" size={21} aria-hidden="true" />
                <dt><PageText field="748fdfbe0_48" section="page content" label="Text">Office hours</PageText></dt>
                <dd><PageText field="748fdfbe0_49" section="page content" label="Text">Monday–Saturday</PageText><br /><PageText field="748fdfbe0_50" section="page content" label="Text">9:30 AM–6:00 PM IST</PageText></dd>
              </div>
              <div>
                <UserRound className="cx-contact-icon" size={21} aria-hidden="true" />
                <dt><PageText field="748fdfbe0_51" section="page content" label="Text">Let’s connect</PageText></dt>
                <dd><PageText field="748fdfbe0_52" section="page content" label="Text">Mithun Kana Veettil</PageText><br /><span className="cx-contact-secondary"><PageText field="748fdfbe0_53" section="page content" label="Text">Founder & CEO</PageText></span></dd>
              </div>
            </dl>
          </aside>
        </div>
        <section className="cx-contact-studio" aria-labelledby="contact-studio-heading">
          <div className="cx-contact-studio-copy">
            <MapPin className="cx-contact-studio-icon" size={26} aria-hidden="true" />
            <h2 id="contact-studio-heading"><PageText field="748fdfbe0_45" section="page content" label="Text">Visit our studio</PageText></h2>
            <address><PageText field="748fdfbe0_46" section="page content" label="Text">{companyInfo.address}</PageText></address>
            <PageAnchor field="anchor_7f7329be6_5" section="page-content" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(companyInfo.address)}`} target="_blank" rel="noopener noreferrer" className="cx-contact-directions"><PageText field="748fdfbe0_47" section="page content" label="Text">Get directions</PageText><ArrowUpRight size={17} aria-hidden="true" /></PageAnchor>
          </div>
          <ContactGlobe />
        </section>
      </section>
    </>
  );
}
const worksMosaicSlugs = [
  "humble-jo",
  "amana-toyota-digital-marketing-case-study",
  "fathima-hospital",
  "sdh-interiors",
  "dubai-corporate-games",
  "kamath-ceramics",
  "best-western-plus",
  "edusia",
];

const excludedWorksSlugs = new Set([
  "canice-branding-digital-marketing-case-study",
  "kannur-botanical-identity",
  "pink-papilio",
  "best-western-premier",
  "hudayriyat-corporate-games",
  "bodhis-salon-social-media-marketing",
  "hotel-grand-benale-website-launch-campaign",
  "green-trail-holidays-social-media-marketing",
  "kvn-farm-rich-website-development",
  "misty-lounge-resort-branding-website",
  "pack-n-fresh-website-development",
  "secura-greensmart-digital-marketing",
  "sheetal-refrigeration-social-media-marketing",
  "sunitha-furniture-social-media-marketing",
]);

const caseStudyOrder = [
  "sunitha-furniture-social-media-marketing",
  "amana-toyota-digital-marketing-case-study",
  "kamath-ceramics",
  "fathima-hospital",
  "bodhis-salon-social-media-marketing",
  "nile-food-products",
  "fizzy-ice-creams",
  "sheetal-refrigeration-social-media-marketing",
  "hotel-grand-benale-website-launch-campaign",
  "green-trail-holidays-social-media-marketing",
  "secura-greensmart-digital-marketing",
  "best-western-plus",
  "dubai-corporate-games",
  "kvn-farm-rich-website-development",
  "best-western-premier",
  "misty-lounge-resort-branding-website",
  "pack-n-fresh-website-development",
  "humble-jo",
  "canice-branding-digital-marketing-case-study",
  "desham-brings",
  "edusia",
  "pink-papilio",
];

const worksMosaicCovers: Record<string, string> = {
  edusia: "/images/edusia-works-cover.jpg",
  "amana-toyota-digital-marketing-case-study": "/images/amana-toyota-republic-day.webp",
  "humble-jo": "/images/humble-jo-tubs.jpg",
  "best-western-plus": "/images/best-western-plus-cover.jpg",
};

const worksWorkflowCovers: Record<string, string> = {
  "humble-jo": "/images/humble-jo-cover.jpg",
  "fizzy-ice-creams": "/images/fizzy-ice-cream-cutout.png",
  "desham-brings": "/images/desham-brings-cover.webp",
  "amana-toyota-digital-marketing-case-study": "/images/amana-toyota-cover.jpg",
  "best-western-plus": "/images/best-western-plus-showcase.webp",
};

const caseStudyCovers: Record<string, string> = {
  "sunitha-furniture-social-media-marketing": "/images/works/SELECTED CREATOX WORK3.jpeg",
  "bodhis-salon-social-media-marketing": "/images/works/SELECTED CREATOX WORK2.jpeg",
  "hotel-grand-benale-website-launch-campaign": "/images/works/web/screenshots/benale internation.png",
  "pack-n-fresh-website-development": "/images/works/web/screenshots/packnfreshuae.com.png",
};

export function WorkPage({ cases = false }: { cases?: boolean }) {
  const allProjects = getProjects();
  const info = companyPages[cases ? "case-studies" : "projects"];
  const caseStudies = cases ? caseStudyOrder
    .map(slug => allProjects.find(project => project.slug === slug))
    .filter((project): project is (typeof allProjects)[number] => Boolean(project))
    .map(project => ({ ...project, href: `/portfolio/${project.slug}/` })) : [];
  const caseStudyRows = caseStudies.map(project => ({
    title: project.title,
    role: project.tags?.join(" · "),
    description: project.description,
    image: caseStudyCovers[project.slug] ?? project.image,
    alt: project.title,
    href: project.href,
  }));
  if (cases) {
    const websitePositions = [6, 10, 15, 17, 19, 21, 24, 26, 29, 32];
    websiteProjects.forEach((website, index) => {
      if (website.url === "https://packnfreshuae.com/") return;
      caseStudyRows.splice(websitePositions[index] - 1, 0, {
        title: website.name,
        role: website.summary,
        description: new URL(website.url).hostname,
        image: website.image,
        alt: `${website.name} website homepage`,
        href: website.url,
      });
    });
  }
  const allWorkflowItems = allProjects
    .filter(project => !excludedWorksSlugs.has(project.slug))
    .map(project => ({
      ...project,
      image: worksWorkflowCovers[project.slug] ?? worksMosaicCovers[project.slug] ?? project.image,
      gallery:
        project.slug === "humble-jo"
          ? project.gallery?.filter(img => img !== "/images/humble-jo-tubs.jpg")
          : project.slug === "fizzy-ice-creams"
            ? project.gallery?.filter(img => img !== "/images/fizzy-ice-cream-black-currant.jpg")
            : project.slug === "nile-food-products"
              ? ["/images/nile-food-products-cover.jpg", "/images/nile-chappathi.jpg", "/images/nile-puttupodi.jpg"]
              : project.slug === "best-western-plus"
                ? Array.from(new Set([
                  ...(project.gallery || []),
                  "/images/best-western-plus-birthday-flyer.jpg",
                  "/images/best-western-plus-keto-bowl.jpg",
                  "/images/best-western-plus-web-graphic-card.jpg",
                ]))
                : project.gallery,
      href: `/works/${project.slug}/`,
    }));
  const mosaicItems = worksMosaicSlugs
    .map(slug => allProjects.find(p => p.slug === slug))
    .filter((p): p is (typeof allProjects)[number] => Boolean(p))
    .map(project => ({
      ...project,
      image: worksMosaicCovers[project.slug] ?? project.image,
      href: `/works/${project.slug}/`,
    }));
  return (
    <>
      {cases ? (
        <CaseStudiesHero title={info.title} description={info.description} projects={caseStudies} />
      ) : (
        <WorksLampHero title={info.title} description={info.description} />
      )}
      {cases ? (
        <SelectedWorkScroll
          projects={caseStudyRows}
          heading="Case / studies"
          kicker="Creatox Case Studies"
          ctaLabel="All works"
          ctaHref="/projects/"
          backgroundColor="#080608"
          inkColor="#ffffff"
          accentColor="#ff454b"
          fontFamily="var(--font-body), sans-serif"
          titleWeight={500}
        />
      ) : (
        <WorksWorkflowShowcase projects={allWorkflowItems} />
      )}
    </>
  );
}
export function ProjectPage({ slug }: { slug: string }) {
  const project = getProjects().find(project => project.slug === slug)!;
  const heroImage =
    project.slug === "hotel-grand-benale-website-launch-campaign"
      ? "/images/grand-benale-hero.jpg"
      : project.slug === "canice-branding-digital-marketing-case-study"
        ? "/images/Gemini_Generated_Image_m6s473m6s473m6s4.png"
        : project.image;
  return (
    <>
      <ProjectEditorialShowcase project={project} heroImage={heroImage} />
    </>
  );
}
export function BlogPage() {
  return (
    <>
      <JsonLd value={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Blog & Insights", item: `${siteUrl}/blog/` },
        ],
      }} />
      <BlogEditorialGrid articles={articles} />
    </>
  );
}
export function ArticlePage({ slug }: { slug: string }) {
  const article = articles.find(article => article.slug === slug)!;
  return (
    <>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          image: article.image,
          datePublished: article.date,
          dateModified: article.modified,
          author: { "@type": "Organization", name: "Creatox Designs", url: siteUrl },
          publisher: { "@type": "Organization", name: "Creatox Designs" },
          mainEntityOfPage: `${siteUrl}/${slug}/`,
        }}
      />
      <div className="blog-article-read-backdrop">
        <InnerHeroNavigation />
        <div className="blog-article-read-container">
          {/* Light Editorial Article Header */}
          <header className="blog-article-header-light">
            {article.image && (
              <div className="blog-article-cover-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.image}
                  alt={article.title}
                  className="blog-article-cover-image"
                />
              </div>
            )}
            <div className="blog-article-top-nav">
              <nav className="site-breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <ArrowRight size={12} aria-hidden="true" />
                <Link href="/blog/">Blog & Insights</Link>
                <ArrowRight size={12} aria-hidden="true" />
                <span aria-current="page">Article</span>
              </nav>
            </div>
            <div className="blog-article-meta-lead">
              <span className="blog-article-meta-badge">CREATOX INSIGHTS</span>
              <span className="blog-meta-dot" aria-hidden="true">•</span>
              <time className="blog-article-meta-date" dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </div>
            <h1 className="blog-article-main-title-light">{article.title}</h1>
            <p className="blog-article-main-lead-light">{article.description}</p>
          </header>

          <section className="ip-section ip-article-layout blog-article-read-layout">
            <aside className="ip-article-meta blog-article-read-meta">
              <span className="blog-article-meta-badge">CREATOX INSIGHTS</span>
              <time className="blog-article-meta-date" dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
              <div className="blog-article-meta-divider" />
              <PageLink
                field="748fdfbe0_63"
                section="page content"
                href="/blog/"
                className="blog-article-back-pill"
              >
                <PageText field="748fdfbe0_64" section="page content" label="Text">
                  {"← All articles"}
                </PageText>
              </PageLink>
            </aside>
            <div className="blog-article-read-main">
              <div className="blog-article-read-body">
                <Blocks blocks={article.blocks} />
              </div>
              <div className="blog-article-read-bottom-bar">
                <a href="/blog/" className="blog-article-back-pill">
                  ← Back to all articles
                </a>
                <div className="blog-article-share-cta">
                  <span>Looking to scale your brand?</span>
                  <a href="/contact-us/" className="blog-article-cta-btn">
                    Talk to our team →
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
const expoCards: StackCardItem[] = [
  {
    image: "/images/expo-celebration-aaha-armaadam.webp",
    eyebrow: "01 / CAMPAIGN",
    title: "Aaha Armaadam Celebrations",
    description: "Vibrant regional cultural campaign that brought excitement and energy to audiences across Malabar.",
    tags: ["Event Branding", "Creative Posters", "Regional Impact"],
  },
  {
    image: "/images/expo-creatox-21m-reach.jpg",
    eyebrow: "02 / DIGITAL ADS",
    title: "21 Million+ Campaign Reach",
    description: "Performance-driven social media ads and content that generated over 21M impressions and 1 Lakh+ walk-ins.",
    tags: ["Viral Reach", "Social Marketing", "100k+ Visitors"],
  },
  {
    image: "/images/expo-theyyam-night-roof.webp",
    eyebrow: "03 / CULTURE",
    title: "Theyyam Heritage & Night Lights",
    description: "Fusing traditional Malabar artforms and festive night vibes with modern design execution.",
    tags: ["Cultural Fusion", "Heritage Campaign", "Visual Art"],
  },
  {
    image: "/images/expo-concert-friends-celebration.webp",
    eyebrow: "04 / EXPERIENCES",
    title: "Live Concert & Evening Revelry",
    description: "Immersive on-ground music concerts and celebrations connecting thousands of visitors and families.",
    tags: ["Mega Concert", "Crowd Engagement", "Live Event"],
  },
  {
    image: "/images/expo-business-growth-booth.webp",
    eyebrow: "05 / COMMERCE",
    title: "Business Stalls & Trade Pavilions",
    description: "Strategic exhibition layout, branded stalls, and trade booths driving high B2B networking and retail sales.",
    tags: ["B2B Expo", "Trade Pavilions", "Brand Exposure"],
  },
  {
    image: "/images/expo-its-time-2025.webp",
    eyebrow: "06 / COUNTDOWN",
    title: "It's Time — Grand Malabar Expo 2025",
    description: "High-anticipation teaser poster building excitement ahead of the three-day mega showcase at Police Ground, Kannur.",
    tags: ["Teaser Campaign", "Event Launch", "Visual Design"],
  },
  {
    image: "/images/expo-kannur-travel-suitcase.webp",
    eyebrow: "07 / DESTINATION",
    title: "All Roads Lead to Kannur",
    description: "Playful travel-themed creative highlighting shopping, live concerts, food, and family entertainment.",
    tags: ["Destination", "Social Media", "Creative Poster"],
  },
  {
    image: "/images/expo-tea-stall-news.webp",
    eyebrow: "08 / STORYTELLING",
    title: "Local Buzz & Breaking News",
    description: "Illustrated storytelling creative capturing everyday conversations and community excitement around the expo.",
    tags: ["Illustration", "Community", "Regional Connect"],
  },
  {
    image: "/images/expo-stress-to-enjoyment.webp",
    eyebrow: "09 / LIFESTYLE",
    title: "From Stress to Enjoyment",
    description: "Contrast-driven campaign visual inviting working professionals and families to unwind at the expo.",
    tags: ["Lifestyle", "Brand Storytelling", "Campaign"],
  },
];

export function ExpoPage() {
  const deliverables = [
    {
      number: "01",
      tag: "SOCIAL & REACH",
      title: "Social Media Campaigns",
      description:
        "Strategic posts and high-engagement reels that generated massive digital visibility and contributed to 21M+ views.",
    },
    {
      number: "02",
      tag: "IDENTITY",
      title: "Branding",
      description:
        "Complete visual identity implementation, premium stall branding, and consistent brand presence across all touchpoints.",
    },
    {
      number: "03",
      tag: "WEB PLATFORM",
      title: "Website Development",
      description:
        "A structured, user-focused website that effectively showcased the expo and strengthened its credibility.",
    },
    {
      number: "04",
      tag: "PERFORMANCE ADS",
      title: "Ads Campaigns",
      description:
        "Targeted advertising campaigns designed to maximize reach and increase walk-ins throughout the expo.",
    },
    {
      number: "05",
      tag: "ON-GROUND",
      title: "Creative Execution",
      description:
        "Eye-catching stall designs, impactful visuals, and on-ground branding that strengthened presence and drew attention.",
    },
  ];

  const outcomes = [
    {
      badge: "SUCCESS · 01",
      title: "High Walk-Ins",
      description:
        "Strong on-ground footfall with continuous visitor engagement throughout the event days.",
    },
    {
      badge: "SUCCESS · 02",
      title: "Powerful Business Connections",
      description:
        "Meaningful B2B networking, partnership discussions, and direct client interactions.",
    },
  ];

  return (
    <div className="expo-page-wrapper">
      <PageHero
        eyebrow="Grand Malabar Expo 2025"
        title={companyPages["grand-malabar-expo"].title}
        description="Grand Malabar Expo 2025: A Remarkable Achievement — a powerful convergence of brands, businesses, and opportunities that created lasting impact."
        image="/images/grand-malabar-expo-hero-generated.svg"
        imageAlt="Grand Malabar Expo 2025 exhibition showcase"
        className="ip-hero-grand-expo"
        backdrop={
          <div className="expo-hero-backdrop">
            <PageImage
              field="35bbb6e58_15"
              section="shell"
              src="/images/grand-malabar-expo-hero-generated.svg"
              alt=""
              fill
              priority
              sizes="100vw"
            />
            <GlowHorizonFM className="expo-hero-glow" variant="top" />
          </div>
        }
      />

      <section className="ip-section">
        <SectionIntro
          label="What we achieved"
          title="A Dynamic Expo Showcasing Innovation, Trade, & Opportunities."
        >
          <p>
            <PageText field="748fdfbe0_65" section="page content" label="Text">
              {"Strategic Planning to Powerful Execution — carefully executed at every stage to drive maximum visibility, engagement, and real business impact."}
            </PageText>
          </p>
          <p>
            <PageText field="expo_intro_sub" section="page content" label="Text">
              {"A vibrant platform connecting businesses, brands, and communities. Creatox helped the expo reach audiences through social media, branding, website development and digital advertising."}
            </PageText>
          </p>
        </SectionIntro>

        <div className="ip-metrics">
          <div>
            <strong><PageText field="748fdfbe0_66" section="page content" label="Text">{"1L+"}</PageText></strong>
            <span><PageText field="748fdfbe0_67" section="page content" label="Text">{"Happy visitors"}</PageText></span>
          </div>
          <div>
            <strong><PageText field="748fdfbe0_68" section="page content" label="Text">{"21M+"}</PageText></strong>
            <span><PageText field="748fdfbe0_69" section="page content" label="Text">{"Social content views"}</PageText></span>
          </div>
          <div>
            <strong><PageText field="748fdfbe0_70" section="page content" label="Text">{"2025"}</PageText></strong>
            <span><PageText field="748fdfbe0_71" section="page content" label="Text">{"Grand Malabar Expo"}</PageText></span>
          </div>
        </div>

        <div className="expo-outcomes-grid">
          {outcomes.map((item) => (
            <article key={item.title} className="expo-outcome-card">
              <span className="expo-outcome-badge">
                <PageText field="expo_outcome_badge" section="page content" label="Text">
                  {item.badge}
                </PageText>
              </span>
              <h3>
                <PageText field="expo_outcome_title" section="page content" label="Heading">
                  {item.title}
                </PageText>
              </h3>
              <p>
                <PageText field="expo_outcome_desc" section="page content" label="Text">
                  {item.description}
                </PageText>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="ip-section expo-deliverables-section">
        <SectionIntro
          label="What all we did"
          title="From strategic planning to powerful execution."
        >
          <p>
            <PageText field="expo_did_lead" section="page content" label="Text">
              {"From digital strategy and web design to stall branding and performance ads, every touchpoint was built to maximize expo visibility and engagement."}
            </PageText>
          </p>
        </SectionIntro>

        <div className="expo-deliverables-grid">
          {deliverables.map((item) => (
            <article key={item.number} className="expo-deliverable-card">
              <div className="expo-deliverable-head">
                <span className="expo-deliverable-num">{item.number}</span>
                <span className="expo-deliverable-tag">{item.tag}</span>
              </div>
              <h3>
                <PageText field="expo_deliv_title" section="page content" label="Heading">
                  {item.title}
                </PageText>
              </h3>
              <p>
                <PageText field="expo_deliv_desc" section="page content" label="Text">
                  {item.description}
                </PageText>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="ip-section expo-campaign-section">
        <SectionIntro label="Visual storytelling" title="A closer look at the campaign.">
          <p>
            <PageText field="748fdfbe0_74" section="page content" label="Text">
              {"From eye-catching posters to engaging reels and performance-driven ad creatives, every piece was designed with strategy and executed with precision to maximize expo impact."}
            </PageText>
          </p>
        </SectionIntro>
        <StickyCardStack items={expoCards} sectionEyebrow="VISUAL ARCHIVE" sectionTitle="A closer look at the campaign" />
      </section>

      <section className="ip-section expo-stories-section">
        <SectionIntro
          label="Expo success stories"
          title="On-ground energy and full brand presence."
        >
          <p>
            <PageText field="expo_stories_lead" section="page content" label="Text">
              {"A closer look at Creatox on the ground at Grand Malabar Expo 2025 — from venue activations and direct business interactions to the full branding and poster series."}
            </PageText>
          </p>
        </SectionIntro>

        <div className="expo-stories-grid">
          <figure className="expo-story-reel-card">
            <div className="expo-story-reel-frame">
              <video
                src="/videos/Grand%20Malabar%20Expo%202025%20%E2%80%93%20Creatox%20Moments.mp4"
                poster="/images/grand-expo-full-branding.jpg"
                controls
                playsInline
                preload="metadata"
                aria-label="Grand Malabar Expo 2025 Creatox Moments"
              />
            </div>
            <figcaption>
              <span className="expo-story-kicker">CREATOX MOMENTS · EVENT REEL</span>
              <h3>Grand Malabar Expo 2025 Highlights</h3>
              <p>On-ground coverage, brand interactions, and digital media partner highlights from Kannur.</p>
            </figcaption>
          </figure>

          <div className="expo-story-visuals">
            <figure className="expo-story-photo-card">
              <div className="expo-story-photo-frame">
                <PageImage
                  field="expo_story_branding_img"
                  section="page content"
                  src="/images/grand-expo-full-branding.jpg"
                  alt="Grand Malabar Expo 2025 full branding showcase"
                  width={1080}
                  height={1350}
                  sizes="(max-width: 960px) 100vw, 34vw"
                />
              </div>
              <figcaption>
                <span className="expo-story-kicker">BRANDING · ON-GROUND</span>
                <h3>Complete Event &amp; Stall Branding</h3>
                <p>Consistent visual identity across kiosks, stage backdrops, and promotional signage.</p>
              </figcaption>
            </figure>

            <figure className="expo-story-photo-card">
              <div className="expo-story-photo-frame">
                <PageImage
                  field="expo_story_posters_img"
                  section="page content"
                  src="/images/grand-expo-poster-series.jpg"
                  alt="Grand Malabar Expo 2025 complete poster series"
                  width={1080}
                  height={1350}
                  sizes="(max-width: 960px) 100vw, 34vw"
                />
              </div>
              <figcaption>
                <span className="expo-story-kicker">VISUAL STORYTELLING</span>
                <h3>Complete Poster &amp; Campaign Series</h3>
                <p>Coordinated campaign creatives covering teaser launches, BNI programs, and cultural highlights.</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="ip-section expo-engage-section" aria-labelledby="expo-engage-heading">
        <div className="expo-engage-card">
          <div className="expo-engage-media">
            <PageImage
              field="expo_website_mockup_img"
              section="page content"
              src="/images/grand-expo-website-laptop.jpg"
              alt="Grand Malabar Expo 2025 official website built by Creatox"
              width={1080}
              height={1350}
              sizes="(max-width: 960px) 100vw, 44vw"
            />
          </div>
          <div className="expo-engage-copy">
            <span className="ip-eyebrow">Website development</span>
            <h2 id="expo-engage-heading">
              <PageText field="expo_engage_title" section="page content" label="Heading">
                {"Explore Before You Engage"}
              </PageText>
            </h2>
            <p>
              <PageText field="expo_engage_desc" section="page content" label="Text">
                {"Visit the website to explore detailed insights about our services and solutions. Discover our latest projects, achievements, and brand stories."}
              </PageText>
            </p>
            <div className="expo-engage-actions">
              <PageAnchor
                field="expo_view_website_link"
                section="page content"
                href="https://grandmalabarexpo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="expo-engage-primary"
              >
                <PageText field="expo_view_website_label" section="page content" label="Text">
                  {"View Website"}
                </PageText>
                <ArrowUpRight size={17} aria-hidden="true" />
              </PageAnchor>
              <PageLink
                field="expo_contact_link"
                section="page content"
                href="/contact-us/"
                className="expo-engage-secondary"
              >
                <PageText field="expo_contact_label" section="page content" label="Text">
                  {"Let’s talk now"}
                </PageText>
                <ArrowUpRight size={17} aria-hidden="true" />
              </PageLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
const jalolsavamGridItems = [
  { src: "/images/malabar-jalolsavam-grid-1.jpg", alt: "Malabar Jalolsavam 2026 — We Made Waves" },
  { src: "/images/malabar-jalolsavam-grid-2.jpg", alt: "Malabar Jalolsavam 2026 — Navodaya Mangalassery" },
  { src: "/images/malabar-jalolsavam-grid-3.jpg", alt: "Malabar Jalolsavam 2026 — 5M+ Views" },
  { src: "/images/malabar-jalolsavam-grid-4.jpg", alt: "Malabar Jalolsavam 2026 — A Million Reasons to Celebrate" },
  { src: "/images/malabar-jalolsavam-grid-5.jpg", alt: "Malabar Jalolsavam 2026 — Social Media Campaign Posts" },
  { src: "/images/malabar-jalolsavam-grid-6.jpg", alt: "Malabar Jalolsavam 2026 — Successfully Promoted by Creatox" },
];

export function MalabarJalolsavamPage() {
  return (
    <div className="expo-page-wrapper">
      <PageHero
        eyebrow="Malabar Jalolsavam 2026"
        title={companyPages["malabar-jalolsavam"].title}
        description="For Malabar Jalolsavam 2026, Creatox brought the excitement of the boat race to social media—helping Navodaya Mangalassery reach audiences far beyond the venue."
        image="/images/Creatox%20x%20jalolsavam%20copy.jpg.jpeg"
        imageAlt="Malabar Jalolsavam 2026"
      />
      <section className="ip-section">
        <SectionIntro label="What we achieved" title="From the riverfront to millions of screens.">
          <p>
            <PageText field="jalolsavam_1" section="page content" label="Text">
              {"Creative content, reels and targeted digital promotion amplified the energy of Malabar Jalolsavam 2026 across Kerala and beyond."}
            </PageText>
          </p>
        </SectionIntro>
        <div className="ip-metrics">
          <div>
            <strong><PageText field="jalolsavam_2" section="page content" label="Text">{"5M+"}</PageText></strong>
            <span><PageText field="jalolsavam_3" section="page content" label="Text">{"Social content views"}</PageText></span>
          </div>
          <div>
            <strong><PageText field="jalolsavam_4" section="page content" label="Text">{"2026"}</PageText></strong>
            <span><PageText field="jalolsavam_5" section="page content" label="Text">{"Malabar Jalolsavam"}</PageText></span>
          </div>
          <div>
            <strong><PageText field="jalolsavam_6" section="page content" label="Text">{"Navodaya"}</PageText></strong>
            <span><PageText field="jalolsavam_7" section="page content" label="Text">{"Mangalassery"}</PageText></span>
          </div>
        </div>
        <a
          href="#creatox-team-heading"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-white/75 hover:text-white transition-colors"
        >
          <span>↓ Meet the team</span>
        </a>
      </section>
      <section className="ip-section">
        <SectionIntro label="Campaign grid" title="A visual story across every frame.">
          <p>
            <PageText field="jalolsavam_8" section="page content" label="Text">
              {"Designed as a cohesive 3×2 grid showcase capturing the race, the digital reach, and the community response."}
            </PageText>
          </p>
        </SectionIntro>
        <div className="mx-auto grid max-w-[1100px] grid-cols-3 gap-[3px] rounded-2xl border border-white/15 bg-black shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
          {jalolsavamGridItems.map((item) => (
            <div key={item.src} className="relative aspect-[3/4] w-full overflow-hidden bg-[#0b0b0d] transition-all duration-300 ease-out hover:scale-[1.06] hover:z-20 hover:shadow-[0_24px_60px_rgba(0,0,0,0.85)] hover:ring-1 hover:ring-white/30 cursor-pointer">
              <PageImage
                field="jalolsavam_grid_img"
                section="page content"
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 33vw, 366px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <a
          href="#creatox-team-heading"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-white/75 hover:text-white transition-colors"
        >
          <span>↓ Meet the team</span>
        </a>
      </section>
    </div>
  );
}
export function FaqPage() {
  const faqs = innerServices.flatMap(service => service.faqs.map(faq => ({ ...faq, service: service.title })));
  return <><PageHero eyebrow="FAQs" title={companyPages.faq.title} description={companyPages.faq.description} compact /><section className="ip-section"><div className="ip-faq">{faqs.map((faq, index) => <details key={index}><summary><PageText field="748fdfbe0_75" section="page content" label="Text">{faq.question}</PageText></summary><p><span className="ip-eyebrow"><PageText field="748fdfbe0_77" section="page content" label="Text">{faq.service}</PageText></span><PageText field="748fdfbe0_76" section="page content" label="Text">{faq.answer}</PageText></p></details>)}</div></section></>;
}
