import { expect, test } from "vitest";
import { fillDays } from "@/lib/fill-days";

test("writes 0 for days without payments", () => {
  const rows = [
    { day: "2026-12-23", total: "50" },
    { day: "2026-12-25", total: "100" },
  ];

  expect(fillDays(rows, "2026-12-23", "2026-12-25")).toEqual([
    { day: "2026-12-23", total: 50 },
    { day: "2026-12-24", total: 0 },
    { day: "2026-12-25", total: 100 },
  ]);
});
