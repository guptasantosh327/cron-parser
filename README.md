# Cron Parser

A simple TypeScript CLI app that takes cron strings and shows you when they'll actually run. Basically expands each field so you can see the exact times.

## What it does

- Handles standard cron format (5 time fields + command)
- Supports basic cron syntax:
  - Wildcards (`*`) - runs every time
  - Lists (`1,2,3`) - runs on specific values
  - Ranges (`1-5`) - runs on a range
  - Steps (`*/15`, `1-10/2`) - runs every nth time
  - Month/day names (`jan`, `mon`, etc.) - easier to read
- Shows errors if you mess up the syntax
- Outputs in a nice table format
- Written in TypeScript (cause why not)
- Has some tests (not perfect but good enough)

## Getting Started

1. Clone this thing:

```bash
git clone <repository-url>
cd cron-parser
```

2. Install the stuff you need:

```bash
npm install
```

3. Build it (if you want to run the compiled version):

```bash
npm run build
```

## How to use it

### From command line

```bash
# Basic example
npm start "*/15 0 1,15 * 1-5 /usr/bin/find"

# Or run in dev mode (if you have ts-node)
npm run dev "0 12 * jan,mar,may mon-fri /usr/bin/backup"
```

### Some examples

```bash
# Runs every 15 mins at midnight, on 1st and 15th, weekdays only
npm start "*/15 0 1,15 * 1-5 /usr/bin/find"

# Runs every single minute (probably not a good idea)
npm start "* * * * * /usr/bin/echo hello"

# Runs at 2:30 PM on the 1st of every month
npm start "30 14 1 * * /usr/bin/backup"

# Weekdays at 9 AM
npm start "0 9 * * 1-5 /usr/bin/work"

# Weekends at 10 AM
npm start "0 10 * * 0,6 /usr/bin/rest"

# Monthly on the 15th at midnight
npm start "0 0 15 * * /usr/bin/payroll"

# Quarterly (1st of Jan, Apr, Jul, Oct)
npm start "0 0 1 jan,apr,jul,oct * /usr/bin/quarterly"
```

### What the output looks like

It spits out a table where the field names take up 14 characters and then shows all the values:

```
minute          0 15 30 45
hour            0
day of month    1 15
month           1 2 3 4 5 6 7 8 9 10 11 12
day of week     1 2 3 4 5
command         /usr/bin/find
```

## Cron syntax it understands

### Valid ranges for each field

- **Minute**: 0-59
- **Hour**: 0-23
- **Day of Month**: 1-31
- **Month**: 1-12 (or you can use jan, feb, mar, apr, may, jun, jul, aug, sep, oct, nov, dec)
- **Day of Week**: 0-6 (or sun, mon, tue, wed, thu, fri, sat)

### Different ways to write cron expressions

- `*` - All possible values
- `*/n` - Every nth value (like every 15 minutes)
- `1,2,3` - Just these specific values
- `1-5` - A range of values
- `1-10/2` - A range but skip every other one
- `jan,feb` - Month names (easier to remember)
- `mon,fri` - Day names (same thing)

## For developers

### How the code is organized

```
src/
├── types/
│   └── CronField.ts          # Types and field configs
├── parsers/
│   ├── CronFieldParser.ts    # Parses individual fields
│   └── CronExpressionParser.ts # Parses the whole expression
├── formatters/
│   └── CronOutputFormatter.ts # Makes it look pretty
├── services/
│   └── CronParserService.ts  # Main service that ties it all together
└── index.ts                  # Entry point for CLI
```

### Running the tests

```bash
# Run all tests
npm test

# Run tests in watch mode (useful when developing)
npm run test:watch

# See how much code is covered by tests
npm run test:coverage
```

### Making sure the code is clean

```bash
# Check for code style issues
npm run lint

# Fix the issues automatically
npm run lint:fix
```

## How it works (kinda)

- Each field type has its own parser (cause they're all different)
- There's a service layer that coordinates everything
- Basic error handling for when things go wrong
- Modular structure so it's easier to maintain (hopefully)

## When things go wrong

The app tries to give you helpful error messages when you mess up:

- Field values that are out of range
- Wrong number of fields in the expression
- Ranges where start is bigger than end (that doesn't make sense)
- Step values that are 0 or negative
- Missing or empty commands

## Testing stuff

There are some tests to make sure things work:

- Unit tests for individual parts
- Integration tests to make sure everything works together
- Tests for error cases (when things break)

## Want to help?

1. Fork this repo
2. Make a branch for your changes (`git checkout -b feature/something-cool`)
3. Commit your stuff (`git commit -m 'Added something cool'`)
4. Push it up (`git push origin feature/something-cool`)
5. Make a pull request

## License

MIT License - check the LICENSE file for the boring details.
