import { apiFetch } from "@/lib/api/client";
import type { PaymentListItem } from "@/types/payment";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

type PaymentsPage = {
  items: PaymentListItem[];
  total: number;
  totalAmount: string;
};

export function usePayments(query: URLSearchParams) {
  const path = `/api/payments?${query}`;

  return useQuery({
    queryKey: ["payments", path],
    queryFn: () => apiFetch<PaymentsPage>(path),
    placeholderData: keepPreviousData,
  });
}
