import { AppError } from "./errors";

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
