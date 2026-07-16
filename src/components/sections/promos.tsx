import { BookingButton } from "@/components/booking/booking-button";
import { Reveal } from "@/components/ui/reveal";

const CARD =
  "relative flex h-full min-h-[190px] flex-col justify-center overflow-hidden rounded-[18px] p-[34px] text-white transition-transform duration-300 ease-spring hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export function Promos() {
  return (
    <section id="rates" className="scroll-mt-[116px] py-[72px]">
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 gap-5 min-[860px]:grid-cols-2">
          {/* Reserve online */}
          <Reveal>
            <div
              className={`${CARD} bg-[linear-gradient(120deg,var(--blue-700),var(--blue))]`}
            >
              <span className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-white/75">
                Reserve Online
              </span>
              <h3 className="my-2 max-w-[340px] text-2xl font-black uppercase leading-[1.05]">
                Book Equipment In Under 3 Minutes
              </h3>
              <p className="mb-[18px] max-w-[360px] text-sm text-white/85">
                Pick your machine, choose your rental dates, and get a confirmed
                quote from our team — no phone tag required.
              </p>
              <div>
                <BookingButton variant="red" size="brand">
                  Start a booking
                </BookingButton>
              </div>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-40 w-[220px] opacity-[0.16]"
                viewBox="0 0 220 160"
                fill="none"
                stroke="#fff"
                strokeWidth={6}
              >
                <rect x="30" y="60" width="120" height="60" rx="8" />
                <circle cx="60" cy="128" r="14" />
                <circle cx="130" cy="128" r="14" />
                <path d="M150 90 L190 90 L200 118 L150 118 Z" />
              </svg>
            </div>
          </Reveal>

          {/* Big projects */}
          <Reveal delay={120}>
            <div
              className={`${CARD} bg-[linear-gradient(120deg,#0B1320,var(--ink-700))]`}
            >
              <span className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-white/75">
                Big Projects
              </span>
              <h3 className="my-2 max-w-[340px] text-2xl font-black uppercase leading-[1.05]">
                Need A Full Project Package?
              </h3>
              <p className="mb-[18px] max-w-[360px] text-sm text-white/85">
                Multiple machines, long-term hire and dedicated operators — get a
                tailored quote for your entire build.
              </p>
              <div>
                <BookingButton variant="brandGhostDark" size="brand" mode="custom">
                  Request a project quote
                </BookingButton>
              </div>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-40 w-[220px] opacity-[0.16]"
                viewBox="0 0 220 160"
                fill="none"
                stroke="#fff"
                strokeWidth={6}
              >
                <path d="M20 130 L20 70 L70 70 L70 40 L120 40 L120 130" />
                <path d="M120 130 L120 60 L200 60 L200 130" />
                <line x1="10" y1="130" x2="210" y2="130" />
              </svg>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
