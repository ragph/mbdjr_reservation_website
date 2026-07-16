import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const STATS = [
  { n: "20+", l: "Years on site" },
  { n: "60+", l: "Units in fleet" },
  { n: "24/7", l: "Breakdown support" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Full-bleed machine photo */}
      <Image
        src="/images/hero-excavator.png"
        alt="Hydraulic excavator on a construction site at sunset"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[72%_50%]"
      />

      {/* Legibility scrim — dark on the left for the copy, clearing toward the
          machine on the right; heavier on mobile where copy spans full width. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,14,24,0.94)_0%,rgba(9,14,24,0.82)_45%,rgba(9,14,24,0.5)_72%,rgba(9,14,24,0.2)_100%)] min-[860px]:bg-[linear-gradient(90deg,rgba(9,14,24,0.92)_0%,rgba(9,14,24,0.7)_38%,rgba(9,14,24,0.32)_62%,rgba(9,14,24,0.06)_100%)]"
      />
      {/* Bottom vignette so the dark search console reads as part of the scene. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[linear-gradient(0deg,var(--ink)_0%,rgba(14,23,38,0.55)_30%,transparent_100%)]"
      />

      <div className="relative mx-auto flex min-h-[clamp(560px,80vh,780px)] max-w-site flex-col justify-center px-6 pt-16 pb-[150px]">
        <Reveal as="div" immediate className="max-w-[720px]">
          <span className="eyebrow">Heavy Equipment Rental • Since 2004</span>
          <h1 className="mt-4 text-[clamp(42px,6.2vw,80px)] leading-[0.94] font-black tracking-[-0.035em]">
            BUILD BIG.
            <br />
            <span className="text-red">RENT SMARTER.</span>
          </h1>
          <p className="my-[22px] max-w-[500px] text-[17px] leading-[1.55] text-white/80">
            Reserve excavators, loaders, dump trucks and cranes from MBD-JR&apos;s
            maintained fleet — booked by the day, week or project, and delivered
            straight to your site.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="red" size="brand">
              <a href="#fleet">Browse the fleet</a>
            </Button>
            <Button asChild variant="brandGhostDark" size="brand">
              <a href="#how">How booking works</a>
            </Button>
          </div>
          <div className="mt-[38px] flex flex-wrap gap-x-10 gap-y-5">
            {STATS.map((s) => (
              <div key={s.l}>
                <div className="font-display text-[28px] leading-none font-black text-white">
                  {s.n}
                </div>
                <div className="mt-1.5 text-xs uppercase tracking-[0.08em] text-white/55">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
