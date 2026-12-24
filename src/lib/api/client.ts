type FieldErrors = Record<string, string[]>;

type ErrorBody = { error?: { message?: string; fields?: FieldErrors } } | null;

export class ApiError extends Error {
  status: number;
  fields?: FieldErrors;

  constructor(message: string, status: number, fields?: FieldErrors) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

type ApiFetchOptions = RequestInit & { redirectOn401?: boolean };

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { redirectOn401 = true, headers, ...rest } = options;

  const res = await fetch(path, {
    ...rest,
    headers: { "Content-Type": "application/json", ...headers },
  });

  if (res.status === 401 && redirectOn401) {
    const next = window.location.pathname + window.location.search;
    window.location.replace(
      `/login?expired=1&next=${encodeURIComponent(next)}`,
    );
    throw new ApiError("Your session ended", 401);
  }

  if (!res.ok) {
    const body: ErrorBody = await res.json().catch(() => null);
    throw new ApiError(
      body?.error?.message ?? "Request failed",
      res.status,
      body?.error?.fields,
    );
  }

  if (res.status === 204) return undefined as T;

  return res.json() as Promise<T>;
}
