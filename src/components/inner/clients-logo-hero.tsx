import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ClientLogoCloud } from "@/components/ui/client-logo-cloud";
import { PageHero } from "./shell";
import "./clients-logo-hero.css";

export function ClientsLogoHero({ title, description }: { title: string; description: string }) {
  return (
    <PageHero
      eyebrow="Our clients"
      hideEyebrow
      title={title}
      description={description}
      className="ip-hero-clients-logos"
      backdrop={<div className="clients-logo-horizon" />}
      action={
        <>
          <div className="clients-logo-hero-actions">
            <a href="#client-brands">Meet our clients <ArrowDown size={16} aria-hidden="true" /></a>
            <Link href="/case-studies/">Explore case studies <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <ClientLogoCloud />
        </>
      }
    />
  );
}
