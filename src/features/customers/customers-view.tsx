"use client";

import { apiFetch } from "@/lib/api/client";
import { Customer } from "@/types/customer";
import { useEffect, useState } from "react";
import { CustomersTable } from "./customers-table";
import { TableSkeleton } from "@/components/table-skeleton";
import { ErrorState } from "@/components/error-state";
import { PageHeader } from "@/components/page-header";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/empty-state";

export function CustomersView() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  function reload() {
    setIsLoading(true);
    setHasError(false);
    setReloadKey((prevKey) => prevKey + 1);
  }

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let ignore = false;
    async function loadCustomers() {
      try {
        const data = await apiFetch<{ items: Customer[] }>(
          `/api/customers?search=${encodeURIComponent(debouncedSearch)}`,
        );
        if (ignore) return;
        setCustomers(data.items);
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
  }, [reloadKey, debouncedSearch]);

  let content = <CustomersTable customers={customers} />;
  if (isLoading) {
    content = <TableSkeleton label="Loading customers" />;
  } else if (hasError) {
    content = <ErrorState title="Customers didn't load" onRetry={reload} />;
  } else if (customers.length === 0) {
    content = debouncedSearch ? (
      <EmptyState
        title="No customers found"
        description="Try another name, phone or email."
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
              onChange={(event) => setSearch(event.target.value)}
              className="h-11 rounded-[11px] bg-white pl-10.5 text-[15px]"
            />
          </div>
        </div>
        <div className="*:rounded-none *:border-0">{content}</div>
      </section>
    </>
  );
}
