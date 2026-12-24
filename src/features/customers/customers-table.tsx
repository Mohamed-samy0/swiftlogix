import type { Customer } from "@/types/customer";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getInitials } from "@/lib/get-initials";
import { formatPhone, formatShortDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";

type CustomersTableProps = {
  customers: Customer[];
  onDelete: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
};

const HEAD = "text-muted-foreground px-4 text-[13px] font-semibold";

export function CustomersTable({
  customers,
  onEdit,
  onDelete,
}: CustomersTableProps) {
  return (
    <Table className="min-w-220 text-[15px]">
      <TableHeader className="bg-[#F8F9FC]">
        <TableRow>
          <TableHead className={HEAD}>Customer</TableHead>
          <TableHead className={HEAD}>Phone</TableHead>
          <TableHead className={HEAD}>Area</TableHead>
          <TableHead className={cn(HEAD, "text-right")}>Shipments</TableHead>
          <TableHead className={cn(HEAD, "text-right")}>Paid (EGP)</TableHead>
          <TableHead className={HEAD}>Added</TableHead>
          <TableHead className={HEAD}>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((customer) => (
          <TableRow key={customer.id}>
            <TableCell className="px-4 py-3.5">
              <div className="flex items-center gap-3">
                <span className="bg-accent text-accent-foreground flex size-9.5 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                  {getInitials(customer.name)}
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <Link
                    href={`/customers/${customer.id}`}
                    className="font-semibold hover:underline"
                  >
                    {customer.name}
                  </Link>
                  <span className="text-muted-foreground text-[13px]">
                    {customer.email ?? "No email"}
                  </span>
                </div>
              </div>
            </TableCell>
            <TableCell className="px-4 tabular-nums">
              {formatPhone(customer.phone)}
            </TableCell>
            <TableCell className="px-4">{customer.areaName}</TableCell>
            <TableCell className="px-4 text-right font-semibold tabular-nums">
              {customer.shipmentCount}
            </TableCell>
            <TableCell className="px-4 text-right tabular-nums">
              {customer.totalPaid}
            </TableCell>
            <TableCell className="text-muted-foreground px-4 text-sm">
              {formatShortDate(customer.createdAt)}
            </TableCell>
            <TableCell className="px-4 text-right">
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Edit ${customer.name}`}
                onClick={() => onEdit(customer)}
                className="text-muted-foreground"
              >
                <Pencil className="size-4.5" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Delete ${customer.name}`}
                onClick={() => onDelete(customer)}
                className="text-muted-foreground"
              >
                <Trash2 className="size-4.5" aria-hidden="true" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
