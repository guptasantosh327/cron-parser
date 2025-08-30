import {
  CronFieldConfig,
  CronFieldType,
  CRON_FIELDS,
} from "../types/CronField";

export class CronFieldParser {
  private fieldConfig: CronFieldConfig;

  constructor(fieldType: CronFieldType) {
    this.fieldConfig = CRON_FIELDS[fieldType];
  }

  public parse(field: string): number[] {
    // handle wildcard
    if (field === "*" || field === "") {
      return this.generateRange(this.fieldConfig.min, this.fieldConfig.max);
    }

    // handle (e.g., */15)
    if (field.includes("/")) {
      return this.parseStep(field);
    }

    // handle lists (e.g., 1,2,3)
    if (field.includes(",")) {
      return this.parseList(field);
    }

    // handle ranges (e.g., 1-5)
    if (field.includes("-")) {
      return this.parseRange(field);
    }

    // single value
    return [this.parseSingleValue(field)];
  }

  private parseSingleValue(value: string): number {
    const numValue = parseInt(value, 10);

    if (isNaN(numValue)) {
      // Check for aliases (month names, day names)
      const alias = value.toLowerCase();
      if (this.fieldConfig.aliases && this.fieldConfig.aliases[alias]) {
        return this.fieldConfig.aliases[alias];
      }
      throw new Error(`Invalid value: ${value}`);
    }

    if (numValue < this.fieldConfig.min || numValue > this.fieldConfig.max) {
      throw new Error(
        `Value ${numValue} is out of range [${this.fieldConfig.min}-${this.fieldConfig.max}]`
      );
    }

    return numValue;
  }

  private parseList(field: string): number[] {
    const values = field.split(",");
    return values
      .map((value) => this.parseSingleValue(value.trim()))
      .sort((a, b) => a - b);
  }

  private parseRange(field: string): number[] {
    const parts = field.split("-");
    if (parts.length !== 2) {
      throw new Error(`Invalid range format: ${field}`);
    }

    const start = parts[0].trim();
    const end = parts[1].trim();

    const startValue = this.parseSingleValue(start);
    const endValue = this.parseSingleValue(end);

    if (startValue > endValue) {
      throw new Error(
        `Range start (${startValue}) cannot be greater than end (${endValue})`
      );
    }

    return this.generateRange(startValue, endValue);
  }

  private parseStep(field: string): number[] {
    const parts = field.split("/");
    if (parts.length !== 2) {
      throw new Error(`Invalid step format: ${field}`);
    }

    const base = parts[0].trim();
    const stepStr = parts[1].trim();

    const step = parseInt(stepStr, 10);
    if (isNaN(step) || step <= 0) {
      throw new Error(`Invalid step value: ${stepStr}`);
    }

    // reuse existing parse logic for the base part
    const baseValues = this.parse(base);

    // take every nth value
    const result: number[] = [];
    for (let i = 0; i < baseValues.length; i += step) {
      result.push(baseValues[i]);
    }

    return result;
  }

  private generateRange(start: number, end: number): number[] {
    const result: number[] = [];
    for (let i = start; i <= end; i++) {
      result.push(i);
    }
    return result;
  }
}
