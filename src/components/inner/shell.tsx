/* cms-page-fields */
import { PageText, PageLink, PageImage } from "@/components/cms/PageContent";


import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { InnerHeroNavigation } from "./hero-navigation";
import { Footer } from "@/components/sections/Footer";
import { CmsImage } from "@/components/CmsImage";
import { Reveal } from "./interactions";

export function InnerShell({ children }: { children: ReactNode }) {
  return <div className="inner-site">
    {children}
    <Footer />
  </div>;
}

const heroBackgrounds: Record<string, string> = {
  "Our expertise": "/images/creatox-services-hero.jpg",
  "Our clients": "/images/creatox-creative-studio-hero.png",
  "Life at Creatox": "/images/creatox-team-full-studio.webp",
  "Get in touch": "/images/creatox-contact-hero-eye.jpg",
  "Selected work": "/images/Robotic%20Hands%20and%20Glowing%20Starburst%20Emblem.png",
  "Case studies": "/images/creatox-case-studies-hero.jpg",
  "About us": "/images/creatox-about-us-hero.jpg",
  "Blog & insights": "/images/creatox-blog-hero-tunnel.webp",
};

const heroSlotKeys: Record<string, string> = {
  "Our expertise": "hero_services",
  "About us": "hero_about",
  "Selected work": "hero_portfolio",
  "Case studies": "hero_case_studies",
  "Our clients": "hero_clients",
  "Life at Creatox": "hero_team_careers",
  "Careers": "hero_careers",
  "Get in touch": "hero_contact",
  "CRM Solutions": "hero_crm",
  "ERP & Business Automation": "hero_erp",
};

export function PageHero({ eyebrow, title, description, image, backdrop, action, visual, compact = false, className = "", hideEyebrow = false, serviceBreadcrumb = false }: { eyebrow: string; title: string; description: string; image?: string; imageAlt?: string; backdrop?: ReactNode; action?: ReactNode; visual?: ReactNode; compact?: boolean; className?: string; hideEyebrow?: boolean; serviceBreadcrumb?: boolean }) {
  const customHeroImages: Record<string, string> = {
    "CRM Solutions": "/images/creatox-crm-solutions-hero.jpg",
    "ERP & Business Automation": "/images/creatox-erp-voxel-hero.jpg",
  };
  const customHeroClasses: Record<string, string> = {
    "CRM Solutions": "ip-hero-crm",
    "ERP & Business Automation": "ip-hero-erp",
    "Custom Software Development": "ip-hero-custom-software",
    "E-commerce Development": "ip-hero-erp",
    "API Integration": "ip-hero-erp",
  };
  const background = customHeroImages[eyebrow] || image || heroBackgrounds[eyebrow] || "/images/creatox-creative-studio-hero.png";
  const pageClass = backdrop ? "" : customHeroClasses[eyebrow] || "";
  const heroSlot = heroSlotKeys[eyebrow];
  const copy = <Reveal>{!hideEyebrow && <span className="ip-eyebrow"><PageText field="35bbb6e58_20" section="shell" label="Text">{eyebrow}</PageText></span>}<h1><PageText field="35bbb6e58_22" section="shell" label="Heading">{title}</PageText></h1><p className="ip-lead"><PageText field="35bbb6e58_23" section="shell" label="Text">{description}</PageText></p>{action}</Reveal>;
  return <section className={`ip-hero ${compact ? "ip-hero-compact" : ""} ${pageClass} ${className}`.trim()}>
    <InnerHeroNavigation overlay />
    <div className="ip-hero-background" aria-hidden="true">
      {backdrop ?? (heroSlot ? (
        <CmsImage slot={heroSlot} src={background} alt="" fill priority sizes="100vw" unoptimized={background.endsWith(".svg") || background.startsWith("https://")} />
      ) : (
        <PageImage field="35bbb6e58_15" section="shell" src={background} alt="" fill priority sizes="100vw" unoptimized={background.endsWith(".svg") || background.startsWith("https://")} />
      ))}
    </div>
    <nav className="ip-breadcrumb site-breadcrumb" aria-label="Breadcrumb">
      <PageLink field="35bbb6e58_16" section="shell" href="/"><PageText field="35bbb6e58_17" section="shell" label="Text">{"Home"}</PageText></PageLink>
      <ArrowRight size={12} aria-hidden="true" />
      {serviceBreadcrumb && <><PageLink field="service-breadcrumb-link" section="shell" href="/services/">Services</PageLink><ArrowRight size={12} aria-hidden="true" /></>}
      <span aria-current="page"><PageText field="35bbb6e58_18" section="shell" label="Text">{eyebrow}</PageText></span>
    </nav>
    {visual ? <div className="ip-hero-split">{copy}<div className="ip-hero-split-visual">{visual}</div></div> : copy}
  </section>;
}

export function SectionIntro({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <Reveal className="ip-section-intro"><div><span className="ip-eyebrow"><PageText field="35bbb6e58_25" section="shell" label="Text">{label}</PageText> </span><h2><PageText field="35bbb6e58_27" section="shell" label="Heading">{title}</PageText></h2></div>{children && <div className="ip-intro-copy">{children}</div>}</Reveal>;
}
