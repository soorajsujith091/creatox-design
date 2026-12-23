"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { usePathname } from "next/navigation";
import "./first-load-intro.css";

const SESSION_KEY = "creatox_intro_seen";
const HOME_VIDEO = "/videos/creatox-14sec-new-site.mp4";
const WORKS_VIDEO = "/videos/creatox-showreel-15s.mp4";
const playedInMemory = new Set<string>();

export function FirstLoadIntro() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const introType = pathname === "/" ? "home" : /^\/projects\/?$/.test(pathname) ? "works" : null;
  const videoSrc = introType === "works" ? WORKS_VIDEO : HOME_VIDEO;
  const sessionKey = `${SESSION_KEY}_${introType || "none"}`;

  useEffect(() => {
    if (!introType) {
      setVisible(false);
      return;
    }
    let seen = playedInMemory.has(introType);
    try { seen ||= sessionStorage.getItem(sessionKey) === "1"; } catch {}
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const replayHome = introType === "home" && navigation?.type === "reload";
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setVisible(!seen || replayHome);
  }, [introType, sessionKey]);

  const finish = () => {
    video.current?.pause();
    if (introType) {
      playedInMemory.add(introType);
      try { sessionStorage.setItem(sessionKey, "1"); } catch {}
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible || !reducedMotion || !root.current) return;
    const element = root.current;
    gsap.fromTo(element, { autoAlpha: 0 }, { autoAlpha: 1, duration: .18, onComplete: () => {
      gsap.to(element, { autoAlpha: 0, duration: .28, delay: .25, onComplete: finish });
    } });
  }, [visible, reducedMotion, introType]);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const player = video.current;
    if (!player) return;
    // Try audible playback first. Browsers commonly block that before a user
    // gesture, so fall back to muted autoplay to ensure the intro never hangs
    // on its poster/first frame. Unmute on the first ordinary user gesture.
    player.muted = false;
    player.volume = 0.8;
    let active = true;
    let started = false;
    let starting = false;
    const startPlayback = () => {
      if (!active || started || starting) return;
      starting = true;
      void player.play().then(() => {
        started = true;
        starting = false;
      }).catch(() => {
        starting = false;
        if (!active) return;
        player.muted = true;
        void player.play().then(() => {
          started = true;
        }).catch(() => {
          // The canplay event below retries if the media was not ready yet.
        });
      });
    };
    const unmuteOnGesture = () => {
      if (!active || !started) return;
      player.muted = false;
      player.volume = 0.8;
      void player.play().then(() => {
        window.removeEventListener("pointerdown", unmuteOnGesture);
        window.removeEventListener("keydown", unmuteOnGesture);
      }).catch(() => {
        player.muted = true;
      });
    };
    player.addEventListener("canplay", startPlayback);
    window.addEventListener("pointerdown", unmuteOnGesture);
    window.addEventListener("keydown", unmuteOnGesture);
    startPlayback();
    return () => {
      active = false;
      player.removeEventListener("canplay", startPlayback);
      window.removeEventListener("pointerdown", unmuteOnGesture);
      window.removeEventListener("keydown", unmuteOnGesture);
      player.pause();
    };
  }, [visible, reducedMotion, videoSrc]);

  useEffect(() => {
    if (!visible) return;
    const skipOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") finish(); };
    window.addEventListener("keydown", skipOnEscape);
    return () => window.removeEventListener("keydown", skipOnEscape);
  }, [visible]);

  if (!visible) return null;
  return <div ref={root} className={`first-load-intro${reducedMotion ? " first-load-intro-reduced" : ""}`} data-first-load-intro>
    {!reducedMotion && <video
      key={videoSrc}
      ref={video}
      className="intro-showreel"
      src={videoSrc}
      autoPlay
      muted={false}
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
