"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function WorksLamp() {
  const [inView, setInView] = useState(false);

  return (
    <motion.div
      className="works-lamp"
      data-in-view={inView || undefined}
      viewport={{ once: true, amount: .2 }}
      onViewportEnter={() => setInView(true)}
    >
      <div className="works-lamp-beam" />
      <div className="works-lamp-line" />
    </motion.div>
  );
}
