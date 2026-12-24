import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { CustomerForm } from "./customer-form";
import type { Area } from "@/types/area";
import type { Customer } from "@/types/customer";

type CustomerFormDialogProps = {
  open: boolean;
  areas: Area[];
  customer: Customer | null;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
};

export function CustomerFormDialog({
  open,
  areas,
  customer,
  onSaved,
  onOpenChange,
}: CustomerFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-5 rounded-[20px] p-6 sm:max-w-130">
        <div className="flex flex-col gap-1">
          <DialogTitle className="font-heading text-2xl font-bold tracking-[-0.02em]">
            {customer ? "Edit customer" : "New customer"}
          </DialogTitle>
          <DialogDescription>
            {customer
              ? "Update this customer's details."
              : "Add someone you deliver to."}
          </DialogDescription>
        </div>
        <CustomerForm
          areas={areas}
          onSaved={onSaved}
          onCancel={() => onOpenChange(false)}
          customer={customer}
        />
      </DialogContent>
    </Dialog>
  );
}
