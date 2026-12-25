import { apiFetch } from "@/lib/api/client";
import { useEffect, useState } from "react";

export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [loadedPath, setLoadedPath] = useState<string | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const result = await apiFetch<T>(path);
        if (ignore) return;
        setData(result);
        setLoadedPath(path);
        setError(null);
      } catch (error) {
        if (ignore) return;
        setError(error);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [reloadKey, path]);

  function reload() {
    setError(null);
    setReloadKey((prev) => prev + 1);
  }

  const isLoading = !data && !error;
  const isUpdating = !!data && !error && loadedPath !== path;

  return { data, error, isLoading, isUpdating, reload };
}
