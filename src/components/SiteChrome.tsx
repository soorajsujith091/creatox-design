"use client";
import { usePathname } from "next/navigation";
import { Preloader } from "./Preloader";
import { CustomCursor } from "./CustomCursor";
import { MobileStickyBar } from "./MobileStickyBar";
import { ScrollToTop } from "./ScrollToTop";
export function SiteChrome({ bottom = false }: { bottom?: boolean }) {
  const path = usePathname();
  if (path.startsWith("/admin")) return null;
  const isTeamPage = path.replace(/\/$/, "") === "/our-team";
  return bottom ? <><MobileStickyBar/><ScrollToTop/></> : <>{!isTeamPage && <Preloader/>}<CustomCursor/><div className="noise-overlay" aria-hidden="true"/><div className="grid-overlay" aria-hidden="true"/></>;
}
