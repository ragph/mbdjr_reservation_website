"use client";

import { useEffect, useRef } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/** Sticky header + utility bar height — anchor targets land just below it. */
const HEADER_OFFSET = 116;

/**
 * Lenis smooth scrolling for the whole page. In-page anchor links (#fleet, …)
 * are intercepted and eased to their target, offset for the sticky header.
 * Disabled entirely when the user prefers reduced motion.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link || event.defaultPrevented) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (!el) return;

      event.preventDefault();
      const lenis = lenisRef.current?.lenis;
      if (lenis && !reduced) {
        lenis.scrollTo(el as HTMLElement, { offset: -HEADER_OFFSET });
      } else {
        el.scrollIntoView();
      }
      history.pushState(null, "", hash);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reduced]);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        duration: 1.1,
        smoothWheel: !reduced,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
