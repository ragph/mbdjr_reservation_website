import { z } from "zod";
import { OPERATOR_OPTIONS } from "@/types/booking";
import { rentalDays } from "@/lib/rental";

const digits = (v: string) => v.replace(/\D/g, "");

/* ---- Step 1: equipment & rental window (client, Date objects) ---- */
const equipmentFields = {
  equipmentId: z.string().min(1, "Select a machine."),
  pickup: z.date({ message: "Choose a pickup date." }),
  ret: z.date({ message: "Choose a return date." }),
  operator: z.enum(OPERATOR_OPTIONS),
};

const validWindow = (d: { pickup?: Date; ret?: Date }) =>
  rentalDays(d.pickup, d.ret) >= 1;

const windowError = {
  path: ["ret"] as PropertyKey[],
  message: "Return must be on or after pickup.",
};

export const stepEquipmentSchema = z
  .object(equipmentFields)
  .refine(validWindow, windowError);

/* ---- Step 2: contact & site ---- */
const contactFields = {
  name: z.string().trim().min(2, "Name is required."),
  company: z.string().trim().optional(),
  phone: z
    .string()
    .min(1, "Enter a valid mobile number.")
    .refine((v) => digits(v).length >= 7, "Enter a valid mobile number."),
  email: z.email("Enter a valid email."),
  site: z.string().trim().min(3, "Where should we deliver?"),
  notes: z.string().trim().optional(),
};

export const stepContactSchema = z.object(contactFields);

/* ---- Full client form schema ---- */
export const bookingFormSchema = z
  .object({ ...equipmentFields, ...contactFields })
  .refine(validWindow, windowError);

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

/** Field names gated by each step (used with react-hook-form's trigger). */
export const STEP_FIELDS = {
  1: ["equipmentId", "pickup", "ret", "operator"],
  2: ["name", "company", "phone", "email", "site", "notes"],
} as const satisfies Record<number, readonly (keyof BookingFormValues)[]>;

/* ---- Server schema: dates arrive as ISO strings over JSON ---- */
export const bookingApiSchema = z
  .object({
    equipmentId: z.string().min(1),
    pickup: z.string().min(1),
    ret: z.string().min(1),
    operator: z.enum(OPERATOR_OPTIONS),
    name: z.string().trim().min(2),
    company: z.string().trim().optional().default(""),
    phone: z.string().refine((v) => digits(v).length >= 7),
    email: z.email(),
    site: z.string().trim().min(3),
    notes: z.string().trim().optional().default(""),
  })
  .refine((d) => rentalDays(new Date(d.pickup), new Date(d.ret)) >= 1, {
    path: ["ret"],
    message: "Return must be on or after pickup.",
  });

export type BookingApiInput = z.infer<typeof bookingApiSchema>;
