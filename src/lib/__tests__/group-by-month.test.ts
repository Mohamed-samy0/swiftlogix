import { expect, test } from "vitest";
import { groupByMonth } from "@/lib/group-by-month";

test("adds up the days of each month", () => {
  const points = [
    { day: "2026-11-29", total: 10 },
    { day: "2026-11-30", total: 20 },
    { day: "2026-12-01", total: 100 },
    { day: "2026-12-02", total: 5 },
  ];

  expect(groupByMonth(points)).toEqual([
    { day: "2026-11-01", total: 30 },
    { day: "2026-12-01", total: 105 },
  ]);
});
