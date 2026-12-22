"use client";

import { apiFetch } from "@/lib/api/client";
import type { Area } from "@/types/area";
import { useEffect, useState } from "react";
import { AreasTable } from "./areas-table";

export function AreasView() {
  const [areas, setAreas] = useState<Area[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState(false);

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
  }, []);

  if (isLoading) return <p>Loading…</p>;
  if (hasError) return <p>Couldn&apos;t load areas.</p>;

  return <AreasTable areas={areas} />;
}
