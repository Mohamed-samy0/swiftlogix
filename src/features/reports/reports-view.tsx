"use client";

import { useSearchParams } from "next/navigation";
import { ErrorState } from "@/components/error-state";
import { PageHeader } from "@/components/page-header";
import { TableSkeleton } from "@/components/table-skeleton";
import { useApi } from "@/hooks/use-api";
import { getDayStart } from "@/lib/day-start";
import { formatDate } from "@/lib/format";
import type { ReportSummary } from "@/types/report";
import { getLastDays, RangeButtons } from "./range-buttons";
import { SummaryCards } from "./summary-cards";
import { StatusCard } from "./status-card";

export function ReportsView() {
  const searchParams = useSearchParams();
  const last30Days = getLastDays(30);
  const from = searchParams.get("from") || last30Days.from;
  const to = searchParams.get("to") || last30Days.to;

  const query = new URLSearchParams({
    from: getDayStart(from),
    before: getDayStart(to, 1),
  });

  const { data, error, reload } = useApi<ReportSummary>(
    `/api/reports/summary?${query}`,
  );

  function setRange(newFrom: string, newTo: string) {
    const params = new URLSearchParams(searchParams);
    params.set("from", newFrom);
    params.set("to", newTo);
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  let content = <TableSkeleton label="Loading summary" />;

  if (error) {
    content = <ErrorState title="Reports didn't load" onRetry={reload} />;
  } else if (data) {
    content = (
      <div className="flex flex-col gap-6">
        <SummaryCards summary={data} />
        <StatusCard
          statusCounts={data.statusCounts}
          total={data.totalShipments}
        />
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Reports"
        description={`${formatDate(from)} – ${formatDate(to)}`}
        action={<RangeButtons from={from} to={to} onChange={setRange} />}
      />
      {content}
    </>
  );
}
