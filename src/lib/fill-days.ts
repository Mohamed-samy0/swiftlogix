import { eachDayOfInterval, format, parseISO } from "date-fns";
import type { DailyRevenue } from "@/types/report";

export function fillDays(rows: DailyRevenue[], from: string, to: string) {
  const dates = eachDayOfInterval({ start: parseISO(from), end: parseISO(to) });

  return dates.map((date) => {
    const day = format(date, "yyyy-MM-dd");
    const row = rows.find((item) => item.day === day);
    return { day, total: row ? Number(row.total) : 0 };
  });
}
