import Image from "next/image";

import { BookingButton } from "@/components/booking/booking-button";
import { Reveal } from "@/components/ui/reveal";

const CARD =
  "relative isolate flex h-full min-h-[230px] flex-col justify-center overflow-hidden rounded-[18px] p-[34px] text-white ring-1 ring-ink/10";

export function Promos() {
  return (
    <section id="rates" className="py-section">
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 gap-5 min-[860px]:grid-cols-2">
          {/* Reserve online */}
          <Reveal>
            <div
              className={`${CARD} bg-[linear-gradient(120deg,var(--blue-700),var(--blue))]`}
            >
              <Image
                src="/images/promo-booking.webp"
                alt=""
                fill
                sizes="(min-width:860px) 50vw, 100vw"
                className="-z-10 object-cover object-center"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,var(--blue-700)_0%,var(--blue-700)_60%,rgba(30,90,168,0.45)_100%)] min-[860px]:bg-[linear-gradient(105deg,var(--blue-700)_0%,var(--blue-700)_42%,rgba(30,90,168,0.45)_68%,rgba(30,90,168,0.05)_100%)]"
              />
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
            </div>
          </Reveal>

          {/* Big projects */}
          <Reveal delay={120}>
            <div
              className={`${CARD} bg-[linear-gradient(120deg,#0B1320,var(--ink-700))]`}
            >
              <Image
                src="/images/promo-project.webp"
                alt=""
                fill
                sizes="(min-width:860px) 50vw, 100vw"
                className="-z-10 object-cover object-center"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,#0B1320_0%,#0B1320_60%,rgba(20,31,49,0.5)_100%)] min-[860px]:bg-[linear-gradient(105deg,#0B1320_0%,#0B1320_42%,rgba(20,31,49,0.5)_68%,rgba(11,19,32,0.08)_100%)]"
              />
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
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
