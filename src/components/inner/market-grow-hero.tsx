import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketingOrbits } from "@/components/ui/marketing-orbits";
import { PageHero } from "./shell";
import "./market-grow-hero.css";

export function MarketGrowHero({ title, description, capabilitiesId }: {
  title: string;
  description: string;
  capabilitiesId: string;
}) {
  return (
    <PageHero
      eyebrow={title}
      title={title}
      description={description}
      className="ip-hero-market-grow"
      backdrop={<MarketingOrbits />}
      action={
        <div className="market-grow-hero-actions">
          <a href={`#${capabilitiesId}`}>Explore capabilities <ArrowRight size={16} aria-hidden="true" /></a>
          <Link href="/contact-us/">Let’s talk</Link>
        </div>
      }
    />
  );
}
