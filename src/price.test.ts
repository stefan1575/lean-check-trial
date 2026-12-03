import { expect, test } from "vitest";
import { total } from "./price.ts";

test("total adds tax and rounds to cents", () => {
  expect(total([10, 5.5], 0.1)).toBe(17.05);
});

test("total of nothing is zero", () => {
  expect(total([], 0.1)).toBe(0);
});
