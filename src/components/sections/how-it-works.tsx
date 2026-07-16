import { ArrowRight } from "lucide-react";
import { SectionHead } from "@/components/sections/section-head";
import { Reveal } from "@/components/ui/reveal";

const STEPS = [
  {
    n: "1",
    title: "Choose Equipment & Dates",
    desc: "Filter the fleet, select the machine you need, and set your pickup and return window.",
  },
  {
    n: "2",
    title: "Confirm Availability & Rate",
    desc: "We check the machine against your dates and send a confirmed quote within one business hour.",
  },
  {
    n: "3",
    title: "We Deliver To Your Site",
    desc: "Hauling, operator and support are arranged. The unit arrives ready to work on your schedule.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-[116px] bg-ink py-[72px] text-white">
      <div className="mx-auto max-w-site px-6">
        <SectionHead eyebrow="Booking" title="How It Works" dark>
          Three steps from browsing to boots-on-site. No paperwork upfront —
          reserve first, confirm details after.
        </SectionHead>

        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-[54px] hidden border-t-2 border-dashed border-ink-700 min-[860px]:block"
          />
          <div className="grid grid-cols-1 gap-5 min-[860px]:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 110}
              className="relative rounded-[12px] border border-ink-700 bg-ink-800 p-[26px]"
            >
              <div className="relative z-[1] font-display text-[44px] font-black leading-none text-red">
                {step.n}
              </div>
              <h3 className="mb-2 mt-2.5 text-lg font-extrabold text-white">
                {step.title}
              </h3>
              <p className="text-sm text-[#a7b2c2]">{step.desc}</p>
              {i < STEPS.length - 1 && (
                <span className="absolute -right-3.5 top-1/2 z-[2] hidden -translate-y-1/2 text-red min-[860px]:block">
                  <ArrowRight className="size-7" strokeWidth={2.5} aria-hidden="true" />
                </span>
              )}
            </Reveal>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
