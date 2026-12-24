"use client";

import { apiFetch } from "@/lib/api/client";
import { Customer } from "@/types/customer";
import { useEffect, useState } from "react";
import { CustomersTable } from "./customers-table";
import { TableSkeleton } from "@/components/table-skeleton";
import { ErrorState } from "@/components/error-state";
import { PageHeader } from "@/components/page-header";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/empty-state";
import { Area } from "@/types/area";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";

const PAGE_SIZE = 10;

export function CustomersView() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [areas, setAreas] = useState<Area[]>([]);
  const [total, setTotal] = useState(0);
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const areaId = searchParams.get("areaId") || "";
  const debouncedSearch = searchParams.get("q") ?? "";
  const [search, setSearch] = useState(debouncedSearch);

  function setPage(newPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  function setAreaId(newAreaId: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("areaId", newAreaId);
    params.set("page", "1");
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  function reload() {
    setIsLoading(true);
    setHasError(false);
    setReloadKey((prevKey) => prevKey + 1);
  }

  useEffect(() => {
    if (search === debouncedSearch) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("q", search);
      params.set("page", "1");
      window.history.replaceState(null, "", `?${params.toString()}`);
    }, 300);

    return () => clearTimeout(timer);
  }, [search, debouncedSearch, searchParams]);

  useEffect(() => {
    let ignore = false;
    async function loadCustomers() {
      try {
        const data = await apiFetch<{ items: Customer[]; total: number }>(
          `/api/customers?search=${encodeURIComponent(debouncedSearch)}&areaId=${areaId}&page=${page}&pageSize=${PAGE_SIZE}`,
        );
        if (ignore) return;
        setCustomers(data.items);
        setTotal(data.total);
        setIsLoading(false);
        setHasError(false);
      } catch {
        if (ignore) return;
        setIsLoading(false);
        setHasError(true);
      }
    }

    loadCustomers();
    return () => {
      ignore = true;
    };
  }, [reloadKey, debouncedSearch, areaId, page]);

  useEffect(() => {
    async function loadAreas() {
      try {
        const data = await apiFetch<{ areas: Area[] }>("/api/areas");
        setAreas(data.areas);
      } catch {
        setAreas([]);
      }
    }
    loadAreas();
  }, []);

  const from = (page - 1) * PAGE_SIZE + 1;
  const to = Math.min(page * PAGE_SIZE, total);
  const totalPages = Math.ceil(total / PAGE_SIZE);
  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  let content = <CustomersTable customers={customers} />;
  if (isLoading) {
    content = <TableSkeleton label="Loading customers" />;
  } else if (hasError) {
    content = <ErrorState title="Customers didn't load" onRetry={reload} />;
  } else if (customers.length === 0) {
    content =
      debouncedSearch || areaId ? (
        <EmptyState
          title="No customers found"
          description="Try another search or area."
        />
      ) : (
        <EmptyState
          title="No customers yet"
          description="Add the first person you deliver to."
        />
      );
  }

  return (
    <>
      <PageHeader
        title="Customers"
        description="Everyone you deliver to, with their shipments and payments."
      />
      <section className="overflow-hidden rounded-[18px] border bg-white">
        <div className="flex flex-wrap gap-3 border-b p-4">
          <div className="relative flex-1 basis-65">
            <Search
              className="text-muted-foreground absolute top-3.25 left-3.5 size-4.5"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Search name, phone or email"
              placeholder="Search name, phone or email"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
              }}
              className="h-11 rounded-[11px] bg-white pl-10.5 text-[15px]"
            />
          </div>
          <select
            aria-label="Area"
            className="border-input h-11 rounded-[11px] border bg-white px-3 text-[15px]"
            value={areaId}
            onChange={(event) => {
              setAreaId(event.target.value);
            }}
          >
            <option value="">All areas</option>
            {areas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name}
              </option>
            ))}
          </select>
        </div>
        <div className="*:rounded-none *:border-0">{content}</div>
        {!hasError && total > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3.5">
            <span className="text-muted-foreground text-sm">
              Showing {from}–{to} of {total} customers
            </span>
            <div className="flex gap-1.5">
              <Button
                variant="outline"
                aria-label="Previous page"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="size-10 rounded-[10px] bg-white"
              >
                <ChevronLeft className="size-4.5" aria-hidden="true" />
              </Button>
              {pageNumbers.map((pageNumber) => (
                <Button
                  key={pageNumber}
                  variant="outline"
                  aria-label={`Page ${pageNumber}`}
                  aria-current={pageNumber === page ? "page" : undefined}
                  onClick={() => setPage(pageNumber)}
                  className={cn(
                    "size-10 rounded-[10px] text-base",
                    pageNumber === page
                      ? "border-0 bg-[#0F1B3D] font-semibold text-white hover:bg-[#0F1B3D] hover:text-white"
                      : "bg-white font-normal",
                  )}
                >
                  {pageNumber}
                </Button>
              ))}
              <Button
                variant="outline"
                aria-label="Next page"
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="size-10 rounded-[10px] bg-white"
              >
                <ChevronRight className="size-4.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
