"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

export type BookingMode = "booking" | "custom";

/**
 * The dialog is the page's heaviest dependency by a wide margin (react-day-picker,
 * date-fns, zod, react-hook-form) and nobody sees it until they book. It is loaded
 * on first open instead of on page load.
 *
 * `dynamic()` alone would not achieve that: an always-rendered dynamic component
 * still downloads immediately, it just lands in its own chunk. The deferral comes
 * from the `mounted` gate below.
 */
const BookingDialog = dynamic(
  () =>
    import("@/components/booking/booking-dialog").then((m) => m.BookingDialog),
  { ssr: false, loading: () => <BookingDialogLoading /> },
);

/**
 * Shown only for a cold click that beats the idle prefetch (see the effect
 * below) — otherwise the chunk is already cached and this never renders. A
 * scrim + centred spinner in the same fixed, viewport-centred position the
 * real dialog's overlay/content occupy, so the swap to the loaded dialog
 * doesn't shift. The real overlay's fade-in does replay briefly when it
 * mounts — a short flicker on the cold-cache path, which beats the
 * alternative of the click appearing to do nothing.
 *
 * Note: useScrollLock lives inside booking-dialog.tsx (in the not-yet-loaded
 * chunk), so the page is still scrollable behind the fallback until the real
 * dialog mounts. Scroll position is preserved, so there is no jump.
 */
function BookingDialogLoading() {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50">
      <div role="status" className="flex flex-col items-center gap-2">
        <Loader2 className="size-8 animate-spin text-white" aria-hidden="true" />
        <span className="sr-only">Loading booking form…</span>
      </div>
    </div>
  );
}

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
  // Latched on first open and never cleared — see the note on BookingDialog.
  const [mounted, setMounted] = useState(false);
  const [equipmentId, setEquipmentId] = useState<string | undefined>(undefined);
  const [mode, setMode] = useState<BookingMode>("booking");

  const openBooking = useCallback(
    (id?: string, nextMode: BookingMode = "booking") => {
      setEquipmentId(id);
      setMode(nextMode);
      setMounted(true);
      setOpen(true);
    },
    [],
  );

  // Warm the chunk once the page is idle, so the first click opens instantly
  // rather than waiting on a fetch. Same specifier as the dynamic() import
  // above, so the bundler resolves both to one chunk and this is a cache fill
  // rather than a second download.
  useEffect(() => {
    const prefetch = () => {
      void import("@/components/booking/booking-dialog");
    };

    // requestIdleCallback is absent in Safari; typed locally so this compiles
    // regardless of the DOM lib version in play.
    const w = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(prefetch, { timeout: 3000 });
      return () => w.cancelIdleCallback?.(id);
    }

    const t = window.setTimeout(prefetch, 2000);
    return () => window.clearTimeout(t);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      {mounted && (
        <BookingDialog
          open={open}
          onOpenChange={setOpen}
          equipmentId={equipmentId}
          mode={mode}
        />
      )}
    </BookingContext.Provider>
  );
}
