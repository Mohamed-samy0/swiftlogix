import { expect, test } from "vitest";
import { canTransition } from "@/lib/shipment-status";

test("pending can move to picked up", () => {
  expect(canTransition("PENDING", "PICKED_UP")).toBe(true);
});

test("pending can't jump to delivered", () => {
  expect(canTransition("PENDING", "DELIVERED")).toBe(false);
});

test("in transit can't be cancelled", () => {
  expect(canTransition("IN_TRANSIT", "CANCELLED")).toBe(false);
});

test("delivered can't go back to pending", () => {
  expect(canTransition("DELIVERED", "PENDING")).toBe(false);
});
