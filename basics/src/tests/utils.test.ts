import { beforeEach, describe, expect, it } from "@jest/globals";
import { getStringInfo, StringUtils, toUpperCase } from "../app/utils";

describe("utils test suite", () => {
  it.todo("should handle null value");
  it.todo("should handle special characters");

  it.concurrent("should convert hello to uppercase", async () => {
    expect(toUpperCase("hello")).toBe("HELLO");
  });

  it.concurrent("should convert world to uppercase", async () => {
    expect(toUpperCase("world")).toBe("WORLD");
  });

  describe("StringUtils tests", () => {
    let sut: StringUtils;

    beforeEach(() => {
      sut = new StringUtils();
      console.log("Setup");
    });

    it.only("should return uppercase", () => {
      const actual = sut.toUpperCase("hello");
      const expected = "HELLO";

      expect(actual).toBe(expected);
      console.log("Actual test");
    });

    it("should throw error on invalid arg", () => {
      function expectError() {
        const actual = sut.toUpperCase("");
      }

      expect(expectError).toThrow();
      expect(expectError).toThrow("Input string cannot be empty");
    });

    it("should throw error on invalid arg", () => {
      function expectError() {
        const actual = sut.toUpperCase("");
      }

      expect(() => expectError()).toThrow();
      expect(expectError).toThrow("Input string cannot be empty");
    });

    it.only("should throw error on invalid arg", (done) => {
      try {
        sut.toUpperCase("");
        done("GetStringInfo should throw error for invalid arg");
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect(error).toHaveProperty("message", "Input string cannot be empty");
        done();
      }
    });
  });

  // test("should return uppercase", () => {
  it("should return uppercase", () => {
    // Arrange
    const sut = toUpperCase;
    const expected = "HELLO";

    // Act
    const actual = sut("hello");

    // Assert
    expect(actual).toBe(expected);
  });

  describe("ToUpperCase examples", () => {
    it.each([
      { input: "hello", expected: "HELLO" },
      { input: "world", expected: "WORLD" },
      { input: "typescript", expected: "TYPESCRIPT" },
    ])("$input toUpperCase should be $expected", ({ input, expected }) => {
      const actual = toUpperCase(input);
      expect(actual).toBe(expected);
    });
  });

  describe("getStringInfo for arg My-String should", () => {
    it("return right length", () => {
      const actual = getStringInfo("My-String");
      expect(actual.length).toBe(9);
    });

    it("return right lowercase", () => {
      const actual = getStringInfo("My-String");
      expect(actual.lowercase).toBe("my-string");
    });

    it("return right uppercase", () => {
      const actual = getStringInfo("My-String");
      expect(actual.uppercase).toBe("MY-STRING");
    });

    it("return right characters", () => {
      const actual = getStringInfo("My-String");

      expect(actual.characters).toEqual([
        "M",
        "y",
        "-",
        "S",
        "t",
        "r",
        "i",
        "n",
        "g",
      ]);

      expect(actual.characters).toContain("M");

      expect(actual.characters).toEqual(
        expect.arrayContaining(["S", "t", "r", "i", "n", "g", "M", "y", "-"]),
      );
    });

    it("return right extraInfo", () => {
      const actual = getStringInfo("My-String");

      expect(actual.extraInfo).toBeDefined();
      expect(actual.extraInfo).toEqual({});
      expect(actual.extraInfo).not.toBe(undefined);
      expect(actual.extraInfo).not.toBeUndefined();
      expect(actual.extraInfo).toBeTruthy();
    });
  });
});
