"use client";

/* cms-native-links */
import { PageAnchor } from "@/components/cms/PageContent";
/* cms-page-fields */
import { PageText } from "@/components/cms/PageContent";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, Play, X } from "lucide-react";
import { Header } from "@/components/ui/header-2";
import "./home-video-hero.css";

export function HomeVideoHero() {
  const hero = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [playBackground, setPlayBackground] = useState(false);
  const closeFilm = () => { film.current?.pause(); dialog.current?.close(); };
  useEffect(() => {
    const section = hero.current;
    if (!section) return;
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    let visible = false;
    const update = () => setPlayBackground(visible && media.matches && !connection?.saveData && !/2g|3g/.test(connection?.effectiveType ?? ""));
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: .15 });
    const start = () => observer.observe(section);
    let timer: number | undefined;
    const afterLoad = () => { timer = window.setTimeout(start, 1200); };
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    media.addEventListener("change", update);
    return () => {
      window.removeEventListener("load", afterLoad);
      window.clearTimeout(timer);
      media.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={hero} className="home-video-hero" aria-labelledby="home-hero-heading">
      <div className="home-video-stage">
        <div className="home-video-navigation"><Header /></div>
        <svg className="home-video-mask" width="0" height="0" aria-hidden="true"><defs><clipPath id="home-hero-frame" clipPathUnits="objectBoundingBox"><path d="M .025,0 H .975 Q 1,0 1,.05 V .29 C 1,.32 .96,.34 .96,.38 V .69 C .96,.73 1,.75 1,.79 V .86 Q 1,.91 .975,.91 H .85 C .83,.91 .825,1 .805,1 H .22 C .20,1 .195,.91 .175,.91 H .025 Q 0,.91 0,.86 V .05 Q 0,0 .025,0 Z" /></clipPath></defs></svg>
        <div className="home-video-media" aria-hidden="true">
          <Image src="/images/home-horse-poster.webp" alt="" fill priority sizes="100vw" />
          {playBackground && <video
            src="/videos/home-horse-loop.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            onPlaying={event => { event.currentTarget.dataset.playing = "true"; }}
            onError={event => { delete event.currentTarget.dataset.playing; }}
          />}
        </div>
        <div className="home-video-copy">
          <p className="home-video-eyebrow"><span /> <PageText field="6a1b99e41_1" section="Home Video Hero" label="Text">{"CREATOX DESIGNS · KANNUR, KERALA"}</PageText></p>
          <h1 id="home-hero-heading"><span><PageText field="6a1b99e41_2" section="Home Video Hero" label="Text">{"Your next"}</PageText></span><span><PageText field="6a1b99e41_3" section="Home Video Hero" label="Text">{"big "}</PageText><em><PageText field="6a1b99e41_4" section="Home Video Hero" label="Text">{"move."}</PageText></em></span></h1>
          <p className="home-video-description"><PageText field="6a1b99e41_5" section="Home Video Hero" label="Text">{"A digital marketing agency helping brands move forward. Social media, targeted campaigns and SEO — backed by creative design, websites and software. Built to grow."}</PageText></p>
          <button className="home-video-showreel" type="button" onClick={() => { dialog.current?.showModal(); void film.current?.play().catch(() => {}); }}><Play size={18} fill="currentColor" aria-hidden="true" /> <PageText field="6a1b99e41_6" section="Home Video Hero" label="Button text">{"Watch showreel"}</PageText></button>
        </div>
        <PageAnchor field="anchor_69d56c1af_1" section="HomeVideoHero" className="home-video-discover" href="#home-about"><PageText field="6a1b99e41_7" section="Home Video Hero" label="Text">{"Scroll to discover "}</PageText><ArrowDown size={16} aria-hidden="true" /></PageAnchor>
        <p className="home-video-signature"><PageText field="6a1b99e41_8" section="Home Video Hero" label="Text">{"CRAFTED WITH "}</PageText><strong><PageText field="6a1b99e41_10" section="Home Video Hero" label="Text">{"PASSION"}</PageText></strong><br /><PageText field="6a1b99e41_9" section="Home Video Hero" label="Text">{"DRIVEN BY "}</PageText><strong><PageText field="6a1b99e41_11" section="Home Video Hero" label="Text">{"CREATIVITY"}</PageText></strong></p>
      </div>
      <dialog ref={dialog} className="home-video-dialog" aria-label="Creatox agency showreel" data-lenis-prevent onCancel={closeFilm} onClose={() => film.current?.pause()} onClick={event => { if (event.target === event.currentTarget) closeFilm(); }}>
        <button type="button" className="home-video-close" aria-label="Close showreel" onClick={closeFilm}><X aria-hidden="true" /></button>
        <video ref={film} src="/videos/creatox-agency-film-web.mp4" controls playsInline preload="none" aria-label="Creatox Designs agency showreel" />
      </dialog>
    </section>
  );
}
