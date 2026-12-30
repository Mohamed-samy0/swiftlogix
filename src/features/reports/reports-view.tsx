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
import { TopAreasCard } from "./top-areas-card";
import { cn } from "@/lib/utils";
import { EmptyPeriod } from "./empty-period";
import { parseISO } from "date-fns";
import { RevenueCard } from "./revenue-card";
import { fillDays } from "@/lib/fill-days";

export function ReportsView() {
  const searchParams = useSearchParams();
  const last30Days = getLastDays(30);
  let from = searchParams.get("from") || last30Days.from;
  let to = searchParams.get("to") || last30Days.to;

  if (!getDayStart(from) || !getDayStart(to) || parseISO(from) > parseISO(to)) {
    from = last30Days.from;
    to = last30Days.to;
  }

  const query = new URLSearchParams({
    from: getDayStart(from),
    before: getDayStart(to, 1),
  });

  const { data, error, isUpdating, reload } = useApi<ReportSummary>(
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
      <div
        aria-busy={isUpdating}
        className={cn("flex flex-col gap-6", isUpdating && "opacity-50")}
      >
        <SummaryCards summary={data} />
        {data.totalShipments === 0 ? (
          <EmptyPeriod
            onShowLast30Days={() => setRange(last30Days.from, last30Days.to)}
          />
        ) : (
          <>
            <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <RevenueCard days={fillDays(data.dailyRevenue, from, to)} />
              <StatusCard
                statusCounts={data.statusCounts}
                total={data.totalShipments}
              />
            </div>
            <TopAreasCard areas={data.topAreas} />
          </>
        )}
      </div>
    );
  }

  const period =
    from === to ? formatDate(from) : `${formatDate(from)} – ${formatDate(to)}`;

  return (
    <>
      <PageHeader
        title="Reports"
        description={period}
        action={<RangeButtons from={from} to={to} onChange={setRange} />}
      />
      {content}
    </>
  );
}
