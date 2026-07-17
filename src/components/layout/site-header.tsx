"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { PRIMARY_NAV, SCROLL_SPY_IDS } from "@/lib/site";
import { BrandLogo } from "@/components/layout/brand-logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { BookingButton } from "@/components/booking/booking-button";

/** Sticky masthead with scroll-spy active state (mirrors the prototype). */
export function SiteHeader() {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    const onScroll = () => {
      let current = "top";
      for (const id of SCROLL_SPY_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) current = id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white shadow-[0_1px_0_rgba(15,22,33,0.03)]">
      <div className="mx-auto flex h-[76px] max-w-site items-center gap-7 px-6">
        <a href="#top" aria-label="MBD-JR — home" className="shrink-0">
          <BrandLogo />
        </a>

        <nav
          className="ml-auto hidden gap-[26px] nav:flex"
          aria-label="Primary"
        >
          {PRIMARY_NAV.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1.5 font-display text-[13.5px] font-bold uppercase tracking-[0.04em] transition-colors",
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2.5px] after:origin-left after:scale-x-0 after:bg-red after:transition-transform after:duration-[250ms] after:ease-standard hover:after:scale-x-100",
                  active ? "text-red after:scale-x-100" : "text-ink hover:text-red",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Below `nav` the links are hidden, so this group needs the auto margin
            to stay right. At `nav` and up the nav owns it — two auto margins
            would split the free space and strand the nav mid-bar. */}
        <div className="ml-auto flex items-center gap-2.5 nav:ml-0">
          {/* Desktop only — below `nav` the slide-out menu carries the CTA. */}
          <BookingButton
            variant="red"
            size="brand"
            className="hidden nav:inline-flex"
          >
            Request Booking
          </BookingButton>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
