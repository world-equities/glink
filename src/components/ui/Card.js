import React from "react";
import { cn } from "../../lib/cn";

/**
 * Shared Card primitive used by capability, industry, engagement,
 * leadership, case-study and job cards across the site.
 *
 * Props:
 *   as?        — element/component (default "div"; use Link/anchor for clickable)
 *   interactive? — if true, applies hover lift + border accent + focus ring
 *   className? — extra classes (merged via twMerge)
 *
 * All other props (href, onClick, role, …) are forwarded.
 */
const baseCls =
  "h-full bg-surface-raised border border-ink-300/40 rounded-xl p-6 sm:p-7 transition-all duration-300";
const interactiveCls =
  "hover:-translate-y-1 hover:shadow-lg hover:border-brand-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export default function Card({
  as: Component = "div",
  interactive = false,
  className,
  children,
  ...rest
}) {
  return (
    <Component
      {...rest}
      className={cn(baseCls, interactive && interactiveCls, className)}
    >
      {children}
    </Component>
  );
}
