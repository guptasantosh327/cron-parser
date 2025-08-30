import { CronFieldParser } from "./CronFieldParser";
import {
  ParsedCronExpression,
  ExpandedCronExpression,
  CronFieldType,
} from "../types/CronField";

export class CronExpressionParser {
  private readonly fieldParsers: Map<CronFieldType, CronFieldParser>;

  constructor() {
    this.fieldParsers = new Map();
    const fieldTypes: CronFieldType[] = [
      "minute",
      "hour",
      "dayOfMonth",
      "month",
      "dayOfWeek",
    ];

    for (const fieldType of fieldTypes) {
      this.fieldParsers.set(fieldType, new CronFieldParser(fieldType));
    }
  }

  public parse(cronExpression: string): ExpandedCronExpression {
    const parsed = this.splitExpression(cronExpression);
    // parse each field
    const minute = this.fieldParsers.get("minute")!.parse(parsed.minute);
    const hour = this.fieldParsers.get("hour")!.parse(parsed.hour);
    const dayOfMonth = this.fieldParsers
      .get("dayOfMonth")!
      .parse(parsed.dayOfMonth);
    const month = this.fieldParsers.get("month")!.parse(parsed.month);
    const dayOfWeek = this.fieldParsers
      .get("dayOfWeek")!
      .parse(parsed.dayOfWeek);

    return {
      minute,
      hour,
      dayOfMonth,
      month,
      dayOfWeek,
      command: parsed.command,
    };
  }

  private splitExpression(cronExpression: string): ParsedCronExpression {
    const parts = cronExpression.trim().split(/\s+/);

    if (parts.length < 6) {
      throw new Error(
        `Invalid cron expression. Expected 6 parts (5 time fields + command), got ${parts.length}`
      );
    }
    const command = parts.slice(5).join(" ");

    if (!command) {
      throw new Error("Command field cannot be empty");
    }

    return {
      minute: parts[0],
      hour: parts[1],
      dayOfMonth: parts[2],
      month: parts[3],
      dayOfWeek: parts[4],
      command,
    };
  }
}
