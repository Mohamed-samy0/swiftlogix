"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Search } from "lucide-react";
import type { Area } from "@/types/area";
import type { Customer } from "@/types/customer";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { PageHeader } from "@/components/page-header";
import { Pagination } from "@/components/pagination";
import { TableSkeleton } from "@/components/table-skeleton";
import { Input } from "@/components/ui/input";
import { CustomersTable } from "./customers-table";
import { Button } from "@/components/ui/button";
import { CustomerFormDialog } from "./customer-form-dialog";
import { toast } from "sonner";
import { DeleteCustomerDialog } from "./delete-customer-dialog";
import { useApi } from "@/hooks/use-api";
import { cn } from "@/lib/utils";
import { parsePage } from "@/lib/parse-page";

const PAGE_SIZE = 10;

export function CustomersView() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const searchParams = useSearchParams();
  const page = parsePage(searchParams.get("page"));
  const areaId = searchParams.get("areaId") ?? "";
  const debouncedSearch = searchParams.get("q") ?? "";
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(
    null,
  );
  const [draft, setDraft] = useState<string | null>(null);
  const search = draft ?? debouncedSearch;

  if (draft === debouncedSearch) setDraft(null);

  const { data, error, isLoading, reload, isUpdating } = useApi<{
    items: Customer[];
    total: number;
  }>(
    `/api/customers?search=${encodeURIComponent(debouncedSearch)}&areaId=${areaId}&page=${page}&pageSize=${PAGE_SIZE}`,
  );
  const customers = data?.items ?? [];
  const total = data?.total ?? 0;
  const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const isPastLastPage = !!data && !isUpdating && page > lastPage;

  const areasRequest = useApi<{ areas: Area[] }>("/api/areas");
  const areas = areasRequest.data?.areas ?? [];

  function openCreateForm() {
    setEditingCustomer(null);
    setIsFormOpen(true);
  }

  function openEditForm(customer: Customer) {
    setEditingCustomer(customer);
    setIsFormOpen(true);
  }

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

  let content = (
    <CustomersTable
      customers={customers}
      onEdit={openEditForm}
      onDelete={setDeletingCustomer}
    />
  );
  if (isLoading || isPastLastPage || (isUpdating && customers.length === 0)) {
    content = <TableSkeleton label="Loading customers" />;
  } else if (error) {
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
        action={
          <Button
            onClick={openCreateForm}
            className="h-11.5 rounded-xl px-5 text-[15px] font-semibold"
          >
            <Plus className="size-4.5" aria-hidden="true" />
            New customer
          </Button>
        }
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
              onChange={(event) => setDraft(event.target.value)}
              className="h-11 rounded-[11px] bg-white pl-10.5 text-[15px]"
            />
          </div>
          <select
            aria-label="Area"
            className="border-input h-11 rounded-[11px] border bg-white px-3 text-[15px]"
            value={areaId}
            onChange={(event) => setAreaId(event.target.value)}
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
          className={cn(
            "*:rounded-none *:border-0",
            isUpdating && "opacity-50",
          )}
        >
          {content}
        </div>
        {!error && total > 0 && (
          <Pagination
            page={page}
            pageSize={PAGE_SIZE}
            total={total}
            label="customers"
            onPageChange={setPage}
          />
        )}
      </section>
      <CustomerFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        areas={areas}
        onSaved={() => {
          setIsFormOpen(false);
          if (!editingCustomer) setPage(1);
          reload();
          toast.success(
            editingCustomer ? "Customer updated" : "Customer added",
          );
        }}
        customer={editingCustomer}
      />
      <DeleteCustomerDialog
        customer={deletingCustomer}
        onClose={() => setDeletingCustomer(null)}
        onDeleted={() => {
          if (customers.length === 1 && page > 1) setPage(page - 1);
          setDeletingCustomer(null);
          reload();
        }}
      />
    </>
  );
}
