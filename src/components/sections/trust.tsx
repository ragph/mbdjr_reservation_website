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
    <section className="border-y border-line bg-mist py-14">
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 gap-6 min-[560px]:grid-cols-2 min-[860px]:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, desc }, i) => (
            <Reveal
              key={title}
              delay={i * 90}
              className="group flex flex-col items-center gap-2.5 text-center"
            >
              <div className="flex size-[52px] items-center justify-center rounded-[14px] border border-line bg-white text-red transition-transform duration-300 ease-spring group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <Icon className="size-6" strokeWidth={2} aria-hidden="true" />
              </div>
              <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.03em] text-ink">
                {title}
              </h4>
              <p className="max-w-[220px] text-[13px] text-muted-ink">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
