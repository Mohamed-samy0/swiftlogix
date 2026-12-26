import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Customer, PickedCustomer } from "@/types/customer";
import { useApi } from "@/hooks/use-api";
import { formatPhone } from "@/lib/format";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type CustomerPickerProps = {
  customer: PickedCustomer | null;
  onSelect: (customer: Customer) => void;
  error?: string;
};

export function CustomerPicker({
  customer,
  onSelect,
  error,
}: CustomerPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setSearch(text), 300);

    return () => clearTimeout(timer);
  }, [text]);

  const query = new URLSearchParams({ search, pageSize: "20" });
  const request = useApi<{ items: Customer[]; total: number }>(
    `/api/customers?${query}`,
  );

  const customers = request.data?.items ?? [];
  const hasMore = (request.data?.total ?? 0) > customers.length;

  const isActiveShown = customers.some((item) => String(item.id) === activeId);
  const highlightedId = isActiveShown ? activeId : String(customers[0]?.id);

  let message = null;
  if (request.error) message = "Customers didn't load. Try another search.";
  else if (request.isLoading) message = "Loading customers...";
  else if (customers.length === 0) message = "No customers found";

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          id="customerId"
          type="button"
          data-invalid={error ? true : undefined}
          aria-describedby={error ? "customerId-error" : undefined}
          className="border-input data-invalid:border-destructive flex h-12 w-full items-center justify-between gap-2 rounded-lg border-[1.5px] bg-white px-3.5 text-left text-base"
        >
          <span className="truncate">
            {customer
              ? `${customer.name}, ${formatPhone(customer.phone)}`
              : "Choose a customer"}
          </span>
          <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) p-0"
      >
        <Command
          shouldFilter={false}
          value={highlightedId}
          onValueChange={setActiveId}
        >
          <CommandInput
            placeholder="Search name or phone"
            value={text}
            onValueChange={setText}
          />
          {hasMore && (
            <p className="text-muted-foreground px-2 py-2.5 text-[13px]">
              Type to find more customers.
            </p>
          )}
          <CommandList>
            {message && (
              <p className="text-muted-foreground py-6 text-center text-sm">
                {message}
              </p>
            )}
            {customers.map((item) => (
              <CommandItem
                key={item.id}
                value={String(item.id)}
                data-checked={item.id === customer?.id}
                onSelect={() => {
                  onSelect(item);
                  setIsOpen(false);
                  setText("");
                }}
              >
                <span className="font-semibold">{item.name}</span>
                <span className="text-muted-foreground tabular-nums">
                  {formatPhone(item.phone)}
                </span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
