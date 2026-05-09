"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function HeroBackdrop() {
  const reduced = useReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Subtle grid */}
      <motion.div
        className="absolute inset-[-10%] bg-grid-soft"
        animate={reduced ? undefined : { x: [0, 20, 0], y: [0, -20, 0] }}
        transition={reduced ? undefined : { duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Drifting radial glows */}
      <motion.div
        className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-brand-600/20 blur-[120px]"
        animate={reduced ? undefined : { x: [0, 60, -20, 0], y: [0, 40, -30, 0] }}
        transition={reduced ? undefined : { duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-500/15 blur-[120px]"
        animate={reduced ? undefined : { x: [0, -40, 30, 0], y: [0, -50, 20, 0] }}
        transition={reduced ? undefined : { duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-900/0 via-transparent to-brand-900/40" />
    </div>
  );
}
