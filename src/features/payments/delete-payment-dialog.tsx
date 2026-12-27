import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import type { PaymentListItem } from "@/types/payment";
import { useState } from "react";
import { ApiError, apiFetch } from "@/lib/api/client";
import { toast } from "sonner";

type DeletePaymentDialogProps = {
  payment: PaymentListItem | null;
  onClose: () => void;
  onDelete: () => void;
};

export function DeletePaymentDialog({
  payment,
  onClose,
  onDelete,
}: DeletePaymentDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function deletePayment() {
    if (!payment) return;
    setIsDeleting(true);
    try {
      await apiFetch(`/api/payments/${payment.id}`, {
        method: "DELETE",
      });
      toast.success("Payment deleted successfully");
      onDelete();
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        toast.error("This payment was already deleted.");
        onDelete();
      } else {
        toast.error("Couldn't delete the payment. Try again.");
      }
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <AlertDialog open={payment !== null} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-85! gap-3.5 rounded-[18px] p-5.5">
        <span className="bg-danger-soft text-danger flex size-11 items-center justify-center rounded-lg">
          <Trash2 className="size-5.5" aria-hidden="true" />
        </span>

        <div className="flex flex-col gap-1.5">
          <AlertDialogTitle className="font-heading text-xl font-bold">
            Delete this {payment?.amount} EGP payment?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[15px] leading-normal">
            It will be removed from {payment?.trackingNumber}, and its remaining
            balance will go up. This can&apos;t be undone.
          </AlertDialogDescription>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <AlertDialogCancel className="h-11 rounded-lg border-[1.5px] bg-white px-4.5 text-[15px] font-semibold">
            Cancel
          </AlertDialogCancel>
          <Button
            disabled={isDeleting}
            onClick={deletePayment}
            className="bg-destructive hover:bg-destructive/90 h-11 rounded-lg px-4.5 text-[15px] font-semibold text-white"
          >
            Delete payment
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
