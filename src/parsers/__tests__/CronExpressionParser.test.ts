import { CronExpressionParser } from "../CronExpressionParser";

describe("CronExpressionParser", () => {
  let parser: CronExpressionParser;

  beforeEach(() => {
    parser = new CronExpressionParser();
  });

  describe("valid expressions", () => {
    test("should parse basic cron expression", () => {
      const result = parser.parse("*/15 0 1,15 * 1-5 /usr/bin/find");

      expect(result.minute).toEqual([0, 15, 30, 45]);
      expect(result.hour).toEqual([0]);
      expect(result.dayOfMonth).toEqual([1, 15]);
      expect(result.month).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      expect(result.dayOfWeek).toEqual([1, 2, 3, 4, 5]);
      expect(result.command).toBe("/usr/bin/find");
    });

    test("should parse expression with month and day aliases", () => {
      const result = parser.parse("0 12 * jan,mar,may mon-fri /usr/bin/backup");

      expect(result.minute).toEqual([0]);
      expect(result.hour).toEqual([12]);
      expect(result.dayOfMonth).toEqual([
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
      ]);
      expect(result.month).toEqual([1, 3, 5]);
      expect(result.dayOfWeek).toEqual([1, 2, 3, 4, 5]);
      expect(result.command).toBe("/usr/bin/backup");
    });

    test("should parse expression with complex steps", () => {
      const result = parser.parse("0-30/10 9-17/2 * * * /usr/bin/monitor");

      expect(result.minute).toEqual([0, 10, 20, 30]);
      expect(result.hour).toEqual([9, 11, 13, 15, 17]);
      expect(result.dayOfMonth).toEqual([
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31,
      ]);
      expect(result.month).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      expect(result.dayOfWeek).toEqual([0, 1, 2, 3, 4, 5, 6]);
      expect(result.command).toBe("/usr/bin/monitor");
    });

    test("should handle edge case with single value", () => {
      const result = parser.parse("0 0 1 1 1 /usr/bin/test");
      expect(result.minute).toEqual([0]);
      expect(result.hour).toEqual([0]);
      expect(result.dayOfMonth).toEqual([1]);
      expect(result.month).toEqual([1]);
      expect(result.dayOfWeek).toEqual([1]);
    });

    test("should handle command with spaces", () => {
      const result = parser.parse('0 0 * * * /usr/bin/find /tmp -name "*.log"');

      expect(result.command).toBe('/usr/bin/find /tmp -name "*.log"');
    });

    test("should handle multiple spaces between fields", () => {
      const result = parser.parse("0    0    *    *    *    /usr/bin/test");

      expect(result.minute).toEqual([0]);
      expect(result.hour).toEqual([0]);
      expect(result.command).toBe("/usr/bin/test");
    });
  });

  describe("invalid expressions", () => {
    test("should throw error for too few fields", () => {
      expect(() => parser.parse("*/15 0 1,15 * /usr/bin/find")).toThrow(
        "Invalid cron expression. Expected 6 parts (5 time fields + command), got 5"
      );
    });

    // Removed test for too many fields since commands can contain spaces
    // and the parser correctly handles this by joining all parts after the 5th

    test("should throw error for empty command", () => {
      expect(() => parser.parse("*/15 0 1,15 * 1-5")).toThrow(
        "Invalid cron expression. Expected 6 parts (5 time fields + command), got 5"
      );
    });

    test("should allow both day of month and day of week specified", () => {
      const result = parser.parse("0 0 1 * 1 /usr/bin/find");

      expect(result.dayOfMonth).toEqual([1]);
      expect(result.dayOfWeek).toEqual([1]);
      expect(result.command).toBe("/usr/bin/find");
    });

    test("should allow both day of month and day of week when one is wildcard", () => {
      const result = parser.parse("0 0 1 * * /usr/bin/find");

      expect(result.dayOfMonth).toEqual([1]);
      expect(result.dayOfWeek).toEqual([0, 1, 2, 3, 4, 5, 6]);
    });
  });

  describe("edge cases", () => {
    test("should handle empty string fields", () => {
      const result = parser.parse("* * * * * /usr/bin/test");

      expect(result.minute).toEqual(Array.from({ length: 60 }, (_, i) => i));
      expect(result.hour).toEqual(Array.from({ length: 24 }, (_, i) => i));
      expect(result.dayOfMonth).toEqual(
        Array.from({ length: 31 }, (_, i) => i + 1)
      );
      expect(result.month).toEqual(Array.from({ length: 12 }, (_, i) => i + 1));
      expect(result.dayOfWeek).toEqual([0, 1, 2, 3, 4, 5, 6]);
    });

    test("should handle single character command", () => {
      const result = parser.parse("* * * * * a");

      expect(result.command).toBe("a");
    });
  });
});
