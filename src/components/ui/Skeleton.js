import React from "react";
import { cn } from "../../lib/cn";

/**
 * Skeleton — generic shimmer placeholder.
 * Matches the dimensions of the lazy-loaded content you wrap it for.
 */
export default function Skeleton({ className, ...rest }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse bg-ink-300/30 rounded-md", className)}
      {...rest}
    />
  );
}
