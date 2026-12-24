import { formatPhone } from "@/lib/format";
import type { CustomerDetails } from "@/types/customer";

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
}: {
  customer: CustomerDetails;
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
    </section>
  );
}
