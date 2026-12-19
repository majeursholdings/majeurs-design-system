"use client";
import { useReducedMotion } from "framer-motion";

const INSTANT = { duration: 0 } as const;
const SPRING = { type: "spring", stiffness: 380, damping: 32 } as const;
const FADE = { duration: 0.18, ease: [0, 0, 0.2, 1] } as const;
const OUT = { duration: 0.22, ease: [0, 0, 0.2, 1] } as const;
const QUICK = { duration: 0.15, ease: [0, 0, 0.2, 1] } as const;

/** Shared transitions. Every one collapses to an instant change when the user prefers reduced motion. */
export function useMotion() {
  const reduce = !!useReducedMotion();
  return {
    reduce,
    spring: reduce ? INSTANT : SPRING,
    fade: reduce ? INSTANT : FADE,
    /** Ease-out tween for exits and scale/fade entrances (keeps exits under 300ms). */
    out: reduce ? INSTANT : OUT,
    quick: reduce ? INSTANT : QUICK,
  };
}
