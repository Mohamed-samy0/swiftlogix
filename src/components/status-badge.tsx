import { Badge } from "@/components/ui/badge";
import type { ShipmentStatus } from "@/lib/constants";

export const STATUS_STYLES: Record<
  ShipmentStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pending",
    className: "bg-secondary text-muted-foreground",
  },
  PICKED_UP: { label: "Picked up", className: "bg-violet-soft text-violet" },
  IN_TRANSIT: { label: "In transit", className: "bg-info-soft text-info" },
  DELIVERED: { label: "Delivered", className: "bg-success-soft text-success" },
  CANCELLED: { label: "Cancelled", className: "bg-danger-soft text-danger" },
};

export function StatusBadge({ status }: { status: ShipmentStatus }) {
  const { label, className } = STATUS_STYLES[status];

  return (
    <Badge className={className}>
      <span className="size-2 rounded-full bg-current" />
      {label}
    </Badge>
  );
}
