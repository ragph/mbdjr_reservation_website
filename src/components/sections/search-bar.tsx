"use client";

import { useState } from "react";
import { type DateRange } from "react-day-picker";
import { Boxes, ChevronDown, Ruler, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DateRangePicker } from "@/components/booking/date-range-picker";
import { ALL_CATEGORIES, CATEGORIES, type CategoryFilter } from "@/lib/fleet";
import type { EquipmentClass } from "@/types/booking";

const ANY = "__any__";
const CLASSES: EquipmentClass[] = ["Compact", "Standard", "Heavy"];

export type ClassFilter = EquipmentClass | typeof ANY;

interface SearchBarProps {
  onSearch: (category: CategoryFilter, classFilter: ClassFilter) => void;
  onAdvanced: () => void;
}

// Dark control-panel field. `hover:bg-ink-800` also neutralises the outline
// button variant's light `hover:bg-accent` on the date-range trigger.
const darkField =
  "h-11 w-full rounded-lg border-ink-700 bg-ink-800 px-3 font-sans text-sm font-semibold text-white transition-colors data-[placeholder]:text-[#93a0b4] hover:border-white/25 hover:bg-ink-800 focus-visible:border-blue focus-visible:ring-0 [&_svg]:opacity-70 [&>[data-slot=select-value]]:mr-auto";

const labelClass =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#93a0b4]";

/**
 * Dark "Find & reserve" card. Filters the fleet by category (+ class) and
 * scrolls to it. NOTE: the date range mirrors the prototype's pickup/return
 * inputs; like the prototype it is not used to filter availability.
 */
export function SearchBar({ onSearch, onAdvanced }: SearchBarProps) {
  const [category, setCategory] = useState<string>(ANY);
  const [equipClass, setEquipClass] = useState<string>(ANY);
  const [range, setRange] = useState<DateRange | undefined>(undefined);

  const submit = () => {
    onSearch(
      category === ANY ? ALL_CATEGORIES : (category as CategoryFilter),
      equipClass === ANY ? ANY : (equipClass as EquipmentClass),
    );
  };

  return (
    <div className="relative z-[5] mx-auto -mt-[72px] max-w-site px-6">
      <div
        className="relative rounded-[18px] border border-ink-700 p-[22px] shadow-[0_24px_50px_-24px_rgba(14,23,38,0.6)]"
        style={{ background: "linear-gradient(180deg,#141f31,#0e1726)" }}
      >
        {/* light seam along the top edge — reads as a raised console */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        <div className="flex items-center gap-2.5 font-display text-[13px] font-extrabold uppercase tracking-[0.04em] text-white">
          <span className="relative flex size-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex size-full rounded-full bg-red opacity-50 blur-[3px]" />
            <span className="relative inline-flex size-2 rounded-full bg-red ring-4 ring-red/15" />
          </span>
          Find &amp; reserve your equipment
        </div>

        <div className="my-3.5 h-px bg-white/[0.06]" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-3 min-[600px]:grid-cols-2 min-[1080px]:grid-cols-[1fr_1fr_1.35fr_auto] min-[1080px]:items-end">
          <div>
            <Label htmlFor="f-cat" className={labelClass}>
              Category
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="f-cat" className={darkField} size="default">
                <Boxes className="size-4" />
                <SelectValue placeholder="Any category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any category</SelectItem>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="f-class" className={labelClass}>
              Class / Size
            </Label>
            <Select value={equipClass} onValueChange={setEquipClass}>
              <SelectTrigger id="f-class" className={darkField} size="default">
                <Ruler className="size-4" />
                <SelectValue placeholder="Any class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any class</SelectItem>
                {CLASSES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="min-[600px]:col-span-2 min-[1080px]:col-span-1">
            <Label htmlFor="f-range" className={labelClass}>
              Pickup → Return
            </Label>
            <DateRangePicker
              id="f-range"
              value={range}
              onChange={setRange}
              triggerClassName={darkField}
            />
          </div>

          <div className="min-[600px]:col-span-2 min-[1080px]:col-span-1">
            <Button
              variant="red"
              size="brand"
              onClick={submit}
              className="h-11 w-full justify-center py-0 shadow-[0_10px_24px_-10px_rgba(228,39,43,0.65)] transition-[transform,box-shadow] hover:shadow-[0_14px_32px_-10px_rgba(228,39,43,0.8)]"
            >
              <Search className="size-4" />
              Search
            </Button>
          </div>
        </div>

        <div className="mt-3 text-right">
          <button
            type="button"
            onClick={onAdvanced}
            className="group inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#9aa6b7] transition-colors hover:text-white"
          >
            Advanced search
            <ChevronDown className="size-3.5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
