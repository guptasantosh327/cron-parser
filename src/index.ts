#!/usr/bin/env node

import { CronParserService } from "./services/CronParserService";

class CronParserCLI {
  private readonly service: CronParserService;

  constructor() {
    this.service = new CronParserService();
  }

  public run(): void {
    const args = process.argv.slice(2);
    console.log(args);
    if (args.length === 0) {
      this.printUsage();
      process.exit(1);
    }

    if (args.length > 1) {
      console.error(
        "Error: Too many arguments. Please provide a single cron expression."
      );
      this.printUsage();
      process.exit(1);
    }

    const cronExpression = args[0];

    try {
      const result = this.service.parseAndFormat(cronExpression);
      console.log(result);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      console.error(`Error: ${errorMessage}`);
      process.exit(1);
    }
  }

  private printUsage(): void {
    console.log(
      "Note: This is a basic implementation and may not handle all edge cases."
    );
  }
}

// Run the CLI
const cli = new CronParserCLI();
cli.run();
