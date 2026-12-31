import { apiFetch } from "@/lib/api/client";
import type { Customer } from "@/types/customer";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useCustomers(query: URLSearchParams) {
  const path = `/api/customers?${query}`;

  return useQuery({
    queryKey: ["customers", path],
    queryFn: () => apiFetch<{ items: Customer[]; total: number }>(path),
    placeholderData: keepPreviousData,
  });
}
