type Point = { day: string; total: number };

export function groupByMonth(points: Point[]) {
  const months: Point[] = [];

  for (const point of points) {
    const month = `${point.day.slice(0, 7)}-01`;
    const lastMonth = months[months.length - 1];

    if (lastMonth?.day === month) {
      lastMonth.total += point.total;
    } else {
      months.push({ day: month, total: point.total });
    }
  }

  return months;
}
