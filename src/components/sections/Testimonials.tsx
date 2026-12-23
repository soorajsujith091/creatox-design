"use client";

/* cms-native-links */
import { PageAnchor } from "@/components/cms/PageContent";
/* cms-page-fields */
import { PageText } from "@/components/cms/PageContent";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play, Volume2, VolumeX, X } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import "./testimonials.css";

function getInstagramEmbedUrl(url: string): string | null {
  const match = url.match(/instagram\.com\/(?:reel|p)\/([A-Za-z0-9_-]+)/i);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed/` : null;
}

export function Testimonials() {
  const reduced = useReducedMotion();
  const reveal = { hidden: { opacity: 0, y: reduced ? 0 : 32 }, visible: { opacity: 1, y: 0 } };
  const revealTransition = { duration: reduced ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const previewsVisible = useInView(viewportRef);
  const trackRef = useRef<HTMLDivElement>(null);
  const [story, setStory] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previews = useRef<(HTMLVideoElement | null)[]>([]);
  const [audible, setAudible] = useState<number | null>(null);

  const toggleSound = (index: number) => {
    const next = audible === index ? null : index;
    previews.current.forEach((video, i) => {
      if (!video) return;
      video.muted = i !== next;
      if (i === next) void video.play().catch(() => {});
    });
    setAudible(next);
  };

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-width: 768px) and (min-height: 600px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const setHeight = () => {
        section.style.height = `${window.innerHeight + distance()}px`;
      };
      section.classList.add("client-stories-scroll");
      setHeight();

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefreshInit: setHeight,
        },
      });

      const bar = section.querySelector(".client-stories-progress-bar");
      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: true,
            },
          }
        );
      }

      return () => {
        section.classList.remove("client-stories-scroll");
        section.style.removeProperty("height");
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => media.revert();
  }, []);

  useEffect(() => {
    if (story !== null) dialog.current?.showModal();
    else dialog.current?.close();
  }, [story]);

  return (
    <section ref={sectionRef} className="client-stories" aria-labelledby="client-stories-title">
      <div className="client-stories-sticky">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: reduced ? 0 : 0.2 } } }}
        >
          <motion.span variants={reveal} transition={revealTransition} className="client-stories-eyebrow">
            / CLIENT STORIES
          </motion.span>
          <motion.h2 variants={reveal} transition={revealTransition} id="client-stories-title">
            Why do ambitious brands<br />
            love working with <span><PageText field="cbea6cc4e_1" section="Client Stories" label="Text">{"Creatox?"}</PageText></span>
          </motion.h2>
          <motion.p variants={reveal} transition={revealTransition}>
            Real feedback. Shared ambition. Lasting relationships.
          </motion.p>
        </motion.header>

        <div className="client-stories-carousel" role="region" aria-label="Client stories">
          <div className="client-stories-viewport" ref={viewportRef}>
            <div className="client-stories-track" ref={trackRef}>
              {testimonials.map((item, index) => {
                const embedUrl = getInstagramEmbedUrl(item.videoUrl);
                const storyTitle = item.title.match(/^(.*?)\s*\((.*?)\)\s*$/);
                return (
                  <article
                    key={item.id}
                    className="client-story-slide"
                    aria-label={`${index + 1} of ${testimonials.length}`}
                  >
                    <button
                      className="client-story-card"
                      onClick={() => {
                        setAudible(null);
                        previews.current.forEach(video => {
                          if (video) video.muted = true;
                        });
                        setStory(index);
                      }}
                      aria-label={`Watch ${item.title}`}
                    >
                      {embedUrl ? (
                        <iframe
                          src={previewsVisible ? embedUrl : undefined}
                          title={item.title}
                          className="client-story-preview client-story-embed"
                          loading="lazy"
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          allowFullScreen
                          tabIndex={-1}
                          aria-hidden="true"
                        />
                      ) : (
                        <video
                          ref={element => {
                            previews.current[index] = element;
                          }}
                          src={previewsVisible ? item.videoUrl : undefined}
                          autoPlay={previewsVisible}
                          muted={audible !== index}
                          loop
                          playsInline
                          preload="none"
                          aria-hidden="true"
                          tabIndex={-1}
                          className="client-story-preview"
                        />
                      )}
                      <span className="client-story-shade" aria-hidden="true" />
                      <span className="client-story-top">
                        <span className="client-story-category">
                          <PageText field="cbea6cc4e_2" section="Client Stories" label="Text">{"CLIENT STORY"}</PageText>
                        </span>
                      </span>
                      <span className="client-story-bottom">
                        <span className="client-story-quote">
                          <span className="client-story-quote-name">
                            {storyTitle?.[1] ?? item.title}
                          </span>
                          {storyTitle?.[2] && (
                            <span className="client-story-quote-company">({storyTitle[2]})</span>
                          )}
                        </span>
                        <span className="client-story-action">
                          <Play size={14} fill="currentColor" />{" "}
                          <PageText field="cbea6cc4e_4" section="Client Stories" label="Text">{"Watch story"}</PageText>
                        </span>
                      </span>
                    </button>
                    {!embedUrl && (
                      <button
                        type="button"
                        className="client-story-sound"
                        onClick={() => toggleSound(index)}
                        aria-label={`${audible === index ? "Mute" : "Unmute"} ${item.title}`}
                        aria-pressed={audible === index}
                      >
                        {audible === index ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          </div>

          <div className="client-stories-progress" aria-hidden="true">
            <div className="client-stories-progress-bar" />
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="client-story-dialog"
        onCancel={() => setStory(null)}
        onClose={() => {
          dialog.current?.querySelector("video")?.pause();
          setStory(null);
        }}
        onClick={e => {
          if (e.target === e.currentTarget) setStory(null);
        }}
        data-lenis-prevent
      >
        {story !== null &&
          (() => {
            const modalEmbedUrl = getInstagramEmbedUrl(testimonials[story].videoUrl);
            return (
              <>
                <button className="client-story-close" onClick={() => setStory(null)} aria-label="Close client story">
                  <X size={22} />
                </button>
                <span className="client-stories-eyebrow">
                  <PageText field="cbea6cc4e_6" section="Client Stories" label="Text">{"/ CLIENT STORY"}</PageText>
                </span>
                <h3>
                  <PageText field="cbea6cc4e_7" section="Client Stories" label="Heading">{testimonials[story].title}</PageText>
                </h3>
                {modalEmbedUrl ? (
                  <iframe
                    key={modalEmbedUrl}
                    src={modalEmbedUrl}
                    title={testimonials[story].title}
                    className="client-story-video client-story-dialog-embed"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={testimonials[story].videoUrl}
                    src={testimonials[story].videoUrl}
                    autoPlay
                    controls
                    playsInline
                    preload="metadata"
                    className="client-story-video"
                    aria-label={testimonials[story].title}
                  />
                )}
                <PageAnchor field="anchor_6875b4ef9_1" section="Client Stories" href="#contact" onClick={() => setStory(null)}>
                  <PageText field="cbea6cc4e_8" section="Client Stories" label="Text">{"Start your project "}</PageText>
                  <ArrowUpRight size={18} />
                </PageAnchor>
              </>
            );
          })()}
      </dialog>
    </section>
  );
}
