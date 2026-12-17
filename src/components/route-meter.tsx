import type { ShipmentStatus } from "@/lib/constants";

// How many of the 4 steps each status has reached
const STEPS_REACHED: Record<ShipmentStatus, number> = {
  PENDING: 1,
  PICKED_UP: 2,
  IN_TRANSIT: 3,
  DELIVERED: 4,
  CANCELLED: 0,
};

const LAST_STEP = 3;

export function RouteMeter({ status }: { status: ShipmentStatus }) {
  const reached = STEPS_REACHED[status];

  return (
    <div className="flex gap-1" aria-hidden="true">
      {[0, 1, 2, 3].map((step) => (
        <span
          key={step}
          className={`h-1.5 w-4 rounded-full ${getColor(step, reached)}`}
        />
      ))}
    </div>
  );
}

function getColor(step: number, reached: number): string {
  if (step >= reached) return "bg-border";
  if (step === LAST_STEP) return "bg-brand-amber";
  return "bg-primary";
}
