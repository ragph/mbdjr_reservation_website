"use client";

import { type UseFormReturn } from "react-hook-form";
import { getEquipmentById } from "@/lib/fleet";
import {
  estimateTotal,
  formatDate,
  formatPHP,
  rentalDays,
} from "@/lib/rental";
import type { BookingFormValues } from "@/lib/booking-schema";

export function StepReview({
  form,
}: {
  form: UseFormReturn<BookingFormValues>;
}) {
  const v = form.watch();
  const equipment = getEquipmentById(v.equipmentId);
  const days = rentalDays(v.pickup, v.ret);
  const total = equipment ? estimateTotal(equipment.ratePerDay, days) : 0;

  const rows: [string, string][] = [
    ["Equipment", equipment?.name ?? "—"],
    ["Operator", v.operator],
    [
      "Rental period",
      v.pickup && v.ret
        ? `${formatDate(v.pickup)} → ${formatDate(v.ret)}`
        : "—",
    ],
    ["Duration", `${days} day${days === 1 ? "" : "s"}`],
    ["Daily rate", equipment ? formatPHP(equipment.ratePerDay) : "—"],
    ["Delivery site", v.site || "—"],
    [
      "Contact",
      `${v.name || "—"}${v.company ? ` · ${v.company}` : ""}`,
    ],
  ];

  return (
    <div>
      <h3 className="text-lg font-extrabold text-ink">Review &amp; submit</h3>
      <p className="mb-4 text-[13px] text-muted-ink">
        Confirm the details below — this sends a booking request, not a charge.
      </p>

      <div className="overflow-hidden rounded-[12px] border border-line">
        {rows.map(([k, val]) => (
          <div
            key={k}
            className="flex justify-between gap-4 border-b border-line px-3.5 py-2.5 text-[13.5px]"
          >
            <span className="text-muted-ink">{k}</span>
            <span className="text-right font-bold text-ink">{val}</span>
          </div>
        ))}
        <div className="flex items-center justify-between gap-4 bg-ink px-3.5 py-3">
          <span className="text-[13.5px] text-[#b9c3d2]">
            Estimated total (excl. delivery, fuel, VAT)
          </span>
          <span className="font-display text-lg font-black text-white">
            {formatPHP(total)}
          </span>
        </div>
      </div>

      <p className="mt-2.5 text-xs text-muted-2">
        Estimated total is indicative. Final quote (fuel, delivery, operator,
        VAT) is confirmed by our team within 1 business hour.
      </p>
    </div>
  );
}
