import type { ReactNode } from "react";
import Link from "next/link";
import type { ShipmentDetails } from "@/types/shipment";
import { formatPhone } from "@/lib/format";

function InfoItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-muted-foreground text-[13px]">{label}</dt>
      <dd className="text-base wrap-break-word tabular-nums">{children}</dd>
    </div>
  );
}

export function ShipmentInfoCard({ shipment }: { shipment: ShipmentDetails }) {
  return (
    <section className="flex flex-[3_1_420px] flex-col gap-5 rounded-[18px] border bg-white px-6.5 py-6">
      <h2 className="font-heading text-[22px] font-bold tracking-[-0.02em]">
        Shipment details
      </h2>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4.5">
        <InfoItem label="Customer">
          <Link
            href={`/customers/${shipment.customer.id}`}
            className="font-semibold underline"
          >
            {shipment.customer.name}
          </Link>
        </InfoItem>
        <InfoItem label="Phone">
          {formatPhone(shipment.customer.phone)}
        </InfoItem>
        <InfoItem label="Destination area">{shipment.areaName}</InfoItem>
        <InfoItem label="Address">{shipment.customer.address}</InfoItem>
        <InfoItem label="Description">{shipment.description}</InfoItem>
        <InfoItem label="Weight">{Number(shipment.weightKg)} kg</InfoItem>
      </dl>
    </section>
  );
}
