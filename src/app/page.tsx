import type { Metadata } from "next";
import { ReferenceHome } from "@/components/sections/ReferenceHome";
import { HomeVideoHero } from "@/components/sections/HomeVideoHero";
import { Anniversary } from "@/components/sections/Anniversary";
import { PrimeIntro } from "@/components/sections/PrimeIntro";
import { ThreePillars } from "@/components/sections/ThreePillars";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { SelectedCreatoxWork } from "@/components/sections/SelectedCreatoxWork";
import { ProjectImageMarquee } from "@/components/sections/ProjectImageMarquee";
import { OurStory } from "@/components/sections/OurStory";
import { Stats } from "@/components/sections/Stats";
import TimelineBlock01 from "@/components/ui/timeline-01";
import { Testimonials } from "@/components/sections/Testimonials";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { Footer } from "@/components/sections/Footer";
import { CinematicHero } from "@/components/ui/cinematic-landing-hero";
import "./home-layout.css";
import { AgencyFilm } from "@/components/sections/AgencyFilm";
import { BrandsWorkedWith } from "@/components/sections/AgencyIntro";
import { JsonLd, projects, siteUrl } from "@/lib/inner-content";
import { companyInfo, socialLinks } from "@/data/stats";

export const metadata: Metadata = {
  alternates: {
    canonical: `${siteUrl}/`,
  },
};

export default function Home() {
  const featuredProjects = [
    {
      slug: "sunitha-furniture-social-media-marketing",
      image: "/images/works/SELECTED CREATOX WORK3.jpeg",
      description: "Social content, video and Meta ads showcasing Sunitha Furniture’s collections.",
    },
    {
      slug: "bodhis-salon-social-media-marketing",
      image: "/images/works/SELECTED CREATOX WORK2.jpeg",
      description: "Social campaigns and video content highlighting Bodhis Salon’s services.",
    },
    {
      slug: "fathima-hospital",
      image: "/images/works/SELECTED CREATOX WORK4.jpeg",
      description: "Clear, approachable social content about Fathima Hospital’s care and services.",
    },
    {
      slug: "amana-toyota-digital-marketing-case-study",
      image: "/images/works/SELECTED CREATOX WORK1.jpeg",
      description: "Automotive content and digital campaigns for Amana Toyota.",
    },
  ].flatMap(({ slug, image, description }) => {
    const project = projects.find(item => item.slug === slug);
    if (!project) return [];
    const { title, tags } = project;
    return [{ id: slug, title, tags, image, description, link: `/works/${slug}/` }];
  });
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: companyInfo.name,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/images/Creatox%20Logo-%20new.png`,
    image: `${siteUrl}/images/creatox-immersive-brand-studio-hero.png`,
    description:
      "Full-service digital marketing, branding, web design, and custom software agency in Kannur, Kerala.",
    foundingDate: companyInfo.established,
    email: companyInfo.email,
    telephone: companyInfo.phone1,
    address: {
      "@type": "PostalAddress",
      streetAddress: "3rd Floor, Chovva Bank Building",
      addressLocality: "Kannur",
      addressRegion: "Kerala",
      postalCode: "670006",
      addressCountry: "IN",
    },
    areaServed: ["Kannur", "Kerala", "India"],
    sameAs: socialLinks.map(social => social.url),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: companyInfo.name,
    url: `${siteUrl}/`,
  };

  return (
    <>
      <JsonLd value={organizationSchema} />
      <JsonLd value={websiteSchema} />
      <div className="home-layout">
      <HomeVideoHero />
      <div id="home-about"><ReferenceHome showHero={false} showNavigation={false}><ThreePillars /></ReferenceHome></div>
      <AgencyFilm />
      <div id="services" className="services-brands-stack">
        <ServicesAccordion />
        <Anniversary />
        <BrandsWorkedWith />
      </div>
      <SelectedCreatoxWork projects={featuredProjects} />
      <PrimeIntro />
      <ProjectImageMarquee />
      <div id="about"><OurStory /></div>
      <CinematicHero aria-label="PODE CUBE, our content production studio" />
      <Stats />
      <TimelineBlock01 />
      <div id="testimonials"><Testimonials /></div>
      <BlogGrid />
      <div id="contact"><Footer /></div>
      </div>
    </>
  );
}
