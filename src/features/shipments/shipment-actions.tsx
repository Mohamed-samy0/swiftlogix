import { STATUS_STYLES } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { ApiError, apiFetch } from "@/lib/api/client";
import { canTransition, getNextStatus } from "@/lib/shipment-status";
import type { ShipmentDetails } from "@/types/shipment";
import { useState } from "react";
import { toast } from "sonner";
import { CancelShipmentDialog } from "./cancel-shipment-dialog";
import Link from "next/link";

type ShipmentActionsProps = {
  shipment: ShipmentDetails;
  onChanged: () => void;
};

export function ShipmentActions({ shipment, onChanged }: ShipmentActionsProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const nextStatus = getNextStatus(shipment.status);

  if (!nextStatus) {
    return null;
  }
  const label = STATUS_STYLES[nextStatus].label.toLowerCase();
  const canCancel = canTransition(shipment.status, "CANCELLED");
  const canEdit = shipment.status === "PENDING";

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
    <div className="flex flex-wrap gap-2.5">
      {canEdit && (
        <Button
          asChild
          variant="outline"
          className="h-11.5 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold"
        >
          <Link href={`/shipments/${shipment.id}/edit`}>Edit</Link>
        </Button>
      )}
      {canCancel && (
        <Button
          onClick={() => setIsCancelOpen(true)}
          variant="outline"
          className="text-danger hover:bg-danger-soft hover:text-danger h-11.5 rounded-lg border-[1.5px] border-[#F3B8B3] bg-white px-5 text-[15px] font-semibold"
        >
          Cancel shipment
        </Button>
      )}
      <Button
        disabled={isSaving}
        onClick={moveToNext}
        className="h-11.5 rounded-lg px-5 text-[15px] font-semibold"
      >
        Mark as {label}
      </Button>
      <CancelShipmentDialog
        shipment={shipment}
        open={isCancelOpen}
        onOpenChange={setIsCancelOpen}
        onCancelled={onChanged}
      />
    </div>
  );
}
