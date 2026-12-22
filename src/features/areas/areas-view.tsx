"use client";

import { apiFetch } from "@/lib/api/client";
import type { Area } from "@/types/area";
import { useEffect, useState } from "react";
import { AreasTable } from "./areas-table";
import { TableSkeleton } from "@/components/table-skeleton";
import { ErrorState } from "@/components/error-state";
import { EmptyState } from "@/components/empty-state";

export function AreasView() {
  const [areas, setAreas] = useState<Area[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  function reload() {
    setIsLoading(true);
    setHasError(false);
    setReloadKey((prevKey) => prevKey + 1);
  }

  useEffect(() => {
    let ignore = false;

    async function loadAreas() {
      try {
        const data = await apiFetch<{ areas: Area[] }>("/api/areas");
        if (!ignore) {
          setAreas(data.areas);
          setIsLoading(false);
        }
      } catch {
        if (!ignore) {
          setHasError(true);
          setIsLoading(false);
        }
      }
    }

    loadAreas();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  if (isLoading) return <TableSkeleton label="Loading areas" />;
  if (hasError)
    return <ErrorState title="Areas didn't load" onRetry={reload} />;
  if (areas.length === 0) {
    return (
      <EmptyState
        title="No areas yet"
        description="Add the zones you deliver to and the fee for each."
      />
    );
  }

  return <AreasTable areas={areas} />;
}
