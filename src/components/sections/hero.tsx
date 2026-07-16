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
    <section
      className="relative overflow-hidden border-b border-line"
      style={{
        background:
          "radial-gradient(1200px 600px at 78% -10%, rgba(30,90,168,.10), transparent 60%), linear-gradient(180deg,#fff 0%,var(--mist) 100%)",
      }}
    >
      {/* faint engineering grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent)",
          WebkitMaskImage:
            "linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent)",
        }}
      />

      <div className="relative mx-auto grid max-w-site grid-cols-1 items-center gap-6 px-6 pt-14 pb-[120px] nav:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <Reveal as="div" immediate>
          <span className="eyebrow">Heavy Equipment Rental • Since 2004</span>
          <h1 className="mt-4 text-[clamp(40px,6vw,72px)] leading-[0.96] font-black tracking-[-0.03em]">
            BUILD BIG.
            <br />
            <span className="text-red">RENT SMARTER.</span>
          </h1>
          <p className="my-[18px] max-w-[460px] text-[17px] text-muted-ink">
            Reserve excavators, loaders, dump trucks and cranes from MBD-JR&apos;s
            maintained fleet — booked by the day, week or project, and delivered
            straight to your site.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="red" size="brand">
              <a href="#fleet">Browse the fleet</a>
            </Button>
            <Button asChild variant="brandGhost" size="brand">
              <a href="#how">How booking works</a>
            </Button>
          </div>
          <div className="mt-[34px] flex flex-wrap gap-7">
            {STATS.map((s) => (
              <div key={s.l}>
                <div className="font-display text-[26px] leading-none font-black text-ink">
                  {s.n}
                </div>
                <div className="mt-1 text-xs uppercase tracking-[0.08em] text-muted-ink">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Art plate */}
        <Reveal
          as="div"
          immediate
          delay={120}
          className="relative w-full max-w-[520px] justify-self-center nav:justify-self-end"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-line bg-white shadow-float">
            <div
              aria-hidden="true"
              className="tex-hazard pointer-events-none absolute inset-0 z-10 opacity-100"
            />
            <span className="absolute left-4 top-4 z-20 rounded-md bg-ink px-3 py-[7px] font-display text-[11px] font-extrabold uppercase tracking-[0.1em] text-white">
              Ready to <span className="text-red">Deploy</span>
            </span>
            <Image
              src="/images/fleet/ex320.png"
              alt="CAT 320 hydraulic excavator, ready to deploy"
              fill
              priority
              sizes="(min-width:860px) 520px, 100vw"
              className="object-cover object-center"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
