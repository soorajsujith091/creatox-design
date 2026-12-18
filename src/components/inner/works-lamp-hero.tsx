import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { WorksLamp } from "@/components/ui/works-lamp";
import { PageHero } from "./shell";
import "./works-lamp-hero.css";

export function WorksLampHero({ title, description }: { title: string; description: string }) {
  return (
    <PageHero
      eyebrow="Selected work"
      hideEyebrow
      title={title}
      description={description}
      className="ip-hero-works"
      backdrop={<WorksLamp />}
      action={
        <div className="works-hero-actions">
          <a href="#selected-work">Explore projects <ArrowDown size={16} aria-hidden="true" /></a>
          <Link href="/case-studies/">View case studies <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      }
    />
  );
}
