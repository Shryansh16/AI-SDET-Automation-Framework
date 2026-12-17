# AI-Driven SDET Playwright Automation Framework

[![Playwright Tests](https://github.com/Shryansh16/AI-SDET-Automation-Framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/Shryansh16/AI-SDET-Automation-Framework/actions/workflows/playwright.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

A scalable, multi-project **Playwright + JavaScript** test automation framework engineered for **Antigravity AI** workflows—combining a reusable hybrid UI + API core (`framework/`), isolated per-app adapters (`projects/`), strict engineering rules (`docs/RULES.md`), and stakeholder HTML executive reporting (`ExecutiveReport.js`).

![How Our Automation Flow Works](./docs/workflow-diagram.svg)

---

## Why This Architecture Scales

| Layer | Folder | Purpose |
| :--- | :--- | :--- |
| **1. AI Orchestration** | `.agents/` | Skills (`business-requirement-analysis`, `senior-sdet`, `playwright-hybrid-framework`, `playwright-cli`, `diagram-design`, `accessibility-qa-testing-suite`, `typesafe-ai`), rules, hooks, and Playwright MCP |
| **2. Governance & Docs** | `docs/` | `ARCHITECTURE.md`, `RULES.md`, `MEMORY.md`, `TEST_PLAN.md`, and `DIAGRAM.md` |
| **3. Reusable Core Engine** | `framework/` | Target-agnostic `ApiClient`, `BasePage`, `CleanupRegistry`, `framework/accessibility/` (WCAG 2.2 AA `@axe-core/playwright`, keyboard, reflow), Faker `testData.js`, and centralized `fixtures.js` |
| **4. Project Adapters** | `projects/<app>/` | Isolated requirements, Swagger/Postman contracts, app routes, and approved test plans (copy `projects/_template/` to onboard any new app) |
| **5. Executable Suites** | `tests/` | `smoke/`, `api/`, `ui/`, `e2e/`, and `accessibility/` specs |
| **6. CI/CD & Reporting** | `.github/`, `ExecutiveReport.js` | GitHub Actions pipeline + standalone `Executive_Report.html` dashboard |

---

## Quick Start (60 Seconds)

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers (Chromium, Firefox, WebKit)
npx playwright install

# 3. Create local environment file (never commit .env)
cp .env.example .env

# 4. Run setup doctor, lint & self-contained smoke tests
npm run doctor
npm run lint
npm run test:smoke
npm run report:exec
```

Open `Executive_Report.html` or run `npx playwright show-report` to inspect results, traces, and screenshots.

---

## Onboard Your Own Application (Zero Framework Edits)

1. **Copy the project adapter template:**
   ```bash
   cp -r projects/_template projects/my-app
   ```
2. **Add contracts & rules (keep secrets in `.env`):**
   - Place Swagger/OpenAPI or Postman collections in `projects/my-app/api-contracts/`
   - Document agreed flows and roles in `projects/my-app/requirements/`
   - Get human sign-off on `projects/my-app/test-plan/TEST_PLAN.md`
3. **Add Page Objects, API Services & Specs:**
   - UI Page Objects → `framework/ui/pages/*_Page.js` (locators in `constructor`, actions in `async` methods)
   - API Service Objects → `framework/api/services/*Api.js` (returning raw `APIResponse`)
   - Register fixtures in `framework/fixtures/fixtures.js`
   - Write specs in `tests/api/`, `tests/ui/`, or `tests/e2e/` using `cleanupRegistry` for automatic teardown

> **Security Note:** Never commit private company endpoints, credentials, or `.env` files to a public repository. Keep your public template generic and put private company adapters in a separate private repository created from this template.

---

## Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run test:smoke` | Run self-contained framework smoke tests (Chromium, Firefox, WebKit) |
| `npm run doctor` | Check Node, packages, browsers, and `.env` setup |
| `npm run lint` | Run ESLint + Playwright static rules (`--max-warnings=0`) |
| `npm run test:chromium` | Run all suites in Chromium only (fast local check) |
| `npm test` | Run UI specs (`tests/ui`) |
| `npm run test:api` | Run API specs (`tests/api`) |
| `npm run test:e2e` | Run Hybrid E2E specs (`tests/e2e`) |
| `npm run test:a11y` | Run Accessibility specs (`tests/accessibility`) |
| `npm run test:all` | Run all suites under `tests/` |
| `npm run report:exec` | Generate `Executive_Report.html` from `test-results/results.json` |

---

## Documentation Index

- [Architecture Blueprint](./docs/ARCHITECTURE.md)
- [Strict Project Governance & Rules](./docs/RULES.md)
- [Project Memory & Execution Registry](./docs/MEMORY.md)
- [Living Workflow Diagram Guide](./docs/DIAGRAM.md)
- [Per-Project Test Plan Template](./docs/TEST_PLAN.md)
- [Non-Tech & QA Prompt Guide](./docs/PROMPT_GUIDE.md)
- [Docs Quick Reference](./docs/README.md)

---

## License

Licensed under the [MIT License](./LICENSE).
