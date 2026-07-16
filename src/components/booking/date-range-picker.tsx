"use client";

import { CalendarDays } from "lucide-react";
import { type DateRange } from "react-day-picker";
import { cn } from "@/lib/utils";
import { formatDate, today } from "@/lib/rental";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface DateRangePickerProps {
  value?: DateRange;
  onChange: (range: DateRange | undefined) => void;
  /** Extra classes for the trigger button (e.g. dark styling on the search bar). */
  triggerClassName?: string;
  placeholder?: string;
  id?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

/** Pickup → Return range picker. Past dates (before today) are disabled. */
export function DateRangePicker({
  value,
  onChange,
  triggerClassName,
  placeholder = "Pickup → Return",
  id,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
}: DateRangePickerProps) {
  const label =
    value?.from && value?.to
      ? `${formatDate(value.from)} → ${formatDate(value.to)}`
      : value?.from
        ? `${formatDate(value.from)} → …`
        : placeholder;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          className={cn(
            "h-11 w-full justify-start gap-2 px-3 font-sans text-sm font-semibold",
            !value?.from && "text-muted-foreground",
            triggerClassName,
          )}
        >
          <CalendarDays className="size-4 shrink-0 opacity-70" />
          <span className="truncate">{label}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          numberOfMonths={1}
          defaultMonth={value?.from ?? today()}
          selected={value}
          onSelect={onChange}
          disabled={{ before: today() }}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}
