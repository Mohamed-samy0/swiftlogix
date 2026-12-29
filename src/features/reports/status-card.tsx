import { STATUS_STYLES } from "@/components/status-badge";
import { cn } from "@/lib/utils";
import type { StatusCount } from "@/types/report";

const STATUS_COLORS = {
  PENDING: "bg-[#8A93A6]",
  PICKED_UP: "bg-[#7A5AF8]",
  IN_TRANSIT: "bg-[#2F5BFF]",
  DELIVERED: "bg-[#12A150]",
  CANCELLED: "bg-[#E5484D]",
};

type StatusCardProps = {
  statusCounts: StatusCount[];
  total: number;
};

export function StatusCard({ statusCounts, total }: StatusCardProps) {
  const sorted = [...statusCounts].sort((a, b) => b.count - a.count);

  function getPercent(count: number) {
    return total > 0 ? Math.round((count / total) * 100) : 0;
  }

  return (
    <section className="flex flex-col gap-4 rounded-[18px] border bg-white p-6">
      <h2 className="font-heading text-[22px] font-bold tracking-[-0.02em]">
        By status
      </h2>
      <div
        className="flex h-3.5 gap-0.5 overflow-hidden rounded-full"
        aria-hidden="true"
      >
        {sorted.map(({ status, count }) => (
          <span
            key={status}
            style={{ flexGrow: count }}
            className={STATUS_COLORS[status]}
          />
        ))}
      </div>
      <ul className="flex flex-col gap-3">
        {sorted.map(({ status, count }) => (
          <li key={status} className="flex items-center gap-2.5 text-[15px]">
            <span
              className={cn("size-2.5 rounded-[3px]", STATUS_COLORS[status])}
            />
            <span className="flex-1">{STATUS_STYLES[status].label}</span>
            <span className="font-semibold tabular-nums">{count}</span>
            <span className="text-muted-foreground w-11 text-right text-sm tabular-nums">
              {getPercent(count)}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
