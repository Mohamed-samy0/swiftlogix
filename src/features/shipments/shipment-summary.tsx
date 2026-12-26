type ShipmentSummaryProps = {
  deliverTo: string | null;
  trackingNumber?: string;
};

export function ShipmentSummary({
  deliverTo,
  trackingNumber,
}: ShipmentSummaryProps) {
  return (
    <aside className="bg-sidebar flex flex-[2_1_300px] flex-col gap-5.5 rounded-[18px] p-6.5 text-white">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-sidebar-foreground text-sm">
            Tracking number
          </span>
          <span className="font-heading text-[28px] leading-tight font-bold tracking-[-0.01em]">
            {trackingNumber || "SL-••••••"}
          </span>
        </div>
        <span className="bg-brand-amber text-brand-amber-foreground rounded-full px-2.5 py-1 text-[13px] font-semibold">
          {trackingNumber ? "Pending" : "Created as Pending"}
        </span>
      </div>

      <div className="flex gap-3.5">
        <div className="flex flex-col items-center pt-0.75" aria-hidden="true">
          <span className="size-4 rounded-full border-[3px] border-white" />
          <span className="my-1.5 flex-1 border-l-[3px] border-dotted border-[#5B7BFF]" />
          <span className="bg-brand-amber mb-5.5 size-4 rounded-full" />
        </div>
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-0.5">
            <span className="text-sidebar-foreground text-[13px]">Pickup</span>
            <span className="font-semibold">SwiftLogix hub, Mohandessin</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-sidebar-foreground text-[13px]">
              Deliver to
            </span>
            <span className="font-semibold">
              {deliverTo ?? "Choose a customer"}
            </span>
          </div>
        </div>
      </div>

      <p className="border-sidebar-border text-sidebar-foreground border-t pt-4.5 text-sm leading-relaxed">
        {trackingNumber
          ? "You can edit this shipment until it's picked up."
          : "The tracking number is assigned when you create the shipment. You can record payments from its details page."}
      </p>
    </aside>
  );
}
