"use client";

import { useState } from "react";
import { Trash2, User } from "lucide-react";
import { toast } from "sonner";
import { ApiError, apiFetch } from "@/lib/api/client";
import type { Customer } from "@/types/customer";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

type DeleteCustomerDialogProps = {
  customer: Customer | null;
  onClose: () => void;
  onDeleted: () => void;
};

export function DeleteCustomerDialog({
  customer,
  onClose,
  onDeleted,
}: DeleteCustomerDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [blockedReason, setBlockedReason] = useState<string | null>(null);

  async function handleDelete() {
    if (!customer) return;
    setIsDeleting(true);
    try {
      await apiFetch(`/api/customers/${customer.id}`, {
        method: "DELETE",
      });
      onDeleted();
      toast.success(`${customer.name} deleted`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setBlockedReason(error.message);
      } else {
        toast.error(`Couldn't delete ${customer.name}. Try again.`);
      }
    } finally {
      setIsDeleting(false);
    }
  }

  function handleClose() {
    setBlockedReason(null);
    onClose();
  }

  return (
    <AlertDialog open={customer !== null} onOpenChange={handleClose}>
      <AlertDialogContent className="max-w-85! gap-3.5 rounded-[18px] p-5.5">
        {blockedReason ? (
          <span className="bg-warning-soft text-warning flex size-11 items-center justify-center rounded-xl">
            <User className="size-5.5" aria-hidden="true" />
          </span>
        ) : (
          <span className="bg-danger-soft text-danger flex size-11 items-center justify-center rounded-xl">
            <Trash2 className="size-5.5" aria-hidden="true" />
          </span>
        )}

        <div className="flex flex-col gap-1.5">
          <AlertDialogTitle className="font-heading text-xl font-bold">
            {blockedReason
              ? `${customer?.name} can't be deleted`
              : `Delete ${customer?.name}?`}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[15px] leading-normal">
            {blockedReason
              ? `${blockedReason}.`
              : "The customer will be removed. This can't be undone."}
          </AlertDialogDescription>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <AlertDialogCancel className="h-11 rounded-xl bg-white px-4.5 text-[15px] font-semibold">
            {blockedReason ? "Close" : "Cancel"}
          </AlertDialogCancel>
          {!blockedReason && (
            <Button
              variant="destructive"
              disabled={isDeleting}
              onClick={handleDelete}
              className="bg-destructive hover:bg-destructive/90 h-11 rounded-xl px-4.5 text-[15px] font-semibold text-white"
            >
              Delete customer
            </Button>
          )}
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
