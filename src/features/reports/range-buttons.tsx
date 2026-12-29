import { format, subDays } from "date-fns";
import { cn } from "@/lib/utils";

const PRESETS = [
  { days: 1, label: "Today" },
  { days: 7, label: "Last 7 days" },
  { days: 30, label: "Last 30 days" },
];

export function getLastDays(days: number) {
  const today = new Date();
  return {
    from: format(subDays(today, days - 1), "yyyy-MM-dd"),
    to: format(today, "yyyy-MM-dd"),
  };
}

type RangeButtonsProps = {
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
};

export function RangeButtons({ from, to, onChange }: RangeButtonsProps) {
  return (
    <div
      role="group"
      aria-label="Date range"
      className="flex flex-wrap gap-0.5 rounded-lg bg-[#E6E9F2] p-1"
    >
      {PRESETS.map((preset) => {
        const range = getLastDays(preset.days);
        const isActive = range.from === from && range.to === to;
        return (
          <button
            key={preset.days}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(range.from, range.to)}
            className={cn(
              "h-9.5 cursor-pointer rounded-[9px] px-3.5 text-sm font-semibold",
              isActive ? "bg-white shadow-xs" : "text-muted-foreground",
            )}
          >
            {preset.label}
          </button>
        );
      })}
    </div>
  );
}
