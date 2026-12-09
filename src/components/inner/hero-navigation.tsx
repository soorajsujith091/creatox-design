import { Header as SiteNavigation } from "@/components/ui/header-2";

export function InnerHeroNavigation({ overlay = false }: { overlay?: boolean }) {
  return <div className={overlay ? "inner-hero-navigation is-overlay" : "inner-hero-navigation"}><SiteNavigation /></div>;
}
