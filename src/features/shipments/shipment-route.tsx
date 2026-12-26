import { Check, Package, PackageCheck, Truck } from "lucide-react";
import type { ShipmentDetails } from "@/types/shipment";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { STATUS_STYLES } from "@/components/status-badge";

const STEPS = [
  { status: "PENDING", note: "Created", Icon: Package },
  { status: "PICKED_UP", note: "From Mohandessin hub", Icon: PackageCheck },
  { status: "IN_TRANSIT", note: "On the way", Icon: Truck },
  { status: "DELIVERED", note: null, Icon: Check },
] as const;

const NEXT_LINE =
  "bg-[repeating-linear-gradient(180deg,#9DB0FF_0_8px,transparent_8px_16px)] md:bg-[repeating-linear-gradient(90deg,#9DB0FF_0_8px,transparent_8px_16px)]";

export function ShipmentRoute({ shipment }: { shipment: ShipmentDetails }) {
  function findHistory(status: string) {
    return shipment.statusHistory.find((item) => item.status === status);
  }

  const cancelled = findHistory("CANCELLED");

  return (
    <section
      aria-label="Delivery route"
      className="rounded-[18px] border bg-white px-4 py-5 md:px-7 md:pt-8 md:pb-7"
    >
      <ol className="grid md:grid-cols-4">
        {STEPS.map((step, index) => {
          const history = findHistory(step.status);
          const isCurrent = shipment.status === step.status;
          const isMoving = isCurrent && step.status !== "DELIVERED";
          const nextStep = STEPS[index + 1];
          const isNextDone = !!nextStep && !!findHistory(nextStep.status);

          return (
            <li
              key={step.status}
              aria-current={isCurrent ? "step" : undefined}
              className="relative flex gap-3.5 pb-5 last:pb-0 md:flex-col md:items-center md:gap-3 md:px-2 md:pb-0 md:text-center"
            >
              {nextStep && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-6 bottom-0 left-2.5 w-1 md:top-3.75 md:bottom-auto md:left-1/2 md:h-1.5 md:w-full",
                    isNextDone && "bg-primary",
                    !isNextDone && isMoving && NEXT_LINE,
                    !isNextDone && !isMoving && "bg-[#E2E6EF]",
                  )}
                />
              )}
              <span
                aria-hidden="true"
                className="relative size-6 shrink-0 md:size-9"
              >
                {isMoving && (
                  <span className="bg-primary absolute inset-0 animate-ping rounded-full opacity-50 motion-reduce:hidden" />
                )}
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center rounded-full",
                    history
                      ? "bg-primary text-white"
                      : "border-4 border-[#E2E6EF] bg-white",
                    isMoving && "ring-accent ring-5",
                    step.status === "DELIVERED" && "border-brand-amber",
                    step.status === "DELIVERED" &&
                      history &&
                      "bg-brand-amber text-brand-amber-foreground",
                  )}
                >
                  {history && !isMoving && <Check className="size-4" />}
                  {isMoving && <step.Icon className="size-4" />}
                </span>
              </span>
              <div className="flex flex-col gap-0.75">
                <span
                  className={cn(
                    "font-semibold",
                    isCurrent && "font-bold",
                    !history && "text-muted-foreground",
                  )}
                >
                  {STATUS_STYLES[step.status].label}
                </span>
                <span className="text-muted-foreground text-sm">
                  {step.note ?? shipment.areaName}
                </span>
                {history && (
                  <span className="text-muted-foreground text-[13px] tabular-nums">
                    {formatDateTime(history.changedAt)}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {cancelled && (
        <div className="mt-6 flex flex-col gap-1 border-t pt-4.5 text-[15px]">
          <p className="text-danger font-semibold">
            Cancelled {formatDateTime(cancelled.changedAt)}
          </p>
          {cancelled.reason && <p>Reason: {cancelled.reason}</p>}
        </div>
      )}
    </section>
  );
}
