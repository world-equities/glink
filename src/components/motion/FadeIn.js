"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../../lib/cn";

const EASE = [0.22, 1, 0.36, 1];

/**
 * FadeIn
 * - `inView` (default true): scroll-triggered, plays once when 10%-from-bottom visible.
 * - `inView={false}`: one-shot mount animation (use for above-the-fold content
 *   so hero text is visible on hydration regardless of scroll).
 *
 * The element gets `data-animate` so a CSS safety net in globals.css
 * forces visibility when JS / framer-motion don't run.
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 0.6,
  y = 12,
  className,
  as = "div",
  inView = true,
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] || motion.div;

  if (reduced) {
    return (
      <MotionTag data-animate className={cn(className)}>
        {children}
      </MotionTag>
    );
  }

  if (inView) {
    return (
      <MotionTag
        data-animate
        className={className}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration, delay, ease: EASE }}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      data-animate
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}
