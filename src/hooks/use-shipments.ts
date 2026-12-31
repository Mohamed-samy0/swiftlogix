import { apiFetch } from "@/lib/api/client";
import type { ShipmentListItem } from "@/types/shipment";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useShipments(query: URLSearchParams) {
  const path = `/api/shipments?${query}`;

  return useQuery({
    queryKey: ["shipments", path],
    queryFn: () => apiFetch<{ items: ShipmentListItem[]; total: number }>(path),
    placeholderData: keepPreviousData,
  });
}
