import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { SHIPMENT_STATUSES } from "@/lib/constants";
import { STATUS_STYLES } from "@/components/status-badge";
import { Input } from "@/components/ui/input";
import { DateRangeFilter } from "@/components/date-range-filter";
import { useAreas } from "@/hooks/use-areas";
import { shipmentFilters } from "@/lib/url-filters";
import { useQueryStates } from "nuqs";

export function ShipmentsFilters() {
  const [{ q: debouncedSearch, status, areaId, from, to }, setFilters] =
    useQueryStates(shipmentFilters);

  const [draft, setDraft] = useState<string | null>(null);
  const search = draft ?? debouncedSearch;

  if (draft === debouncedSearch) setDraft(null);

  const areasRequest = useAreas();
  const areas = areasRequest.data?.areas ?? [];

  useEffect(() => {
    if (draft === null) return;

    const timer = setTimeout(() => setFilters({ q: draft, page: 1 }), 300);

    return () => clearTimeout(timer);
  }, [draft, setFilters]);

  return (
    <div className="flex flex-wrap gap-3 border-b p-4">
      <div className="relative flex-1 basis-65">
        <Search
          className="text-muted-foreground absolute top-3.25 left-3.5 size-4.5"
          aria-hidden="true"
        />
        <Input
          type="search"
          aria-label="Search shipments"
          placeholder="Search tracking number or customer"
          value={search}
          onChange={(event) => setDraft(event.target.value)}
          className="h-11 rounded-[11px] bg-white pl-10.5 text-[15px]"
        />
      </div>
      <select
        aria-label="Status"
        className="border-input h-11 rounded-[11px] border bg-white px-3 text-[15px]"
        value={status}
        onChange={(event) =>
          setFilters({ status: event.target.value, page: 1 })
        }
      >
        <option value="">All statuses</option>
        {SHIPMENT_STATUSES.map((value) => (
          <option key={value} value={value}>
            {STATUS_STYLES[value].label}
          </option>
        ))}
      </select>
      <select
        aria-label="Area"
        className="border-input h-11 rounded-[11px] border bg-white px-3 text-[15px]"
        value={areaId}
        onChange={(event) =>
          setFilters({ areaId: event.target.value, page: 1 })
        }
      >
        <option value="">All areas</option>
        {areas.map((area) => (
          <option key={area.id} value={area.id}>
            {area.name}
          </option>
        ))}
      </select>
      <DateRangeFilter
        from={from}
        to={to}
        onChange={(newFrom, newTo) =>
          setFilters({ from: newFrom, to: newTo, page: 1 })
        }
      />
    </div>
  );
}
