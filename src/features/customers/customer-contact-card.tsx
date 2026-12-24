import { Button } from "@/components/ui/button";
import { formatPhone } from "@/lib/format";
import type { CustomerDetails } from "@/types/customer";
import { Trash2 } from "lucide-react";

function ContactItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.75">
      <dt className="text-muted-foreground text-[13px]">{label}</dt>
      <dd className="text-base leading-[1.45] wrap-break-word tabular-nums">
        {value}
      </dd>
    </div>
  );
}

export function CustomerContactCard({
  customer,
  onDelete,
}: {
  customer: CustomerDetails;
  onDelete: () => void;
}) {
  return (
    <section className="flex flex-1 basis-75 flex-col gap-4.5 rounded-[18px] border bg-white p-6">
      <h2 className="font-heading text-xl font-bold">Contact</h2>
      <dl className="flex flex-col gap-4">
        <ContactItem label="Phone" value={formatPhone(customer.phone)} />
        <ContactItem label="Email" value={customer.email ?? "No email"} />
        <ContactItem label="Area" value={customer.areaName} />
        <ContactItem label="Address" value={customer.address} />
      </dl>
      <div className="flex flex-col gap-1.5 border-t pt-4">
        <Button
          variant="ghost"
          onClick={onDelete}
          className="text-danger hover:bg-danger-soft hover:text-danger -ml-3 h-10 gap-2 self-start rounded-[10px] px-3 text-sm font-semibold"
        >
          <Trash2 className="size-4.5" aria-hidden="true" />
          Delete customer
        </Button>
        <p className="text-muted-foreground text-[13px] leading-[1.45]">
          Customers with shipments can&apos;t be deleted.
        </p>
      </div>
    </section>
  );
}
