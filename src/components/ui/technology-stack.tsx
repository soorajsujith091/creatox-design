import {
  SiDocker, SiFastapi, SiFlutter, SiLaravel, SiMysql, SiNextdotjs,
  SiNodedotjs, SiOpenai, SiOpenapiinitiative, SiPhp, SiPostgresql, SiPython,
  SiReact, SiRedis, SiShopify, SiTailwindcss, SiTypescript, SiWoocommerce, SiWordpress,
} from "react-icons/si";
import "./technology-stack.css";

export const technologies = {
  react: { name: "React", Logo: SiReact },
  next: { name: "Next.js", Logo: SiNextdotjs },
  typescript: { name: "TypeScript", Logo: SiTypescript },
  tailwind: { name: "Tailwind CSS", Logo: SiTailwindcss },
  flutter: { name: "Flutter", Logo: SiFlutter },
  laravel: { name: "Laravel", Logo: SiLaravel },
  php: { name: "PHP", Logo: SiPhp },
  python: { name: "Python", Logo: SiPython },
  fastapi: { name: "FastAPI", Logo: SiFastapi },
  node: { name: "Node.js", Logo: SiNodedotjs },
  postgres: { name: "PostgreSQL", Logo: SiPostgresql },
  mysql: { name: "MySQL", Logo: SiMysql },
  redis: { name: "Redis", Logo: SiRedis },
  docker: { name: "Docker", Logo: SiDocker },
  wordpress: { name: "WordPress", Logo: SiWordpress },
  shopify: { name: "Shopify", Logo: SiShopify },
  woocommerce: { name: "WooCommerce", Logo: SiWoocommerce },
  openapi: { name: "OpenAPI", Logo: SiOpenapiinitiative },
  openai: { name: "OpenAI API", Logo: SiOpenai },
};

export function TechnologyStack() {
  return (
    <div className="technology-stack">
      <h3>Technology stack</h3>
      <p>Tools we can use depending on your project requirements.</p>
      <ul>
        {Object.values(technologies).map(({ name, Logo }) => (
          <li key={name}><Logo aria-hidden="true" /><span>{name}</span></li>
        ))}
      </ul>
    </div>
  );
}
