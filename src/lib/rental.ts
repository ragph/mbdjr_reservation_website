const MS_PER_DAY = 86_400_000;

/**
 * Rental duration in whole days, **inclusive of the pickup day**:
 *   (return − pickup) / day + 1, minimum 1 for a valid same-day booking.
 * Returns 0 when either date is missing or the return precedes pickup.
 */
export function rentalDays(
  pickup?: Date | null,
  ret?: Date | null,
): number {
  if (!pickup || !ret) return 0;
  const ms = startOfDay(ret).getTime() - startOfDay(pickup).getTime();
  if (ms < 0) return 0;
  return Math.floor(ms / MS_PER_DAY) + 1;
}

/** Estimated total = daily rate × rental days (excludes fuel/delivery/operator/VAT). */
export function estimateTotal(ratePerDay: number, days: number): number {
  return ratePerDay * days;
}

const phpFormatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

/** e.g. 18000 → "₱18,000" */
export function formatPHP(amount: number): string {
  return phpFormatter.format(amount);
}

const longDateFormatter = new Intl.DateTimeFormat("en-PH", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

/** e.g. Date → "Jul 15, 2026" */
export function formatDate(date: Date): string {
  return longDateFormatter.format(date);
}

/** Local (not UTC) yyyy-mm-dd — safe for <input type=date> and the API payload. */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Booking reference: MBD-YYMMDD-XXXX (generated server-side). */
export function makeRef(now: Date = new Date()): string {
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `MBD-${yy}${mm}${dd}-${suffix}`;
}

/** Midnight local — keeps day math free of DST/time-of-day drift. */
export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Today at local midnight — the minimum selectable pickup date. */
export function today(): Date {
  return startOfDay(new Date());
}

/** N days after the given date (used for the default +3-day return window). */
export function addDays(date: Date, amount: number): Date {
  const next = startOfDay(date);
  next.setDate(next.getDate() + amount);
  return next;
}
