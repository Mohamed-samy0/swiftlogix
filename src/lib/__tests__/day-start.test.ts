import { expect, test } from "vitest";
import { getDayStart } from "@/lib/day-start";

test("returns the start of the day in local time", () => {
  expect(getDayStart("2026-12-01")).toBe(new Date(2026, 11, 1).toISOString());
});

test("can return the start of the next day", () => {
  expect(getDayStart("2026-12-31", 1)).toBe(new Date(2027, 0, 1).toISOString());
});

test("returns nothing for a missing or wrong day", () => {
  expect(getDayStart("")).toBe("");
  expect(getDayStart("abc")).toBe("");
  expect(getDayStart("2026-02-31")).toBe("");
});
