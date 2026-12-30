import { z } from "zod";
import { SHIPMENT_STATUSES } from "@/lib/constants";

export const shipmentSchema = z.object({
  customerId: z.int32("Choose a customer").positive("Choose a customer"),
  areaId: z.int32("Choose an area").positive("Choose an area"),
  description: z
    .string("Description is required")
    .trim()
    .min(1, "Description is required")
    .max(500, "Description is too long"),
  weightKg: z
    .number("Weight must be more than 0")
    .min(0.01, "Weight must be more than 0")
    .max(9999.99, "Weight is too big")
    .multipleOf(0.01, "Use at most 2 decimals"),
  price: z
    .number("Enter a price of 0 or more")
    .min(0, "Enter a price of 0 or more")
    .max(99999999.99, "Price is too big")
    .multipleOf(0.01, "Use at most 2 decimals"),
});

export type ShipmentInput = z.infer<typeof shipmentSchema>;
export const shipmentUpdateSchema = shipmentSchema.partial();
export type ShipmentUpdateInput = z.infer<typeof shipmentUpdateSchema>;

export const shipmentStatusSchema = z.object({
  status: z.enum(SHIPMENT_STATUSES, "Choose a valid status"),
  reason: z.string().trim().max(200, "Reason is too long").optional(),
});
