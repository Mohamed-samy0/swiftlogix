import type { ShipmentDetails } from "@/types/shipment";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { AddPaymentForm } from "./add-payment-form";

type AddPaymentDialogProps = {
  shipment: ShipmentDetails;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
};

export function AddPaymentDialog({
  shipment,
  open,
  onOpenChange,
  onSaved,
}: AddPaymentDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-5 rounded-[20px] p-6 sm:max-w-135">
        <div className="flex flex-col gap-1">
          <DialogTitle className="font-heading text-2xl font-bold tracking-[-0.02em]">
            Add payment
          </DialogTitle>
          <DialogDescription>
            {shipment.trackingNumber}, {shipment.customer.name}
          </DialogDescription>
        </div>

        <dl className="grid grid-cols-3 overflow-hidden rounded-[14px] bg-[#F8F9FC]">
          <div className="flex flex-col gap-0.5 px-4 py-3.5">
            <dt className="text-muted-foreground text-[13px]">Price</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {shipment.price}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5 border-l px-4 py-3.5">
            <dt className="text-muted-foreground text-[13px]">Paid</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {shipment.paid}
            </dd>
          </div>
          <div className="text-warning flex flex-col gap-0.5 border-l bg-[#FFF3D6] px-4 py-3.5">
            <dt className="text-[13px]">Remaining</dt>
            <dd className="text-lg font-bold tabular-nums">
              {shipment.remaining}
            </dd>
          </div>
        </dl>
        <AddPaymentForm
          shipment={shipment}
          onCancel={() => onOpenChange(false)}
          onSaved={() => {
            onOpenChange(false);
            onSaved();
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
