import { describe, expect, test } from "@jest/globals";
import { toUpperCase } from "../app/utils";

describe("utils test suite", () => {
  test("should return uppercase", () => {
    const result = toUpperCase("hello");

    expect(result).toBe("HELLO");
  });
});
