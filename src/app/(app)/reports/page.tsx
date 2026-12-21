import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";

export default function ShipmentsPage() {
  return (
    <>
      <PageHeader
        title="Reports"
        description="See how shipments and payments add up over time."
      />
      <EmptyState
        title="No data yet"
        description="Reports fill in once shipments start moving."
      />
    </>
  );
}
