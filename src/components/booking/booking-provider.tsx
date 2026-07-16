"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { BookingDialog } from "@/components/booking/booking-dialog";

export type BookingMode = "booking" | "custom";

interface BookingContextValue {
  /** Open the booking dialog, optionally pre-selecting an equipment id. */
  openBooking: (equipmentId?: string, mode?: BookingMode) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a <BookingProvider>");
  }
  return ctx;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [equipmentId, setEquipmentId] = useState<string | undefined>(undefined);
  const [mode, setMode] = useState<BookingMode>("booking");

  const openBooking = useCallback(
    (id?: string, nextMode: BookingMode = "booking") => {
      setEquipmentId(id);
      setMode(nextMode);
      setOpen(true);
    },
    [],
  );

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog
        open={open}
        onOpenChange={setOpen}
        equipmentId={equipmentId}
        mode={mode}
      />
    </BookingContext.Provider>
  );
}
