import type { ShipmentDetails } from "@/types/shipment";
import { formatDateTime } from "@/lib/format";
import { PaymentBadge } from "@/components/payment-badge";
import { Button } from "@/components/ui/button";
import { AddPaymentDialog } from "./add-payment-dialog";
import { useState } from "react";
import { METHOD_LABELS } from "@/lib/constants";

export function ShipmentPaymentsCard({
  shipment,
  onChanged,
}: {
  shipment: ShipmentDetails;
  onChanged: () => void;
}) {
  const [isAddOpen, setIsAddOpen] = useState(false);

  const price = Number(shipment.price);
  const paid = Number(shipment.paid);
  const paidPercent = price > 0 ? (paid / price) * 100 : 100;
  const isFullyPaid = Number(shipment.remaining) <= 0;

  return (
    <section className="flex flex-[2_1_320px] flex-col gap-4.5 rounded-[18px] border bg-white px-6.5 py-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading text-[22px] font-bold tracking-[-0.02em]">
          Payments
        </h2>
        <PaymentBadge status={shipment.paymentStatus} />
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-muted-foreground text-sm">
            Paid of {shipment.price} EGP
          </span>
          <span className="font-heading text-[30px] leading-none font-bold tracking-[-0.02em] tabular-nums">
            {shipment.paid}
          </span>
        </div>
        <div
          aria-hidden="true"
          className="h-2 overflow-hidden rounded bg-[#E2E6EF]"
        >
          <div
            className="bg-primary h-full rounded"
            style={{ width: `${paidPercent}%` }}
          />
        </div>
        {Number(shipment.remaining) > 0 && (
          <span className="text-warning text-sm font-semibold">
            {shipment.remaining} EGP remaining
          </span>
        )}
      </div>

      {shipment.payments.length > 0 && (
        <ul className="flex flex-col border-t border-[#EEF0F6]">
          {shipment.payments.map((payment) => (
            <li
              key={payment.id}
              className="flex justify-between gap-3 border-b border-[#EEF0F6] py-3 text-[15px] font-semibold"
            >
              <span className="flex flex-col gap-0.5">
                {METHOD_LABELS[payment.method]}
                <span className="text-muted-foreground text-[13px] font-normal">
                  {formatDateTime(payment.paidAt)}
                  {payment.note && `, ${payment.note}`}
                </span>
              </span>
              <span className="tabular-nums">{payment.amount}</span>
            </li>
          ))}
        </ul>
      )}
      {shipment.status !== "CANCELLED" && (
        <Button
          variant="outline"
          disabled={isFullyPaid}
          onClick={() => setIsAddOpen(true)}
          className="border-primary text-primary hover:bg-accent hover:text-accent-foreground h-11.5 rounded-lg border-[1.5px] bg-white text-[15px] font-semibold"
        >
          {isFullyPaid ? "Fully paid" : "Add payment"}
        </Button>
      )}
      <AddPaymentDialog
        shipment={shipment}
        open={isAddOpen}
        onOpenChange={setIsAddOpen}
        onSaved={onChanged}
      />
    </section>
  );
}
