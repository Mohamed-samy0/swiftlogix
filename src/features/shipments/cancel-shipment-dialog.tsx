import { CircleX } from "lucide-react";
import type { ShipmentDetails } from "@/types/shipment";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ApiError, apiFetch } from "@/lib/api/client";
import { toast } from "sonner";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

type CancelShipmentDialogProps = {
  shipment: ShipmentDetails;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCancelled: () => void;
};

export function CancelShipmentDialog({
  shipment,
  open,
  onOpenChange,
  onCancelled,
}: CancelShipmentDialogProps) {
  const [isCancelling, setIsCancelling] = useState(false);
  const [reason, setReason] = useState("");

  async function cancelShipment() {
    setIsCancelling(true);
    try {
      await apiFetch(`/api/shipments/${shipment.id}/status`, {
        method: "POST",
        body: JSON.stringify({
          status: "CANCELLED",
          reason: reason.trim() || undefined,
        }),
      });
      onCancelled();
      onOpenChange(false);
      toast.success(`Shipment ${shipment.trackingNumber} cancelled`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        toast.error(error.message);
        onOpenChange(false);
        onCancelled();
      } else {
        toast.error("Couldn't cancel the shipment. Try again.");
      }
    } finally {
      setIsCancelling(false);
    }
  }
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-100! gap-3.5 rounded-[18px] p-6">
        <span className="bg-danger-soft text-danger flex size-11 items-center justify-center rounded-lg">
          <CircleX className="size-5.5" aria-hidden="true" />
        </span>

        <div className="flex flex-col gap-1.5">
          <AlertDialogTitle className="font-heading text-[21px] font-bold">
            Cancel shipment {shipment.trackingNumber}?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[15px] leading-normal">
            {shipment.customer.name} won&apos;t receive it, and no more payments
            can be added. This can&apos;t be undone.
          </AlertDialogDescription>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="cancel-reason" className="text-sm font-semibold">
              Reason
            </Label>
            <span className="text-muted-foreground text-sm">
              Optional, saved in the status history
            </span>
          </div>
          <Input
            id="cancel-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            maxLength={200}
            placeholder="For example: customer refused the parcel"
            className="h-11.5 rounded-lg border-[1.5px] bg-white px-3.5 text-[15px] md:text-[15px]"
          />
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <AlertDialogCancel className="h-11.5 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold">
            Keep shipment
          </AlertDialogCancel>
          <Button
            disabled={isCancelling}
            onClick={cancelShipment}
            className="bg-destructive hover:bg-destructive/90 h-11.5 rounded-lg px-5 text-[15px] font-semibold text-white"
          >
            Cancel shipment
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
