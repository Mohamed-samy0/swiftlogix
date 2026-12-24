import { CustomersView } from "@/features/customers/customers-view";
import { Suspense } from "react";

export default function CustomersPage() {
  return (
    <Suspense>
      <CustomersView />
    </Suspense>
  );
}
