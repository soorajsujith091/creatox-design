import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { PageContentProvider } from "@/components/cms/PageContent";
import { PageTransition } from "@/components/PageTransition";
import { SmoothScroll } from "@/components/SmoothScroll";
import { siteUrl } from "@/lib/inner-content";

const dmSans = localFont({
  src: "./fonts/DMSans-Latin.woff2",
  weight: "400 700",
  variable: "--font-body",
  display: "swap",
});

const jetBrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Latin.woff2",
  weight: "400 700",
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const clashDisplay = localFont({
  src: [
    { path: "./fonts/ClashDisplay-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ClashDisplay-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ClashDisplay-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ClashDisplay-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "Creatox Designs",
  creator: "Creatox Designs",
  publisher: "Creatox Designs",
  category: "Digital marketing and creative services",
  icons: { icon: { url: "/images/creatox-emblem-red.png?v=2", type: "image/png" } },
  metadataBase: new URL(siteUrl),
  title: "Creatox Designs — Full-Service Digital Agency in Kannur, Kerala",
  description:
    "We blend creativity, strategy, and technology to craft brand identities, websites, and campaigns that look premium and perform with purpose. Based in Kannur, Kerala.",
  keywords: [
    "digital agency",
    "branding",
    "web design",
    "Kannur",
    "Kerala",
    "social media management",
    "Creatox",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Creatox Designs — Full-Service Digital Agency",
    description:
      "We blend creativity, strategy, and technology to craft brand identities, websites, and campaigns that look premium and perform with purpose.",
    url: `${siteUrl}/`,
    type: "website",
    locale: "en_IN",
    siteName: "Creatox Designs",
    images: [
      {
        url: "/images/creatox-immersive-brand-studio-hero.png",
        width: 1200,
        height: 630,
        alt: "Creatox Designs — Full-Service Digital Agency in Kannur, Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Creatox Designs — Full-Service Digital Agency",
    description:
      "We blend creativity, strategy, and technology to craft brand identities, websites, and campaigns that look premium and perform with purpose.",
    images: ["/images/creatox-immersive-brand-studio-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${jetBrainsMono.variable} ${clashDisplay.variable}`}
    >
      <body className="bg-black text-white font-body antialiased">
        <SmoothScroll />
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>

        <PageContentProvider><SiteChrome />

        <PageTransition>
          <main id="main-content">{children}</main>
        </PageTransition>

        <SiteChrome bottom />
        </PageContentProvider>

      </body>
    </html>
  );
}
