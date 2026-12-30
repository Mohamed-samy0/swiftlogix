import { ShipmentDetailsView } from "@/features/shipments/shipment-details-view";
import { Suspense } from "react";

export const metadata = { title: "Shipment details" };

export default function ShipmentDetailsPage() {
  return (
    <Suspense>
      <ShipmentDetailsView />
    </Suspense>
  );
}
