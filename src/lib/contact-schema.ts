import { z } from "zod";

const digits = (v: string) => v.replace(/\D/g, "");

/** Shared client + server schema for the contact-us form. */
export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Name is required."),
  company: z.string().trim().optional(),
  email: z.email("Enter a valid email."),
  phone: z
    .string()
    .min(1, "Enter a valid mobile number.")
    .refine((v) => digits(v).length >= 7, "Enter a valid mobile number."),
  message: z.string().trim().min(10, "Tell us a bit about your project."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** JSON response from POST /api/contact. */
export interface ContactResponse {
  ok: boolean;
  error?: string;
}
