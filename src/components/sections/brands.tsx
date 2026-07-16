import { BRANDS } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

export function Brands() {
  return (
    <section className="border-t border-line bg-mist py-12 text-center">
      <Reveal className="mx-auto max-w-site px-6">
        {/* PLACEHOLDER: brand wordmarks stand in for official logos. */}
        <div className="mb-5 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-muted-ink">
          We operate &amp; maintain trusted machinery
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-4 opacity-75">
          {BRANDS.map((brand) => (
            <span
              key={brand}
              className="font-display text-lg font-extrabold tracking-[0.02em] text-muted-ink transition-colors duration-200 hover:text-ink"
            >
              {brand}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
