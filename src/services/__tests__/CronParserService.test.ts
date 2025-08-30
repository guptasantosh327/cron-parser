import { CronParserService } from "../CronParserService";

describe("CronParserService", () => {
  let service: CronParserService;

  beforeEach(() => {
    service = new CronParserService();
  });

  describe("parseAndFormat", () => {
    test("should parse and format valid cron expression", () => {
      const result = service.parseAndFormat("*/15 0 1,15 * 1-5 /usr/bin/find");

      expect(result).toContain("minute        0 15 30 45");
      expect(result).toContain("hour          0");
      expect(result).toContain("day of month  1 15");
      expect(result).toContain("month         1 2 3 4 5 6 7 8 9 10 11 12");
      expect(result).toContain("day of week   1 2 3 4 5");
      expect(result).toContain("command       /usr/bin/find");
    });

    test("should handle complex expressions with aliases", () => {
      const result = service.parseAndFormat(
        "0 12 * jan,mar,may mon-fri /usr/bin/backup"
      );

      expect(result).toContain("minute        0");
      expect(result).toContain("hour          12");
      expect(result).toContain("month         1 3 5");
      expect(result).toContain("day of week   1 2 3 4 5");
      expect(result).toContain("command       /usr/bin/backup");
    });

    test("should throw error for invalid expression", () => {
      expect(() => service.parseAndFormat("invalid")).toThrow(
        "Failed to parse cron expression: Invalid cron expression. Expected 6 parts (5 time fields + command), got 1"
      );
    });

    test("should throw error for out of range values", () => {
      expect(() => service.parseAndFormat("60 0 * * * /usr/bin/test")).toThrow(
        "Failed to parse cron expression: Value 60 is out of range [0-59]"
      );
    });

    test("should throw error for invalid range", () => {
      expect(() =>
        service.parseAndFormat("10-5 0 * * * /usr/bin/test")
      ).toThrow(
        "Failed to parse cron expression: Range start (10) cannot be greater than end (5)"
      );
    });
  });

  describe("parse", () => {
    test("should return expanded expression object", () => {
      const result = service.parse("*/15 0 1,15 * 1-5 /usr/bin/find");

      expect(result).toEqual({
        minute: [0, 15, 30, 45],
        hour: [0],
        dayOfMonth: [1, 15],
        month: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        dayOfWeek: [1, 2, 3, 4, 5],
        command: "/usr/bin/find",
      });
    });

    test("should handle single values", () => {
      const result = service.parse("30 12 15 3 1 /usr/bin/backup");

      expect(result).toEqual({
        minute: [30],
        hour: [12],
        dayOfMonth: [15],
        month: [3],
        dayOfWeek: [1],
        command: "/usr/bin/backup",
      });
    });

    test("should handle wildcards", () => {
      const result = service.parse("* * * * * /usr/bin/test");

      expect(result.minute).toHaveLength(60);
      expect(result.hour).toHaveLength(24);
      expect(result.dayOfMonth).toHaveLength(31);
      expect(result.month).toHaveLength(12);
      expect(result.dayOfWeek).toHaveLength(7);
      expect(result.command).toBe("/usr/bin/test");
    });
  });

  describe("error handling", () => {
    test("should wrap parser errors with descriptive message", () => {
      expect(() => service.parseAndFormat("")).toThrow(
        "Failed to parse cron expression: Invalid cron expression. Expected 6 parts (5 time fields + command), got 1"
      );
    });

    test("should handle edge case with empty string", () => {
      expect(() => service.parseAndFormat("")).toThrow(
        "Failed to parse cron expression: Invalid cron expression. Expected 6 parts (5 time fields + command), got 1"
      );
    });
  });
});
