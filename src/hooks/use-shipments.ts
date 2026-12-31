import { apiFetch } from "@/lib/api/client";
import type { ShipmentDetails, ShipmentListItem } from "@/types/shipment";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useShipments(query: URLSearchParams) {
  const path = `/api/shipments?${query}`;

  return useQuery({
    queryKey: ["shipments", path],
    queryFn: () => apiFetch<{ items: ShipmentListItem[]; total: number }>(path),
    placeholderData: keepPreviousData,
  });
}

export function useShipment(id: string) {
  const path = `/api/shipments/${id}`;

  return useQuery({
    queryKey: ["shipments", path],
    queryFn: () => apiFetch<{ shipment: ShipmentDetails }>(path),
  });
}

// The edit form copies this data once, when it opens, so it is never read from the cache.
export function useShipmentToEdit(id: string) {
  const path = `/api/shipments/${id}`;

  return useQuery({
    queryKey: ["shipments", path, "edit"],
    queryFn: () => apiFetch<{ shipment: ShipmentDetails }>(path),
    gcTime: 0,
  });
}
