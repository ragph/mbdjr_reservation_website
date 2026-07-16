import { NextResponse } from "next/server";
import { bookingApiSchema } from "@/lib/booking-schema";
import { makeRef } from "@/lib/rental";
import type { BookingResponse } from "@/types/booking";

/**
 * POST /api/bookings
 * Validates the booking payload, generates a MBD-YYMMDD-XXXX reference,
 * and returns it. No persistence — this is a stub.
 */
export async function POST(request: Request): Promise<NextResponse<BookingResponse>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const parsed = bookingApiSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the booking details and try again." },
      { status: 422 },
    );
  }

  const ref = makeRef();

  // TODO: persist + notify — save the reservation and email/SMS the customer
  // and rentals team. `parsed.data` holds the validated booking payload.

  return NextResponse.json({ ok: true, ref }, { status: 201 });
}
