"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { PageLink } from "@/components/cms/PageContent";
import { cn } from "@/lib/utils";

type LiftedServiceCardProps = Omit<ComponentProps<typeof PageLink>, "children" | "title"> & {
  number: string;
  icon: LucideIcon;
  image: ReactNode;
  title: ReactNode;
  details?: ReactNode;
  description: ReactNode;
};

export function LiftedServiceCard({ number, icon: Icon, image, title, details, description, className, onClick, ...props }: LiftedServiceCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <PageLink {...props} className={cn("expertise-visual-card", className)} data-open={open} onClick={event => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      if (window.matchMedia("(hover: none)").matches && !open) {
        event.preventDefault();
        setOpen(true);
      }
    }}>
      <span className="expertise-lift-lattice" aria-hidden="true" />
      <article className="expertise-lift-panel">
        <span className="expertise-lift-number" aria-hidden="true">{number}.</span>
        <div className="expertise-lift-image">{image}<span aria-hidden="true">{number}.</span></div>
        <div className="expertise-lift-copy">
          <span className="expertise-lift-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
          <h3>{title}</h3>
          <div className="expertise-lift-detail">
            {details && <p>{details}</p>}
            <span>{description}</span>
          </div>
          <span className="expertise-lift-action">Explore service <ArrowUpRight size={17} aria-hidden="true" /></span>
        </div>
      </article>
    </PageLink>
  );
}
