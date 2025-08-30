import { CronExpressionParser } from "../parsers/CronExpressionParser";
import { CronOutputFormatter } from "../formatters/CronOutputFormatter";
import { ExpandedCronExpression } from "../types/CronField";

export class CronParserService {
  private parser: CronExpressionParser;
  private formatter: CronOutputFormatter;

  constructor() {
    this.parser = new CronExpressionParser();
    this.formatter = new CronOutputFormatter();
  }

  public parseAndFormat(cronExpression: string): string {
    try {
      const expandedExpression = this.parser.parse(cronExpression);
      return this.formatter.format(expandedExpression);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to parse cron expression: ${error.message}`);
      }
      throw new Error("Failed to parse cron expression: Unknown error");
    }
  }

  public parse(cronExpression: string): ExpandedCronExpression {
    return this.parser.parse(cronExpression);
  }
}
