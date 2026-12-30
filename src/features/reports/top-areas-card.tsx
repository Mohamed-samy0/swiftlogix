import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { TopArea } from "@/types/report";

const HEAD = "text-muted-foreground px-3 text-[13px] font-semibold";

export function TopAreasCard({ areas }: { areas: TopArea[] }) {
  const topCount = Math.max(...areas.map((area) => area.shipmentCount));

  function getBarWidth(shipmentCount: number) {
    return (shipmentCount / topCount) * 100;
  }
  return (
    <section className="flex flex-col gap-2.5 rounded-[18px] border bg-white p-6">
      <h2 className="font-heading text-[22px] font-bold tracking-[-0.02em]">
        Top areas
      </h2>
      <Table className="min-w-140 text-[15px]">
        <TableHeader>
          <TableRow>
            <TableHead className={cn(HEAD, "w-[26%]")}>Area</TableHead>
            <TableHead className={cn(HEAD, "w-[12%] text-right")}>
              Shipments
            </TableHead>
            <TableHead className={cn(HEAD, "w-[44%] pl-6")}>
              Compared with top area
            </TableHead>
            <TableHead className={cn(HEAD, "w-[18%] text-right")}>
              Revenue (EGP)
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {areas.map((area) => (
            <TableRow key={area.id}>
              <TableCell className="px-3 py-3.5 font-semibold">
                {area.name}
              </TableCell>
              <TableCell className="px-3 text-right tabular-nums">
                {area.shipmentCount}
              </TableCell>
              <TableCell className="px-3 pl-6">
                <div className="h-2 max-w-80 rounded bg-[#EEF0F6]">
                  <div
                    className="bg-primary h-full rounded"
                    style={{ width: `${getBarWidth(area.shipmentCount)}%` }}
                  />
                </div>
              </TableCell>
              <TableCell className="px-3 text-right font-semibold tabular-nums">
                {area.revenue}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
