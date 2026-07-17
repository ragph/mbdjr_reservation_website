"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

/**
 * The form drags zod + react-hook-form (~hundreds of KB) into the page, and it
 * sits at the very bottom — most visitors never reach it. It is loaded when it
 * comes near the viewport instead of on page load.
 *
 * The section's heading, phone, email and address stay server-rendered in
 * contact.tsx; only the fields are deferred.
 */
const ContactForm = dynamic(
  () => import("@/components/sections/contact-form").then((m) => m.ContactForm),
  { ssr: false, loading: () => <ContactFormSkeleton /> },
);

/**
 * Mirrors ContactForm's grid structure — same columns, gaps, and control
 * heights — so the swap doesn't shift the page. Verify against the real form
 * rather than trusting these numbers: the submit button is `h-auto` (its height
 * comes from padding), so it can't be derived from the class list alone.
 */
function ContactFormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-1 gap-3.5 min-[520px]:grid-cols-2"
    >
      {/* name, company, email, phone */}
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="grid content-start gap-2">
          <div className="h-3.5 w-24 rounded bg-mist" />
          <div className="h-11 rounded-md border border-line bg-mist" />
        </div>
      ))}
      {/* message */}
      <div className="grid content-start gap-2 min-[520px]:col-span-2">
        <div className="h-3.5 w-20 rounded bg-mist" />
        <div className="min-h-[120px] rounded-md border border-line bg-mist" />
      </div>
      {/* footer note + submit */}
      <div className="flex flex-col gap-3 min-[520px]:col-span-2 min-[520px]:flex-row min-[520px]:items-center min-[520px]:justify-between">
        <div className="h-3.5 w-64 max-w-full rounded bg-mist" />
        <div className="h-[45px] w-full rounded-lg bg-mist min-[520px]:w-[150px]" />
      </div>
    </div>
  );
}

export function ContactFormLazy() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No IntersectionObserver (rare/legacy): just load it. Scheduled via
    // setTimeout rather than a synchronous setState in the effect body, which
    // react-hooks/set-state-in-effect forbids (same pattern as Reveal).
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(t);
    }

    // Generous rootMargin: start fetching before the form is on screen, so the
    // skeleton is usually already replaced by the time it is looked at.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{inView ? <ContactForm /> : <ContactFormSkeleton />}</div>;
}
