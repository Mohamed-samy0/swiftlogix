import { expect, test } from "vitest";
import { loginSchema } from "@/lib/schemas/auth";
import { customerSchema } from "@/lib/schemas/customer";
import { paymentSchema } from "@/lib/schemas/payment";

function accepts(amount: number) {
  return paymentSchema.safeParse({ amount, method: "CASH" }).success;
}

test("a normal amount is accepted", () => {
  expect(accepts(100)).toBe(true);
});

test("the smallest amount is 0.01", () => {
  expect(accepts(0.01)).toBe(true);
  expect(accepts(0)).toBe(false);
});

test("3 decimals are refused", () => {
  expect(accepts(10.55)).toBe(true);
  expect(accepts(10.555)).toBe(false);
});

test("the email is trimmed and lowercased", () => {
  const result = loginSchema.parse({
    email: " AHMED@swiftlogix.app ",
    password: "12345678",
  });

  expect(result.email).toBe("ahmed@swiftlogix.app");
});

const phoneSchema = customerSchema.shape.phone;

test("spaces in the phone number are removed", () => {
  expect(phoneSchema.parse("010 1234 5678")).toBe("01012345678");
});

test("only Egyptian mobile numbers are accepted", () => {
  expect(phoneSchema.safeParse("01012345678").success).toBe(true);
  expect(phoneSchema.safeParse("01312345678").success).toBe(false);
  expect(phoneSchema.safeParse("0101234567").success).toBe(false);
});
