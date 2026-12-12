"use client";

/* cms-native-links */
import { PageAnchor } from "@/components/cms/PageContent";
/* cms-page-fields */
import { PageText } from "@/components/cms/PageContent";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MagicText } from "@/components/ui/magic-text";
import dynamic from "next/dynamic";
const BrandPerspectiveMarquee = dynamic(() => import("@/components/ui/brand-perspective-marquee").then(module => module.BrandPerspectiveMarquee), { ssr: false });
import "./agency-intro.css";

const homeBrandLogos = [
  { name: "Dubai Corporate Games", file: "client-logo-dcg-runner.png" },
  { name: "Fathima Hospital", file: "client-logo-fathima-hospital.png" },
  { name: "KVN Farm Rich", file: "client-logo-kvn-farm-rich.png" },
  { name: "Secura Green Smart", file: "client-logo-secura-green-smart.png" },
  { name: "Dubai Corporate Games", file: "client-logo-dubai-corporate-games-shutter.png" },
  { name: "Amana Toyota Kannur", file: "client-logo-amana-toyota.png" },
  { name: "Fizzy", file: "client-logo-fizzy.png" },
  { name: "Natural Look Collections", file: "client-logo-natural-look-collections.png" },
  { name: "Sheetal Refrigeration", file: "client-logo-sheetal-refrigeration.png" },
  { name: "Best Western Plus", file: "client-logo-best-western-plus.png" },
  { name: "Humble Jo Ice Cream", file: "client-logo-humble-jo.png" },
  { name: "Nile Food Products", file: "client-logo-nile-food-products.png" },
  { name: "SR Engineers & Consultants", file: "client-logo-sr-engineers.png" },
  { name: "Bodhys", file: "client-logo-bodhys.png" },
];

export function AgencyIntro() {
  const reduced = useReducedMotion();
  const about = useRef<HTMLElement>(null);
  const backgroundVideo = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = backgroundVideo.current;
    const section = about.current;
    if (!video || !section) return;
    let visible = false;
    const update = () => {
      if (reduced || !visible || document.hidden) video.pause();
      else {
        if (!video.hasAttribute("src")) video.src = "/videos/about-creatox-metallic.mp4";
        void video.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.intersectionRatio >= .5; update(); }, { threshold: .5 });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); video.pause(); };
  }, [reduced]);
  const { scrollYProgress } = useScroll({ target: about, offset: ["start start", "end end"] });
  // Begin revealing while the section enters the viewport, before it sticks.
  const { scrollYProgress: textScrollProgress } = useScroll({ target: about, offset: ["start 0.9", "end end"] });
  const revealProgress = useTransform(textScrollProgress, [0, .75], [0, 1]);
  const videoBlur = useTransform(scrollYProgress, [0, .15, .65], ["blur(6px)", "blur(3px)", "blur(0px)"]);
  return <section ref={about} className={`agency-about-scroll${reduced ? " agency-about-static" : ""}`} aria-labelledby="agency-intro-heading">
    <div className="agency-intro agency-intro-about" onPointerMove={event => {
      if (reduced || event.pointerType === "touch") return;
      const bounds = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--about-art-x", `${((event.clientX - bounds.left) / bounds.width - .5) * 24}deg`);
      event.currentTarget.style.setProperty("--about-art-y", `${-((event.clientY - bounds.top) / bounds.height - .5) * 18}deg`);
    }} onPointerLeave={event => {
      event.currentTarget.style.removeProperty("--about-art-x");
      event.currentTarget.style.removeProperty("--about-art-y");
    }}>
      <div className="agency-about-art" aria-hidden="true"><motion.video style={{ filter: reduced ? "none" : videoBlur }} ref={backgroundVideo} poster="/images/about-chrome-sphere.jpeg" loop muted playsInline preload="none" tabIndex={-1} /></div>
      <motion.div className="agency-intro-copy" initial={reduced ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
        <span className="agency-intro-label"><PageText field="a6a1a56bc_1" section="Agency Intro" label="Text">{"/ ABOUT CREATOX"}</PageText></span>
        <h2 id="agency-intro-heading"><MagicText progress={revealProgress} text="We believe creativity is a force for good. So we build meaningful brands through strategy, content and design, and help them grow with better digital experiences." highlightedPhrases={["meaningful brands", "strategy, content and design,", "digital experiences."]} /></h2>
        <div className="agency-about-principles">
          <article><h3><PageText field="a6a1a56bc_2" section="Agency Intro" label="Heading">{"Creativity with purpose"}</PageText></h3><p><PageText field="a6a1a56bc_3" section="Agency Intro" label="Text">{"We bring strategy, content and design together to create a positive impact and grow meaningful businesses."}</PageText></p></article>
          <article><h3><PageText field="a6a1a56bc_4" section="Agency Intro" label="Heading">{"One team, connected thinking"}</PageText></h3><p><PageText field="a6a1a56bc_5" section="Agency Intro" label="Text">{"Brand identities, websites and digital marketing, built around your business goals and made to work together."}</PageText></p></article>
          <article><h3><PageText field="a6a1a56bc_6" section="Agency Intro" label="Heading">{"Relationships that last"}</PageText></h3><p><PageText field="a6a1a56bc_7" section="Agency Intro" label="Text">{"Our clients are part of the Creatox family. We work as one team to help their brands grow, connect and stand out."}</PageText></p></article>
        </div>
        <PageAnchor field="anchor_5f82566bf_1" section="AgencyIntro" href="#about"><PageText field="a6a1a56bc_8" section="Agency Intro" label="Text">{"Meet Creatox "}</PageText><ArrowUpRight size={15} /></PageAnchor>
      </motion.div>
    </div>
  </section>;
}

export function BrandsWorkedWith({ items = homeBrandLogos }: { items?: { name: string; file: string }[] } = {}) {
  return <section className="agency-intro agency-intro-brands" aria-label="Brands we've worked with">
    <div className="agency-intro-partners" aria-label="Brands in our portfolio">
      <span className="agency-intro-label"><PageText field="a6a1a56bc_9" section="Agency Intro" label="Text">{"BRANDS WE’VE WORKED WITH"}</PageText></span>
      <BrandPerspectiveMarquee items={items} />
    </div>
  </section>;
}

