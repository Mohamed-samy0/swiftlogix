"use client";

import type { Area } from "@/types/area";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { ApiError, apiFetch } from "@/lib/api/client";
import { toast } from "sonner";
import { MapPin, Trash2 } from "lucide-react";

type DeleteAreaDialogProps = {
  area: Area | null;
  onClose: () => void;
  onDeleted: () => void;
  onTurnOff: (area: Area) => void;
};

export function DeleteAreaDialog({
  area,
  onClose,
  onDeleted,
  onTurnOff,
}: DeleteAreaDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [blockedReason, setBlockedReason] = useState<string | null>(null);

  async function handleDelete() {
    if (!area) return;
    setIsDeleting(true);
    try {
      await apiFetch(`/api/areas/${area.id}`, {
        method: "DELETE",
      });
      onDeleted();
      toast.success(`${area.name} deleted successfully.`);
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setBlockedReason(error.message);
      } else {
        toast.error(`Couldn't delete ${area.name}. Try again.`);
      }
    } finally {
      setIsDeleting(false);
    }
  }

  function handleClose() {
    setBlockedReason(null);
    onClose();
  }

  function handleTurnOff() {
    if (!area) return;
    onTurnOff(area);
    handleClose();
  }
  return (
    <AlertDialog open={area !== null} onOpenChange={handleClose}>
      <AlertDialogContent className="max-w-85! gap-3.5 rounded-[18px] p-5.5">
        {blockedReason ? (
          <span className="bg-warning-soft text-warning flex size-11 items-center justify-center rounded-xl">
            <MapPin className="size-5.5" aria-hidden="true" />
          </span>
        ) : (
          <span className="bg-danger-soft text-danger flex size-11 items-center justify-center rounded-xl">
            <Trash2 className="size-5.5" aria-hidden="true" />
          </span>
        )}

        <div className="flex flex-col gap-1.5">
          <AlertDialogTitle className="font-heading text-xl font-bold">
            {blockedReason
              ? `${area?.name} can't be deleted`
              : `Delete ${area?.name}?`}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[15px] leading-normal">
            {blockedReason
              ? `${blockedReason}.${area?.isActive ? " You can turn this area off instead." : ""}`
              : "The area will be removed. This can't be undone."}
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
              Delete area
            </Button>
          )}
          {blockedReason && area?.isActive && (
            <Button
              onClick={handleTurnOff}
              className="h-11 rounded-xl px-4.5 text-[15px] font-semibold"
            >
              Turn off area
            </Button>
          )}
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
