"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PageLink, PageText } from "@/components/cms/PageContent";
import { LifeIrisHero } from "./life-iris-hero";
import { LifeInstagramCarousel } from "./life-instagram-carousel";
import { LifeEventGallery } from "./life-event-gallery";
import "./life-editorial.css";

const photoLabels: Record<string, string> = {
  "/images/life-at-creatox-celebration-white.webp": "A Creatox celebration",
  "/images/life-at-creatox-team-trees.jpg": "The team outdoors",
  "/images/life-at-creatox-resort-gathering.jpg": "The team gathering at a resort",
  "/images/life-at-creatox-rock-mountain.jpg": "The team on a mountain outing",
  "/images/life-at-creatox-moments.jpg": "Moments together at Creatox",
};

export function LifeEditorial({ title, description, images }: { title: string; description: string; images: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = root.current;
    if (!page) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      page.querySelectorAll<HTMLElement>("[data-life-reveal]").forEach(group => {
        gsap.fromTo(group.querySelectorAll("[data-life-copy]"), { opacity: 0, y: 28 }, {
          opacity: 1, y: 0, duration: 0.85, stagger: 0.11, ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        });
      });

    }, page);
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="life-editorial">
      <LifeIrisHero title={title} description={description} />
      <section id="life-studio-album" className="life-album" aria-labelledby="life-album-title">
        <header className="life-album-heading" data-life-reveal>
          <p className="life-eyebrow" data-life-copy>Studio album</p>
          <h2 id="life-album-title" data-life-copy>Life through our lens</h2>
        </header>
        <LifeEventGallery images={images} />
      </section>
      <LifeInstagramCarousel photos={[{ src: "/images/team/life-at-creatox-iris-hero.jpg", label: "Createonam 3.0 – Together for Onam" }, ...images.filter(src => src !== "/images/team/life-at-creatox-iris-hero.jpg").map(src => ({ src, label: photoLabels[src] ?? "Life at Creatox" }))]} />
      <section className="life-next" aria-labelledby="life-next-title" data-life-reveal>
        <div>
          <p className="life-eyebrow" data-life-copy><PageText field="35bbb6e58_25" section="shell" label="Text">Together, we grow</PageText></p>
          <h2 id="life-next-title" data-life-copy><PageText field="35bbb6e58_27" section="shell" label="Heading">Room for ideas. Space to be you.</PageText></h2>
        </div>
        <div>
          <p data-life-copy><PageText field="748fdfbe0_31" section="page content" label="Text">Our team brings together design, development and marketing. Life at Creatox is about learning, building great work and enjoying the journey together.</PageText></p>
          <PageLink field="life_careers" section="Life at Creatox" href="/career/" className="life-link" data-life-copy>
            Explore careers <ArrowUpRight size={17} aria-hidden="true" />
          </PageLink>
        </div>
      </section>
    </div>
  );
}


