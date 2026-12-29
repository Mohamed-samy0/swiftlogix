import { PageHeader } from "@/components/page-header";
import { ReportsView } from "@/features/reports/reports-view";

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports"
        description="See how shipments and payments add up over time."
      />
      <ReportsView />
    </>
  );
}
