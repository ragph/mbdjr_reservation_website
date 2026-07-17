import { NextResponse } from "next/server";
import { contactFormSchema, type ContactResponse } from "@/lib/contact-schema";

/**
 * POST /api/contact
 * Validates the contact-us payload. No persistence — this is a stub,
 * mirroring /api/bookings.
 */
export async function POST(request: Request): Promise<NextResponse<ContactResponse>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form details and try again." },
      { status: 422 },
    );
  }

  // TODO: persist + notify — forward the message to the rentals team inbox.
  // `parsed.data` holds the validated contact payload.

  return NextResponse.json({ ok: true }, { status: 201 });
}
