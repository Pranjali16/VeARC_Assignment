This is an **example** set of files (POM + test + custom JSON reporter) for:
- URL: https://demowebshop.tricentis.com/cart

Files included:
- playwright.config.ts
- reporters/json-reporter.js
- pages/*.ts (POM)
- tests/e2e.spec.ts

Credentials used in tests:
- user: test11nov@test.com
- pass: 123456

To run locally:
1. npm init playwright@latest
2. npx playwright test --project=headless

Report JSON will be written to `test-results/results.json` by the custom reporter.

To run locally (example steps):
1. npm install
2. npm run install:playwright
3. npm run test:headless   # or npm run test:headed
4. JSON report will be at test-results/results.json
5. HTML report at playwright-report/