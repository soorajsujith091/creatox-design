"use client";

import { useEffect } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import "./siri-orb.css";

export type AIState = "idle" | "listening" | "thinking" | "streaming" | "done" | "error";

export interface SiriOrbProps {
  state?: AIState;
  amplitude?: number | MotionValue<number>;
  size?: number;
  className?: string;
  speed?: number;
}

/**
 * Hook to simulate realistic voice/audio amplitude for states like listening and streaming.
 * Updates a Framer Motion MotionValue outside of React renders for optimal 60fps performance.
 */
export function useSimulatedAmplitude(state: AIState = "idle", active = true): MotionValue<number> {
  const amp = useMotionValue(0);

  useEffect(() => {
    if (!active || (state !== "listening" && state !== "streaming")) {
      amp.set(0);
      return;
    }

    let frameId: number;
    let time = 0;

    const loop = () => {
      time += 0.05;
      // Synthesize realistic organic voice wave variations
      const raw =
        Math.sin(time * 3.2) * 0.4 +
        Math.sin(time * 7.1) * 0.25 +
        Math.cos(time * 1.8) * 0.35;
      const normalized = Math.max(0, Math.min(1, Math.abs(raw)));
      amp.set(normalized);
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [state, active, amp]);

  return amp;
}

export function SiriOrb({
  state = "idle",
  amplitude,
  size = 120,
  className = "",
  speed = 1,
}: SiriOrbProps) {
  const shouldReduceMotion = useReducedMotion();
  const simulatedAmp = useSimulatedAmplitude(state, !amplitude);
  const fallbackNumberAmp = useMotionValue(typeof amplitude === "number" ? amplitude : 0);

  useEffect(() => {
    if (typeof amplitude === "number") {
      fallbackNumberAmp.set(amplitude);
    }
  }, [amplitude, fallbackNumberAmp]);

  const effectiveAmp = (amplitude !== undefined
    ? typeof amplitude === "number"
      ? fallbackNumberAmp
      : amplitude
    : simulatedAmp) as MotionValue<number>;

  // Dynamic scale reacting to amplitude during listening/streaming
  const dynamicScale = useTransform(effectiveAmp, [0, 1], [1, 1.28]);

  // Motion variants for each AI state
  const stateVariants: Variants = {
    idle: {
      scale: 1,
      filter: "saturate(0.85) brightness(0.96)",
      transition: { duration: shouldReduceMotion ? 0 : 0.8, ease: "easeInOut" },
    },
    listening: {
      scale: 1.08,
      filter: "saturate(1.15) brightness(1.12)",
      transition: { duration: shouldReduceMotion ? 0 : 0.4, ease: "easeOut" },
    },
    thinking: {
      scale: 1.0, // Layout stays calm without size changes
      filter: "saturate(1.2) brightness(1.18)",
      transition: { duration: shouldReduceMotion ? 0 : 0.4, ease: "easeInOut" },
    },
    streaming: {
      scale: [1.0, 1.06, 1.0],
      filter: "saturate(1.1) brightness(1.08)",
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { repeat: Infinity, duration: 1.4, ease: "easeInOut" },
    },
    done: {
      scale: [1.0, 1.18, 1.0],
      filter: "saturate(1.3) brightness(1.3)",
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
    error: {
      scale: 0.96,
      filter: "saturate(0.25) brightness(0.7)",
      x: shouldReduceMotion ? 0 : [-6, 6, -4, 4, -2, 2, 0],
      transition: { duration: 0.2, ease: "easeInOut" },
    },
  };

  // Speed multiplier based on state (thinking is 2.2x faster)
  const rotationDuration =
    state === "thinking"
      ? 16 / (2.2 * speed)
      : state === "listening"
        ? 16 / (1.3 * speed)
        : 16 / speed;

  return (
    <motion.div
      className={`siri-orb-wrapper ${className}`}
      style={{ width: size, height: size }}
      animate={state}
      variants={stateVariants}
      aria-label={`AI Status: ${state}`}
      role="status"
    >
      {/* Outer ambient silver/icy bloom */}
      <motion.div
        className="siri-orb-ambient"
        animate={{
          opacity: state === "listening" || state === "thinking" ? 0.9 : 0.45,
          scale: state === "listening" ? 1.2 : 1.0,
        }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
      />

      {/* Main Silver Diamond sphere */}
      <motion.div
        className="siri-orb-sphere"
        style={{
          scale:
            state === "listening" && !shouldReduceMotion
              ? dynamicScale
              : 1,
        }}
      >
        {/* Layer 1: Base rotating platinum & charcoal conic gradient */}
        <div
          className="siri-orb-layer-1"
          style={{
            animationDuration: `${rotationDuration}s`,
            animationPlayState: shouldReduceMotion ? "paused" : "running",
          }}
        />

        {/* Layer 2: Brushed silver & icy highlights */}
        <div
          className="siri-orb-layer-2"
          style={{
            animationDuration: `${rotationDuration * 0.72}s`,
            animationPlayState: shouldReduceMotion ? "paused" : "running",
          }}
        />

        {/* Layer 3: Reverse counter-rotating crystal facet highlights */}
        <div
          className="siri-orb-layer-3"
          style={{
            animationDuration: `${rotationDuration * 0.85}s`,
            animationPlayState: shouldReduceMotion ? "paused" : "running",
          }}
        />

        {/* Layer 4: Deep slate core shadow */}
        <div className="siri-orb-layer-4" />

        {/* Layer 5: Specular glass dome reflection */}
        <div className="siri-orb-layer-5" />

        {/* Layer 6: Crisp diamond rim and outer optical edge */}
        <div className="siri-orb-layer-6" />
      </motion.div>
    </motion.div>
  );
}
