import { Clock } from "lucide-react";

export function SessionEndedNotice() {
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-[14px] border border-[#F5D48A] bg-[#FFF3D6] px-4 py-3.5"
    >
      <Clock
        className="mt-px size-5 shrink-0 text-[#8A5300]"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-0.5">
        <p className="text-[15px] font-semibold text-[#5C3A00]">
          Your session ended
        </p>
        <p className="text-sm leading-[1.45] text-[#6B4600]">
          Log in again to pick up where you left off.
        </p>
      </div>
    </div>
  );
}
