"use client";

import { useSearchParams } from "next/navigation";
import { TableSkeleton } from "@/components/table-skeleton";
import { ShipmentForm } from "./shipment-form";
import { useAreas } from "@/hooks/use-areas";
import { useCustomer } from "@/hooks/use-customers";

export function NewShipmentView() {
  const customerId = useSearchParams().get("customerId");

  if (!customerId) return <ShipmentForm />;
  return <CustomerShipmentForm customerId={customerId} />;
}

function CustomerShipmentForm({ customerId }: { customerId: string }) {
  const { data, error } = useCustomer(customerId);

  const areasRequest = useAreas();
  if (error || areasRequest.error) return <ShipmentForm />;
  if (!data || !areasRequest.data) {
    return <TableSkeleton label="Loading customer" />;
  }

  const startArea = areasRequest.data.areas.find(
    (area) => area.id === data.customer.areaId && area.isActive,
  );

  return <ShipmentForm startCustomer={data.customer} startArea={startArea} />;
}
