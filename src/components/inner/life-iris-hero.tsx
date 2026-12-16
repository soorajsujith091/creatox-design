"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CmsImage } from "@/components/CmsImage";
import { PageAnchor, PageText, usePageText } from "@/components/cms/PageContent";
import { InnerHeroNavigation } from "./hero-navigation";

export function LifeIrisHero({ title, description }: { title: string; description: string }) {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const headline = useRef<HTMLHeadingElement>(null);
  const photoHeadline = useRef<HTMLDivElement>(null);
  const summary = useRef<HTMLParagraphElement>(null);
  const editedTitle = usePageText("35bbb6e58_22", "shell", title);
  const words = editedTitle.trim().split(/\s+/);
  const split = Math.ceil(words.length / 2);
  const firstLine = words.slice(0, split).join(" ");
  const secondLine = words.slice(split).join(" ");

  useLayoutEffect(() => {
    const section = root.current;
    const stage = frame.current;
    const anchor = dot.current;
    const layer = photo.current;
    const heading = headline.current;
    const overlay = photoHeadline.current;
    const copy = summary.current;
    if (!section || !stage || !anchor || !layer || !heading || !overlay || !copy) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 480px)", () => {
      section.dataset.irisActive = "";
      const progress = { value: 0 };
      let origin = { x: 0, y: 0, radius: 0 };
      let end = { x: 0, y: 0, radius: 0 };

      function render() {
        const open = gsap.utils.clamp(0, 1, progress.value / 0.88);
        const drift = open * open * (3 - 2 * open);
        const x = gsap.utils.interpolate(origin.x, end.x, drift);
        const y = gsap.utils.interpolate(origin.y, end.y, drift);
        const radius = origin.radius * Math.pow(end.radius / Math.max(1, origin.radius), open);
        layer!.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
        layer!.style.opacity = String(gsap.utils.clamp(0, 1, open / .08));
        heading!.style.opacity = String(1 - gsap.utils.clamp(0, 1, (open - .25) / .55));
        overlay!.style.opacity = String(1 - gsap.utils.clamp(0, 1, (open - .17) / .5));
        copy!.style.opacity = String(gsap.utils.clamp(0, 1, (open - .72) / .28));
      }

      // Measure in the pinned frame so the opening starts at the dot after the title reflows.
      const measure = () => {
        const box = stage.getBoundingClientRect();
        const point = anchor.getBoundingClientRect();
        origin = { x: point.left - box.left + point.width / 2, y: point.top - box.top + point.height / 2, radius: point.width / 2 };
        end = { x: box.width / 2, y: box.height / 2, radius: Math.hypot(box.width / 2, box.height / 2) + 2 };
        render();
      };
      measure();
      gsap.to(progress, {
        value: 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: { trigger: section, start: "top top", end: () => `bottom ${stage.offsetHeight}px`, scrub: 0.55, onRefresh: measure },
      });

      const resize = new ResizeObserver(measure);
      resize.observe(stage);
      resize.observe(heading);
      return () => {
        resize.disconnect();
        delete section.dataset.irisActive;
        layer.style.removeProperty("clip-path");
        [layer, heading, overlay, copy].forEach(element => element.style.removeProperty("opacity"));
      };
    }, section);

    return () => media.revert();
  }, [editedTitle]);

  const firstMoment = firstLine.search(/\bmoments\b/i);
  const secondMoment = secondLine.search(/\bmoments\b/i);
  const line = (isOverlay = false) => {
    const renderLine = (text: string, momentIndex: number) => {
      if (momentIndex < 0) return text;
      const letterIndex = momentIndex + 1;
      return <>
        {text.slice(0, letterIndex)}
        <span ref={isOverlay ? undefined : dot} className="life-iris-dot">
          <span className="sr-only">{text[letterIndex]}</span>
        </span>
        {text.slice(letterIndex + 1)}
      </>;
    };
    return (
      <span className="life-iris-lines">
        <span>{renderLine(firstLine, secondMoment < 0 ? firstMoment : -1)}</span>
        {" "}
        <span>{renderLine(secondLine, secondMoment)}</span>
      </span>
    );
  };

  return (
    <section ref={root} className="life-iris" aria-labelledby="life-title">
      <div ref={frame} className="life-iris-stage">
        <InnerHeroNavigation overlay />
        <h1 ref={headline} id="life-title" className="life-iris-headline">{line()}</h1>
        <div ref={photo} className="life-iris-photo">
          <CmsImage slot="hero_team_careers" src="/images/team/life-at-creatox-iris-hero.jpg" alt="Life at Creatox team photo" width={1440} height={960} priority sizes="100vw" />
          <div ref={photoHeadline} className="life-iris-headline life-iris-photo-title" aria-hidden="true">{line(true)}</div>
        </div>
        <div className="life-iris-footer">
          <p ref={summary}><PageText field="35bbb6e58_23" section="shell" label="Text">{description}</PageText></p>
          <PageAnchor field="life_album_jump" section="Life at Creatox" href="#life-studio-album" className="life-link">
            Studio album <ArrowDown size={17} aria-hidden="true" />
          </PageAnchor>
        </div>
      </div>
    </section>
  );
}
