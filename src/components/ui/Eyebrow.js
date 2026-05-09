import React from "react";
import { cn } from "../../lib/cn";

/**
 * Eyebrow — small uppercase super-heading rendered above section H2s.
 * Single source of truth so spacing and color stay consistent site-wide.
 */
export default function Eyebrow({ children, className, as: Tag = "p" }) {
  return (
    <Tag
      className={cn(
        "text-xs uppercase tracking-[0.2em] font-medium text-brand-500 mb-3",
        className
      )}
    >
      {children}
    </Tag>
  );
}
