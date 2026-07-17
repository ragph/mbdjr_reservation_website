"use client";

import { useState } from "react";
import Image from "next/image";
import {
  BellRing,
  ShieldCheck,
  Truck,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatPHP } from "@/lib/rental";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import type { Equipment } from "@/types/booking";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useBooking } from "@/components/booking/booking-provider";

/** Standard terms shown for every unit — mirrors the site's service promises. */
const INCLUSIONS: { icon: LucideIcon; text: string }[] = [
  { icon: ShieldCheck, text: "Certified operator available on request" },
  { icon: Wrench, text: "Serviced with pre-dispatch inspection" },
  { icon: Truck, text: "Delivery & hauling arranged to your site" },
  { icon: BellRing, text: "24/7 breakdown response during hire" },
];

/** "Details" trigger + spec dialog; hands off to the booking flow. */
export function EquipmentDetailsDialog({ equipment }: { equipment: Equipment }) {
  const [open, setOpen] = useState(false);
  const limited = equipment.availability === "Limited";
  const { openBooking } = useBooking();
  useScrollLock(open);

  /**
   * Close first, open the booking dialog after the exit animation (200ms)
   * has finished. Closing one Radix dialog and mounting another in the same
   * commit leaves the closing one permanently stuck mid-exit (its
   * `animationend` never fires), which keeps the page scroll-locked forever.
   */
  function handleBook() {
    setOpen(false);
    window.setTimeout(() => openBooking(equipment.id, "booking"), 260);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="brandGhost" size="brandSm" className="flex-1 justify-center">
          Details
        </Button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[85vh] max-w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden rounded-[18px] p-0 sm:max-w-[560px]"
      >
        {/* Dark header — same language as the booking dialog */}
        <div className="flex items-center justify-between bg-ink px-[22px] py-[18px] text-white">
          <div className="flex flex-col">
            <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-red">
              {equipment.category}
            </span>
            <DialogTitle className="mt-0.5 font-display text-lg font-extrabold text-white">
              {equipment.name}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Specifications and rental terms for {equipment.name}.
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close details"
              className="size-[38px] rounded-[9px] border border-ink-700 text-white hover:bg-ink-800 hover:text-white"
            >
              <X className="size-5" />
            </Button>
          </DialogClose>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Photo */}
          <div className="relative aspect-[16/9] bg-[linear-gradient(180deg,#F7F9FC,#EDF1F6)]">
            <Image
              src={`/images/fleet/${equipment.id}.webp`}
              alt={equipment.name}
              fill
              sizes="560px"
              className="object-cover object-center"
            />
          </div>

          <div className="p-[22px]">
            {/* Maker / class / availability */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-muted-2">
                {equipment.maker} • {equipment.class}
              </span>
              <Badge
                variant="outline"
                className="gap-1.5 rounded-full border-line bg-white px-2.5 py-1 text-[10.5px] font-bold text-ink"
              >
                <span
                  className={cn(
                    "size-[7px] rounded-full",
                    limited ? "bg-warn" : "bg-ok",
                  )}
                  aria-hidden="true"
                />
                {equipment.availability}
              </Badge>
            </div>

            {/* Specs */}
            <h4 className="mt-4 mb-2 font-display text-[12px] font-extrabold uppercase tracking-[0.08em] text-ink">
              Key Specifications
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {equipment.specs.map((spec) => (
                <span
                  key={spec}
                  className="inline-flex items-center rounded-md bg-blue-050 px-2.5 py-1.5 text-[12px] font-bold text-blue"
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Inclusions */}
            <h4 className="mt-5 mb-2 font-display text-[12px] font-extrabold uppercase tracking-[0.08em] text-ink">
              Every Rental Includes
            </h4>
            <ul className="flex flex-col gap-2">
              {INCLUSIONS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-[13.5px] text-muted-ink">
                  <Icon className="size-4 shrink-0 text-blue" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[12px] text-muted-2">
              Daily rate is indicative — final quotes depend on rental period,
              operator, fuel and delivery distance.
            </p>
          </div>
        </div>

        {/* Footer: rate + booking handoff */}
        <div className="flex items-center justify-between gap-3 border-t border-line bg-mist px-[22px] py-4">
          <div>
            <span className="font-display text-[22px] font-black leading-none text-ink">
              {formatPHP(equipment.ratePerDay)}
            </span>{" "}
            <span className="text-[11px] font-semibold text-muted-ink">/ day</span>
          </div>
          <Button variant="red" size="brand" onClick={handleBook}>
            Book this machine
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
