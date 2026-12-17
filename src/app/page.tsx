import { RouteMeter } from "@/components/route-meter";
import { StatusBadge } from "@/components/status-badge";

export default function Home() {
  return (
    <div className="flex flex-col gap-3 p-8">
      {(
        [
          "PENDING",
          "PICKED_UP",
          "IN_TRANSIT",
          "DELIVERED",
          "CANCELLED",
        ] as const
      ).map((status) => (
        <div key={status} className="flex items-center gap-3">
          <StatusBadge status={status} />
          <RouteMeter status={status} />
        </div>
      ))}
    </div>
  );
}
