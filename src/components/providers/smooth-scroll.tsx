"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Lenis smooth scrolling for the whole page. In-page #anchor clicks (#fleet, …)
 * are handled by Lenis's built-in `anchors` option — it uses its own running
 * instance and offsets the target by `scroll-padding-top: 116px` (set in
 * globals.css) so the section lands just below the sticky header.
 *
 * Under reduced motion, smoothing and Lenis anchor handling are both disabled,
 * so anchor clicks fall back to the browser's native (instant) jump — which
 * also respects `scroll-padding-top`.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        smoothWheel: !reduced,
        syncTouch: false,
        anchors: !reduced,
      }}
    >
      {children}
    </ReactLenis>
  );
}
