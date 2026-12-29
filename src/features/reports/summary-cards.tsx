import { cn } from "@/lib/utils";
import type { ReportSummary } from "@/types/report";

type SummaryCardProps = {
  label: string;
  value: string | number;
  hint?: string;
  className?: string;
};

function SummaryCard({ label, value, hint, className }: SummaryCardProps) {
  return (
    <div className="flex flex-col gap-1.5 border-l border-[#EEF0F6] px-6 py-5.5 first:border-l-0">
      <p className="text-muted-foreground text-sm font-semibold">{label}</p>
      <p
        className={cn(
          "font-heading text-[38px] leading-tight font-bold tracking-[-0.03em] tabular-nums",
          className,
        )}
      >
        {value}
      </p>
      <p className="text-muted-foreground min-h-4.5 text-[13px]">{hint}</p>
    </div>
  );
}

export function SummaryCards({ summary }: { summary: ReportSummary }) {
  const hasShipments = summary.totalShipments > 0;
  return (
    <section className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] overflow-hidden rounded-[18px] border bg-white">
      <SummaryCard label="Shipments" value={summary.totalShipments} />
      <SummaryCard
        label="Delivered"
        value={hasShipments ? `${summary.deliveredRate}%` : "–"}
        hint={
          hasShipments
            ? `${summary.deliveredShipments} of ${summary.totalShipments}`
            : "Needs at least one shipment"
        }
      />
      <SummaryCard
        label="Revenue"
        value={summary.revenue}
        hint="EGP collected"
      />
      <SummaryCard
        label="Outstanding"
        value={summary.outstanding}
        hint="EGP still unpaid"
        className="text-warning"
      />
    </section>
  );
}
