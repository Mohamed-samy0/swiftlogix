import { STATUS_STYLES } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";
import { getNextStatus } from "@/lib/shipment-status";
import type { ShipmentDetails } from "@/types/shipment";

type ShipmentActionsProps = {
  shipment: ShipmentDetails;
  onChanged: () => void;
};

export function ShipmentActions({ shipment, onChanged }: ShipmentActionsProps) {
  const nextStatus = getNextStatus(shipment.status);

  if (!nextStatus) {
    return null;
  }
  const label = STATUS_STYLES[nextStatus].label.toLowerCase();

  async function moveToNext() {
    await apiFetch(`/api/shipments/${shipment.id}/status`, {
      method: "POST",
      body: JSON.stringify({ status: nextStatus }),
    });
    onChanged();
  }

  return (
    <Button
      onClick={moveToNext}
      className="h-11.5 rounded-lg px-5 text-[15px] font-semibold"
    >
      Mark as {label}
    </Button>
  );
}
