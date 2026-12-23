import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { createElement } from "react";
import sourcePages from "@/data/website/pages.json";
import articles from "@/data/website/articles.json";
import projectsSeed from "@/data/website/projects.json";
import { innerServices } from "@/data/inner-services";

export type ProjectRecord = (typeof projectsSeed)[number];

export function getProjects(): ProjectRecord[] {
  try {
    const filePath = path.join(process.cwd(), "src", "data", "website", "projects.json");
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as ProjectRecord[];
  } catch {
    return projectsSeed;
  }
}

export const projects = getProjects();
export { sourcePages, articles, innerServices };
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://creatoxdesigns.com").replace(/\/$/, "");
export const companyPages: Record<string, { title: string; description: string }> = {
  prime: { title: "Creatox Prime", description: "Premium brand strategy, corporate marketing, brand launches, event marketing and integrated advertising campaigns by Creatox Prime." },
  "about-us": { title: "Creative at heart. Connected by purpose.", description: "Meet Creatox, the Kannur team bringing branding, design, web development and digital marketing together since 2019." },
  services: { title: "Digital marketing. Built for growth.", description: "Grow your brand with social media management, digital campaigns and SEO, supported by branding, web design and software development in Kannur, Kerala." },
  "our-clients": { title: "Great work starts with great relationships.", description: "Meet the businesses and brands that work with Creatox for creative, strategic and technology-driven solutions." },
  "our-team": { title: "Different talents. One creative purpose.", description: "Meet the people behind Creatox’s design, development and digital marketing work." },
  lifecreatox: { title: "The people. The process. The good moments.", description: "Life at Creatox means learning continuously, creating boldly and growing together in a supportive environment." },
  career: { title: "Make your next move a creative one.", description: "Explore creative careers at Creatox in Kannur. Connect with a team of designers, developers, editors and marketers." },
  "contact-us": { title: "Have an idea? Let’s make it happen.", description: "Talk to Creatox about branding, websites and digital campaigns. Visit our Kannur studio or get in touch by phone and email." },
  projects: { title: "Work that speaks.", description: "Explore Creatox’s branding, digital, website and marketing projects for businesses across industries." },
  "case-studies": { title: "Real brands. Meaningful connections.", description: "Go behind the work: explore Creatox’s case studies, creative approach and digital solutions." },
  blog: { title: "Blog & Insights", description: "Explore Creatox articles on branding, design, SEO, social media and digital marketing, with practical insights from our studio in Kannur." },
  "grand-malabar-expo": { title: "Bringing people and brands together.", description: "Explore Creatox’s social media, branding, website and advertising work for Grand Malabar Expo 2025." },
  "malabar-jalolsavam": { title: "Making waves. Reaching millions.", description: "Explore Creatox’s social media and digital campaign work for Malabar Jalolsavam 2026." },
  faq: { title: "Good questions. Clear answers.", description: "Learn about working with Creatox, our services and how to start your next branding, website or digital marketing project." },
};
export const aliases: Record<string, string> = { "the-art-of-storytelling": "the-art-of-storytelling-how-human-focused-videos-drive-conversions", "what-is-ppc": "what-is-ppc-learn-the-basics-of-pay-per-click-ppc-marketing", "blog-standard": "blog", "blog-grid": "blog", "portfolio-showcase": "projects", "portfolio-grid": "projects", "careers": "career", "productions": "service/productions" };
export function allPaths() {
  return [...Object.keys(companyPages), ...innerServices.map(s => `service/${s.slug}`), ...getProjects().map(p => `portfolio/${p.slug}`), ...articles.map(a => a.slug)];
}
export function pageMetadata(path: string): Metadata {
  const service = innerServices.find(s => `service/${s.slug}` === path);
  const project = getProjects().find(p => `portfolio/${p.slug}` === path);
  const article = articles.find(a => a.slug === path);
  const page = companyPages[path];
  const title = path === "prime" ? "Creatox Prime – Premium Brand & Integrated Marketing Agency" : service ? `${service.title} in Kannur` : project?.title || article?.title || (page ? path === "about-us" ? "About us" : path === "blog" ? page.title : path.replace(/-/g," ").replace(/\b\w/g,s=>s.toUpperCase()) : "Page not found");
  const description = path === "service/productions" ? "Professional commercial films, corporate videos, photography, podcasts and creative content production by Creatox Productions." : (service?.description || project?.description || article?.description || page?.description || "Explore Creatox Designs.").slice(0,155);
  const image = service?.image || project?.image || article?.image || (path === "blog" ? "/images/blog-magazine/hero-analytics.jpg" : path === "grand-malabar-expo" ? "/images/grand-malabar-expo-2025-hero.jpg" : "/images/creatox-immersive-brand-studio-hero.png");
  const metaTitle = path === "service/productions" ? "Creatox Productions – Commercial Films & Content Production" : path === "prime" ? title : `${title} | Creatox Designs`;
  return { title: metaTitle, description, metadataBase: new URL(siteUrl), alternates: { canonical: `/${path}/` }, robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }, openGraph: { title: metaTitle, description, url: `${siteUrl}/${path}/`, type: article ? "article" : "website", images: [{ url: image, alt: title }], siteName: "Creatox Designs" }, twitter: { card: "summary_large_image", title: metaTitle, description, images: [image] } };
}
export function JsonLd({ value }: { value: unknown }) {
  return createElement("script", { type: "application/ld+json", dangerouslySetInnerHTML: { __html: JSON.stringify(value).replace(/</g,"\\u003c") } });
}
