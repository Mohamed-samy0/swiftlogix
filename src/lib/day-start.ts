import { parseISO } from "date-fns";

export function getDayStart(day: string, addDays = 0): string {
  const date = parseISO(`${day}T00:00`);

  if (Number.isNaN(date.getTime())) return "";

  date.setDate(date.getDate() + addDays);
  return date.toISOString();
}
