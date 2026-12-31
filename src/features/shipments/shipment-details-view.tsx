"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { ApiError } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { StatusBadge } from "@/components/status-badge";
import { TableSkeleton } from "@/components/table-skeleton";
import { ShipmentInfoCard } from "./shipment-info-card";
import { ShipmentRoute } from "./shipment-route";
import { ShipmentPaymentsCard } from "./shipment-payments-card";
import { ShipmentActions } from "./shipment-actions";
import { useQueryClient } from "@tanstack/react-query";
import { useShipment } from "@/hooks/use-shipments";

export function ShipmentDetailsView() {
  const { id } = useParams<{ id: string }>();
  const { data, error, refetch: reload } = useShipment(id);
  const queryClient = useQueryClient();

  function refreshAll() {
    queryClient.invalidateQueries();
  }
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
  if (error && !data) {
    return <ErrorState title="Shipment didn't load" onRetry={reload} />;
  }
  if (!shipment) return <TableSkeleton label="Loading shipment" />;

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/shipments"
        className="text-primary hover:text-accent-foreground flex items-center gap-1.5 self-start text-sm font-semibold"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        Shipments
      </Link>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3.5">
          <h1 className="font-heading text-[30px] leading-tight font-bold tracking-[-0.03em] tabular-nums md:text-[34px]">
            {shipment.trackingNumber}
          </h1>
          <StatusBadge status={shipment.status} />
        </div>
        <ShipmentActions shipment={shipment} onChanged={refreshAll} />
      </header>
      <ShipmentRoute shipment={shipment} />
      <div className="flex flex-wrap items-start gap-6">
        <ShipmentInfoCard shipment={shipment} />
        <ShipmentPaymentsCard shipment={shipment} onChanged={refreshAll} />
      </div>
    </div>
  );
}
