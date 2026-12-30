import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";

type EmptyPeriodProps = {
  onShowLast30Days: () => void;
};

export function EmptyPeriod({ onShowLast30Days }: EmptyPeriodProps) {
  return (
    <EmptyState
      title="No shipments in this period"
      description="Charts and area totals appear once a shipment is created. Try a longer range, or create a new shipment."
      action={
        <div className="flex flex-wrap justify-center gap-2.5">
          <Button
            variant="outline"
            onClick={onShowLast30Days}
            className="h-11.5 rounded-lg border-[1.5px] bg-white px-5 text-[15px] font-semibold"
          >
            Show last 30 days
          </Button>
          <Button
            asChild
            className="h-11.5 rounded-lg px-5 text-[15px] font-semibold"
          >
            <Link href="/shipments/new">New shipment</Link>
          </Button>
        </div>
      }
    />
  );
}
