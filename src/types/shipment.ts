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

export type StatusHistoryItem = {
  id: number;
  status: ShipmentStatus;
  reason: string | null;
  changedAt: string;
};

export type ShipmentPayment = {
  id: number;
  amount: string;
  method: "CASH" | "TRANSFER" | "CARD";
  paidAt: string;
  note: string | null;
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
  payments: ShipmentPayment[];
  statusHistory: StatusHistoryItem[];
  price: string;
  paid: string;
  remaining: string;
  paymentStatus: PaymentStatus;
};
