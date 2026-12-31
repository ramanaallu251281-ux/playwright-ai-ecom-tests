# Playwright Test Application

A minimal Playwright Test project using TypeScript and the Page Object Model.

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Run tests

```bash
npm test
npm run test:headed
npm run test:ui
```

The example suite starts a local fixture server automatically. Set `PLAYWRIGHT_BASE_URL` to test a different application:

```bash
PLAYWRIGHT_BASE_URL=https://example.com npm test
```

On Windows PowerShell:

```powershell
$env:PLAYWRIGHT_BASE_URL="https://example.com"; npm test
```

## Reports and test generation

```bash
npm run report
npm run codegen
```

HTML reports are written to `playwright-report/`, and failure traces and screenshots are retained in `test-results/`.

## Allure reports

Allure results are generated in `allure-results/` during test runs.

```bash
npm run allure:generate
npm run allure:open
```

To generate and open the report directly:

```bash
npm run allure:serve
```

## Structure

- `pages/` contains Page Object Model classes.
- `fixtures/test.ts` exposes page objects as reusable test fixtures.
- `tests/` contains Playwright tests.
- `public/` contains the local fixture application.
- `playwright.config.ts` configures browsers, reporting, retries, and the local server.
