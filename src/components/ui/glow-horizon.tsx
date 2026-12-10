"use client";

import { motion, useReducedMotion } from "framer-motion";
import "./glow-horizon.css";

const ease = [0.16, 1, 0.3, 1] as const;

const arcs = [
  { color: "#ffdade", scale: 1.32, shadow: "0 -4px 24px #ff667baa", offset: 0, delay: .35 },
  { color: "#ff3657", scale: 1.2, blur: 28, offset: 30, delay: .18 },
  { color: "#a30824", scale: 1.24, blur: 22, offset: 36, delay: 0 },
  { color: "#070407", scale: 1.2, blur: 42, offset: 32, delay: 0 },
];

export function GlowHorizon() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="glow-horizon" aria-hidden="true">
      <div className="glow-horizon-grid" />
      <motion.div
        className="glow-horizon-arcs"
        initial={reducedMotion ? false : { y: "90%", scaleY: 1.5, opacity: 0, filter: "blur(15px)" }}
        animate={{ y: "50%", scaleY: 1, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: reducedMotion ? 0 : 2, ease }}
      >
        {arcs.map(({ color, scale, blur, shadow, offset, delay }) => (
          <motion.div
            key={color}
            className="glow-horizon-arc"
            style={{ scale, backgroundColor: color, boxShadow: shadow, filter: blur ? `blur(${blur}px)` : undefined }}
            initial={reducedMotion ? false : { y: `${offset}%` }}
            animate={{ y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 2, ease, delay: reducedMotion ? 0 : delay }}
          />
        ))}
      </motion.div>
    </div>
  );
}
