"use client";

import { useSearchParams } from "next/navigation";
import { TableSkeleton } from "@/components/table-skeleton";
import { useApi } from "@/hooks/use-api";
import type { Area } from "@/types/area";
import type { Customer } from "@/types/customer";
import { ShipmentForm } from "./shipment-form";

export function NewShipmentView() {
  const customerId = useSearchParams().get("customerId");

  if (!customerId) return <ShipmentForm />;
  return <CustomerShipmentForm customerId={customerId} />;
}

function CustomerShipmentForm({ customerId }: { customerId: string }) {
  const { data, error } = useApi<{ customer: Customer }>(
    `/api/customers/${encodeURIComponent(customerId)}`,
  );
  const areasRequest = useApi<{ areas: Area[] }>("/api/areas");

  if (error || areasRequest.error) return <ShipmentForm />;
  if (!data || !areasRequest.data) {
    return <TableSkeleton label="Loading customer" />;
  }

  const startArea = areasRequest.data.areas.find(
    (area) => area.id === data.customer.areaId && area.isActive,
  );

  return <ShipmentForm startCustomer={data.customer} startArea={startArea} />;
}
