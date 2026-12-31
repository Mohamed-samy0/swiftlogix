"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { Pagination } from "@/components/pagination";
import { TableSkeleton } from "@/components/table-skeleton";
import { getDayStart } from "@/lib/day-start";
import { parsePage } from "@/lib/parse-page";
import { cn } from "@/lib/utils";
import type { PaymentListItem } from "@/types/payment";
import { PaymentsFilters } from "./payments-filters";
import { PaymentsTable } from "./payments-table";
import { DeletePaymentDialog } from "./delete-payment-dialog";
import { usePayments } from "@/hooks/use-payments";
import { useQueryClient } from "@tanstack/react-query";

const PAGE_SIZE = 8;

export function PaymentsView() {
  const [deletingPayment, setDeletingPayment] =
    useState<PaymentListItem | null>(null);
  const searchParams = useSearchParams();
  const page = parsePage(searchParams.get("page"));
  const method = searchParams.get("method") ?? "";
  const from = searchParams.get("from") ?? "";
  const to = searchParams.get("to") ?? "";

  const query = new URLSearchParams({
    method,
    from: getDayStart(from),
    before: getDayStart(to, 1),
    page: String(page),
    pageSize: String(PAGE_SIZE),
  });

  const {
    data,
    error,
    isPending: isLoading,
    isPlaceholderData: isUpdating,
    refetch: reload,
  } = usePayments(query);

  const queryClient = useQueryClient();

  const payments = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalAmount = data?.totalAmount ?? "0.00";
  const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const isPastLastPage = !!data && !isUpdating && page > lastPage;
  const hasFilters = !!(method || from || to);

  function setPage(newPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  useEffect(() => {
    if (!isPastLastPage) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(lastPage));
    window.history.replaceState(null, "", `?${params.toString()}`);
  }, [isPastLastPage, lastPage, searchParams]);

  let content = (
    <PaymentsTable
      payments={payments}
      total={total}
      totalAmount={totalAmount}
      onDelete={setDeletingPayment}
    />
  );

  if (isLoading || isPastLastPage || (isUpdating && payments.length === 0)) {
    content = <TableSkeleton label="Loading payments" />;
  } else if (error) {
    content = <ErrorState title="Payments didn't load" onRetry={reload} />;
  } else if (payments.length === 0 && hasFilters) {
    content = (
      <EmptyState
        title="No payments found"
        description="Try another method, or change the dates."
      />
    );
  } else if (payments.length === 0) {
    content = (
      <EmptyState
        title="No payments yet"
        description="Payments you add to shipments show up here."
      />
    );
  }

  return (
    <section className="overflow-hidden rounded-[18px] border bg-white">
      <PaymentsFilters />
      <div
        aria-busy={isUpdating}
        className={cn("*:rounded-none *:border-0", isUpdating && "opacity-50")}
      >
        {content}
      </div>
      {!error && total > 0 && (
        <Pagination
          page={page}
          pageSize={PAGE_SIZE}
          total={total}
          label="payments"
          onPageChange={setPage}
        />
      )}
      <DeletePaymentDialog
        payment={deletingPayment}
        onClose={() => setDeletingPayment(null)}
        onDelete={() => {
          setDeletingPayment(null);
          queryClient.invalidateQueries();
        }}
      />
    </section>
  );
}
