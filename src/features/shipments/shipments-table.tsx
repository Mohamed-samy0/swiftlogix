import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";
import { RouteMeter } from "@/components/route-meter";
import { PaymentBadge } from "@/components/payment-badge";
import { formatPhone, formatShortDate } from "@/lib/format";
import type { ShipmentListItem } from "@/types/shipment";
import Link from "next/link";

const HEAD = "text-muted-foreground px-4 text-[13px] font-semibold";

export function ShipmentsTable({
  shipments,
}: {
  shipments: ShipmentListItem[];
}) {
  return (
    <Table className="min-w-225 text-[15px]">
      <TableHeader className="bg-[#F8F9FC]">
        <TableRow>
          <TableHead className={cn(HEAD, "w-[13%]")}>Tracking no.</TableHead>
          <TableHead className={cn(HEAD, "w-[20%]")}>Customer</TableHead>
          <TableHead className={cn(HEAD, "w-[13%]")}>Area</TableHead>
          <TableHead className={cn(HEAD, "w-[20%]")}>Status</TableHead>
          <TableHead className={cn(HEAD, "w-[10%] text-right")}>
            Price (EGP)
          </TableHead>
          <TableHead className={cn(HEAD, "w-[10%]")}>Payment</TableHead>
          <TableHead className={cn(HEAD, "w-[14%]")}>Created</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {shipments.map((shipment) => (
          <TableRow key={shipment.id}>
            <TableCell className="px-4 py-3.5 font-semibold tabular-nums">
              <Link
                href={`/shipments/${shipment.id}`}
                className="hover:underline"
              >
                {shipment.trackingNumber}
              </Link>
            </TableCell>
            <TableCell className="px-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold">{shipment.customerName}</span>
                <span className="text-muted-foreground text-[13px] tabular-nums">
                  {formatPhone(shipment.customerPhone)}
                </span>
              </div>
            </TableCell>
            <TableCell className="px-4">{shipment.areaName}</TableCell>
            <TableCell className="px-4">
              <div className="flex items-center gap-3">
                <StatusBadge status={shipment.status} />
                <RouteMeter status={shipment.status} />
              </div>
            </TableCell>
            <TableCell className="px-4 text-right font-semibold tabular-nums">
              {shipment.price}
            </TableCell>
            <TableCell className="px-4">
              <PaymentBadge status={shipment.paymentStatus} />
            </TableCell>
            <TableCell className="text-muted-foreground px-4 text-sm">
              {formatShortDate(shipment.createdAt)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
