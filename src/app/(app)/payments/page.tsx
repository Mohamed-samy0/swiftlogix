import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { PaymentsView } from "@/features/payments/payments-view";
export const metadata = { title: "Payments" };

export default function PaymentsPage() {
  return (
    <>
      <PageHeader
        title="Payments"
        description="Every amount collected, across all shipments."
      />
      <Suspense>
        <PaymentsView />
      </Suspense>
    </>
  );
}
