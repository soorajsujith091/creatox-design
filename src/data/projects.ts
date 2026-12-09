export interface Project {
  id: string;
  title: string;
  tags: string[];
  image: string;
  description: string;
  link: string;
  layout: "image-left" | "image-right" | "full-width";
}

export const projects: Project[] = [
  {
    id: "best-western-plus",
    title: "Best Western Plus",
    tags: ["Branding", "Website"],
    image:
      "/images/best-western-plus-cover.jpg",
    description:
      "Complete branding and web design for a premium hotel property.",
    link: "/portfolio/best-western-plus/",
    layout: "image-left",
  },
  {
    id: "desham-brings",
    title: "Desham Brings",
    tags: ["Branding", "Marketing", "Website"],
    image:
      "/images/desham-brings-cover.webp",
    description:
      "Brand identity, marketing strategy and full web presence build-out.",
    link: "/portfolio/desham-brings/",
    layout: "image-right",
  },
  {
    id: "humble-jo",
    title: "Humble Jo",
    tags: ["Branding", "Website"],
    image:
      "/images/humble-jo-cover.jpg",
    description: "Complete brand identity and web design for a lifestyle brand.",
    link: "/portfolio/humble-jo/",
    layout: "image-left",
  },
  {
    id: "amana-toyota",
    title: "Amana Toyota",
    tags: ["Digital", "Marketing"],
    image:
      "/images/amana-toyota-cover.jpg",
    description:
      "Strategic digital marketing campaigns for a leading Toyota dealership.",
    link: "/portfolio/amana-toyota-digital-marketing-case-study/",
    layout: "image-right",
  },
];
