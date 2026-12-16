import { PaymentBadge } from "@/components/payment-badge";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <h1 className="font-heading text-4xl font-bold">SwiftLogix</h1>
      <Button>Click me</Button>
      <Button variant="secondary">Click me</Button>
      <Button variant="destructive">Click me</Button>
      <StatusBadge status="PENDING" />
      <PaymentBadge status="PARTIAL" />
    </div>
  );
}
