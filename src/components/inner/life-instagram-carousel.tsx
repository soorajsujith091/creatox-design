"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const profile = "https://www.instagram.com/lifeatcreatox/";

export function LifeInstagramCarousel({ photos }: { photos: { src: string; label: string }[] }) {
  const [viewport, carousel] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [previous, setPrevious] = useState(false);
  const [next, setNext] = useState(false);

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
        <div>
          <p className="life-eyebrow">Instagram</p>
          <h2 id="life-instagram-title">@lifeatcreatox</h2>
          <a className="life-link" href={profile} target="_blank" rel="noopener noreferrer">
            Open Instagram profile <ArrowUpRight size={17} aria-hidden="true" />
          </a>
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
              <figure>
                <div className="life-instagram-photo">
                  <Image src={src} alt="" fill sizes="(max-width: 600px) 80vw, (max-width: 900px) 45vw, 30vw" />
                </div>
                <figcaption>{label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
