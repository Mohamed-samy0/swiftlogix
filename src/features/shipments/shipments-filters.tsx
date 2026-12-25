import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import type { Area } from "@/types/area";
import { useApi } from "@/hooks/use-api";
import { SHIPMENT_STATUSES } from "@/lib/constants";
import { STATUS_STYLES } from "@/components/status-badge";
import { Input } from "@/components/ui/input";

export function ShipmentsFilters() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status") ?? "";
  const areaId = searchParams.get("areaId") ?? "";
  const from = searchParams.get("from") ?? "";
  const to = searchParams.get("to") ?? "";
  const debouncedSearch = searchParams.get("q") ?? "";
  const [draft, setDraft] = useState<string | null>(null);
  const search = draft ?? debouncedSearch;

  if (draft === debouncedSearch) setDraft(null);

  const areasRequest = useApi<{ areas: Area[] }>("/api/areas");
  const areas = areasRequest.data?.areas ?? [];

  function setFilter(name: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set(name, value);
    params.set("page", "1");
    window.history.replaceState(null, "", `?${params.toString()}`);
  }

  useEffect(() => {
    if (draft === null) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("q", draft);
      params.set("page", "1");
      window.history.replaceState(null, "", `?${params.toString()}`);
    }, 300);

    return () => clearTimeout(timer);
  }, [draft, searchParams]);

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
        onChange={(event) => setFilter("status", event.target.value)}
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
        onChange={(event) => setFilter("areaId", event.target.value)}
      >
        <option value="">All areas</option>
        {areas.map((area) => (
          <option key={area.id} value={area.id}>
            {area.name}
          </option>
        ))}
      </select>
      <Input
        type="date"
        aria-label="From date"
        value={from}
        max={to}
        onChange={(event) => setFilter("from", event.target.value)}
        className="h-11 w-auto rounded-[11px] bg-white px-3 text-[15px]"
      />
      <Input
        type="date"
        aria-label="To date"
        value={to}
        min={from}
        onChange={(event) => setFilter("to", event.target.value)}
        className="h-11 w-auto rounded-[11px] bg-white px-3 text-[15px]"
      />
    </div>
  );
}
