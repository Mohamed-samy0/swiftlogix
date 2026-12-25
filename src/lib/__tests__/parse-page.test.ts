import { expect, test } from "vitest";
import { parsePage } from "@/lib/parse-page";

test("a valid page is kept", () => {
  expect(parsePage("3")).toBe(3);
});

test("a missing page becomes 1", () => {
  expect(parsePage(null)).toBe(1);
});

test("a negative page becomes 1", () => {
  expect(parsePage("-5")).toBe(1);
});

test("a fraction becomes 1", () => {
  expect(parsePage("1.5")).toBe(1);
});

test("text becomes 1", () => {
  expect(parsePage("abc")).toBe(1);
});

test("a number that is too big becomes 1", () => {
  expect(parsePage("Infinity")).toBe(1);
  expect(parsePage("1e20")).toBe(1);
});
