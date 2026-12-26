import { EditShipmentView } from "@/features/shipments/edit-shipment-view";
import { Suspense } from "react";

export default function EditShipmentPage() {
  return (
    <Suspense>
      <EditShipmentView />
    </Suspense>
  );
}
