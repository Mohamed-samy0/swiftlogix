import { apiFetch } from "@/lib/api/client";
import type { Customer, CustomerDetails } from "@/types/customer";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useCustomers(query: URLSearchParams) {
  const path = `/api/customers?${query}`;

  return useQuery({
    queryKey: ["customers", path],
    queryFn: () => apiFetch<{ items: Customer[]; total: number }>(path),
    placeholderData: keepPreviousData,
  });
}

export function useCustomer(id: string) {
  const path = `/api/customers/${encodeURIComponent(id)}`;

  return useQuery({
    queryKey: ["customers", path],
    queryFn: () => apiFetch<{ customer: CustomerDetails }>(path),
  });
}
