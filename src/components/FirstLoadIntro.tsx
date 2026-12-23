"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { usePathname } from "next/navigation";
import "./first-load-intro.css";

const SESSION_KEY = "creatox_intro_seen";
const HOME_VIDEO = "/videos/creatox-14sec-new-site.mp4";
const playedInMemory = new Set<string>();

export function FirstLoadIntro() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState<"launch" | "playing">("launch");
  const [reducedMotion, setReducedMotion] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const checkedInitialHomeVisit = useRef(false);
  const introType = pathname === "/" ? "home" : null;
  const videoSrc = HOME_VIDEO;
  const sessionKey = `${SESSION_KEY}_${introType || "none"}`;

  useEffect(() => {
    if (!introType) {
      setVisible(false);
      return;
    }
    if (checkedInitialHomeVisit.current) return;
    checkedInitialHomeVisit.current = true;
    let seen = playedInMemory.has(introType);
    try { seen ||= sessionStorage.getItem(sessionKey) === "1"; } catch {}
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setVisible(!seen);
    setStage("launch");
    if (!seen) {
      // Consume the one-time intro on the first visit, so refreshing from the
      // launch screen or during playback opens the site directly next time.
      playedInMemory.add(introType);
      try { sessionStorage.setItem(sessionKey, "1"); } catch {}
    }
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

  const launch = () => {
    if (reducedMotion) {
      finish();
      return;
    }
    setStage("playing");
    const player = video.current;
    if (!player) return;
    player.muted = false;
    player.volume = 0.8;
    void player.play().catch(() => {
      // Keep the launch screen available if the browser cannot start playback.
      setStage("launch");
    });
  };

  useEffect(() => {
    if (!visible || stage !== "playing") return;
    const player = video.current;
    if (!player) return;
    player.muted = false;
    player.volume = 0.8;
    void player.play().catch(() => setStage("launch"));
    return () => player.pause();
  }, [visible, stage, videoSrc]);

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
      muted={false}
      playsInline
      preload={stage === "playing" ? "auto" : "metadata"}
      controls={false}
      hidden={stage !== "playing"}
      onEnded={finish}
      onError={finish}
      aria-label="Creatox Designs launch showreel"
    />}
    {stage === "launch" && !reducedMotion && <div className="intro-launch-panel">
      <img className="intro-launch-logo" src="/images/Creatox%20Logo-%20new.png" alt="Creatox Designs" />
      <p>Creative thinking. Real impact.</p>
      <button type="button" className="intro-launch-button" onClick={launch}>
        Launch Creatox <ArrowRight size={17} aria-hidden="true" />
      </button>
    </div>}
    {stage === "playing" && <button type="button" className="intro-skip" onClick={finish}>Skip intro <ArrowRight size={16} aria-hidden="true" /></button>}
    {reducedMotion && <img className="intro-reduced-logo" src="/images/Creatox%20Logo-%20new.png" alt="Creatox Designs" />}
  </div>;
}
