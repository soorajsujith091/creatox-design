"use client";

/* cms-page-fields */
import { PageText, PageLink, PageImage } from "@/components/cms/PageContent";
import { CmsImage } from "@/components/CmsImage";
import { useState } from "react";


import { ParallaxScrollFeature } from "../ui/parallax-scroll-feature-section";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "../SectionLabel";
import "./grand-malabar-expo.css";

const expoImage = "/images/expo-celebration-aaha-armaadam.webp";

export function GrandMalabarExpo() {
  const [imageFailed, setImageFailed] = useState(false);
  const image = imageFailed ? "/images/expo-creatox-21m-reach.jpg" : expoImage;
  const imageAlt = imageFailed ? "Illustrative event campaign concept" : "Grand Malabar Expo 2025 event";
  return <section className="malabar-feature expo-feature site-gutter" aria-labelledby="malabar-heading">
    <ParallaxScrollFeature media={<div className="malabar-main-image malabar-reveal">
        <video src="/videos/grand-malabar-expo.mp4" autoPlay muted loop playsInline controls className="w-full h-full object-cover" />
        <span className="malabar-image-caption"><PageText field="a95b3ed6f_2" section="Grand Malabar Expo" label="Text">{"GRAND MALABAR EXPO / 2025"}</PageText></span>
      </div>}>

      <div className="malabar-content">
        <div className="malabar-reveal">
          <SectionLabel text="GRAND MALABAR EXPO" />
          <h2 id="malabar-heading"><PageText field="a95b3ed6f_3" section="Grand Malabar Expo" label="Heading">{"Bringing people"}</PageText><br /><PageText field="a95b3ed6f_4" section="Grand Malabar Expo" label="Heading">{"and brands"}</PageText><br /><span><PageText field="a95b3ed6f_5" section="Grand Malabar Expo" label="Text">{"together."}</PageText></span></h2>
          <p className="malabar-description"><PageText field="a95b3ed6f_6" section="Grand Malabar Expo" label="Text">{"As the official social media partner for Grand Malabar Expo 2025, Creatox helped the event connect with audiences through creative content, digital campaigns and continuous visitor engagement."}</PageText></p>
        </div>
        <div className="malabar-highlights malabar-reveal">
          <dl className="malabar-stats"><div><dt><PageText field="a95b3ed6f_7" section="Grand Malabar Expo" label="Text">{"Happy visitors"}</PageText></dt><dd><PageText field="a95b3ed6f_8" section="Grand Malabar Expo" label="Text">{"1L+"}</PageText></dd></div><div><dt><PageText field="a95b3ed6f_9" section="Grand Malabar Expo" label="Text">{"Views"}</PageText></dt><dd><PageText field="a95b3ed6f_10" section="Grand Malabar Expo" label="Text">{"21M+"}</PageText></dd></div></dl>
          <div className="malabar-detail-image"><PageImage field="a95b3ed6f_11" section="Grand Malabar Expo" src="/images/Screenshot%202026-10-15%20105038.png" alt="" fill sizes="(max-width: 767px) 40vw, 20vw" /></div>
        </div>
        <PageLink field="a95b3ed6f_12" section="Grand Malabar Expo" href="/grand-malabar-expo/" className="malabar-link"><PageText field="a95b3ed6f_13" section="Grand Malabar Expo" label="Text">{"Explore the partnership "}</PageText><ArrowUpRight size={18} aria-hidden="true" /></PageLink>
      </div>
    </ParallaxScrollFeature>
  </section>;
}
