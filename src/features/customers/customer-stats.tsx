import { cn } from "@/lib/utils";
import type { CustomerDetails } from "@/types/customer";

type StatProps = {
  label: string;
  value: string | number;
  className?: string;
};

function Stat({ label, value, className }: StatProps) {
  return (
    <div className="flex flex-col gap-1 border-l px-6 py-5 first:border-l-0">
      <p className="text-muted-foreground text-sm font-semibold">{label}</p>
      <p
        className={cn(
          "font-heading text-[34px] leading-tight font-bold tabular-nums",
          className,
        )}
      >
        {value}
      </p>
    </div>
  );
}

export function CustomerStats({ customer }: { customer: CustomerDetails }) {
  return (
    <section className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] overflow-hidden rounded-[18px] border bg-white">
      <Stat label="Shipments" value={customer.shipmentCount} />
      <Stat label="Total paid (EGP)" value={customer.totalPaid} />
      <Stat
        label="Still owed (EGP)"
        className="text-warning"
        value={customer.stillOwed}
      />
    </section>
  );
}
