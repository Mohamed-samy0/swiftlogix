import { apiFetch } from "@/lib/api/client";
import type { ReportSummary } from "@/types/report";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useReports(query: URLSearchParams) {
  const path = `/api/reports/summary?${query}`;

  return useQuery({
    queryKey: ["reports", path],
    queryFn: () => apiFetch<ReportSummary>(path),
    placeholderData: keepPreviousData,
  });
}
