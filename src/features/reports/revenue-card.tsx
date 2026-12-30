import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartContainer } from "@/components/ui/chart";
import { formatDate, formatMonth, formatShortDate } from "@/lib/format";
import { groupByMonth } from "@/lib/group-by-month";

const MAX_DAYS = 92;

type RevenueCardProps = {
  days: { day: string; total: number }[];
};

export function RevenueCard({ days }: RevenueCardProps) {
  const isMonthly = days.length > MAX_DAYS;
  const points = isMonthly ? groupByMonth(days) : days;
  const lastPoint = points[points.length - 1];

  return (
    <section className="flex min-w-0 flex-col gap-4.5 rounded-[18px] border bg-white p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="font-heading text-[22px] font-bold tracking-[-0.02em]">
          Revenue over time
        </h2>
        <span className="text-muted-foreground text-[13px]">
          {isMonthly ? "EGP per month" : "EGP per day"}
        </span>
      </div>
      <ChartContainer config={{}} className="aspect-auto h-62.5 w-full">
        <AreaChart data={points} margin={{ top: 10, right: 10 }}>
          <CartesianGrid vertical={false} stroke="#EEF0F6" />
          <XAxis
            dataKey="day"
            tickFormatter={isMonthly ? formatMonth : formatShortDate}
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            minTickGap={48}
          />
          <YAxis width="auto" tickCount={4} tickLine={false} axisLine={false} />
          <Tooltip
            isAnimationActive={false}
            labelFormatter={(day) =>
              isMonthly ? formatMonth(String(day)) : formatDate(String(day))
            }
            formatter={(value) => [
              `${Number(value).toFixed(2)} EGP`,
              "Revenue",
            ]}
          />
          <Area
            dataKey="total"
            type="linear"
            stroke="#2F5BFF"
            strokeWidth={3}
            fill="#2F5BFF"
            fillOpacity={0.08}
            isAnimationActive={false}
          />
          <ReferenceDot
            x={lastPoint.day}
            y={lastPoint.total}
            r={6}
            fill="#FFB21A"
            stroke="#FFFFFF"
            strokeWidth={4}
          />
        </AreaChart>
      </ChartContainer>
    </section>
  );
}
