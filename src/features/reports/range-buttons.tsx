import { format, subDays } from "date-fns";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { CustomRangeDialog } from "./custom-range-dialog";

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

const BUTTON =
  "h-9.5 cursor-pointer rounded-[9px] px-3.5 text-sm font-semibold";

export function RangeButtons({ from, to, onChange }: RangeButtonsProps) {
  const [isCustomOpen, setIsCustomOpen] = useState(false);

  const activePreset = PRESETS.find((preset) => {
    const range = getLastDays(preset.days);
    return range.from === from && range.to === to;
  });

  return (
    <div
      role="group"
      aria-label="Date range"
      className="flex flex-wrap gap-0.5 rounded-lg bg-[#E6E9F2] p-1"
    >
      {PRESETS.map((preset) => (
        <button
          key={preset.days}
          type="button"
          aria-pressed={preset === activePreset}
          onClick={() => {
            const range = getLastDays(preset.days);
            onChange(range.from, range.to);
          }}
          className={cn(
            BUTTON,
            preset === activePreset
              ? "bg-white shadow-xs"
              : "text-muted-foreground",
          )}
        >
          {preset.label}
        </button>
      ))}
      <button
        type="button"
        aria-pressed={!activePreset}
        onClick={() => setIsCustomOpen(true)}
        className={cn(
          BUTTON,
          !activePreset ? "bg-white shadow-xs" : "text-muted-foreground",
        )}
      >
        Custom
      </button>
      <CustomRangeDialog
        from={from}
        to={to}
        open={isCustomOpen}
        onOpenChange={setIsCustomOpen}
        onApply={(newFrom, newTo) => {
          onChange(newFrom, newTo);
          setIsCustomOpen(false);
        }}
      />
    </div>
  );
}
