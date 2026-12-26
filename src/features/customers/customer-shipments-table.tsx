import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CustomerShipment } from "@/types/customer";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";
import { RouteMeter } from "@/components/route-meter";
import { PaymentBadge } from "@/components/payment-badge";
import { formatShortDate } from "@/lib/format";
import { EmptyState } from "@/components/empty-state";
import Link from "next/link";

const HEAD = "text-muted-foreground px-4 text-[13px] font-semibold";

export function CustomerShipmentsTable({
  shipments,
}: {
  shipments: CustomerShipment[];
}) {
  return (
    <section className="overflow-hidden rounded-[18px] border bg-white">
      <h2 className="font-heading px-5 pt-5 pb-3.5 text-xl font-bold">
        Shipments
      </h2>
      {shipments.length === 0 ? (
        <div className="*:rounded-none *:border-0">
          <EmptyState
            title="No shipments yet"
            description="This customer's shipments will show up here."
          />
        </div>
      ) : (
        <Table className="min-w-180 text-[15px]">
          <TableHeader className="bg-[#F8F9FC]">
            <TableRow>
              <TableHead className={cn(HEAD, "w-[16%]")}>
                Tracking no.
              </TableHead>
              <TableHead className={cn(HEAD, "w-[28%]")}>Description</TableHead>
              <TableHead className={cn(HEAD, "w-[24%]")}>Status</TableHead>
              <TableHead className={cn(HEAD, "w-[12%] text-right")}>
                Price (EGP)
              </TableHead>
              <TableHead className={cn(HEAD, "w-[10%]")}>Payment</TableHead>
              <TableHead className={cn(HEAD, "w-[10%]")}>Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shipments.map((shipment) => (
              <TableRow key={shipment.id}>
                <TableCell className="px-4 py-3.5 font-semibold tabular-nums hover:underline">
                  <Link href={`/shipments/${shipment.id}`}>
                    {shipment.trackingNumber}
                  </Link>
                </TableCell>
                <TableCell className="px-4 whitespace-normal text-[#3E4659]">
                  {shipment.description}
                </TableCell>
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
      )}
    </section>
  );
}
