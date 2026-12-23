"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Film, Images, Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PageImage } from "@/components/cms/PageContent";
import { LifePhotoLightbox, type LifePhotoPreview } from "./life-photo-lightbox";
import { getLifeMedia, lifeEvents, type LifeEventId, type LifeMedia } from "@/data/life-events";

type EventFilter = "all" | LifeEventId;
type MediaFilter = "all" | LifeMedia["type"];

const types: { id: MediaFilter; label: string; Icon: typeof Camera }[] = [
  { id: "all", label: "All media", Icon: Images },
  { id: "photo", label: "Photos", Icon: Camera },
  { id: "video", label: "Videos", Icon: Film },
];

export function LifeEventGallery({ images }: { images: string[] }) {
  const [event, setEvent] = useState<EventFilter>("all");
  const [type, setType] = useState<MediaFilter>("all");
  const grid = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<LifePhotoPreview | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const media = getLifeMedia(images);
  const visible = media.filter(item => (event === "all" || item.event === event) && (type === "all" || item.type === type));
  const eventName = lifeEvents.find(item => item.id === event)?.name;
  const activeFilterCount = Number(event !== "all") + Number(type !== "all");
  useEffect(() => {
    if (!filtersOpen) return;
    const closeOnEscape = (keyEvent: KeyboardEvent) => {
      if (keyEvent.key === "Escape") setFiltersOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [filtersOpen]);
  useEffect(() => {
    const element = grid.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      element.querySelectorAll<HTMLElement>(".life-photo").forEach((photo, index) => {
        const frame = photo.querySelector<HTMLElement>(".life-photo-frame");
        const caption = photo.querySelector("figcaption");
        if (!frame) return;
        const closed = index % 2 === 0 ? "inset(74% 0% 0% 74%)" : "inset(74% 74% 0% 0%)";
        const reveal = gsap.fromTo(frame, { clipPath: closed }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power3.out", paused: true,
        });
        ScrollTrigger.create({
          trigger: frame, start: "top 85%", end: "bottom 15%",
          onEnter: () => reveal.play(), onEnterBack: () => reveal.play(),
        });
        ScrollTrigger.create({
          trigger: frame, start: "top bottom", end: "bottom top",
          onLeave: () => reveal.pause(0), onLeaveBack: () => reveal.pause(0),
        });
        if (caption) gsap.fromTo(caption, { opacity: 0, y: 28 }, {
          opacity: 1, y: 0, duration: 0.85, ease: "power3.out", clearProps: "opacity,transform",
          scrollTrigger: { trigger: photo, start: "top 88%", once: true },
        });
      });
    }, element);
    ScrollTrigger.refresh();
    return () => media.revert();
  }, [event, type, images]);

  return (
    <div className="life-event-gallery">
      <div className="life-event-toolbar">
        <button className="life-filter-toggle" type="button" aria-expanded={filtersOpen} aria-controls="life-filter-sidebar" onClick={() => setFiltersOpen(true)}>
          <Menu size={17} aria-hidden="true" /> Filters
          {activeFilterCount > 0 && <span className="life-filter-count">{activeFilterCount}</span>}
        </button>
        <p className="life-filter-summary">{eventName ?? "All events"} · {types.find(item => item.id === type)?.label}</p>
        <p role="status" aria-live="polite">{visible.length} {visible.length === 1 ? "memory" : "memories"}</p>
      </div>
      {filtersOpen && <div className="life-filter-layer">
        <button className="life-filter-backdrop" type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} />
        <aside className="life-filter-sidebar" id="life-filter-sidebar" role="dialog" aria-modal="true" aria-labelledby="life-filter-title">
          <div className="life-filter-sidebar-head">
            <div><span className="life-filter-kicker">STUDIO ALBUM</span><h3 id="life-filter-title">Filter memories</h3></div>
            <button className="life-filter-close" type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)}><X size={19} /></button>
          </div>
          <div className="life-filter-sidebar-group" role="group" aria-label="Filter by event">
            <h4>Events</h4>
            <button type="button" aria-pressed={event === "all"} onClick={() => setEvent("all")}>All events</button>
            {lifeEvents.map(item => <button type="button" key={item.id} aria-pressed={event === item.id} onClick={() => setEvent(item.id)}>{item.name}</button>)}
          </div>
          <div className="life-filter-sidebar-group" role="group" aria-label="Filter by media type">
            <h4>Media</h4>
            {types.map(({ id, label, Icon }) => <button key={id} type="button" aria-pressed={type === id} onClick={() => setType(id)}><Icon size={15} aria-hidden="true" />{label}</button>)}
          </div>
          <div className="life-filter-sidebar-actions">
            <button type="button" className="life-filter-reset" onClick={() => { setEvent("all"); setType("all"); }}>Clear filters</button>
            <button type="button" className="life-filter-done" onClick={() => setFiltersOpen(false)}>Show {visible.length} {visible.length === 1 ? "memory" : "memories"}</button>
          </div>
        </aside>
      </div>}
      {visible.length ? (
        <div ref={grid} className="life-photo-grid" key={`${event}-${type}`}>
          {visible.map(item => (
            <figure key={item.src} className="life-photo">
              <div className="life-photo-frame">
                {item.type === "photo" ? (
                  <button type="button" className="life-photo-open" aria-label={`View ${item.title}`} onClick={event => {
                    const img = event.currentTarget.querySelector("img");
                    const source = img?.currentSrc || item.src;
                    const url = new URL(source, window.location.href);
                    setPreview({ src: url.pathname === "/_next/image" ? url.searchParams.get("url") || source : source, title: item.title });
                  }}>
                  <PageImage field={`life_album_${item.src.split("/").pop()}`} section="Life at Creatox" src={item.src} alt={item.title} width={item.width} height={item.height} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw" />
                  </button>
                ) : (
                  <video controls playsInline preload="metadata" poster={item.poster} src={item.src} aria-label={item.title} onLoadedMetadata={event => {
                    const video = event.currentTarget;
                    if (video.videoWidth && video.videoHeight) {
                      video.style.aspectRatio = `${video.videoWidth} / ${video.videoHeight}`;
                      ScrollTrigger.refresh();
                    }
                  }} onPlay={event => {
                    const current = event.currentTarget;
                    current.closest(".life-photo-grid")?.querySelectorAll("video").forEach(video => { if (video !== current) video.pause(); });
                  }} />
                )}
              </div>
              <figcaption>{item.title} <span className="life-event-caption">{lifeEvents.find(entry => entry.id === item.event)?.name ? `${lifeEvents.find(entry => entry.id === item.event)?.name} · ` : ""}{item.type === "photo" ? "Photo" : "Video"}</span></figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="life-event-empty">
          <Images size={30} aria-hidden="true" />
          <h3>{eventName ?? "Gallery"}</h3>
          <p>{type === "all" ? "Photos and videos will appear here when available." : `No ${type === "photo" ? "photos" : "videos"} available for this event yet.`}</p>
          <button type="button" onClick={() => { setEvent("all"); setType("all"); }}>View all memories</button>
        </div>
      )}
      <LifePhotoLightbox photo={preview} onClose={() => setPreview(null)} />
    </div>
  );
}




