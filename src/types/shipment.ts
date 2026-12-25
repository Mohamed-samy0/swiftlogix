import type { PaymentStatus, ShipmentStatus } from "@/lib/constants";

export type ShipmentListItem = {
  id: number;
  trackingNumber: string;
  customerName: string;
  customerPhone: string;
  areaName: string;
  status: ShipmentStatus;
  price: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
};
