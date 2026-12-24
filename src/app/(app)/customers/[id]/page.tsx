import { CustomerDetailsView } from "@/features/customers/customer-details-view";
import { Suspense } from "react";

export default function CustomerDetailsPage() {
  return (
    <Suspense>
      <CustomerDetailsView />
    </Suspense>
  );
}
