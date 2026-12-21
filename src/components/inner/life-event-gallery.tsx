"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, Film, Images } from "lucide-react";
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
  const media = getLifeMedia(images);
  const visible = media.filter(item => (event === "all" || item.event === event) && (type === "all" || item.type === type));
  const eventName = lifeEvents.find(item => item.id === event)?.name;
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
      <div className="life-event-filters" role="group" aria-label="Filter by event">
        <button type="button" aria-pressed={event === "all"} onClick={() => setEvent("all")}>All events</button>
        {lifeEvents.map(item => (
          <button type="button" key={item.id} aria-pressed={event === item.id} onClick={() => setEvent(item.id)}>{item.name}</button>
        ))}
      </div>
      <div className="life-event-toolbar">
        <div className="life-media-filters" role="group" aria-label="Filter by media type">
          {types.map(({ id, label, Icon }) => (
            <button key={id} type="button" aria-pressed={type === id} onClick={() => setType(id)}>
              <Icon size={15} aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite">{visible.length} {visible.length === 1 ? "memory" : "memories"}</p>
      </div>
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




