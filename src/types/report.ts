import type { ShipmentStatus } from "@/lib/constants";

export type StatusCount = {
  status: ShipmentStatus;
  count: number;
};

export type ReportSummary = {
  totalShipments: number;
  deliveredShipments: number;
  deliveredRate: number;
  revenue: string;
  outstanding: string;
  statusCounts: StatusCount[];
};
