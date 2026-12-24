import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  pageSize: number;
  total: number;
  label: string;
  onPageChange: (page: number) => void;
};

export function Pagination({
  page,
  pageSize,
  total,
  label,
  onPageChange,
}: PaginationProps) {
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const totalPages = Math.ceil(total / pageSize);
  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3.5">
      <span className="text-muted-foreground text-sm">
        Showing {from}–{to} of {total} {label}
      </span>
      <div className="flex gap-1.5">
        <Button
          variant="outline"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className="size-10 rounded-[10px] bg-white"
        >
          <ChevronLeft className="size-4.5" aria-hidden="true" />
        </Button>
        {pageNumbers.map((pageNumber) => (
          <Button
            key={pageNumber}
            variant="outline"
            aria-label={`Page ${pageNumber}`}
            aria-current={pageNumber === page ? "page" : undefined}
            onClick={() => onPageChange(pageNumber)}
            className={cn(
              "size-10 rounded-[10px] text-base",
              pageNumber === page
                ? "border-0 bg-[#0F1B3D] font-semibold text-white hover:bg-[#0F1B3D] hover:text-white"
                : "bg-white font-normal",
            )}
          >
            {pageNumber}
          </Button>
        ))}
        <Button
          variant="outline"
          aria-label="Next page"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className="size-10 rounded-[10px] bg-white"
        >
          <ChevronRight className="size-4.5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
