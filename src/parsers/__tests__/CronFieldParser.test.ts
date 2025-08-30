import { CronFieldParser } from "../CronFieldParser";
import { CronFieldType } from "../../types/CronField";

describe("CronFieldParser", () => {
  describe("minute field", () => {
    let parser: CronFieldParser;

    beforeEach(() => {
      parser = new CronFieldParser("minute");
    });

    test("should parse wildcard", () => {
      const result = parser.parse("*");
      expect(result).toEqual(Array.from({ length: 60 }, (_, i) => i));
    });

    test("should parse single value", () => {
      const result = parser.parse("30");
      expect(result).toEqual([30]);
    });

    test("should parse list of values", () => {
      const result = parser.parse("0,15,30,45");
      expect(result).toEqual([0, 15, 30, 45]);
    });

    test("should parse range", () => {
      const result = parser.parse("0-5");
      expect(result).toEqual([0, 1, 2, 3, 4, 5]);
    });

    test("should parse step with wildcard", () => {
      const result = parser.parse("*/15");
      expect(result).toEqual([0, 15, 30, 45]);
    });

    test("should parse step with range", () => {
      const result = parser.parse("0-10/2");
      expect(result).toEqual([0, 2, 4, 6, 8, 10]);
    });

    test("should parse step with list", () => {
      const result = parser.parse("0,5,10,15/5");
      expect(result).toEqual([0]);
    });

    test("should throw error for invalid value", () => {
      expect(() => parser.parse("60")).toThrow(
        "Value 60 is out of range [0-59]"
      );
      expect(() => parser.parse("abc")).toThrow("Invalid value: abc");
    });

    test("should throw error for invalid range", () => {
      expect(() => parser.parse("10-5")).toThrow(
        "Range start (10) cannot be greater than end (5)"
      );
    });

    test("should throw error for invalid step", () => {
      expect(() => parser.parse("*/0")).toThrow("Invalid step value: 0");
    });
  });

  describe("hour field", () => {
    let parser: CronFieldParser;

    beforeEach(() => {
      parser = new CronFieldParser("hour");
    });

    test("should parse wildcard", () => {
      const result = parser.parse("*");
      expect(result).toEqual(Array.from({ length: 24 }, (_, i) => i));
    });

    test("should parse single value", () => {
      const result = parser.parse("12");
      expect(result).toEqual([12]);
    });

    test("should throw error for out of range value", () => {
      expect(() => parser.parse("24")).toThrow(
        "Value 24 is out of range [0-23]"
      );
    });
  });

  describe("day of month field", () => {
    let parser: CronFieldParser;

    beforeEach(() => {
      parser = new CronFieldParser("dayOfMonth");
    });

    test("should parse wildcard", () => {
      const result = parser.parse("*");
      expect(result).toEqual(Array.from({ length: 31 }, (_, i) => i + 1));
    });

    test("should parse single value", () => {
      const result = parser.parse("15");
      expect(result).toEqual([15]);
    });

    test("should throw error for out of range value", () => {
      expect(() => parser.parse("32")).toThrow(
        "Value 32 is out of range [1-31]"
      );
    });
  });

  describe("month field", () => {
    let parser: CronFieldParser;

    beforeEach(() => {
      parser = new CronFieldParser("month");
    });

    test("should parse wildcard", () => {
      const result = parser.parse("*");
      expect(result).toEqual(Array.from({ length: 12 }, (_, i) => i + 1));
    });

    test("should parse numeric value", () => {
      const result = parser.parse("3");
      expect(result).toEqual([3]);
    });

    test("should parse month name alias", () => {
      const result = parser.parse("jan");
      expect(result).toEqual([1]);
    });

    test("should parse list with mixed numeric and aliases", () => {
      const result = parser.parse("jan,mar,5");
      expect(result).toEqual([1, 3, 5]);
    });

    test("should throw error for invalid alias", () => {
      expect(() => parser.parse("invalid")).toThrow("Invalid value: invalid");
    });
  });

  describe("day of week field", () => {
    let parser: CronFieldParser;

    beforeEach(() => {
      parser = new CronFieldParser("dayOfWeek");
    });

    test("should parse wildcard", () => {
      const result = parser.parse("*");
      expect(result).toEqual([0, 1, 2, 3, 4, 5, 6]);
    });

    test("should parse numeric value", () => {
      const result = parser.parse("1");
      expect(result).toEqual([1]);
    });

    test("should parse day name alias", () => {
      const result = parser.parse("mon");
      expect(result).toEqual([1]);
    });

    test("should parse range with aliases", () => {
      const result = parser.parse("mon-fri");
      expect(result).toEqual([1, 2, 3, 4, 5]);
    });

    test("should throw error for invalid alias", () => {
      expect(() => parser.parse("invalid")).toThrow("Invalid value: invalid");
    });
  });
});
