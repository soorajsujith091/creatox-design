"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { FaInstagram as Instagram } from "react-icons/fa";
import { LifePhotoLightbox, type LifePhotoPreview } from "./life-photo-lightbox";

const profile = "https://www.instagram.com/lifeatcreatox/";

export function LifeInstagramCarousel({ photos }: { photos: { src: string; label: string }[] }) {
  const [viewport, carousel] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [previous, setPrevious] = useState(false);
  const [next, setNext] = useState(false);
  const [preview, setPreview] = useState<LifePhotoPreview | null>(null);

  useEffect(() => {
    if (!carousel) return;
    const update = () => {
      setPrevious(carousel.canScrollPrev());
      setNext(carousel.canScrollNext());
    };
    update();
    carousel.on("select", update).on("reInit", update);
    return () => { carousel.off("select", update).off("reInit", update); };
  }, [carousel]);

  const move = (direction: "previous" | "next") => {
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (direction === "previous") carousel?.scrollPrev(jump);
    else carousel?.scrollNext(jump);
  };

  if (!photos.length) return null;

  return (
    <section id="life-instagram" className="life-instagram" aria-labelledby="life-instagram-title" aria-roledescription="carousel">
      <header className="life-instagram-heading">
        <div className="life-instagram-profile">
          <div className="life-instagram-avatar" aria-hidden="true"><Instagram size={34} /></div>
          <div>
            <p className="life-instagram-label">Instagram</p>
            <h2 id="life-instagram-title">@lifeatcreatox</h2>
            <a className="life-instagram-profile-link" href={profile} target="_blank" rel="noopener noreferrer">
              Open Instagram profile <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="life-instagram-controls">
          <button type="button" aria-label="Previous studio photos" aria-controls="life-instagram-photos" disabled={!previous} onClick={() => move("previous")}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next studio photos" aria-controls="life-instagram-photos" disabled={!next} onClick={() => move("next")}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div ref={viewport} id="life-instagram-photos" className="life-instagram-viewport">
        <ul className="life-instagram-track" aria-label="Creatox studio highlights">
          {photos.map(({ src, label }) => (
            <li key={src} className="life-instagram-slide">
              <figure className="life-instagram-post">
                <div className="life-instagram-post-top"><span className="life-instagram-post-avatar" aria-hidden="true"><Instagram size={16} /></span><span>lifeatcreatox</span><a href={profile} target="_blank" rel="noopener noreferrer" aria-label="Visit lifeatcreatox on Instagram"><ArrowUpRight size={17} aria-hidden="true" /></a></div>
                <button type="button" className="life-instagram-photo life-photo-open" aria-label={`View ${label}`} onClick={() => setPreview({ src, title: label })}>
                  <Image src={src} alt="" fill sizes="(max-width: 600px) 80vw, (max-width: 900px) 45vw, 30vw" />
                </button>
                <figcaption><span className="life-instagram-post-caption">lifeatcreatox</span> {label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <LifePhotoLightbox photo={preview} onClose={() => setPreview(null)} />
    </section>
  );
}




