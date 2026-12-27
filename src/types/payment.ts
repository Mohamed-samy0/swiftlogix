import type { PaymentMethod } from "@/lib/constants";

export type PaymentListItem = {
  id: number;
  shipmentId: number;
  trackingNumber: string;
  customerName: string;
  method: PaymentMethod;
  amount: string;
  paidAt: string;
};
