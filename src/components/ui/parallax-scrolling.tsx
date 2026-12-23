"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Adapted from the supplied 21st.dev / Osmo parallax component.
 * Children retain the site's content; data attributes identify moving layers.
 */
export function ParallaxComponent({ children }: { children: ReactNode }) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = parallaxRef.current;
      if (!root) return;
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const hero = root.querySelector<HTMLElement>("[data-parallax-layers]");
      if (hero) {
        const timeline = gsap.timeline({ scrollTrigger: {
          trigger: hero, start: "top top", end: "bottom top", scrub: true,
          invalidateOnRefresh: true,
        } });
        [
          { layer: "1", yPercent: mobile ? 12 : 25 },
          { layer: "2", yPercent: mobile ? 5 : 12 },
          { layer: "3", yPercent: mobile ? 8 : 18 },
          { layer: "4", yPercent: mobile ? 3 : 7 },
        ].forEach(({ layer, yPercent }) => {
          const targets = hero.querySelectorAll(`[data-parallax-layer="${layer}"]`);
          if (targets.length === 0) return;
          timeline.to(targets, { yPercent, ease: "none" }, 0);
        });
      }
      root.querySelectorAll<HTMLElement>("[data-parallax-card]").forEach((card, index) => {
        gsap.fromTo(card, { y: mobile ? 12 : 30 + index * 10 }, {
          y: mobile ? -8 : -20, ease: "none", scrollTrigger: {
            trigger: card.parentElement, start: "top bottom", end: "bottom top", scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });

    }, parallaxRef);

    return () => { media.revert(); };
  }, []);

  return <div ref={parallaxRef} className="creatox-parallax">{children}</div>;
}
