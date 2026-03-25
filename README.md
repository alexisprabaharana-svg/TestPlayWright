# Demo Playwright

Playwright automation testing project for demo.automationtesting.in

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

- Run all tests:
```bash
npm test
```

- Run tests in UI mode:
```bash
npm run test:ui
```

- Run tests in headed mode (visible browser):
```bash
npm run test:headed
```

- Debug tests:
```bash
npm run test:debug
```

- View test report:
```bash
npm run test:report
```

## Project Structure

```
DemoPlayWright/
├── tests/              # Test files
├── data/               # Test data (JSON files, etc.)
├── playwright.config.js # Playwright configuration
├── package.json        # Project dependencies
└── README.md           # This file
```

## Test Data

Test data files are stored in the `data/` directory (e.g., register_data.json)

## Documentation

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
