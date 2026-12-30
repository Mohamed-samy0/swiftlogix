import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3.5 p-7 text-center">
      <span className="font-heading text-primary text-6xl leading-none font-extrabold tracking-[-0.04em]">
        404
      </span>
      <div className="flex flex-col gap-1.5">
        <h1 className="font-heading text-2xl font-bold">
          This page took a wrong turn
        </h1>
        <p className="text-muted-foreground max-w-72 leading-normal">
          The address doesn&apos;t exist. Head back to your shipments.
        </p>
      </div>
      <Button
        asChild
        className="h-11 rounded-lg px-4.5 text-base font-semibold"
      >
        <Link href="/shipments">Go to shipments</Link>
      </Button>
    </main>
  );
}
