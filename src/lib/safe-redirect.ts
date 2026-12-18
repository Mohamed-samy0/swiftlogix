const DEFAULT_REDIRECT = "/shipments";
const BASE = "http://app.local";

export function getSafeRedirect(next: string | null): string {
  if (!next) return DEFAULT_REDIRECT;

  let url: URL;
  try {
    url = new URL(next, BASE);
  } catch {
    return DEFAULT_REDIRECT;
  }

  if (url.origin !== BASE) return DEFAULT_REDIRECT;

  return url.pathname + url.search + url.hash;
}
