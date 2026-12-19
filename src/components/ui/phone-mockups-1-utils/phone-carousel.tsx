"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import "./phone-carousel.css";

export type ImageItem = {
  src: string;
  alt: string;
  title?: string;
  href?: string;
};

export function PhoneCarousel({ images }: { images: ImageItem[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canScroll, setCanScroll] = useState({ previous: false, next: true });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => setCanScroll({
      previous: track.scrollLeft > 2,
      next: track.scrollLeft < track.scrollWidth - track.clientWidth - 2,
    });
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    const first = track.children[0] as HTMLElement | undefined;
    const second = track.children[1] as HTMLElement | undefined;
    const step = first && second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: direction * step, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <div className="phone-carousel" role="region" aria-label="Social media profile carousel">
      <ul ref={trackRef} className="phone-carousel-track" id="social-profile-track" tabIndex={0} onKeyDown={event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}>
        {images.map(item => (
          <li key={item.src} className="phone-carousel-item">
            <div className="phone-carousel-device">
              <div className="phone-carousel-screen">
                <Image src={item.src} alt={item.alt} width={720} height={1600} sizes="(max-width: 600px) 72vw, 280px" />
              </div>
            </div>
            {item.title && <h3>{item.title}</h3>}
            {item.href && <Link href={item.href} className="phone-carousel-project">View project <ArrowUpRight size={15} aria-hidden="true" /></Link>}
          </li>
        ))}
      </ul>
      <div className="phone-carousel-controls">
        <button type="button" onClick={() => move(-1)} disabled={!canScroll.previous} aria-label="Previous profile" aria-controls="social-profile-track"><ArrowLeft size={20} aria-hidden="true" /></button>
        <button type="button" onClick={() => move(1)} disabled={!canScroll.next} aria-label="Next profile" aria-controls="social-profile-track"><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
