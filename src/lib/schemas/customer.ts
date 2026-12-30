import { z } from "zod";

export const customerSchema = z.object({
  phone: z
    .string("Mobile number is required")
    .trim()
    .min(1, "Mobile number is required")
    .transform((value) => value.replace(/\s/g, ""))
    .pipe(z.string().regex(/^01[0125]\d{8}$/, "Enter a valid mobile number")),
  name: z
    .string("Name is required")
    .trim()
    .min(1, "Name is required")
    .max(100, "Name is too long"),
  address: z
    .string("Address is required")
    .trim()
    .min(1, "Address is required")
    .max(200, "Address is too long"),
  areaId: z
    .number("Choose an area")
    .int("Choose an area")
    .positive("Choose an area"),
  email: z
    .string("Enter a valid email")
    .trim()
    .nullable()
    .transform((value) => (value === "" ? null : value))
    .pipe(z.email("Enter a valid email").nullable())
    .optional(),
});

export type CustomerInput = z.infer<typeof customerSchema>;
export const customerUpdateSchema = customerSchema.partial();
export type CustomerUpdateInput = z.infer<typeof customerUpdateSchema>;
