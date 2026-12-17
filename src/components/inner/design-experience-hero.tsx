import { ArrowRight } from "lucide-react";
import { AetherFlowBackground } from "@/components/ui/aether-flow-hero";
import { PageHero } from "./shell";
import "./design-experience-hero.css";

export function DesignExperienceHero({
  title,
  description,
  capabilitiesId,
}: {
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
      className="ip-hero-aether-flow"
      backdrop={<AetherFlowBackground />}
      action={
        <a className="aether-flow-cta" href={`#${capabilitiesId}`}>
          Explore capabilities <ArrowRight size={17} aria-hidden="true" />
        </a>
      }
    />
  );
}
