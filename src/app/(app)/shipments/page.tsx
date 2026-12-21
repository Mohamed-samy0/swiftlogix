import { LogoutButton } from "@/components/logout-button";

export default function ShipmentsPage() {
  return (
    <div className="flex items-center justify-between p-8">
      <h1 className="font-heading text-3xl font-bold">Shipments</h1>
      <LogoutButton />
    </div>
  );
}
