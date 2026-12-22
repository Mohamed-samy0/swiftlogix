import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";
// import { EmptyState } from "@/components/empty-state";
import { AreasView } from "@/features/areas/areas-view";

export default function ShipmentsPage() {
  return (
    <>
      <PageHeader
        title="Areas"
        description="Delivery zones and the fee charged for each."
        action={
          <Button
            asChild
            className="h-11.5 rounded-xl px-5 text-[15px] font-semibold"
          >
            <Link href="/areas/new">
              <Plus className="size-4.5" aria-hidden="true" />
              New area
            </Link>
          </Button>
        }
      />
      <AreasView />
      {/* <EmptyState
        title="No areas yet"
        description="Add the zones you deliver to and the fee for each."
        action={
          <Button
            asChild
            className="h-11 rounded-xl px-4.5 text-[15px] font-semibold"
          >
            <Link href="/areas/new">New area</Link>
          </Button>
        }
      /> */}
    </>
  );
}
