import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        title="Customers"
        description="Everyone you deliver to, with their shipments and payments."
        action={
          <Button
            asChild
            className="h-11.5 rounded-xl px-5 text-[15px] font-semibold"
          >
            <Link href="/customers/new">
              <Plus className="size-4.5" aria-hidden="true" />
              New customer
            </Link>
          </Button>
        }
      />
      <EmptyState
        title="No customers yet"
        description="Add your first customer to start creating shipments for them."
        action={
          <Button
            asChild
            className="h-11 rounded-xl px-4.5 text-[15px] font-semibold"
          >
            <Link href="/customers/new">New customer</Link>
          </Button>
        }
      />
    </>
  );
}
