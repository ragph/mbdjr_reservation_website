"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { FLEET } from "@/lib/fleet";
import { addDays, today, toISODate } from "@/lib/rental";
import {
  OPERATOR_OPTIONS,
  type BookingRequest,
  type BookingResponse,
} from "@/types/booking";
import {
  bookingFormSchema,
  STEP_FIELDS,
  type BookingFormValues,
} from "@/lib/booking-schema";
import { StepEquipment } from "@/components/booking/step-equipment";
import { StepContact } from "@/components/booking/step-contact";
import { StepReview } from "@/components/booking/step-review";
import { StepSuccess } from "@/components/booking/step-success";
import type { BookingMode } from "@/components/booking/booking-provider";

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  equipmentId?: string;
  mode: BookingMode;
}

/**
 * Wrapper only owns open/close. The inner flow is mounted fresh on each open
 * (Radix unmounts closed dialog content), so form + step state reset naturally
 * — no reset effect required.
 */
export function BookingDialog({
  open,
  onOpenChange,
  equipmentId,
  mode,
}: BookingDialogProps) {
  useScrollLock(open);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <BookingFlow
          equipmentId={equipmentId}
          mode={mode}
          onClose={() => onOpenChange(false)}
        />
      )}
    </Dialog>
  );
}

function BookingFlow({
  equipmentId,
  mode,
  onClose,
}: {
  equipmentId?: string;
  mode: BookingMode;
  onClose: () => void;
}) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    mode: "onTouched",
    defaultValues: {
      equipmentId: equipmentId ?? FLEET[0].id,
      pickup: today(),
      ret: addDays(today(), 3),
      operator: OPERATOR_OPTIONS[0],
      name: "",
      company: "",
      phone: "",
      email: "",
      site: "",
      notes: "",
    },
  });

  const title =
    step === 4
      ? "Request Received"
      : mode === "custom"
        ? "Project Quote Request"
        : "New Booking Request";

  async function submitBooking() {
    const values = form.getValues();
    const payload: BookingRequest = {
      equipmentId: values.equipmentId,
      pickup: toISODate(values.pickup),
      ret: toISODate(values.ret),
      operator: values.operator,
      name: values.name,
      company: values.company || undefined,
      phone: values.phone,
      email: values.email,
      site: values.site,
      notes: values.notes || undefined,
    };

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as BookingResponse;
      if (!res.ok || !data.ok || !data.ref) {
        throw new Error(data.error ?? "Request failed");
      }
      setReference(data.ref);
      setStep(4);
      toast.success("Booking request sent", {
        description: `Reference ${data.ref} — we'll confirm within 1 business hour.`,
      });
    } catch {
      toast.error("We couldn't send your request", {
        description: "Please try again, or call us at (082) 000-0000.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function next() {
    if (step === 1) {
      if (await form.trigger([...STEP_FIELDS[1]])) setStep(2);
    } else if (step === 2) {
      if (await form.trigger([...STEP_FIELDS[2]])) setStep(3);
    } else if (step === 3) {
      await submitBooking();
    }
  }

  function segClass(index: number) {
    const seg = index + 1;
    if (step >= 4) return "bg-blue";
    if (seg < step) return "bg-blue";
    if (seg === step) return "bg-red";
    return "bg-line";
  }

  return (
    <DialogContent
      ref={contentRef}
      showCloseButton={false}
      className="flex max-h-[85vh] max-w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden rounded-[18px] p-0 sm:max-w-[560px]"
      onInteractOutside={(e) => e.preventDefault()}
      onEscapeKeyDown={(e) => e.preventDefault()}
      onOpenAutoFocus={(e) => {
        e.preventDefault();
        requestAnimationFrame(() => {
          contentRef.current
            ?.querySelector<HTMLElement>(
              '[data-slot="select-trigger"], input, textarea',
            )
            ?.focus();
        });
      }}
    >
      {/* Dark header */}
      <div className="flex items-center justify-between bg-ink px-[22px] py-[18px] text-white">
        <div className="flex flex-col">
          <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.12em] text-red">
            {mode === "custom" ? "Project Quote" : "Reserve Equipment"}
          </span>
          <DialogTitle className="mt-0.5 font-display text-lg font-extrabold text-white">
            {title}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Multi-step form to request an equipment rental booking from MBD-JR.
          </DialogDescription>
        </div>
        <DialogClose asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close booking"
            className="size-[38px] rounded-[9px] border border-ink-700 text-white hover:bg-ink-800 hover:text-white"
          >
            <X className="size-5" />
          </Button>
        </DialogClose>
      </div>

      {/* Stepper */}
      {step < 4 && (
        <div className="flex gap-2 px-[22px] pt-4" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn("h-[5px] flex-1 rounded-[3px]", segClass(i))}
            />
          ))}
        </div>
      )}

      {/* Body */}
      <Form {...form}>
        <div className="flex-1 overflow-y-auto p-[22px]">
          {step === 1 && <StepEquipment form={form} />}
          {step === 2 && <StepContact form={form} />}
          {step === 3 && <StepReview form={form} />}
          {step === 4 && <StepSuccess reference={reference} />}
        </div>
      </Form>

      {/* Footer */}
      <div className="flex items-center gap-2.5 border-t border-line bg-mist px-[22px] py-4">
        {step === 4 ? (
          <Button variant="red" size="brand" className="ml-auto" onClick={onClose}>
            Done
          </Button>
        ) : (
          <>
            {step > 1 && (
              <Button
                variant="brandGhost"
                size="brand"
                onClick={() =>
                  setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))
                }
                disabled={submitting}
              >
                Back
              </Button>
            )}
            <div className="flex-1" />
            <Button
              variant={step === 3 ? "blue" : "red"}
              size="brand"
              onClick={next}
              disabled={submitting}
            >
              {submitting && <Loader2 className="size-4 animate-spin" />}
              {step === 3 ? "Confirm reservation" : "Continue"}
            </Button>
          </>
        )}
      </div>
    </DialogContent>
  );
}
