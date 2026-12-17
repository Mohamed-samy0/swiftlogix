// src/app/ui-kit/page.tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StatusBadge } from "@/components/status-badge";
import { PaymentBadge } from "@/components/payment-badge";
import { RouteMeter } from "@/components/route-meter";
import { SHIPMENT_STATUSES, PAYMENT_STATUSES } from "@/lib/constants";

export default function UiKitPage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 p-8">
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-4xl font-bold tracking-tight">
          UI kit
        </h1>
        <p className="text-muted-foreground">
          Every SwiftLogix component in one place. Compare it with the design
          canvas.
        </p>
      </header>

      <Section title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button>Create shipment</Button>
          <Button variant="secondary">Cancel</Button>
          <Button variant="outline">Edit</Button>
          <Button variant="ghost">Show more</Button>
          <Button variant="destructive">Delete</Button>
          <Button disabled>Save changes</Button>
        </div>
      </Section>

      <Section title="Shipment status">
        <div className="flex flex-col gap-3">
          {SHIPMENT_STATUSES.map((status) => (
            <div key={status} className="flex items-center gap-3">
              <StatusBadge status={status} />
              <RouteMeter status={status} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Payment status">
        <div className="flex flex-wrap gap-3">
          {PAYMENT_STATUSES.map((status) => (
            <PaymentBadge key={status} status={status} />
          ))}
        </div>
      </Section>

      <Section title="Inputs">
        <div className="grid max-w-md gap-6">
          <div className="grid gap-2">
            <Label htmlFor="customer-name">Customer name</Label>
            <Input id="customer-name" placeholder="Omar Hassan" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="customer-phone">Mobile number</Label>
            <Input
              id="customer-phone"
              aria-invalid
              aria-describedby="phone-error"
            />
            <p id="phone-error" className="text-destructive text-sm">
              Phone is required
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-card flex flex-col gap-4 rounded-xl border p-6">
      <h2 className="font-heading text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
