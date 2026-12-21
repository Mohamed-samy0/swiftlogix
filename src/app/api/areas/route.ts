import { requireUser } from "@/lib/auth";
import { handle } from "@/lib/http";
import { listAreas } from "@/services/areas.service";

export const GET = handle(async (request: Request) => {
  await requireUser();

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim() ?? "";
  const areas = await listAreas(search);
  return Response.json({ areas });
});
