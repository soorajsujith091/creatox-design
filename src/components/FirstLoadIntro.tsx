"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import "./first-load-intro.css";

const SESSION_KEY = "creatox_first_load_intro_seen";
let playedInMemory = false;

export function FirstLoadIntro() {
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let seen = playedInMemory;
    try { seen ||= sessionStorage.getItem(SESSION_KEY) === "1"; } catch {}
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const homepageReload = window.location.pathname === "/" && navigation?.type === "reload";
    if (!seen || homepageReload) {
      setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      setVisible(true);
    }
  }, []);

  const finish = () => {
    video.current?.pause();
    playedInMemory = true;
    try { sessionStorage.setItem(SESSION_KEY, "1"); } catch {}
    setVisible(false);
  };

  useEffect(() => {
    if (!visible || !reducedMotion || !root.current) return;
    const element = root.current;
    gsap.fromTo(element, { autoAlpha: 0 }, { autoAlpha: 1, duration: .18, onComplete: () => {
      gsap.to(element, { autoAlpha: 0, duration: .28, delay: .25, onComplete: finish });
    } });
  }, [visible, reducedMotion]);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const player = video.current;
    if (!player) return;
    player.volume = .8;
    // Request audible autoplay immediately. If the browser blocks it, retry with
    // audio on the first page interaction without introducing a sound toggle.
    player.muted = false;
    let active = true;
    const retryPlayback = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest(".intro-skip")) return;
      player.muted = false;
      void player.play().catch(() => {});
    };
    void player.play().then(() => {
      if (active) window.addEventListener("pointerdown", retryPlayback, { once: true });
    }).catch(() => {
      if (!active) return;
      // Browsers commonly reject audible autoplay. Start the reel immediately
      // without audio so it never freezes on its first frame, then enable sound
      // from the first trusted page interaction.
      player.muted = true;
      void player.play().catch(finish);
      window.addEventListener("pointerdown", retryPlayback, { once: true });
    });
    return () => {
      active = false;
      window.removeEventListener("pointerdown", retryPlayback);
      player.pause();
    };
  }, [visible, reducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const skipOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") finish(); };
    window.addEventListener("keydown", skipOnEscape);
    return () => window.removeEventListener("keydown", skipOnEscape);
  }, [visible]);

  if (!visible) return null;
  return <div ref={root} className={`first-load-intro${reducedMotion ? " first-load-intro-reduced" : ""}`} data-first-load-intro>
    {!reducedMotion && <video
      ref={video}
      className="intro-showreel"
      src="/videos/creatox-showreel-15s.mp4"
      autoPlay
      muted
      playsInline
      preload="auto"
      onEnded={finish}
      onError={finish}
      aria-label="Creatox Designs launch showreel"
    />}
    <button type="button" className="intro-skip" onClick={finish}>Skip intro <ArrowRight size={16} aria-hidden="true" /></button>
    {reducedMotion && <img className="intro-reduced-logo" src="/images/Creatox%20Logo-%20new.png" alt="Creatox Designs" />}
  </div>;
}
