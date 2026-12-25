import { z } from "zod";
import {
  AppError,
  NotFoundError,
  ValidationError,
  type FieldErrors,
} from "./errors";

type RouteContext = { params: Promise<Record<string, string>> };
type RouteHandler = (
  request: Request,
  context: RouteContext,
) => Promise<Response>;

export function handle(handler: RouteHandler): RouteHandler {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      if (error instanceof AppError) {
        return Response.json(
          { error: { message: error.message, fields: error.fields } },
          { status: error.statusCode },
        );
      }
      console.error("Unhandled error:", error);
      return Response.json(
        { error: { message: "Internal server error" } },
        { status: 500 },
      );
    }
  };
}

export async function parseBody<T extends z.ZodType>(
  request: Request,
  schema: T,
): Promise<z.infer<T>> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    throw new ValidationError({ body: ["Invalid JSON"] }, "Invalid JSON");
  }

  const result = schema.safeParse(body);

  if (!result.success) {
    throw new ValidationError(
      z.flattenError(result.error).fieldErrors as FieldErrors,
      "Invalid request body",
    );
  }

  return result.data;
}

const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 50;

export function getPagination(request: Request) {
  const url = new URL(request.url);
  const pageParam = url.searchParams.get("page");
  const pageSizeParam = url.searchParams.get("pageSize");

  let page = Number(pageParam ?? "1");

  if (!Number.isInteger(page) || page < 1) {
    page = 1;
  }

  let pageSize = Number(pageSizeParam ?? String(DEFAULT_PAGE_SIZE));

  if (!Number.isInteger(pageSize) || pageSize < 1) {
    pageSize = DEFAULT_PAGE_SIZE;
  }

  if (pageSize > MAX_PAGE_SIZE) {
    pageSize = MAX_PAGE_SIZE;
  }

  const skip = (page - 1) * pageSize;

  return { page, pageSize, skip, take: pageSize };
}

const MAX_ID = 2_147_483_647;

export function parseId(value: string): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > MAX_ID) throw new NotFoundError();
  return id;
}

export function parseDate(value: string | null): Date | undefined {
  if (!value) return undefined;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}
