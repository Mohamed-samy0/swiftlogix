import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { METHOD_ICONS } from "@/features/shipments/payment-fields";
import { METHOD_LABELS } from "@/lib/constants";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { PaymentListItem } from "@/types/payment";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

const HEAD = "text-muted-foreground px-4 text-[13px] font-semibold";

type PaymentsTableProps = {
  payments: PaymentListItem[];
  total: number;
  totalAmount: string;
  onDelete: (payment: PaymentListItem) => void;
};

export function PaymentsTable({
  payments,
  total,
  totalAmount,
  onDelete,
}: PaymentsTableProps) {
  return (
    <Table className="min-w-205 text-[15px]">
      <TableHeader className="bg-[#F8F9FC]">
        <TableRow>
          <TableHead className={cn(HEAD, "w-[20%]")}>Date</TableHead>
          <TableHead className={cn(HEAD, "w-[18%]")}>Shipment</TableHead>
          <TableHead className={cn(HEAD, "w-[26%]")}>Customer</TableHead>
          <TableHead className={cn(HEAD, "w-[20%]")}>Method</TableHead>
          <TableHead className={cn(HEAD, "w-[16%] text-right")}>
            Amount (EGP)
          </TableHead>
          <TableHead className={HEAD}>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {payments.map((payment) => {
          const Icon = METHOD_ICONS[payment.method];
          return (
            <TableRow key={payment.id}>
              <TableCell className="text-muted-foreground px-4 py-3.5 text-sm tabular-nums">
                {formatDateTime(payment.paidAt)}
              </TableCell>
              <TableCell className="px-4 font-semibold tabular-nums">
                <Link
                  href={`/shipments/${payment.shipmentId}`}
                  className="hover:underline"
                >
                  {payment.trackingNumber}
                </Link>
              </TableCell>
              <TableCell className="px-4 font-semibold">
                {payment.customerName}
              </TableCell>
              <TableCell className="px-4">
                <span className="flex items-center gap-2">
                  <span className="flex size-7.5 items-center justify-center rounded-lg bg-[#ECEFF5] text-[#3E4659]">
                    <Icon className="size-4.5" aria-hidden="true" />
                  </span>
                  {METHOD_LABELS[payment.method]}
                </span>
              </TableCell>
              <TableCell className="px-4 text-right font-semibold tabular-nums">
                {payment.amount}
              </TableCell>
              <TableCell className="px-4 text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete payment ${payment.trackingNumber} ${payment.amount}`}
                  onClick={() => onDelete(payment)}
                  className="text-muted-foreground"
                >
                  <Trash2 className="size-4.5" aria-hidden="true" />
                </Button>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
      <TableFooter className="bg-transparent">
        <TableRow className="hover:bg-transparent">
          <TableCell className="px-4 py-3.5 font-semibold">Total</TableCell>
          <TableCell />
          <TableCell className="text-muted-foreground px-4 text-sm font-normal">
            {total} {total === 1 ? "payment" : "payments"}
          </TableCell>
          <TableCell />
          <TableCell className="font-heading px-4 text-right text-xl font-bold tabular-nums">
            {totalAmount}
          </TableCell>
          <TableCell />
        </TableRow>
      </TableFooter>
    </Table>
  );
}
