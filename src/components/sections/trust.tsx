import { BellRing, Banknote, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const ITEMS: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: ShieldCheck,
    title: "Certified Operators",
    desc: "Licensed, safety-trained operators available for every unit on request.",
  },
  {
    icon: Wrench,
    title: "Maintained Fleet",
    desc: "Scheduled servicing and pre-dispatch inspection on every machine.",
  },
  {
    icon: Banknote,
    title: "Flexible Terms",
    desc: "Daily, weekly, monthly and full project-based rental agreements.",
  },
  {
    icon: BellRing,
    title: "On-Site Support",
    desc: "24/7 breakdown response keeps your project on schedule.",
  },
];

export function Trust() {
  return (
    <section className="border-y border-line bg-steel py-14">
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 min-[560px]:grid-cols-2 min-[860px]:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, desc }, i) => (
            <Reveal
              key={title}
              delay={i * 90}
              className="flex items-start gap-3.5"
            >
              <div className="flex size-[46px] shrink-0 items-center justify-center rounded-[12px] bg-ink">
                <Icon className="size-[22px] text-red" strokeWidth={2.25} aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.03em] text-ink">
                  {title}
                </h4>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-ink">
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
