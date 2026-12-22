import { requireUser } from "@/lib/auth";
import { handle, parseBody, parseId } from "@/lib/http";
import { areaUpdateSchema } from "@/lib/schemas/area";
import { updateArea } from "@/services/areas.service";

export const PATCH = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const data = await parseBody(request, areaUpdateSchema);
  const area = await updateArea(parseId(id), data);
  return Response.json({ area });
});
