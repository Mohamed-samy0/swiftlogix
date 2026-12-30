import { CustomerDetailsView } from "@/features/customers/customer-details-view";
import { Suspense } from "react";

export const metadata = { title: "Customer details" };

export default function CustomerDetailsPage() {
  return (
    <Suspense>
      <CustomerDetailsView />
    </Suspense>
  );
}
