import { requireUser } from "@/lib/auth";
import { handle, parseBody } from "@/lib/http";
import { areaSchema } from "@/lib/schemas/area";
import { createArea, listAreas } from "@/services/areas.service";

export const GET = handle(async (request: Request) => {
  await requireUser();

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim() ?? "";
  const areas = await listAreas(search);
  return Response.json({ areas });
});

export const POST = handle(async (request: Request) => {
  await requireUser();
  const data = await parseBody(request, areaSchema);
  const area = await createArea(data);
  return Response.json({ area }, { status: 201 });
});
  