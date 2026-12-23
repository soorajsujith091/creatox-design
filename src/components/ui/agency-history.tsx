"use client";

/* cms-page-fields */
import { PageText, PageImage } from "@/components/cms/PageContent";
import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { agencyHistory } from "@/data/inner-services";
import "./agency-history.css";

export default function AgencyHistory() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-width: 768px) and (min-height: 650px)", () => {
      const sticky = track.closest<HTMLElement>(".agency-history-sticky");
      if (!sticky) return;

      let distance = 0;
      let frame = 0;
      section.classList.add("agency-history-animated");

      const update = () => {
        frame = 0;
        // The pinned story above can change height after this timeline mounts.
        const offset = Math.max(0, -section.getBoundingClientRect().top);
        const progress = distance ? Math.min(1, offset / distance) : 0;
        section.style.setProperty("--history-x", `${-progress * distance}px`);
        section.style.setProperty("--history-progress", String(progress));
      };

      const scheduleUpdate = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };

      const measure = () => {
        distance = Math.max(0, track.scrollWidth - section.clientWidth);
        section.style.height = `${sticky.offsetHeight + distance}px`;
        scheduleUpdate();
      };

      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(track);
      observer.observe(sticky);
      window.addEventListener("scroll", scheduleUpdate, { passive: true });

      return () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener("scroll", scheduleUpdate);
        section.classList.remove("agency-history-animated");
        section.style.removeProperty("height");
        section.style.removeProperty("--history-x");
        section.style.removeProperty("--history-progress");
      };
    });
    return () => media.revert();
  }, []);

  return <section ref={sectionRef} className="agency-history" aria-labelledby="agency-history-heading">
    <div className="agency-history-sticky">
      <header className="agency-history-header"><span className="ip-eyebrow"><PageText field="bc7148ea8_1" section="agency history" label="Text">{"Our history"}</PageText></span><p><PageText field="bc7148ea8_2" section="agency history" label="Text">{"2019 — 2027 "}</PageText><span aria-hidden="true"><PageText field="bc7148ea8_4" section="agency history" label="Text">{"/"}</PageText></span> <PageText field="bc7148ea8_3" section="agency history" label="Text">{"Made to keep moving."}</PageText></p></header>
      <div className="agency-history-viewport" role="region" aria-label="Creatox history timeline" tabIndex={0}>
        <div ref={trackRef} className="agency-history-track">
          <div className="agency-history-intro">
            <h2 id="agency-history-heading"><PageText field="bc7148ea8_6" section="agency history" label="Heading">{"Small beginnings."}</PageText><br /><span><PageText field="bc7148ea8_7" section="agency history" label="Text">{"Shared ambition."}</PageText></span></h2>
          </div>
          <ol className="agency-history-milestones">
            <li className="agency-history-rail" aria-hidden="true" role="presentation"><div className="agency-history-progress" /></li>
            {agencyHistory.map((item, index) => <li key={item.year} className={`agency-history-item ${index % 2 ? "is-bottom" : "is-top"}${item.image ? " has-media" : ""}`}>
              <div className="agency-history-copy">
                {item.image && (
                  <div className={`agency-history-milestone-media${item.year === "2027" ? " is-full-image" : ""}`}>
                    <PageImage
                      field={item.year === "2027" ? "bc7148ea8_5" : `bc7148ea8_img_${item.year}`}
                      section="agency history"
                      src={item.image}
                      alt={item.imageAlt ?? `${item.title} (${item.year})`}
                      fill
                      sizes="(max-width: 767px) 85vw, 280px"
                    />
                  </div>
                )}
                <div className="agency-history-copy-text"><span className="agency-history-year"><PageText field="bc7148ea8_8" section="agency history" label="Text">{item.year}</PageText></span><h3><PageText field="bc7148ea8_9" section="agency history" label="Heading">{item.title}</PageText></h3><p><PageText field="bc7148ea8_10" section="agency history" label="Text">{item.description}</PageText></p></div>
              </div>
              <span className="agency-history-stem" aria-hidden="true" /><span className="agency-history-dot" aria-hidden="true" />
            </li>)}
          </ol>
        </div>
      </div>
    </div>
  </section>;
}
