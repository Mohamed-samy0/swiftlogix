import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";

export default function ShipmentsPage() {
  return (
    <>
      <PageHeader
        title="Shipments"
        description="Track every parcel from pickup to delivery."
        action={
          <Button
            asChild
            className="h-11.5 rounded-xl px-5 text-[15px] font-semibold"
          >
            <Link href="/shipments/new">
              <Plus className="size-4.5" aria-hidden="true" />
              New shipment
            </Link>
          </Button>
        }
      />
      <EmptyState
        title="No shipments yet"
        description="Create your first shipment and track it from pickup to delivery."
        action={
          <Button
            asChild
            className="h-11 rounded-xl px-4.5 text-[15px] font-semibold"
          >
            <Link href="/shipments/new">New shipment</Link>
          </Button>
        }
      />
    </>
  );
}
