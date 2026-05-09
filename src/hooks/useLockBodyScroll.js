"use client";

import { useEffect } from "react";

/**
 * Locks <body> scroll while `locked` is true. Restores the previous
 * inline overflow value on unmount or when unlocked, so it composes
 * safely with other components that may also touch body styles.
 */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked || typeof document === "undefined") return undefined;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
