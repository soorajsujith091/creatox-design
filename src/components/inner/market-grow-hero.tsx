import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OrbitCardsHeroScene } from "@/components/ui/orbit-cards-hero";
import { PageHero } from "./shell";
import "./market-grow-hero.css";

export function MarketGrowHero({ title, description, capabilitiesId }: {
  title: string;
  description: string;
  capabilitiesId: string;
}) {
  return (
    <PageHero
      serviceBreadcrumb
      hideEyebrow
      eyebrow={title}
      title={title}
      description={description}
      className="ip-hero-market-grow"
      backdrop={<div className="market-grow-hero-glow" />}
      action={
        <>
          <div className="market-grow-hero-actions">
            <a href={`#${capabilitiesId}`}>Explore capabilities <ArrowRight size={16} aria-hidden="true" /></a>
            <Link href="/contact-us/">Let’s talk</Link>
          </div>
          <OrbitCardsHeroScene />
        </>
      }
    />
  );
}
