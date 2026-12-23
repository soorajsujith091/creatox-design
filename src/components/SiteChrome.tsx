"use client";
import { usePathname } from "next/navigation";
import { FirstLoadIntro } from "./FirstLoadIntro";
import { CustomCursor } from "./CustomCursor";
import { MobileStickyBar } from "./MobileStickyBar";
import { ScrollToTop } from "./ScrollToTop";
export function SiteChrome({ bottom = false }: { bottom?: boolean }) {
  const path = usePathname();
  if (path.startsWith("/admin")) return null;
  return bottom ? <><MobileStickyBar/><ScrollToTop/></> : <><FirstLoadIntro/><CustomCursor/><div className="noise-overlay" aria-hidden="true"/><div className="grid-overlay" aria-hidden="true"/></>;
}
