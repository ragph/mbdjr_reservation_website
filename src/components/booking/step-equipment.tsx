"use client";

import Image from "next/image";
import { type UseFormReturn } from "react-hook-form";
import { type DateRange } from "react-day-picker";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DateRangePicker } from "@/components/booking/date-range-picker";
import { FLEET, getEquipmentById } from "@/lib/fleet";
import { formatPHP } from "@/lib/rental";
import { OPERATOR_OPTIONS } from "@/types/booking";
import type { BookingFormValues } from "@/lib/booking-schema";

export function StepEquipment({
  form,
}: {
  form: UseFormReturn<BookingFormValues>;
}) {
  const selected = getEquipmentById(form.watch("equipmentId"));
  const pickup = form.watch("pickup");
  const ret = form.watch("ret");
  const range: DateRange | undefined = pickup
    ? { from: pickup, to: ret }
    : undefined;

  const setRange = (next: DateRange | undefined) => {
    form.setValue("pickup", next?.from as Date, {
      shouldValidate: form.formState.isSubmitted,
    });
    form.setValue("ret", (next?.to ?? next?.from) as Date, {
      shouldValidate: form.formState.isSubmitted,
    });
  };

  return (
    <div>
      <h3 className="text-lg font-extrabold text-ink">
        Equipment &amp; rental window
      </h3>
      <p className="mb-4 text-[13px] text-muted-ink">
        Pick a machine and your dates. Availability is confirmed by our team.
      </p>

      {selected && (
        <div className="mb-[18px] flex items-center gap-3.5 rounded-[12px] border border-line bg-mist p-3">
          <div className="relative h-[56px] w-[74px] shrink-0 overflow-hidden rounded-lg border border-line bg-[linear-gradient(180deg,#F7F9FC,#EDF1F6)]">
            <Image
              src={`/images/fleet/${selected.id}.webp`}
              alt={selected.name}
              fill
              sizes="74px"
              className="object-cover object-center"
            />
          </div>
          <div>
            <div className="font-display text-[15px] font-extrabold text-ink">
              {selected.name}
            </div>
            <div className="text-[13px] text-muted-ink">
              {selected.maker} • {selected.class} •{" "}
              <b className="font-display text-red">
                {formatPHP(selected.ratePerDay)}/day
              </b>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3.5 min-[520px]:grid-cols-2">
        <FormField
          control={form.control}
          name="equipmentId"
          render={({ field }) => (
            <FormItem className="min-[520px]:col-span-2">
              <FormLabel>Equipment</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="h-11 w-full">
                    <SelectValue placeholder="Select equipment" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {FLEET.map((f) => (
                    <SelectItem key={f.id} value={f.id}>
                      {f.name} — {formatPHP(f.ratePerDay)}/day
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-2 min-[520px]:col-span-2">
          <Label>Pickup / delivery → return</Label>
          <DateRangePicker
            value={range}
            onChange={setRange}
            aria-invalid={
              !!form.formState.errors.pickup || !!form.formState.errors.ret
            }
          />
          {form.formState.errors.pickup ? (
            <p className="text-sm font-medium text-destructive">
              {form.formState.errors.pickup.message}
            </p>
          ) : form.formState.errors.ret ? (
            <p className="text-sm font-medium text-destructive">
              {form.formState.errors.ret.message}
            </p>
          ) : null}
        </div>

        <FormField
          control={form.control}
          name="operator"
          render={({ field }) => (
            <FormItem className="min-[520px]:col-span-2">
              <FormLabel>Operator</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="h-11 w-full">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {OPERATOR_OPTIONS.map((op) => (
                    <SelectItem key={op} value={op}>
                      {op}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
