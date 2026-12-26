import type { PaymentStatus, ShipmentStatus } from "@/lib/constants";

export type Customer = {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  address: string;
  areaId: number;
  areaName: string;
  shipmentCount: number;
  totalPaid: string;
  createdAt: string;
};

export type PickedCustomer = Pick<Customer, "id" | "name" | "phone">;

export type CustomerShipment = {
  id: number;
  trackingNumber: string;
  description: string;
  status: ShipmentStatus;
  price: string;
  paid: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type CustomerDetails = Customer & {
  shipments: CustomerShipment[];
  stillOwed: string;
};
