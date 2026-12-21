import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";

export default function ShipmentsPage() {
  return (
    <>
      <PageHeader
        title="Payments"
        description="Every amount collected, across all shipments."
      />
      <EmptyState
        title="No payments yet"
        description="Payments you add to shipments show up here."
      />
    </>
  );
}
