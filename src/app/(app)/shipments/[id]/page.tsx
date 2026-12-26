import { ShipmentDetailsView } from "@/features/shipments/shipment-details-view";
import { Suspense } from "react";

export default function ShipmentDetailsPage() {
  return (
    <Suspense>
      <ShipmentDetailsView />
    </Suspense>
  );
}
