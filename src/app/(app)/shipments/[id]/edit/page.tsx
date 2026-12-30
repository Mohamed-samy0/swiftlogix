import { FreshPage } from "@/components/fresh-page";
import { EditShipmentView } from "@/features/shipments/edit-shipment-view";
import { Suspense } from "react";

export const metadata = { title: "Edit shipment" };

export default function EditShipmentPage() {
  return (
    <Suspense>
      <FreshPage>
        <EditShipmentView />
      </FreshPage>
    </Suspense>
  );
}
