import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ApiError, apiFetch } from "@/lib/api/client";
import type { ShipmentDetails } from "@/types/shipment";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";

type DeleteShipmentDialogProps = {
  shipment: ShipmentDetails;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function DeleteShipmentDialog({
  shipment,
  open,
  onOpenChange,
}: DeleteShipmentDialogProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isDeleting, setIsDeleting] = useState(false);

  async function deleteShipment() {
    setIsDeleting(true);
    try {
      await apiFetch(`/api/shipments/${shipment.id}`, { method: "DELETE" });
      toast.success(`Shipment ${shipment.trackingNumber} deleted`);
      queryClient.invalidateQueries({ refetchType: "none" });
      router.push("/shipments");
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        toast.error(error.message);
        queryClient.invalidateQueries();
        router.push(`/shipments/${shipment.id}`);
      } else {
        toast.error("Couldn't delete the shipment. Try again.");
      }
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-85! gap-3.5 rounded-[18px] p-5.5">
        <span className="bg-danger-soft text-danger flex size-11 items-center justify-center rounded-lg">
          <Trash2 className="size-5.5" aria-hidden="true" />
        </span>

        <div className="flex flex-col gap-1.5">
          <AlertDialogTitle className="font-heading text-xl font-bold">
            Delete shipment {shipment.trackingNumber}?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[15px] leading-normal">
            The shipment and its status history will be removed. This can&apos;t
            be undone.
          </AlertDialogDescription>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <AlertDialogCancel className="h-11 rounded-lg border-[1.5px] bg-white px-4.5 text-[15px] font-semibold">
            Cancel
          </AlertDialogCancel>
          <Button
            disabled={isDeleting}
            onClick={deleteShipment}
            className="bg-destructive hover:bg-destructive/90 h-11 rounded-lg px-4.5 text-[15px] font-semibold text-white"
          >
            Delete shipment
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
