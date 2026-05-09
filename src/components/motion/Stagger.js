"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Stagger — orchestrates child enter animations.
 * `inView` (default true): triggers when scrolled into view.
 * `inView={false}`: triggers on mount (above-the-fold).
 */
export default function Stagger({
  children,
  className,
  stagger = 0.08,
  inView = true,
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div data-animate className={className}>
        {children}
      </div>
    );
  }

  const variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger } },
  };

  if (inView) {
    return (
      <motion.div
        data-animate
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={variants}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      data-animate
      className={className}
      initial="hidden"
      animate="visible"
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
