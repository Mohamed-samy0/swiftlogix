import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { CustomRangeForm } from "./custom-range-form";

type CustomRangeDialogProps = {
  from: string;
  to: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (from: string, to: string) => void;
};

export function CustomRangeDialog({
  from,
  to,
  open,
  onOpenChange,
  onApply,
}: CustomRangeDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto rounded-[20px] p-6 sm:max-w-115">
        <div className="flex flex-col gap-1">
          <DialogTitle className="font-heading text-2xl font-bold tracking-[-0.02em]">
            Custom range
          </DialogTitle>
          <DialogDescription>
            Pick the first and last day of the report.
          </DialogDescription>
        </div>
        <CustomRangeForm
          from={from}
          to={to}
          onApply={onApply}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
