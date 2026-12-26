import { STATUS_STYLES } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { ApiError, apiFetch } from "@/lib/api/client";
import { getNextStatus } from "@/lib/shipment-status";
import type { ShipmentDetails } from "@/types/shipment";
import { useState } from "react";
import { toast } from "sonner";

type ShipmentActionsProps = {
  shipment: ShipmentDetails;
  onChanged: () => void;
};

export function ShipmentActions({ shipment, onChanged }: ShipmentActionsProps) {
  const [isSaving, setIsSaving] = useState(false);
  const nextStatus = getNextStatus(shipment.status);

  if (!nextStatus) {
    return null;
  }
  const label = STATUS_STYLES[nextStatus].label.toLowerCase();

  async function moveToNext() {
    setIsSaving(true);
    try {
      await apiFetch(`/api/shipments/${shipment.id}/status`, {
        method: "POST",
        body: JSON.stringify({ status: nextStatus }),
      });
      onChanged();

      toast.success(`Shipment marked as ${label}`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        toast.error(error.message);
        onChanged();
      } else {
        toast.error("Couldn't update the shipment. Try again.");
      }
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Button
      disabled={isSaving}
      onClick={moveToNext}
      className="h-11.5 rounded-lg px-5 text-[15px] font-semibold"
    >
      Mark as {label}
    </Button>
  );
}
