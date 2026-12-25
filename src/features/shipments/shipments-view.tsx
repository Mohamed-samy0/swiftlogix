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
import { useEffect, useState } from "react";
import { SHIPMENT_STATUSES } from "@/lib/constants";
import { STATUS_STYLES } from "@/components/status-badge";
import type { Area } from "@/types/area";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const PAGE_SIZE = 8;

export function ShipmentsView() {
  const searchParams = useSearchParams();
  const page = parsePage(searchParams.get("page"));
  const status = searchParams.get("status") ?? "";
  const areaId = searchParams.get("areaId") ?? "";
  const debouncedSearch = searchParams.get("q") ?? "";
  const [draft, setDraft] = useState<string | null>(null);
  const search = draft ?? debouncedSearch;

  if (draft === debouncedSearch) setDraft(null);

  const { data, error, isLoading, reload, isUpdating } = useApi<{
    items: ShipmentListItem[];
    total: number;
  }>(
    `/api/shipments?search=${encodeURIComponent(debouncedSearch)}&pageSize=${PAGE_SIZE}&page=${page}&status=${encodeURIComponent(status)}&areaId=${encodeURIComponent(areaId)}`,
  );
  const shipments = data?.items ?? [];
  const total = data?.total ?? 0;
  const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const isPastLastPage = !!data && !isUpdating && page > lastPage;
  const areasRequest = useApi<{ areas: Area[] }>("/api/areas");
  const areas = areasRequest.data?.areas ?? [];

  function setPage(newPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  function setFilter(name: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    params.set("page", "1");
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  useEffect(() => {
    if (draft === null) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("q", draft);
      params.set("page", "1");
      window.history.replaceState(null, "", `?${params.toString()}`);
    }, 300);

    return () => clearTimeout(timer);
  }, [draft, searchParams]);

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
  } else if (shipments.length === 0 && (debouncedSearch || status || areaId)) {
    content = (
      <EmptyState
        title="No shipments found"
        description="Try another search, status or area."
      />
    );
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
        <div className="relative flex-1 basis-65">
          <Search
            className="text-muted-foreground absolute top-3.25 left-3.5 size-4.5"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search shipments"
            placeholder="Search tracking number or customer"
            value={search}
            onChange={(event) => setDraft(event.target.value)}
            className="h-11 rounded-[11px] bg-white pl-10.5 text-[15px]"
          />
        </div>
        <select
          aria-label="Status"
          className="border-input h-11 rounded-[11px] border bg-white px-3 text-[15px]"
          value={status}
          onChange={(event) => setFilter("status", event.target.value)}
        >
          <option value="">All statuses</option>
          {SHIPMENT_STATUSES.map((value) => (
            <option key={value} value={value}>
              {STATUS_STYLES[value].label}
            </option>
          ))}
        </select>
        <select
          aria-label="Area"
          className="border-input h-11 rounded-[11px] border bg-white px-3 text-[15px]"
          value={areaId}
          onChange={(event) => setFilter("areaId", event.target.value)}
        >
          <option value="">All areas</option>
          {areas.map((area) => (
            <option key={area.id} value={area.id}>
              {area.name}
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
