import { z } from "zod";
import { PAYMENT_METHODS } from "@/lib/constants";

export const paymentSchema = z.object({
  amount: z
    .number("Enter an amount more than 0")
    .min(0.01, "Enter an amount more than 0")
    .max(99999999.99, "Amount is too big")
    .multipleOf(0.01, "Use at most 2 decimals"),
  method: z.enum(PAYMENT_METHODS, "Choose a payment method"),
  note: z.string().trim().max(200, "Note is too long").optional(),
  paidAt: z.iso
    .datetime("Choose a valid date")
    .transform((text) => new Date(text))
    .refine((date) => date <= new Date(), "Date can't be in the future")
    .optional(),
});

export type PaymentInput = z.infer<typeof paymentSchema>;
export type PaymentFormValues = z.input<typeof paymentSchema>;
