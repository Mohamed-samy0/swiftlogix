import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { FreshPage } from "@/components/fresh-page";
import { Suspense } from "react";
import { NewShipmentView } from "@/features/shipments/new-shipment-view";

export const metadata = { title: "New shipment" };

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
      <FreshPage>
        <Suspense>
          <NewShipmentView />
        </Suspense>
      </FreshPage>
    </div>
  );
}
