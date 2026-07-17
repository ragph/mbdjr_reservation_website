"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { BookingButton } from "@/components/booking/booking-button";
import { BrandLogo } from "@/components/layout/brand-logo";
import { PRIMARY_NAV } from "@/lib/site";

/** Burger-triggered slide-out primary nav, shown below the `nav` breakpoint. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-11 rounded-lg text-ink hover:bg-transparent hover:text-red nav:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] gap-0 p-0">
        <SheetHeader className="border-b border-line p-5">
          <SheetTitle asChild>
            <BrandLogo />
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col p-3" aria-label="Mobile primary">
          {PRIMARY_NAV.map((item) => (
            <SheetClose asChild key={item.href}>
              <a
                href={item.href}
                className="rounded-md px-3 py-3 font-display text-sm font-bold uppercase tracking-[0.04em] text-ink transition-colors hover:bg-mist hover:text-red"
              >
                {item.label}
              </a>
            </SheetClose>
          ))}
        </nav>
        <div className="mt-auto border-t border-line p-5">
          <BookingButton
            variant="red"
            size="brand"
            className="w-full justify-center"
            onClick={() => setOpen(false)}
          >
            Request Booking
          </BookingButton>
        </div>
      </SheetContent>
    </Sheet>
  );
}
