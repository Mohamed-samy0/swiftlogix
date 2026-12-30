import { useState } from "react";
import { differenceInCalendarDays, format, parseISO } from "date-fns";
import { FieldError } from "@/components/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";

const FIELD =
  "h-12 rounded-lg border-[1.5px] bg-white px-3.5 text-base md:text-base";

type CustomRangeFormProps = {
  from: string;
  to: string;
  onApply: (from: string, to: string) => void;
  onCancel: () => void;
};

export function CustomRangeForm({
  from,
  to,
  onApply,
  onCancel,
}: CustomRangeFormProps) {
  const [start, setStart] = useState(from);
  const [end, setEnd] = useState(to);
  const today = format(new Date(), "yyyy-MM-dd");

  let error = "";
  if (!start || !end) {
    error = "Choose the first and last day";
  } else if (parseISO(start) > parseISO(end)) {
    error = "Start date must be before the end date";
  } else if (parseISO(end) > parseISO(today)) {
    error = "Future dates can't be chosen";
  }

  const dayCount = error
    ? 0
    : differenceInCalendarDays(parseISO(end), parseISO(start)) + 1;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (error) return;
    onApply(start, end);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="range-from" className="font-semibold">
            From
          </Label>
          <Input
            id="range-from"
            type="date"
            max={today}
            value={start}
            onChange={(event) => setStart(event.target.value)}
            className={FIELD}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="range-to" className="font-semibold">
            To
          </Label>
          <Input
            id="range-to"
            type="date"
            max={today}
            value={end}
            onChange={(event) => setEnd(event.target.value)}
            className={FIELD}
          />
        </div>
      </div>

      <div className="flex justify-center rounded-[14px] border p-2">
        <Calendar
          mode="range"
          selected={{
            from: start ? parseISO(start) : undefined,
            to: end ? parseISO(end) : undefined,
          }}
          onSelect={(range) => {
            setStart(range?.from ? format(range.from, "yyyy-MM-dd") : "");
            setEnd(range?.to ? format(range.to, "yyyy-MM-dd") : "");
          }}
          defaultMonth={end ? parseISO(end) : undefined}
          endMonth={new Date()}
          disabled={{ after: new Date() }}
          className="bg-white [--cell-size:--spacing(9)]"
        />
      </div>

      {error ? (
        <FieldError id="range-error" message={error} />
      ) : (
        <p className="text-muted-foreground text-sm">
          {dayCount} {dayCount === 1 ? "day" : "days"} selected. Future dates
          can&apos;t be chosen.
        </p>
      )}

      <div className="flex flex-wrap justify-end gap-2.5 pt-1">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-11.5 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={!!error}
          className="h-11.5 rounded-lg px-5 text-[15px] font-semibold"
        >
          Apply range
        </Button>
      </div>
    </form>
  );
}
