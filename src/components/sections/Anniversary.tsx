"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/inner/interactions";
import "./anniversary.css";

export function Anniversary() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPaused(media.matches);
    updateMotion();
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    }, { threshold: .1 });
    observer.observe(root);
    const updateHeight = () => root.style.setProperty("--anniversary-height", `${root.offsetHeight}px`);
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(root);
    updateHeight();
    media.addEventListener("change", updateMotion);
    return () => { observer.disconnect(); resizeObserver.disconnect(); media.removeEventListener("change", updateMotion); };
  }, []);

  useEffect(() => {
    if (visible && !paused) void video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [visible, paused, loaded]);

  return (
    <section ref={section} className="creatox-anniversary" aria-labelledby="anniversary-title">
      <div className="anniversary-background" aria-hidden="true">
        {loaded && <video ref={video} src="/videos/Create_3D_motion_animation_c9364ba0%20(online-video-cutter.com).mp4" muted loop playsInline preload="metadata" />}
      </div>
      <div className="anniversary-layout">
        <Reveal className="anniversary-copy anniversary-copy-start">
          <h2 id="anniversary-title">7 years of<br />{" "}creativity &amp;<br />{" "}growth.</h2>
          <p>Evolving together.<br />Creating tomorrow.</p>
        </Reveal>

        <div className="anniversary-art" aria-hidden="true" />

        <Reveal className="anniversary-copy anniversary-copy-end" delay={0.2}>
          <p className="anniversary-statement">Human<br />{" "}creativity,<br />{" "}<span>amplified by AI.</span></p>
          <p>One journey.<br />Infinite possibilities.</p>
        </Reveal>
      </div>
    </section>
  );
}
