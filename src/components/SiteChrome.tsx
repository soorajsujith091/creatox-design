"use client";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { CustomCursor } from "./CustomCursor";
import { MobileStickyBar } from "./MobileStickyBar";
import { ScrollToTop } from "./ScrollToTop";
const Preloader = dynamic(() => import("./Preloader").then(module => module.Preloader), { ssr: false });
export function SiteChrome({ bottom = false }: { bottom?: boolean }) {
  const path = usePathname();
  if (path.startsWith("/admin")) return null;
  const skipPreloader = path === "/" || path.replace(/\/$/, "") === "/our-team";
  return bottom ? <><MobileStickyBar/><ScrollToTop/></> : <>{!skipPreloader && <Preloader/>}<CustomCursor/><div className="noise-overlay" aria-hidden="true"/><div className="grid-overlay" aria-hidden="true"/></>;
}
