/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  trailingSlash: true,
  experimental: {
    outputFileTracingExcludes: {
      // Galleries read dimensions at build time. Vercel serves public assets separately.
      "/works/*": ["./public/**/*"],
      "/blog/*": ["./public/**/*"],
      "/**": ["./public/**/*"],
      // The production CMS only allows reading the team JSON.
      "/api/cms/*": ["./public/**/*"],
    },
  },
  async redirects() {
    const aliases = {
      "the-art-of-storytelling": "the-art-of-storytelling-how-human-focused-videos-drive-conversions",
      "what-is-ppc": "what-is-ppc-learn-the-basics-of-pay-per-click-ppc-marketing",
      "blog-standard": "blog", "blog-grid": "blog", "portfolio-showcase": "projects",
      "portfolio-grid": "projects", "careers": "career",
    };
    return Object.entries(aliases).map(([from, to]) => ({ source: `/${from}/`, destination: `/${to}/`, permanent: true }));
  },
  // Keep production builds from overwriting a running development server.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "creatoxdesigns.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
