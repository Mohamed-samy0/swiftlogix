import { MapPin, Pencil, Trash2 } from "lucide-react";
import type { Area } from "@/types/area";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

type AreasTableProps = {
  areas: Area[];
  onEdit: (area: Area) => void;
  onToggleActive: (area: Area) => void;
  onDelete: (area: Area) => void;
};

const HEAD = "text-muted-foreground px-4 text-[13px] font-semibold";

export function AreasTable({
  areas,
  onEdit,
  onToggleActive,
  onDelete,
}: AreasTableProps) {
  return (
    <div className="overflow-hidden rounded-[18px] border bg-white">
      <Table className="min-w-140 text-[15px]">
        <TableHeader className="bg-[#F8F9FC]">
          <TableRow>
            <TableHead className={HEAD}>Area</TableHead>
            <TableHead className={HEAD}>City</TableHead>
            <TableHead className={cn(HEAD, "text-right")}>
              Delivery fee (EGP)
            </TableHead>
            <TableHead className={cn(HEAD, "text-right")}>Customers</TableHead>
            <TableHead className={HEAD}>Active</TableHead>
            <TableHead className={HEAD}>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {areas.map((area) => (
            <TableRow
              key={area.id}
              className={cn(!area.isActive && "text-[#6B7488]")}
            >
              <TableCell className="px-4 py-3.5">
                <div className="flex items-center gap-3 font-semibold">
                  <span className="bg-warning-soft text-warning flex size-8.5 items-center justify-center rounded-[10px]">
                    <MapPin className="size-4.5" aria-hidden="true" />
                  </span>
                  {area.name}
                </div>
              </TableCell>
              <TableCell className="px-4">{area.city}</TableCell>
              <TableCell className="px-4 text-right font-semibold tabular-nums">
                {area.deliveryFee}
              </TableCell>
              <TableCell className="px-4 text-right tabular-nums">
                {area.customerCount}
              </TableCell>
              <TableCell className="px-4">
                <Switch
                  className={cn(
                    "h-6.5! w-11! px-0.5 align-middle *:size-5! *:bg-white",
                    !area.isActive && "bg-[#C9CFDC]!",
                  )}
                  checked={area.isActive}
                  onCheckedChange={() => onToggleActive(area)}
                  aria-label={`${area.name} active`}
                />
              </TableCell>
              <TableCell className="px-4 text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Edit ${area.name}`}
                  onClick={() => onEdit(area)}
                  className="text-muted-foreground"
                >
                  <Pencil className="size-4.5" aria-hidden="true" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${area.name}`}
                  onClick={() => onDelete(area)}
                  className="text-muted-foreground"
                >
                  <Trash2 className="size-4.5" aria-hidden="true" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
