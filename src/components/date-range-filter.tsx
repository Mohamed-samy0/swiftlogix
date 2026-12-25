import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatShortDate } from "@/lib/format";

type DateRangeFilterProps = {
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
};

function toDate(day: string): Date | undefined {
  const date = new Date(`${day}T00:00`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function toDay(date: Date | undefined): string {
  return date ? date.toLocaleDateString("en-CA") : "";
}

export function DateRangeFilter({ from, to, onChange }: DateRangeFilterProps) {
  const range = { from: toDate(from), to: toDate(to) };
  const label =
    range.from && range.to
      ? `${formatShortDate(from)} – ${formatShortDate(to)}`
      : "All dates";

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="border-input h-11 gap-2 rounded-[11px] bg-white px-3.5 text-[15px] font-normal"
        >
          <CalendarDays className="size-4.5" aria-hidden="true" />
          {label}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-auto">
        <Calendar
          mode="range"
          selected={range}
          defaultMonth={range.from}
          onSelect={(next) => onChange(toDay(next?.from), toDay(next?.to))}
        />
        <Button variant="ghost" onClick={() => onChange("", "")}>
          Clear dates
        </Button>
      </PopoverContent>
    </Popover>
  );
}
