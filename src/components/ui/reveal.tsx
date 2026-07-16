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

    // Fail safe: if IntersectionObserver is unavailable, just show the content
    // rather than leaving it stuck at opacity 0.
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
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
