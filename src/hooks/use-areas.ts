import { apiFetch } from "@/lib/api/client";
import type { Area } from "@/types/area";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useAreas(search = "") {
  return useQuery({
    queryKey: ["areas", search],
    queryFn: () =>
      apiFetch<{ areas: Area[] }>(
        `/api/areas?search=${encodeURIComponent(search)}`,
      ),
    placeholderData: keepPreviousData,
  });
}
