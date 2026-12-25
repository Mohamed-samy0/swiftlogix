"use client";

import Link from "next/link";
import type { ShipmentListItem } from "@/types/shipment";
import { useApi } from "@/hooks/use-api";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { TableSkeleton } from "@/components/table-skeleton";
import { ShipmentsTable } from "./shipments-table";
import { useSearchParams } from "next/navigation";
import { parsePage } from "@/lib/parse-page";
import { Pagination } from "@/components/pagination";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { SHIPMENT_STATUSES } from "@/lib/constants";
import { STATUS_STYLES } from "@/components/status-badge";

const PAGE_SIZE = 8;

export function ShipmentsView() {
  const searchParams = useSearchParams();
  const page = parsePage(searchParams.get("page"));
  const status = searchParams.get("status") ?? "";

  const { data, error, isLoading, reload, isUpdating } = useApi<{
    items: ShipmentListItem[];
    total: number;
  }>(
    `/api/shipments?pageSize=${PAGE_SIZE}&page=${page}&status=${encodeURIComponent(status)}`,
  );
  const shipments = data?.items ?? [];
  const total = data?.total ?? 0;
  const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const isPastLastPage = !!data && !isUpdating && page > lastPage;

  function setPage(newPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  function setStatus(newStatus: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("status", newStatus);
    params.set("page", "1");
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  useEffect(() => {
    if (!isPastLastPage) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(lastPage));
    window.history.replaceState(null, "", `?${params.toString()}`);
  }, [isPastLastPage, lastPage, searchParams]);

  let content = <ShipmentsTable shipments={shipments} />;

  if (isLoading || isPastLastPage || (isUpdating && shipments.length === 0)) {
    content = <TableSkeleton label="Loading shipments" />;
  } else if (error) {
    content = <ErrorState title="Shipments didn't load" onRetry={reload} />;
  } else if (shipments.length === 0) {
    content = (
      <EmptyState
        title="No shipments yet"
        description="Create your first shipment and track it from pickup to delivery."
        action={
          <Button
            asChild
            className="h-11 rounded-xl px-4.5 text-[15px] font-semibold"
          >
            <Link href="/shipments/new">New shipment</Link>
          </Button>
        }
      />
    );
  }

  return (
    <section className="overflow-hidden rounded-[18px] border bg-white">
      <div className="flex flex-wrap gap-3 border-b p-4">
        <select
          aria-label="Status"
          className="border-input h-11 rounded-[11px] border bg-white px-3 text-[15px]"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="">All statuses</option>
          {SHIPMENT_STATUSES.map((value) => (
            <option key={value} value={value}>
              {STATUS_STYLES[value].label}
            </option>
          ))}
        </select>
      </div>
      <div
        aria-busy={isUpdating}
        className={cn("*:rounded-none *:border-0", isUpdating && "opacity-50")}
      >
        {content}
      </div>
      {!error && total > 0 && (
        <Pagination
          page={page}
          pageSize={PAGE_SIZE}
          total={total}
          label="shipments"
          onPageChange={setPage}
        />
      )}
    </section>
  );
}
