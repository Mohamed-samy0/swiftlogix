"use client";

import type { Area } from "@/types/area";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";
import { apiFetch } from "@/lib/api/client";
import { toast } from "sonner";

type DeleteAreaDialogProps = {
  area: Area | null;
  onClose: () => void;
  onDeleted: () => void;
};

export function DeleteAreaDialog({
  area,
  onClose,
  onDeleted,
}: DeleteAreaDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    if (!area) return;
    setIsDeleting(true);
    try {
      await apiFetch(`/api/areas/${area.id}`, {
        method: "DELETE",
      });
      onDeleted();
      toast.success(`${area.name} deleted successfully.`);
    } catch {
      toast.error(`Couldn't delete ${area.name}. Try again.`);
    } finally {
      setIsDeleting(false);
    }
  }
  return (
    <AlertDialog open={area !== null} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogTitle>Delete {area?.name}?</AlertDialogTitle>
        <AlertDialogDescription>
          The area will be removed. This can&apos;t be undone.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button
            variant="destructive"
            disabled={isDeleting}
            onClick={handleDelete}
          >
            Delete area
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
