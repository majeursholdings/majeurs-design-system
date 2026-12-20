"use client";

import { useReducedMotion, type Transition } from "framer-motion";

/** Ease in, ease out used for panels and thumbs (kept under the name SPRING for existing imports). */
export const SPRING: Transition = { duration: 0.28, ease: "easeInOut" };
const INSTANT: Transition = { duration: 0 };

/** Shared motion settings. When the user asks for reduced motion every transition is instant and movement is dropped. */
export function useMotionPrefs() {
  const reduce = !!useReducedMotion();
  return {
    reduce,
    spring: reduce ? INSTANT : SPRING,
    fade: (reduce ? INSTANT : { duration: 0.18, ease: "easeInOut" }) as Transition,
    fast: (reduce ? INSTANT : { duration: 0.15, ease: "easeInOut" }) as Transition,
  };
}
