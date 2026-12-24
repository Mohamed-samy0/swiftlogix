"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Search } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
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

const PAGE_SIZE = 10;

export function CustomersView() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [areas, setAreas] = useState<Area[]>([]);
  const [total, setTotal] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const areaId = searchParams.get("areaId") ?? "";
  const debouncedSearch = searchParams.get("q") ?? "";
  const [search, setSearch] = useState(debouncedSearch);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(
    null,
  );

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

  let content = (
    <CustomersTable
      customers={customers}
      onEdit={openEditForm}
      onDelete={setDeletingCustomer}
    />
  );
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
              onChange={(event) => setSearch(event.target.value)}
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
        <div className="*:rounded-none *:border-0">{content}</div>
        {!hasError && total > 0 && (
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
          setReloadKey((prev) => prev + 1);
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
          setReloadKey((prev) => prev + 1);
        }}
      />
    </>
  );
}
