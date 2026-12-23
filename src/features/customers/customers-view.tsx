"use client";

import { apiFetch } from "@/lib/api/client";
import { Customer } from "@/types/customer";
import { useEffect, useState } from "react";
import { CustomersTable } from "./customers-table";
import { TableSkeleton } from "@/components/table-skeleton";
import { ErrorState } from "@/components/error-state";
import { PageHeader } from "@/components/page-header";

export function CustomersView() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  function reload() {
    setIsLoading(true);
    setHasError(false);
    setReloadKey((prevKey) => prevKey + 1);
  }

  useEffect(() => {
    async function loadCustomers() {
      try {
        const data = await apiFetch<{ items: Customer[] }>("/api/customers");
        setCustomers(data.items);
        setIsLoading(false);
      } catch {
        setIsLoading(false);
        setHasError(true);
      }
    }

    loadCustomers();
  }, [reloadKey]);

  let content = <CustomersTable customers={customers} />;
  if (isLoading) {
    content = <TableSkeleton label="Loading customers" />;
  } else if (hasError) {
    content = <ErrorState title="Customers didn't load" onRetry={reload} />;
  }

  return (
    <>
      <PageHeader
        title="Customers"
        description="Everyone you deliver to, with their shipments and payments."
      />
      <section className="overflow-hidden rounded-[18px] border bg-white">
        <div className="*:rounded-none *:border-0">{content}</div>
      </section>
    </>
  );
}
