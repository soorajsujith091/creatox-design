"use client";

/* cms-page-fields */
import { PageText } from "@/components/cms/PageContent";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


import { CmsImage } from "@/components/CmsImage";
import { LiftedServiceCard } from "@/components/ui/lifted-step-deck";
import { ArrowLeft, ArrowRight, Palette, MessageCircle, Monitor, Megaphone, Search, Users, Clapperboard, ShoppingBag, Code2, Smartphone, type LucideIcon } from "lucide-react";
import { services } from "@/data/services";
import { innerServices } from "@/data/inner-services";
import { SectionLabel } from "../SectionLabel";
import "./expertise-grid.css";


const firstViewOrder = ["branding-design", "social-media", "web-design", "ads-campaigns"];
const expertiseServices = [
  ...firstViewOrder.flatMap(id => services.filter(service => service.id === id)),
  ...services.filter(service => !firstViewOrder.includes(service.id)),
];

const cardDescriptions: Record<string, string> = {
  "social-media": "Content, campaigns and community management.",
  "ads-campaigns": "Paid campaigns on Facebook, Instagram and Google.",
  seo: "Technical SEO and content that help customers find you.",
  "influencer-marketing": "Creator partnerships and PR for your brand.",
  "branding-design": "Brand strategy, logos and visual identities.",
  "web-design": "Responsive websites built around your users.",
  productions: "Brand films, photography and video content.",
  ecommerce: "Online stores with a smooth checkout.",
  "custom-software": "Custom dashboards, portals and workflow tools.",
  "web-mobile-apps": "Practical apps for web and mobile.",
};

const serviceDetails: Record<string, { tags: string[] }> = {
  "branding-design": { tags: ["Brand strategy", "Visual identity", "Logo design", "Print design"] },
  "social-media": { tags: ["Content strategy", "Social campaigns", "Community management"] },
  "web-design": { tags: ["Responsive websites", "UI / UX", "Web development"] },
  "ads-campaigns": { tags: ["Google Ads", "Meta Ads", "Campaign strategy"] },
  "productions": { tags: ["Brand films", "Photography", "Video production"] },
  "ecommerce": { tags: ["Online stores", "Product pages", "Checkout experiences"] },
};

const serviceImages: Record<string, { src: string; alt: string; position?: string }> = {
  "ecommerce": { src: "/images/creatox,ecommerce.jpeg", alt: "Person wearing a VR headset surrounded by blue and orange light trails", position: "50% 40%" },
  "productions": { src: "/images/expertise/productions-floating-red.png", alt: "Woman floating above a studio floor against a crimson red backdrop", position: "50% 50%" },
  "branding-design": { src: "/images/download%20(12).jpeg", alt: "Woman in a cream outfit seated among blurred figures in red and grey", position: "50% 52%" },
  "web-design": { src: "/images/expertise/web-immersive.jpeg", alt: "Person exploring an immersive digital world through a VR headset", position: "50% 40%" },
  "social-media": { src: "/images/Creatoxx.jpeg", alt: "Close-up of galloping horses kicking up sand" },
  "ads-campaigns": { src: "/images/expertise/campaign-momentum.jpeg", alt: "Horse bursting through debris, suggesting momentum and breakthrough", position: "60% 47%" },
  seo: { src: "/images/Services/SEO.png", alt: "Search Engine Optimisation service visual", position: "50% 50%" },
  "web-mobile-apps": { src: "/images/Services/Website.png", alt: "Web and mobile application service visual", position: "50% 50%" },
  "custom-software": { src: "/images/custom-software-development.jpg", alt: "Laptop displaying code and glowing digital interface on wooden desk", position: "50% 50%" },
};

const trackCopies = [0, 1] as const;
const serviceIcons: Record<string, LucideIcon> = {
  "branding-design": Palette, "social-media": MessageCircle, "web-design": Monitor, "ads-campaigns": Megaphone,
  seo: Search, "influencer-marketing": Users, productions: Clapperboard, ecommerce: ShoppingBag,
  "custom-software": Code2, "web-mobile-apps": Smartphone,
};

export function ServicesAccordion() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loopWidthRef = useRef(0);
  const cardStepRef = useRef(360);
  const offsetRef = useRef(0);
  const targetDeltaRef = useRef(0);
  const speedFactorRef = useRef(1);
  const pausedRef = useRef(false);
  const inViewRef = useRef(true);
  const activeIndexRef = useRef(0);
  const touchLastXRef = useRef<number | null>(null);
  const mouseDrag = useRef<{ start: number; last: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const loopW = loopWidthRef.current;
    if (loopW > 0) {
      offsetRef.current = ((offsetRef.current % loopW) + loopW) % loopW;
    }
    track.style.transform = `translate3d(${-offsetRef.current.toFixed(2)}px, 0, 0)`;

    const step = cardStepRef.current || 360;
    const total = expertiseServices.length;
    const nextIdx = ((Math.floor((offsetRef.current + step * 0.45) / step) % total) + total) % total;
    if (nextIdx !== activeIndexRef.current) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  }, []);

  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!track || !frame) return;

    const measure = () => {
      if (section) {
        section.style.setProperty("--services-height", `${section.offsetHeight}px`);
      }
      const firstCard = track.children[0] as HTMLElement | undefined;
      const loopCard = track.children[expertiseServices.length] as HTMLElement | undefined;
      if (firstCard && loopCard) {
        const lw = loopCard.offsetLeft - firstCard.offsetLeft;
        if (lw > 0) {
          loopWidthRef.current = lw;
          cardStepRef.current = lw / expertiseServices.length;
        }
      }
      applyTransform();
    };

    const observer = new ResizeObserver(measure);
    if (section) observer.observe(section);
    observer.observe(track);
    observer.observe(frame);
    measure();
    return () => observer.disconnect();
  }, [applyTransform]);

  useEffect(() => {
    const section = containerRef.current;
    if (!section) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const shouldRun = inViewRef.current && !pausedRef.current && !document.hidden;
      const targetFactor = shouldRun ? 1 : 0;
      speedFactorRef.current += (targetFactor - speedFactorRef.current) * Math.min(1, dt * 8);

      // Continuous steady horizontal slide across the looped cards
      offsetRef.current += 90 * dt * speedFactorRef.current;

      if (Math.abs(targetDeltaRef.current) > 0.25) {
        const stepMove = targetDeltaRef.current * Math.min(1, dt * 12);
        offsetRef.current += stepMove;
        targetDeltaRef.current -= stepMove;
      } else {
        targetDeltaRef.current = 0;
      }

      applyTransform();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduced, applyTransform]);

  const move = useCallback(
    (direction: number) => {
      const step = cardStepRef.current || 360;
      if (reduced) {
        frameRef.current?.scrollBy({ left: direction * step, behavior: "instant" });
        return;
      }
      targetDeltaRef.current += direction * step;
    },
    [reduced, applyTransform],
  );

  return (
    <section ref={sectionRef} className="expertise-showcase" aria-labelledby="expertise-heading">
      <div ref={containerRef} className="expertise-showcase-scroll">
        <div className="expertise-showcase-sticky">
          <motion.header
            className="expertise-editorial-header site-gutter"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="expertise-header-title">
              <h2 id="expertise-heading"><SectionLabel text="OUR EXPERTISE" /></h2>
              <h3 className="expertise-header-headline">
                <PageText field="9e2bafc67_15" section="Services Accordion" label="Heading">Your next</PageText>{" "}
                <span><PageText field="9e2bafc67_17" section="Services Accordion" label="Text">big chapter</PageText></span><br />
                <PageText field="9e2bafc67_16" section="Services Accordion" label="Heading">starts here.</PageText>
              </h3>
            </div>
            <div className="expertise-header-copy">
              <p><PageText field="9e2bafc67_18" section="Services Accordion" label="Text">We bring the creative and technical skills to turn your ambitions into meaningful results.</PageText></p>
              <div className="expertise-header-navigation">
                <div className="expertise-showcase-controls" onMouseEnter={() => { pausedRef.current = true; }} onMouseLeave={() => { pausedRef.current = false; }}>
                  <button type="button" onClick={() => move(-1)} aria-label="Previous service" aria-controls="expertise-service-grid"><ArrowLeft size={19} aria-hidden="true" /></button>
                  <button type="button" onClick={() => move(1)} aria-label="Next service" aria-controls="expertise-service-grid"><ArrowRight size={19} aria-hidden="true" /></button>
                </div>
                <div className="expertise-intro-counter" aria-hidden="true">
                  <span className="current">{String(activeIndex + 1).padStart(2, "0")}</span>
                  <span className="divider"> / </span>
                  <span className="total">{String(expertiseServices.length).padStart(2, "0")}</span>
                </div>
              </div>
            </div>
          </motion.header>
          <div className="expertise-editorial-body">
            <div
              ref={frameRef}
              className="expertise-card-frame"
              onPointerDown={event => {
                suppressClick.current = false;
                if (reduced || event.pointerType !== "mouse" || event.button !== 0) return;
                mouseDrag.current = { start: event.clientX, last: event.clientX, moved: false };
              }}
              onPointerMove={event => {
                const drag = mouseDrag.current;
                if (!drag || event.pointerType !== "mouse" || !(event.buttons & 1)) return;
                if (!drag.moved && Math.abs(event.clientX - drag.start) < 6) return;
                if (!drag.moved) event.currentTarget.setPointerCapture(event.pointerId);
                drag.moved = true;
                suppressClick.current = true;
                offsetRef.current -= event.clientX - drag.last;
                drag.last = event.clientX;
                applyTransform();
              }}
              onPointerUp={() => { mouseDrag.current = null; }}
              onPointerCancel={() => { mouseDrag.current = null; suppressClick.current = false; }}
              onClickCapture={event => {
                if (!suppressClick.current) return;
                event.preventDefault();
                event.stopPropagation();
                suppressClick.current = false;
              }}
              onMouseEnter={() => {
                pausedRef.current = true;
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
              }}
              onFocusCapture={() => {
                pausedRef.current = true;
              }}
              onBlurCapture={event => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  pausedRef.current = false;
                }
              }}
              onTouchStart={event => {
                if (reduced) return;
                pausedRef.current = true;
                touchLastXRef.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchMove={event => {
                if (touchLastXRef.current === null || !event.touches[0]) return;
                const currentX = event.touches[0].clientX;
                const dx = currentX - touchLastXRef.current;
                touchLastXRef.current = currentX;
                offsetRef.current -= dx;
                applyTransform();
              }}
              onTouchEnd={() => {
                touchLastXRef.current = null;
                pausedRef.current = false;
              }}
              onTouchCancel={() => {
                touchLastXRef.current = null;
                pausedRef.current = false;
              }}
            >
              <div
                ref={trackRef}
                className="expertise-card-track"
                id="expertise-service-grid"
                tabIndex={0}
                role="region"
                aria-label="Explore services; use arrow keys or buttons to navigate"
                onKeyDown={event => {
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    move(-1);
                  } else if (event.key === "ArrowRight") {
                    event.preventDefault();
                    move(1);
                  }
                }}
              >
                {trackCopies.flatMap(copyIdx => {
                  const isClone = copyIdx === 1;
                  return expertiseServices.map((service, index) => {
                    const full = innerServices.find(item => service.link === `/service/${item.slug}/`);
                    const image = serviceImages[service.id] ?? {
                      src: full?.image || "/images/creatox-our-story.png",
                      alt: service.title,
                      position: "50% 50%",
                    };
                    const tags =
                      serviceDetails[service.id]?.tags ?? full?.offerings.slice(0, 2).map(item => item.title) ?? [];
                    const isActive = activeIndex === index;
                    return (
                      <LiftedServiceCard
                        field="9e2bafc67_19"
                        section="Services Accordion"
                        href={service.link}
                        key={`${copyIdx}-${service.id}`}
                        tabIndex={isClone ? -1 : undefined}
                        aria-hidden={isClone || undefined}
                        draggable={false}
                        className={`expertise-visual-card ${isActive ? "is-active-card" : ""}`}
                        number={String(index + 1).padStart(2, "0")}
                        icon={serviceIcons[service.id] ?? Palette}
                        onFocus={event => {
                          if (isClone || !event.currentTarget.matches(":focus-visible")) return;
                          offsetRef.current = index * (cardStepRef.current || 360);
                          applyTransform();
                        }}
                        image={<CmsImage
                          slot={`service_${service.id}`}
                          src={image.src}
                          alt={isClone ? "" : image.alt}
                          fill
                          style={{ objectPosition: image.position }}
                          sizes="(max-width: 600px) 78vw, 320px"
                        />}
                        details={
                            <PageText field="9e2bafc67_22" section="Services Accordion" label="Text">
                              {tags.slice(0, 2).join(" · ")}
                            </PageText>
                        }
                        title={
                              <PageText field="9e2bafc67_23" section="Services Accordion" label="Heading">
                                {service.title}
                              </PageText>
                        }
                        description={
                            <PageText field="9e2bafc67_24" section="Services Accordion" label="Text">
                              {cardDescriptions[service.id] ?? service.description}
                            </PageText>
                        }
                      />
                    );
                  });
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
