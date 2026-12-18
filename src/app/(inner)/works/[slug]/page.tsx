import { readImageDimensions } from "@/lib/image-dimensions";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorksDetailGallery, type WorksGalleryImage } from "@/components/inner/WorksDetailGallery";
import { JsonLd, projects, siteUrl } from "@/lib/inner-content";

const worksCoverOverrides: Record<string, string> = {
  edusia: "/images/edusia-works-cover.jpg",
  "amana-toyota-digital-marketing-case-study": "/images/amana-toyota-republic-day.webp",
  "humble-jo": "/images/humble-jo-tubs.jpg",
  "best-western-plus": "/images/best-western-plus-cover.jpg",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) {
    return { title: "Work not found | Creatox Designs", robots: { index: false, follow: false } };
  }
  const cover = worksCoverOverrides[project.slug] ?? project.image;
  const description = (project.description || "Explore Creatox Designs work.").slice(0, 155);
  return {
    title: `${project.title} — Works | Creatox Designs`,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: `/works/${project.slug}/` },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      title: `${project.title} — Works | Creatox Designs`,
      description,
      url: `${siteUrl}/works/${project.slug}/`,
      type: "website",
      images: [{ url: cover, alt: project.title }],
      siteName: "Creatox Designs",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Works | Creatox Designs`,
      description,
      images: [cover],
    },
  };
}

export default function WorksItemPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const cover = worksCoverOverrides[project.slug] ?? project.image;
  const rawGallery = Array.from(
    new Set([cover, ...(project.gallery || [])].filter((img) => img && !img.endsWith(".svg")))
  );

  const images: WorksGalleryImage[] = rawGallery.map((src) => ({
    src,
    ...readImageDimensions(src),
  }));

  return (
    <>
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Works", item: `${siteUrl}/projects/` },
            { "@type": "ListItem", position: 3, name: project.title, item: `${siteUrl}/works/${project.slug}/` },
          ],
        }}
      />
      <JsonLd
        value={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: `${siteUrl}/works/${project.slug}/`,
          image: cover.startsWith("http") ? cover : `${siteUrl}${cover}`,
          creator: { "@type": "Organization", name: "Creatox Designs", url: `${siteUrl}/` },
        }}
      />
      <WorksDetailGallery
        project={{
          slug: project.slug,
          title: project.title,
          description: project.description,
          tags: project.tags,
          images,
        }}
      />
    </>
  );
}
