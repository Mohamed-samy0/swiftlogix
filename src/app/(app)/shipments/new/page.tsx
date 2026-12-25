import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ShipmentSummary } from "@/features/shipments/shipment-summary";

export default function NewShipmentPage() {
  return (
    <div className="flex flex-col gap-6">
      <Link
        href={"/shipments"}
        className="text-primary hover:text-accent-foreground flex items-center gap-1.5 self-start text-sm font-semibold"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        Shipments
      </Link>
      <h1 className="font-heading text-[30px] leading-tight font-bold tracking-[-0.03em] md:text-[34px]">
        New shipment
      </h1>
      <div className="flex flex-wrap items-start gap-6">
        <section className="flex-[3_1_460px] rounded-[18px] border bg-white p-7">
          Form
        </section>
        <ShipmentSummary deliverTo={null} />
      </div>
    </div>
  );
}
