import {
  BadgeCheck,
  Clock,
  SlidersHorizontal,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { SectionHead } from "@/components/sections/section-head";
import { Reveal } from "@/components/ui/reveal";
import { BookingButton } from "@/components/booking/booking-button";

const STEPS: {
  n: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  meta: string;
}[] = [
  {
    n: "01",
    icon: SlidersHorizontal,
    title: "Choose Equipment & Dates",
    desc: "Filter the fleet, select the machine you need, and set your pickup and return window.",
    meta: "About 3 minutes online",
  },
  {
    n: "02",
    icon: BadgeCheck,
    title: "Confirm Availability & Rate",
    desc: "We check the machine against your dates and send a confirmed quote within one business hour.",
    meta: "Quote within 1 business hour",
  },
  {
    n: "03",
    icon: Truck,
    title: "We Deliver To Your Site",
    desc: "Hauling, operator and support are arranged. The unit arrives ready to work on your schedule.",
    meta: "Delivered on your schedule",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-ink py-section text-white">
      <div className="mx-auto max-w-site px-6">
        <SectionHead eyebrow="Booking" title="How It Works" dark>
          Three steps from browsing to boots-on-site. No paperwork upfront —
          reserve first, confirm details after.
        </SectionHead>

        <div className="grid grid-cols-1 gap-5 min-[860px]:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 110}
              className="relative rounded-[14px] border border-ink-700 bg-ink-800 p-[26px] transition-colors duration-200 ease-standard hover:border-blue/70"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-5 font-display text-[56px] leading-none font-black text-white/[0.06] select-none"
              >
                {step.n}
              </span>

              <div className="flex size-[46px] items-center justify-center rounded-[12px] bg-white/5 ring-1 ring-white/10">
                <step.icon
                  className="size-[22px] text-red"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-red">
                Step {step.n}
              </div>
              <h3 className="mt-1.5 mb-2 text-lg font-extrabold text-white">
                {step.title}
              </h3>
              <p className="text-sm text-[#a7b2c2]">{step.desc}</p>

              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#c4cddb] ring-1 ring-white/10">
                <Clock className="size-3.5 text-[#7fa8dc]" aria-hidden="true" />
                {step.meta}
              </div>

            </Reveal>
          ))}
        </div>

        <Reveal delay={330} className="mt-10 text-center">
          <BookingButton variant="red" size="brand">
            Start a booking
          </BookingButton>
        </Reveal>
      </div>
    </section>
  );
}
