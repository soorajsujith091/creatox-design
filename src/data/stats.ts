import studioData from "@/data/website/studio.json";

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

export const badges: string[] = [
  "Official Social Media Partner — Grand Malabar Expo 2025",
  "Proud BNI Member",
  "Kerala Startup Mission",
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
  hours: studioData.hours || "Monday–Saturday: 9:30 am – 6:00 pm IST",
  established: studioData.established,
  directorName: studioData.directorName,
  directorImage: studioData.directorImage,
};

export const footerServices = [
  { name: "Social Media Management", link: "/service/social-media-management/" },
  { name: "Ads & Campaigns", link: "/service/ads-and-campaigns/" },
  { name: "SEO", link: "/service/seo/" },
  { name: "Branding & Design", link: "/service/branding-and-design/" },
  { name: "Creative Web Design", link: "/service/creative-branding/" },
  { name: "Productions", link: "/service/productions/" },
  { name: "E-commerce Development", link: "/service/e-commerce-development/" },
  { name: "Web & Mobile Apps", link: "/service/web-and-mobile-apps/" },
  { name: "Custom Software Development", link: "/service/custom-software-development/" },
];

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
