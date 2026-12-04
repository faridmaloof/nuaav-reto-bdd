# AI use and review notes

I used Claude for the initial implementation and ChatGPT/Codex for the later scope review and cleanup. The exercise permits LLM use and asks for prompts in this root-level file; the README remains a separate required deliverable. The requests below summarize what I asked for; they are not a verbatim transcript.

## Requests I made

1. I asked for an interpretation of the exercise before coding: identify requirements and ambiguities, outline a manual QA pass, and propose automation scenarios and data.
2. I asked for a TypeScript/Playwright suite covering the main application flows and accounts, a review of BDD and data tables, and a maintainable Page Object structure with selectors separate from screen actions. After reviewing the readability and reuse trade-offs, I later asked to implement Gherkin for the user-facing scenarios.
3. I asked to keep the solution close to a 3–4 hour effort, use JSON for test data, and remove unused cases, locators, actions and files.
4. I asked for a review of `.gitignore`, `.nvmrc`, `.editorconfig` and reusable flows, followed by validation.
5. I asked to review the `storageState` lifecycle and keep the README concise while retaining the exercise's required sections.
6. I asked whether I could combine Gherkin with Playwright's native parallel browser projects and reusable test fixtures.
7. I asked to support before-step, after-step, or both screenshot modes; attach each screenshot under its Gherkin step, retain video on failure, and check the run with ten workers.
8. I asked to review scenarios that moved between `Then` and a later `When`, separate those behaviors, and make the screenshot mode an explicit Playwright configuration option.
9. I asked to investigate why Firefox's sort scenarios did not visibly select an option and to verify that the complete catalogue is actually ordered by name or price without refreshing the page.
10. I asked whether the GitHub Actions Node 20 deprecation warning was fixed and to check the action versions used by the workflow.
11. I asked whether `.nvmrc` should move to Node 26, since that is the version installed locally, and whether the exercise warning was related to that file.
12. I asked why `git add .` warned that LF would become CRLF and whether `.editorconfig` controlled Git's behavior.

## Constraints and decisions

The exercise required TypeScript, Chromium and Firefox, a custom Playwright fixture, `fullyParallel`, a one-time login saved with `storageState`, failure screenshots, an HTML report, and the Lead performance test and onboarding section. I also set the timebox and asked for JSON data and no unused automation elements.

| Point reviewed | Decision I kept | What I left out and why |
|---|---|---|
| BDD, evidence, and parallel execution | I implemented Gherkin feature files with Playwright-BDD. Scenario Outlines and Examples cover login credentials, sort choices, and missing checkout details; DataTables list products for checkout. Each scenario keeps setup, action, and expected result together; the order summary and order completion are separate scenarios. Step screenshot mode is configured through the custom `screenshotMode` fixture option in `playwright.config.ts`; Playwright's built-in failure artifacts go to `test-results/`. | I did not add a separate Cucumber runner. Playwright-BDD generates native Playwright tests, so the existing browser projects, fixtures, `fullyParallel`, and report remain in use. Screenshots support before, after, or both modes and appear under their step; Playwright retains the trace and video on failed scenarios. |
| Sorting | I select the option on SauceDemo's native `<select>` with Playwright's `selectOption()`, assert its selected value, and compare every displayed product name and price with an expected order calculated from the JSON catalogue. | A visible mouse click on the dropdown; programmatic selection is the native Playwright interaction, and the selected value plus rendered order provide direct checks of the outcome. |
| Test data | Shared accounts, products, valid customer, expected messages, tax, sort options and performance limits come from `test-data/default.json`. Scenario-specific inputs are visible in Gherkin `Examples` or `DataTable` rows. | Duplicating shared fixtures in TypeScript or hiding scenario inputs in step code. |
| Page Objects | Locators stay in `*Locators.ts`, screen actions stay in Page Objects, and assertions are implemented by the Gherkin step definitions. | Adding selector or action methods without a current use. |
| Inheritance and flows | I kept shared behavior in the page base classes and one `CheckoutFlow` for the multi-page checkout. | A class hierarchy for sort orders or separate login/catalogue/cart flows; those would add structure without repeated behavior to remove. |
| Special accounts | I kept the required `performance_glitch_user` scenario. | I left out `problem_user` and `error_user` tests to meet the timebox. Their descriptions suggest useful edge cases, but the task list does not define specific acceptance scenarios for them. I did not test those accounts. |
| Authentication state | Setup generates the standard user's state; Chromium and Firefox load it as a starting snapshot. The `.gitignore` contains the `playwright/.auth/` rule. | Committing the generated state, because it contains reusable authentication data. |
| CI runtime | I updated the workflow's JavaScript actions to versions that declare the Node 24 runtime and aligned uploaded artifacts with Playwright's `test-results/` output folder. | Using `.nvmrc` to fix the Actions warning; it selects the project's Node runtime, while each action release declares its own runtime. |
| Project Node version | I set Node 26 as the repository default and limited the declared engine range to the Playwright-supported even-numbered majors 22, 24, and 26. | Treating `.nvmrc` as the fix for the Actions warning; action runtimes are selected by each action release, not by this file. |
| Line endings | I kept LF as the project convention and added `.gitattributes` so Git normalizes text in the index and keeps LF in working trees, including on Windows with `core.autocrlf=true`. | Changing the user's global Git setting; this repository can set its own consistent policy. |

I used Playwright's condition-based locator expectations instead of fixed sleeps. The performance limit is a provisional 15-second acceptance threshold, not a measured baseline.

## Validation

Before the Gherkin refactor, the spec-based suite passed `npm run typecheck` and 39 executions across setup, Chromium, and Firefox. The Gherkin suite contains 41 executions (one setup and 20 scenarios per browser). On Node.js 26.12.1, `npm run typecheck` passed and `npm test -- --workers=4` passed all 41 executions. A separate ten-worker run had Firefox timeouts while setting up page contexts and navigating to SauceDemo; the cause was not confirmed. The four sort examples also passed in both browsers after I strengthened their assertions. The performance threshold remains a provisional acceptance limit rather than an empirical multi-run baseline. I did not explore or automate `problem_user` and `error_user` in this scope.
