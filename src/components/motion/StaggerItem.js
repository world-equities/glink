"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export default function StaggerItem({ children, className, y = 12 }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <div data-animate className={className}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      data-animate
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}
