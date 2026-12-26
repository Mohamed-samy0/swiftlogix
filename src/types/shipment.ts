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

export type ShipmentDetails = {
  id: number;
  trackingNumber: string;
  status: ShipmentStatus;
  description: string;
  weightKg: string;
  createdAt: string;
  customer: { id: number; name: string; phone: string; address: string };
  areaId: number;
  areaName: string;
  price: string;
  paid: string;
  remaining: string;
  paymentStatus: PaymentStatus;
};
