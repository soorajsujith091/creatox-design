import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { PageLink } from "@/components/cms/PageContent";
import { cn } from "@/lib/utils";

type DestinationCardProps = Omit<ComponentProps<typeof PageLink>, "children" | "title"> & {
  image: ReactNode;
  title: ReactNode;
  details?: ReactNode;
  description: ReactNode;
  themeColor: string;
};

export function DestinationCard({ image, title, details, description, themeColor, className, style, ...props }: DestinationCardProps) {
  return (
    <PageLink
      {...props}
      className={cn("expertise-visual-card group", className)}
      style={{ ...style, "--theme-color": themeColor } as CSSProperties}
    >
      <div className="expertise-card-image">{image}</div>
      <div className="expertise-card-caption">
        {details && <p>{details}</p>}
        <h3>{title}</h3>
        <span className="expertise-card-description">{description}</span>
        <span className="expertise-card-action">Explore service <ArrowRight size={17} aria-hidden="true" /></span>
      </div>
    </PageLink>
  );
}
