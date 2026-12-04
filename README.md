# Playwright tests

End-to-end tests for SauceDemo, written in TypeScript.

## Install

Use Node.js 26 (`.nvmrc`), then install the dependencies and browsers. The project engine range also accepts Node.js 22 and 24:

```bash
npm install
npx playwright install chromium firefox
```

## Run tests

```bash
npx playwright test
```

`npm install` generates the native Playwright tests from Gherkin as part of its `postinstall` script, so the exercise's `npx playwright test` command works from a fresh clone. The run contains 20 scenarios per browser plus one setup login (41 executions total). Playwright writes run artifacts and failure screenshots to `test-results/`. Use `npm test` after editing a feature or step; it regenerates the tests before running them.

To list scenarios or run one by its name:

```bash
npm run test:list
npx playwright test --grep "completes an order"
npx playwright test --project=firefox
npx playwright test --workers=10
npx playwright test --grep @smoke
```

Open the HTML report with:

```bash
npm run report
```

## Design notes

Feature files describe user behavior in Gherkin; reusable step definitions call the Playwright fixtures, Page Objects, and `CheckoutFlow`. Playwright-BDD generates native Playwright tests, so Chromium, Firefox, parallel execution, and reporting stay in one runner without a separate Cucumber runtime. Shared accounts, products, customer details, messages, prices, and sort options come from JSON, while scenario-specific inputs stay visible in `Examples` or a `DataTable`. Page Objects keep selectors separate from screen actions; Playwright gives every test an isolated browser context, and authentication scenarios clear the saved session before testing login. Action and navigation timeouts are 10 and 15 seconds to fail stalled interactions promptly while allowing the public site to respond; the performance check allows 15 seconds for SauceDemo's intentionally delayed account, a practical acceptance budget rather than a measured baseline. Failure screenshots, traces, and videos are configured in Playwright; step screenshots use the `screenshotMode` option and appear under their Gherkin step, while `problem_user` and `error_user` cases were left out of this time-boxed scope because no specific scenarios for them were defined.

## Onboarding a Junior Engineer

I would start by asking a new team member to install the browsers, run the suite, and open the report. Then we would trace one checkout scenario together: first the Gherkin in `features/checkout.feature`, then its step definitions, `CheckoutFlow`, and the page objects with their locator files. That shows where to change readable behavior, shared navigation, a screen action, or a selector. I would also show how Playwright creates a fresh browser context for each scenario and how the setup project prepares the authenticated state used by signed-in scenarios. I would add a short guide to the setup project, shared test data, and the path from a feature through its step definitions and page objects, plus a compact test plan mapped to the exercise.

For a first change, I would ask them to add a business-readable scenario, add an Examples row for a variation, or add a product row to the checkout DataTable. We would run that scenario in Chromium and Firefox and review the steps and evidence in the HTML report.

SauceDemo is shared with other people, so our tests should stick to its public accounts and avoid relying on test order. Playwright gives each test a separate browser context, and the saved authentication file is only a starting snapshot; a test must never write updated state back to it. If a future test creates data in an application with a shared backend, I would use a unique record and clean it up. For this exercise the cart and checkout state are browser-side, so isolated contexts are enough.
