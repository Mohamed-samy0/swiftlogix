import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({
  title,
  onRetry,
}: {
  title: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3.5 rounded-[18px] border bg-white px-7 py-16 text-center"
    >
      <span className="bg-danger-soft text-danger flex size-14 items-center justify-center rounded-2xl">
        <TriangleAlert className="size-6.5" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1.5">
        <h2 className="font-heading text-[22px] font-bold">{title}</h2>
        <p className="text-muted-foreground max-w-72 text-[15px]">
          Check your connection and try again.
        </p>
      </div>
      <Button
        onClick={onRetry}
        className="h-11 rounded-xl px-4.5 text-[15px] font-semibold"
      >
        Try again
      </Button>
    </div>
  );
}
