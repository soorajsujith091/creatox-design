"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./mosaic-pullback-grid.css";

type Tile = { src: string; title: string };
const GAP = 8;
const CENTER = 7;
// The campaign posters are 4:5 (819 x 1024 and 480 x 600).
const POSTER_RATIO = 4 / 5;

export function MosaicPullbackGrid({ tiles, label, title, description, metrics }: {
  tiles: Tile[];
  label: ReactNode;
  title: ReactNode;
  description: ReactNode;
  metrics: ReactNode;
}) {
  const reduced = useReducedMotion();
  const stretch = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [sheet, setSheet] = useState({ columns: 5, lines: 3, width: 180, height: 225, start: 1.8 });
  const { scrollYProgress } = useScroll({ target: stretch, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: .5 });
  const scale = useTransform(progress, [0, .78], [sheet.start, 1]);
  const context = useTransform(progress, [.03, .18], [0, 1]);
  const foot = useTransform(progress, [.74, .88], [0, 1]);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const columns = width < 640 ? 3 : 5;
      const lines = width < 640 ? 5 : 3;
      
      const byHeight = (height * .78 - (lines - 1) * GAP) / lines;
      const maxCellWidth = (width - (columns - 1) * GAP) / columns;
      const cellWidth = Math.min(maxCellWidth, byHeight * POSTER_RATIO);

      const cellHeight = cellWidth / POSTER_RATIO;
      setSheet({ columns, lines, width: cellWidth, height: cellHeight, start: Math.max(1, height * .48 / cellHeight) });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="expo-pullback" aria-labelledby="expo-pullback-heading">
      <header className="expo-pullback-header">
        <motion.p initial={reduced ? false : { opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .8 }} className="expo-pullback-label">{label}</motion.p>
        <motion.h2 id="expo-pullback-heading" initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .9, delay: reduced ? 0 : .06 }}>{title}</motion.h2>
        <p>{description}</p>
        <a href="#expo-campaign-mosaic">Explore the campaign <ArrowUpRight size={16} aria-hidden="true" /></a>
      </header>
      <div ref={stretch} id="expo-campaign-mosaic" className="expo-pullback-run">
        <div ref={stage} className="expo-pullback-stage">
          <motion.div className="expo-pullback-sheet" style={{ gap: GAP, gridTemplateColumns: `repeat(${sheet.columns}, ${sheet.width}px)`, scale: reduced ? 1 : scale, transformOrigin: "50% 50%" }}>
            {tiles.map((tile, index) => (
              <motion.figure key={tile.src} className="expo-pullback-tile" style={{ opacity: index === CENTER || reduced ? 1 : context }}>
                <Image src={tile.src} alt={tile.title} width={819} height={1024} sizes={index === CENTER ? "(max-width: 640px) 100vw, 75vw" : "(max-width: 640px) 30vw, 20vw"} loading={index === CENTER ? "eager" : "lazy"} draggable={false} />
              </motion.figure>
            ))}
          </motion.div>
          <motion.p className="expo-pullback-foot" style={{ opacity: reduced ? 1 : foot }}>Grand Malabar Expo 2025 <span>·</span> {tiles.length} campaign visuals</motion.p>
        </div>
      </div>
      <div className="expo-pullback-metrics">{metrics}</div>
    </section>
  );
}






