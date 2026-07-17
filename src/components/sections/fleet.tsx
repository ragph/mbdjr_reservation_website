"use client";

import { useMemo, useState } from "react";
import { useLenis } from "lenis/react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHead } from "@/components/sections/section-head";
import { Reveal } from "@/components/ui/reveal";
import { EquipmentCard } from "@/components/equipment/equipment-card";
import { SearchBar, type ClassFilter } from "@/components/sections/search-bar";
import {
  ALL_CATEGORIES,
  CATEGORIES,
  filterFleet,
  type CategoryFilter,
} from "@/lib/fleet";

const ANY: ClassFilter = "__any__";
const TABS: CategoryFilter[] = [ALL_CATEGORIES, ...CATEGORIES];

/** Search bar + data-driven fleet grid. Category (tabs/search) + class (search) filters. */
export function Fleet() {
  const [category, setCategory] = useState<CategoryFilter>(ALL_CATEGORIES);
  const [classFilter, setClassFilter] = useState<ClassFilter>(ANY);
  const lenis = useLenis();

  const list = useMemo(() => {
    const byCategory = filterFleet(category);
    return classFilter === ANY
      ? byCategory
      : byCategory.filter((f) => f.class === classFilter);
  }, [category, classFilter]);

  const scrollToFleet = () => {
    if (lenis) {
      lenis.scrollTo("#fleet", { offset: -116 });
    } else {
      document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Search console hidden for now — re-enable by removing the `hidden` wrapper. */}
      <div className="hidden">
        <SearchBar
          onSearch={(cat, cls) => {
            setCategory(cat);
            setClassFilter(cls);
            scrollToFleet();
          }}
          onAdvanced={scrollToFleet}
        />
      </div>

      <section id="fleet" className="py-section">
        <div className="mx-auto max-w-site px-6">
          <SectionHead
            id="categories"
            eyebrow="Our Fleet"
            title="Reserve From Our Equipment"
          >
            Every unit is inspected, serviced and available with or without a
            certified operator. Filter by category, then book your rental window.
          </SectionHead>

          <Tabs
            value={category}
            onValueChange={(v) => {
              setCategory(v as CategoryFilter);
              setClassFilter(ANY);
            }}
            className="mb-[30px] items-center"
          >
            {/* Narrow screens: one no-wrap row that scrolls sideways. From 560px
                up there's room to wrap into centred rows. */}
            <TabsList className="h-auto w-full flex-nowrap justify-start gap-2 overflow-x-auto bg-transparent p-0 [scrollbar-width:none] min-[560px]:w-fit min-[560px]:flex-wrap min-[560px]:justify-center min-[560px]:overflow-x-visible [&::-webkit-scrollbar]:hidden">
              {TABS.map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  /* flex-none overrides the base trigger's flex-1, which would
                     otherwise squeeze the pills to fit instead of scrolling. */
                  className="flex-none rounded-full border border-line-strong bg-white px-4 py-2.5 font-display text-[12.5px] font-bold uppercase tracking-[0.05em] text-muted-ink shadow-none transition-colors hover:border-blue hover:text-blue data-[state=active]:border-red! data-[state=active]:bg-red! data-[state=active]:text-white! data-[state=active]:shadow-none!"
                >
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 min-[860px]:grid-cols-3 min-[1080px]:grid-cols-4">
            {list.map((equipment, i) => (
              <Reveal
                key={equipment.id}
                delay={Math.min(i, 4) * 70}
                className="h-full"
              >
                <EquipmentCard equipment={equipment} />
              </Reveal>
            ))}
          </div>

          {list.length === 0 && (
            <p className="mt-8 text-center text-sm text-muted-2">
              No units match this filter. Try another category or class.
            </p>
          )}

          <p className="mt-[22px] text-center text-[12.5px] text-muted-2">
            Daily rates are indicative and configurable — final quotes depend on
            rental period, operator, fuel and delivery distance. All bookings
            confirmed by our team within 1 business hour.
          </p>
        </div>
      </section>
    </>
  );
}
