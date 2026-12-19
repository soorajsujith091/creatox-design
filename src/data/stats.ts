import studioData from "@/data/website/studio.json";
import { innerServices } from "@/data/inner-services";

export interface Stat {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  {
    value: "7",
    numericValue: 7,
    suffix: "",
    label: "Years of Digital Excellence",
  },
  {
    value: "2k+",
    numericValue: 2000,
    suffix: "+",
    label: "Successful Projects",
  },
  {
    value: "28+",
    numericValue: 28,
    suffix: "+",
    label: "Team Members",
  },
  {
    value: "6+",
    numericValue: 6,
    suffix: "+",
    label: "Industry Partners",
  },
];

export const badges = [
  { label: "Official Social Media Partner — Grand Malabar Expo 2025", logo: "/images/client-logo-grand-malabar-expo-2025.png", alt: "Grand Malabar Expo 2025", width: 930, height: 215 },
  { label: "Malabar Jalolsavam 2026", logo: "/images/Logo/malabar jalostavm.png", alt: "Malabar Jalolsavam 2026", width: 1080, height: 546, href: "/malabar-jalolsavam/" },
  { label: "Kerala Startup Mission", logo: "/images/Logo/Kerala Startup Mission.png", alt: "Kerala Startup Mission", width: 2362, height: 1782 },
  { label: "Proud BNI Member", logo: "/images/Logo/BNI Aspire.png", alt: "BNI Aspire Kannur", width: 1380, height: 344 },
];

export const socialLinks = [
  {
    name: "Instagram",
    url: studioData.socialLinks.instagram,
    icon: "Instagram",
  },
  {
    name: "Facebook",
    url: studioData.socialLinks.facebook,
    icon: "Facebook",
  },
  {
    name: "YouTube",
    url: studioData.socialLinks.youtube,
    icon: "Youtube",
  },
  {
    name: "LinkedIn",
    url: studioData.socialLinks.linkedin,
    icon: "Linkedin",
  },
  {
    name: "Pinterest",
    url: studioData.socialLinks.pinterest,
    icon: "PinIcon",
  },
  {
    name: "Behance",
    url: studioData.socialLinks.behance,
    icon: "Palette",
  },
];

export const companyInfo = {
  name: studioData.name,
  tagline: studioData.tagline,
  phone1: studioData.phone1,
  phone2: studioData.phone2,
  whatsapp: studioData.whatsapp || studioData.phone1,
  email: studioData.email,
  address: studioData.address,
  addressShort: studioData.addressShort,
  hours: studioData.hours || "Monday–Saturday: 9:30 AM–6:00 PM IST",
  established: studioData.established,
  directorName: studioData.directorName,
  directorImage: studioData.directorImage,
};

export const footerServices = innerServices.map(service => ({
  name: service.title,
  link: `/service/${service.slug}/`,
}));

export const footerCompany = [
  { name: "About Us", link: "/about-us/" },
  { name: "Case Studies", link: "/case-studies/" },
  { name: "Expo 2025", link: "/grand-malabar-expo/" },
  { name: "Works", link: "/projects/" },
  { name: "Life@Creatox", link: "/lifecreatox/" },
  { name: "Careers", link: "/career/" },
  { name: "Blog", link: "/blog/" },
  { name: "Contact", link: "/contact-us/" },
];
