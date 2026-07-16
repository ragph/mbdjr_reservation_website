"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { useBooking, type BookingMode } from "@/components/booking/booking-provider";

type BookingButtonProps = ComponentProps<typeof Button> & {
  equipmentId?: string;
  mode?: BookingMode;
};

/** Any-surface trigger that opens the booking dialog (optionally pre-selected). */
export function BookingButton({
  equipmentId,
  mode = "booking",
  onClick,
  ...props
}: BookingButtonProps) {
  const { openBooking } = useBooking();
  return (
    <Button
      {...props}
      onClick={(event) => {
        onClick?.(event);
        openBooking(equipmentId, mode);
      }}
    />
  );
}
