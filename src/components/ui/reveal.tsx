"use client";

import { useEffect, useRef, useState, type ElementType } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger offset in ms (e.g. index * 70). */
  delay?: number;
  /** Element to render as (default div). */
  as?: ElementType;
  /** Forwarded to the rendered element (e.g. an anchor target id). */
  id?: string;
  /**
   * Above-the-fold content that should animate in on page load instead of
   * waiting to be scrolled into view. Uses a pure-CSS entrance so it plays on
   * first paint and never sits blank waiting for hydration.
   */
  immediate?: boolean;
}

/**
 * Fades + lifts its content into view. By default it triggers once the element
 * scrolls near the viewport (via IntersectionObserver). Pass `immediate` for
 * above-the-fold content so it animates in on load with no JS dependency.
 *
 * Both variants are neutralised under `prefers-reduced-motion`, so the content
 * is shown immediately for those users.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  id,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // `immediate` reveals are handled entirely by CSS (.reveal-load).
    if (immediate) return;

    const el = ref.current;
    if (!el) return;

    // Failsafe: reveal after 1.2s no matter what, so a fast/programmatic
    // scroll that outruns the observer can never leave content stuck at
    // opacity 0. (setState in a timeout callback, not synchronously in the
    // effect body — required by react-hooks/set-state-in-effect.)
    const failsafe = window.setTimeout(() => setVisible(true), 1200);

    const show = () => {
      setVisible(true);
      window.clearTimeout(failsafe);
    };

    // No IntersectionObserver (rare/legacy): reveal on the next tick.
    // Scheduling via setTimeout (rather than a synchronous effect-body
    // setState) keeps this render-safe and lint-clean.
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(show, 0);
      return () => {
        window.clearTimeout(failsafe);
        window.clearTimeout(t);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Reveal when the element enters the viewport OR has already been
        // scrolled past (its top is above the viewport) — the latter is the
        // case a fast/programmatic scroll would otherwise skip, which is the
        // exact bug this task fixes. IntersectionObserver delivers an initial
        // async callback on observe(), so already-visible elements reveal too.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(el);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, [immediate]);

  if (immediate) {
    return (
      <Tag
        ref={ref}
        id={id}
        className={cn("reveal-load", className)}
        style={delay ? { animationDelay: `${delay}ms` } : undefined}
      >
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      id={id}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
