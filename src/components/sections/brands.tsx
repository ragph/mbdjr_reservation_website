import { BRANDS } from "@/lib/site";
import { Reveal } from "@/components/ui/reveal";

export function Brands() {
  return (
    <section className="bg-white py-section text-center">
      <Reveal className="mx-auto max-w-site px-6">
        {/* PLACEHOLDER: uniform wordmarks. Swap each <span> for a height-normalized
            monochrome logo SVG when licensed brand assets are available. */}
        <div className="mb-9 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-muted-ink">
          We operate &amp; maintain trusted machinery
        </div>
        {/* Keep the divider's right margin equal to the row's gap-x, so the
            space either side of each rule stays symmetric. */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {BRANDS.map((brand, i) => (
            <span key={brand} className="flex items-center">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="mr-10 hidden h-4 w-px bg-line-strong min-[560px]:block"
                />
              )}
              <span className="font-display text-[15px] font-bold uppercase tracking-[0.14em] text-muted-2 transition-colors duration-200 hover:text-ink">
                {brand}
              </span>
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
