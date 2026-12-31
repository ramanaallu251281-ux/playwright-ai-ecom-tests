---
name: playwright-testing
description: Create and maintain Playwright Test suites for this TypeScript application using Page Object Model, reusable fixtures, and Excel-backed test data.
---

# Playwright Testing

Use these conventions when working on this Playwright Test application.

## Project structure

- `tests/` contains Playwright test specifications.
- `pages/` contains Page Object Model classes and locators.
- `fixtures/test.ts` contains reusable test fixtures.
- `test-data/` contains Excel test data and the ExcelJS reader.
- `playwright.config.ts` configures browsers, reporting, retries, screenshots, traces, and the test server.
- `public/` contains the local fixture application.
- Allure results are written to `allure-results/`; generated reports are written to `allure-report/`.

## Test implementation

- Use TypeScript and `@playwright/test`.
- Keep tests behavior-focused and avoid duplicating locators or page actions.
- Put locators and interactions in Page Object classes under `pages/`.
- Expose page objects through fixtures when they are shared across tests.
- Prefer accessible locators such as `getByRole`, `getByLabel`, and `getByText`.
- Use CSS or attribute locators only when accessible locators are unavailable.
- Use Playwright assertions and web-first assertions; avoid hard-coded waits.
- Generate unique dynamic values when repeated test runs could conflict.
- Use `test.step` for significant test steps when it improves reporting.

## Registration tests

- Use `RegisterPage` for navigation and registration interactions.
- Load registration test data through `getRegistrationTestData(testCaseId)`.
- Store registration records in `test-data/registration-data.xlsx`.
- Add a matching `TestCaseId` row to the Excel worksheet before referencing it in a test.
- Do not put registration credentials or test data directly in test specifications.
- Use `{timestamp}` in Excel email values when a unique email is required.

## Excel test data

The `RegistrationData` worksheet uses these columns:

- `TestCaseId`
- `FirstName`
- `LastName`
- `Email`
- `Password`

Use the existing `getRegistrationTestData` helper instead of reading Excel directly in test specifications.

## Commands

Run tests:

```bash
npm test
```

Run headed tests:

```bash
npm run test:headed
```

Run the Playwright UI:

```bash
npm run test:ui
```

Type-check the project:

```bash
npx tsc --noEmit
```

Run a single test file:

```bash
npx playwright test tests/registertest.spec.ts
```

Generate and open the Allure report:

```bash
npm run allure:generate
npm run allure:open
```

Generate and open Allure results directly:

```bash
npm run allure:serve
```

## Validation

After modifying tests or page objects:

1. Type-check the project.
2. Run the smallest relevant test selection.
3. Run the complete suite when changes affect shared configuration or page objects.
4. Review failure screenshots, traces, or HTML reports when tests fail.

## Browser support

The configuration includes Chromium, Firefox, and WebKit projects. Keep tests compatible with all configured browsers unless the scenario explicitly requires one browser.
