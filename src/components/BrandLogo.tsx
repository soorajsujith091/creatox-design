/* cms-page-fields */
import { PageImage } from "@/components/cms/PageContent";

import { cn } from "@/lib/utils";

export function BrandLogo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return <span className={cn("inline-flex shrink-0 items-center px-1 py-1", className)}>
    <PageImage field="05207ccb6_1" section="Brand Logo" src="/images/Creatox Logo- new.png" alt="Creatox Designs" width={1471} height={514} sizes="(max-width: 767px) 168px, 195px" priority={priority} className="block h-auto w-full object-contain filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]" />
  </span>;
}
