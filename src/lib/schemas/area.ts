import { z } from "zod";

export const areaSchema = z.object({
  name: z
    .string("Area name is required")
    .trim()
    .min(1, "Area name is required")
    .max(100, "Area name is too long"),
  city: z
    .string("City is required")
    .trim()
    .min(1, "City is required")
    .max(100, "City is too long"),
  deliveryFee: z
    .number("Delivery fee must be 0 or more")
    .min(0, "Delivery fee must be 0 or more")
    .max(99999999.99, "Delivery fee is too big")
    .multipleOf(0.01, "Use at most 2 decimals"),
  isActive: z.boolean(),
});

export type AreaInput = z.infer<typeof areaSchema>;

export const areaUpdateSchema = areaSchema.partial();
export type AreaUpdateInput = z.infer<typeof areaUpdateSchema>;
