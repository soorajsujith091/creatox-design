"use client";

import { useEffect } from "react";
import gsap from "gsap";
import Lenis from "@studio-freight/lenis";

/** One site-wide smooth-scroll controller, respecting the user's motion setting. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target || anchor.download || !anchor.hash || anchor.origin !== location.origin || anchor.pathname !== location.pathname) return;
      const target = document.getElementById(decodeURIComponent(anchor.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -24, onComplete: () => {
        const focusable = target.matches("a,button,input,textarea,select,[tabindex]");
        if (!focusable) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      } });
      history.pushState(null, "", anchor.hash);
    };
    const scrollToTop = (event: Event) => {
      event.preventDefault();
      lenis.scrollTo(0);
    };

    document.addEventListener("click", navigate);
    window.addEventListener("creatox:scroll-to-top", scrollToTop);
    return () => {
      document.removeEventListener("click", navigate);
      window.removeEventListener("creatox:scroll-to-top", scrollToTop);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
