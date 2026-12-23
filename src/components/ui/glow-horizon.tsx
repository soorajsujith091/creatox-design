"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const DURATION = 2;

export type GlowHorizonVariant = "top" | "bottom" | "left" | "right";

const VARIANTS: Record<GlowHorizonVariant, {
  axis: "x" | "y";
  scaleAxis: "scaleX" | "scaleY";
  enterPct: string;
  restPct: string;
}> = {
  top: { axis: "y", scaleAxis: "scaleY", enterPct: "-100%", restPct: "-50%" },
  bottom: { axis: "y", scaleAxis: "scaleY", enterPct: "100%", restPct: "50%" },
  left: { axis: "x", scaleAxis: "scaleX", enterPct: "100%", restPct: "50%" },
  right: { axis: "x", scaleAxis: "scaleX", enterPct: "-100%", restPct: "-50%" },
};

export interface GlowHorizonProps {
  className?: string;
  variant?: GlowHorizonVariant;
}

/** Branded red light horizon used as a decorative, non-interactive hero layer. */
export default function GlowHorizonFM({ className, variant = "top" }: GlowHorizonProps) {
  const reducedMotion = useReducedMotion();
  const { axis, scaleAxis, enterPct, restPct } = VARIANTS[variant];

  return (
    <motion.div
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full pointer-events-none ${className ?? ""}`}
      style={{ isolation: "isolate" }}
      initial={reducedMotion ? false : { [axis]: enterPct, [scaleAxis]: 1.5, opacity: 0, filter: "blur(15px)" }}
      animate={{ [axis]: restPct, [scaleAxis]: 1, opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: reducedMotion ? 0 : DURATION, ease: EASE }}
    >
      <Arc variant={variant} color="#fff" size="132%" boxShadow="0 -4px 23px #ffffff66" delay={1.2} reducedMotion={reducedMotion} />
      <Arc variant={variant} color="#ff242a" size="120%" initialOffset="10%" blur={31} delay={0.6} reducedMotion={reducedMotion} />
      <Arc variant={variant} color="#dc0208" size="124%" initialOffset="10%" blur={21} delay={0} reducedMotion={reducedMotion} />
      <Arc variant={variant} color="#080608" size="120%" initialOffset="10%" blur={51} delay={0} reducedMotion={reducedMotion} />
    </motion.div>
  );
}

// Keep the named export available for existing service hero integrations.
export { GlowHorizonFM as GlowHorizon };

function Arc({
  variant,
  color,
  size,
  initialOffset,
  blur,
  boxShadow,
  delay,
  reducedMotion,
}: {
  variant: GlowHorizonVariant;
  color: string;
  size: string;
  initialOffset?: string;
  blur?: number;
  boxShadow?: string;
  delay: number;
  reducedMotion: boolean | null;
}) {
  const scale = parseFloat(size) / 100;
  const { axis, enterPct } = VARIANTS[variant];
  const sign = enterPct.startsWith("-") ? -1 : 1;
  const startPct = initialOffset
    ? `${sign * Math.abs(parseFloat(initialOffset) - 50)}%`
    : undefined;

  return (
    <motion.div
      className="absolute inset-0 rounded-[100%]"
      style={{
        scale,
        background: color,
        ...(blur !== undefined && { filter: `blur(${blur}px)` }),
        ...(boxShadow && { boxShadow }),
      }}
      initial={!reducedMotion && startPct ? { [axis]: startPct } : false}
      animate={startPct ? { [axis]: 0 } : undefined}
      transition={{ duration: reducedMotion ? 0 : DURATION, ease: EASE, delay: reducedMotion ? 0 : delay }}
    />
  );
}
