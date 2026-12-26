import type { ShipmentStatus } from "@/lib/constants";

const NEXT_STATUSES: Record<ShipmentStatus, ShipmentStatus[]> = {
  PENDING: ["PICKED_UP", "CANCELLED"],
  PICKED_UP: ["IN_TRANSIT", "CANCELLED"],
  IN_TRANSIT: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

export function canTransition(
  from: ShipmentStatus,
  to: ShipmentStatus,
): boolean {
  return NEXT_STATUSES[from].includes(to);
}

export function getNextStatus(status: ShipmentStatus) {
  return NEXT_STATUSES[status].find((next) => next !== "CANCELLED") ?? null;
}
