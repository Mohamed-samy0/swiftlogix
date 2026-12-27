"use client";

import { useSearchParams } from "next/navigation";
import { EmptyState } from "@/components/empty-state";
import { ErrorState } from "@/components/error-state";
import { Pagination } from "@/components/pagination";
import { TableSkeleton } from "@/components/table-skeleton";
import { useApi } from "@/hooks/use-api";
import { parsePage } from "@/lib/parse-page";
import { cn } from "@/lib/utils";
import type { PaymentListItem } from "@/types/payment";
import { PaymentsTable } from "./payments-table";

const PAGE_SIZE = 8;

export function PaymentsView() {
  const searchParams = useSearchParams();
  const page = parsePage(searchParams.get("page"));

  const query = new URLSearchParams({
    page: String(page),
    pageSize: String(PAGE_SIZE),
  });

  const { data, error, isLoading, isUpdating, reload } = useApi<{
    items: PaymentListItem[];
    total: number;
    totalAmount: string;
  }>(`/api/payments?${query.toString()}`);
  const payments = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalAmount = data?.totalAmount ?? "0.00";

  function setPage(newPage: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(newPage));
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  let content = (
    <PaymentsTable
      payments={payments}
      total={total}
      totalAmount={totalAmount}
    />
  );

  if (isLoading) {
    content = <TableSkeleton label="Loading payments" />;
  } else if (error) {
    content = <ErrorState title="Payments didn't load" onRetry={reload} />;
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
    </section>
  );
}
