"use client";

import { Check } from "lucide-react";

export function StepSuccess({ reference }: { reference: string }) {
  return (
    <div className="px-2 py-3.5 text-center">
      <div className="mx-auto mb-4 flex size-[76px] items-center justify-center rounded-full bg-blue-050 text-ok">
        <Check className="size-10" strokeWidth={2.5} aria-hidden="true" />
      </div>
      <h3 className="mb-1.5 text-[22px] font-extrabold text-ink">
        Booking request sent
      </h3>
      <p className="text-[13px] text-muted-ink">
        Our rentals team will confirm availability and send your final quote
        shortly.
      </p>
      <div className="my-3 inline-block rounded-lg bg-ink px-4 py-2 font-display font-black tracking-[0.06em] text-white">
        {reference}
      </div>
      <p className="mt-1 text-xs text-muted-2">
        Keep this reference for your records — we&apos;ll include it in all
        correspondence about this booking.
      </p>
    </div>
  );
}
