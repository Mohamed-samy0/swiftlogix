import { z } from "zod";
import { AppError, ValidationError, type FieldErrors } from "./errors";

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
