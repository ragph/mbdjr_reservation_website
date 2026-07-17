"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  /**
   * Fraction of the page's scroll the layer lags behind by: 0 is pinned to the
   * page (no effect), 1 would hold it still in the viewport. Keep it small —
   * the layer must stay inside the bleed its container gives it.
   */
  speed?: number;
}

/**
 * Scroll-driven parallax layer, driven by Lenis's *smoothed* scroll value
 * (`lenis.scroll` is `animatedScroll`). A native scroll listener would read the
 * raw position instead and visibly judder against the eased page.
 *
 * The layer translates down as the page scrolls up, so it travels at
 * `1 - speed` of the page's rate and reads as further away. Travel is capped at
 * `speed × container height` — reached about when the container leaves the
 * viewport — so a container only has to bleed by that fixed budget rather than
 * some unbounded offset.
 *
 * Positioning is the caller's job: pass the inset/z-index classes, and give the
 * container `overflow-hidden` to clip the bleed.
 *
 * No-ops under `prefers-reduced-motion` — parallax is a vestibular trigger.
 */
export function Parallax({ children, className, speed = 0.18 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const last = useRef(-1);
  const reduced = usePrefersReducedMotion();

  // Measure the travel budget off the scroll path; reading layout inside the
  // scroll callback would force a reflow every frame.
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const measure = () => {
      travel.current = host.clientHeight * speed;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    return () => observer.disconnect();
  }, [speed]);

  // Drop any residual offset if the user turns reduced motion on mid-session.
  useEffect(() => {
    const el = ref.current;
    if (reduced && el) {
      el.style.transform = "";
      last.current = -1;
    }
  }, [reduced]);

  useLenis(
    (lenis) => {
      const el = ref.current;
      if (!el || reduced) return;
      // Clamp the floor too: Lenis can report a negative scroll on overscroll.
      const y = Math.min(Math.max(lenis.scroll, 0) * speed, travel.current);
      if (y === last.current) return; // parked at the cap — skip the write
      last.current = y;
      el.style.transform = `translate3d(0,${y.toFixed(2)}px,0)`;
    },
    [reduced, speed],
  );

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
