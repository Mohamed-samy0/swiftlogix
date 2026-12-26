"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { ErrorState } from "@/components/error-state";
import { TableSkeleton } from "@/components/table-skeleton";
import { useApi } from "@/hooks/use-api";
import type { ShipmentDetails } from "@/types/shipment";
import { ApiError } from "@/lib/api/client";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { ShipmentForm } from "./shipment-form";
import { useState } from "react";
import { DeleteShipmentDialog } from "./delete-shipment-dialog";

export function EditShipmentView() {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { id } = useParams<{ id: string }>();
  const { data, error, reload } = useApi<{ shipment: ShipmentDetails }>(
    `/api/shipments/${id}`,
  );
  const shipment = data?.shipment;
  if (error instanceof ApiError && error.status === 404) {
    return (
      <EmptyState
        title="Shipment not found"
        description="This shipment may have been deleted."
        action={
          <Button
            asChild
            className="h-11 rounded-lg px-4.5 text-[15px] font-semibold"
          >
            <Link href="/shipments">Back to shipments</Link>
          </Button>
        }
      />
    );
  }
  if (error) {
    return <ErrorState title="Shipment didn't load" onRetry={reload} />;
  }
  if (!shipment) return <TableSkeleton label="Loading shipment" />;

  if (shipment.status !== "PENDING") {
    return (
      <EmptyState
        title="This shipment can't be edited"
        description="Only pending shipments can be edited."
        action={
          <Button
            asChild
            className="h-11 rounded-lg px-4.5 text-[15px] font-semibold"
          >
            <Link href={`/shipments/${shipment.id}`}>Back to shipment</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`/shipments/${shipment.id}`}
        className="text-primary hover:text-accent-foreground flex items-center gap-1.5 self-start text-sm font-semibold"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        {shipment.trackingNumber}
      </Link>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-[30px] leading-tight font-bold tracking-[-0.03em] tabular-nums md:text-[34px]">
          Edit {shipment.trackingNumber}
        </h1>
        <Button
          onClick={() => setIsDeleteOpen(true)}
          variant="outline"
          className="text-danger hover:bg-danger-soft hover:text-danger h-11.5 rounded-lg border-[1.5px] border-[#F3B8B3] bg-white px-5 text-[15px] font-semibold"
        >
          Delete shipment
        </Button>
      </header>
      <ShipmentForm shipment={shipment} />
      <DeleteShipmentDialog
        shipment={shipment}
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
      />
    </div>
  );
}
