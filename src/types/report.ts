import type { ShipmentStatus } from "@/lib/constants";

export type StatusCount = {
  status: ShipmentStatus;
  count: number;
};

export type TopArea = {
  id: number;
  name: string;
  shipmentCount: number;
  revenue: string;
};

export type DailyRevenue = {
  day: string;
  total: string;
};

export type ReportSummary = {
  totalShipments: number;
  deliveredShipments: number;
  deliveredRate: number;
  revenue: string;
  outstanding: string;
  statusCounts: StatusCount[];
  topAreas: TopArea[];
  dailyRevenue: DailyRevenue[];
};
