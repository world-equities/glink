import React from "react";
import { cn } from "../../lib/cn";
import Eyebrow from "./Eyebrow";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-serif text-3xl md:text-5xl tracking-tight leading-tight text-brand-700">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base md:text-[17px] leading-relaxed text-ink-700">
          {description}
        </p>
      )}
    </div>
  );
}
