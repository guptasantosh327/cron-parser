import { ExpandedCronExpression, CRON_FIELDS } from "../types/CronField";

export class CronOutputFormatter {
  private static readonly FIELD_NAME_WIDTH = 14;

  public format(expandedExpression: ExpandedCronExpression): string {
    const lines = [
      this.formatField(CRON_FIELDS.minute.name, expandedExpression.minute),
      this.formatField(CRON_FIELDS.hour.name, expandedExpression.hour),
      this.formatField(
        CRON_FIELDS.dayOfMonth.name,
        expandedExpression.dayOfMonth
      ),
      this.formatField(CRON_FIELDS.month.name, expandedExpression.month),
      this.formatField(
        CRON_FIELDS.dayOfWeek.name,
        expandedExpression.dayOfWeek
      ),
      this.formatField("command", [expandedExpression.command]),
    ];

    return lines.join("\n");
  }

  private formatField(fieldName: string, values: (number | string)[]): string {
    const paddedFieldName = fieldName.padEnd(
      CronOutputFormatter.FIELD_NAME_WIDTH
    );
    const valuesString = values.join(" ");
    return `${paddedFieldName}${valuesString}`;
  }
}
