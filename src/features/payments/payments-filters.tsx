import { DateRangeFilter } from "@/components/date-range-filter";
import { METHOD_LABELS, PAYMENT_METHODS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useQueryStates } from "nuqs";
import { paymentFilters } from "@/lib/url-filters";

const OPTIONS = [
  { value: "", label: "All methods" },
  ...PAYMENT_METHODS.map((value) => ({ value, label: METHOD_LABELS[value] })),
];

export function PaymentsFilters() {
  const [{ method, from, to }, setFilters] = useQueryStates(paymentFilters);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
      <div
        role="group"
        aria-label="Payment method"
        className="flex flex-wrap gap-0.5 rounded-lg bg-[#EEF0F6] p-1"
      >
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={method === option.value}
            onClick={() => setFilters({ method: option.value, page: 1 })}
            className={cn(
              "h-9 cursor-pointer rounded-[9px] px-3.5 text-sm font-semibold",
              method === option.value
                ? "bg-white shadow-xs"
                : "text-muted-foreground",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
      <DateRangeFilter
        from={from}
        to={to}
        onChange={(newFrom, newTo) =>
          setFilters({ from: newFrom, to: newTo, page: 1 })
        }
      />
    </div>
  );
}
