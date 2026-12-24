"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/api/client";
import type { CustomerDetails } from "@/types/customer";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { TableSkeleton } from "@/components/table-skeleton";
import Link from "next/link";
import { ChevronLeft, Pencil, Plus } from "lucide-react";
import { getInitials } from "@/lib/get-initials";
import { formatDate } from "@/lib/format";
import { CustomerContactCard } from "./customer-contact-card";
import { CustomerStats } from "./customer-stats";
import { CustomerShipmentsTable } from "./customer-shipments-table";
import { CustomerFormDialog } from "./customer-form-dialog";
import type { Area } from "@/types/area";
import { toast } from "sonner";
import { DeleteCustomerDialog } from "./delete-customer-dialog";

export function CustomerDetailsView() {
  const { id } = useParams<{ id: string }>();
  const [customer, setCustomer] = useState<CustomerDetails | null>(null);
  const [loadError, setLoadError] = useState<"not-found" | "failed" | null>(
    null,
  );
  const [reloadKey, setReloadKey] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [areas, setAreas] = useState<Area[]>([]);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const router = useRouter();

  function reload() {
    setLoadError(null);
    setReloadKey((prev) => prev + 1);
  }

  useEffect(() => {
    let ignore = false;

    async function loadCustomer() {
      try {
        const data = await apiFetch<{ customer: CustomerDetails }>(
          `/api/customers/${id}`,
        );
        if (ignore) return;
        setCustomer(data.customer);
        setLoadError(null);
      } catch (error) {
        if (ignore) return;
        const isMissing = error instanceof ApiError && error.status === 404;
        setLoadError(isMissing ? "not-found" : "failed");
      }
    }

    loadCustomer();
    return () => {
      ignore = true;
    };
  }, [id, reloadKey]);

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

  if (loadError === "not-found") {
    return (
      <EmptyState
        title="Customer not found"
        description="This customer may have been deleted."
        action={
          <Button
            asChild
            className="h-11 rounded-xl px-4.5 text-[15px] font-semibold"
          >
            <Link href="/customers">Back to customers</Link>
          </Button>
        }
      />
    );
  }
  if (loadError === "failed") {
    return <ErrorState title="Customer didn't load" onRetry={reload} />;
  }
  if (!customer) return <TableSkeleton label="Loading customer" />;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/customers"
        className="text-primary hover:text-accent-foreground flex items-center gap-1.5 self-start text-sm font-semibold"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        Customers
      </Link>

      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4.5">
          <span className="bg-accent text-accent-foreground font-heading flex size-16 shrink-0 items-center justify-center rounded-full text-2xl font-bold">
            {getInitials(customer.name)}
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <h1 className="font-heading text-[30px] leading-tight font-bold tracking-[-0.03em] md:text-[34px]">
              {customer.name}
            </h1>
            <p className="text-muted-foreground text-[15px]">
              Customer since {formatDate(customer.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button
            variant="outline"
            disabled={areas.length === 0}
            onClick={() => setIsFormOpen(true)}
            className="h-11.5 gap-2 rounded-xl border-[1.5px] bg-white px-4.5 text-[15px] font-semibold"
          >
            <Pencil className="size-4.5" aria-hidden="true" />
            Edit
          </Button>
          <Button
            asChild
            className="h-11.5 gap-2 rounded-xl px-5 text-[15px] font-semibold"
          >
            <Link href={`/shipments/new?customerId=${customer.id}`}>
              <Plus className="size-4.5" aria-hidden="true" />
              New shipment for {customer.name.split(" ")[0]}
            </Link>
          </Button>
        </div>
      </header>
      <div className="flex flex-wrap items-start gap-6">
        <CustomerContactCard
          customer={customer}
          onDelete={() => setIsDeleteOpen(true)}
        />
        <div className="flex min-w-0 flex-[3_1_560px] flex-col gap-6">
          <CustomerStats customer={customer} />
          <CustomerShipmentsTable shipments={customer.shipments} />
        </div>
      </div>
      <CustomerFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        customer={customer}
        areas={areas}
        onSaved={() => {
          setIsFormOpen(false);
          reload();
          toast.success("Customer updated");
        }}
      />
      <DeleteCustomerDialog
        customer={isDeleteOpen ? customer : null}
        onClose={() => setIsDeleteOpen(false)}
        onDeleted={() => {
          setIsDeleteOpen(false);
          router.replace("/customers");
        }}
      />
    </div>
  );
}
