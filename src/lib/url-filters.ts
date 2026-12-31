import { createParser, parseAsString } from "nuqs";
import { parsePage } from "@/lib/parse-page";

const text = parseAsString.withDefault("");
const page = createParser({ parse: parsePage, serialize: String }).withDefault(
  1,
);

export const customerFilters = { q: text, areaId: text, page };

export const shipmentFilters = {
  q: text,
  status: text,
  areaId: text,
  from: text,
  to: text,
  page,
};

export const paymentFilters = { method: text, from: text, to: text, page };

export const reportFilters = { from: text, to: text };
