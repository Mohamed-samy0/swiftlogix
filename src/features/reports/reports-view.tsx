"use client";

import { ErrorState } from "@/components/error-state";
import { TableSkeleton } from "@/components/table-skeleton";
import { useApi } from "@/hooks/use-api";
import type { ReportSummary } from "@/types/report";
import { SummaryCards } from "./summary-cards";

export function ReportsView() {
  const { data, error, reload } = useApi<ReportSummary>("/api/reports/summary");

  if (error) {
    return <ErrorState title="Reports didn't load" onRetry={reload} />;
  }
  if (!data) return <TableSkeleton label="Loading summary" />;

  return <SummaryCards summary={data} />;
}
