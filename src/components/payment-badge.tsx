import { Badge } from "@/components/ui/badge";
import type { PaymentStatus } from "@/lib/constants";

const PAYMENT_STYLES: Record<
  PaymentStatus,
  { label: string; className: string }
> = {
  UNPAID: { label: "Unpaid", className: "bg-danger-soft text-danger" },
  PARTIAL: { label: "Partial", className: "bg-warning-soft text-warning" },
  PAID: { label: "Paid", className: "bg-success-soft text-success" },
};

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  const { label, className } = PAYMENT_STYLES[status];

  return <Badge className={`rounded-md ${className}`}>{label}</Badge>;
}
