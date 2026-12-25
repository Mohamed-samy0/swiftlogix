export function getDayStart(day: string, addDays = 0): string {
  const date = new Date(`${day}T00:00`);

  if (Number.isNaN(date.getTime())) return "";

  date.setDate(date.getDate() + addDays);
  return date.toISOString();
}
