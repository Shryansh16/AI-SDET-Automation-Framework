# Non-Technical User & QA Prompt Guide (`PROMPT_GUIDE.md`)

> **Who this is for:** Business Analysts, Manual QA Testers, Product Owners, and Engineers using this framework in Antigravity (or any AI coding IDE).  
> **Before you start:** Make sure you copied `.env.example` to `.env` with a **QA / staging / local** URL and test credentials (never production).

---

## Where to Put Your Files

| What You Have | Put It Here |
| :--- | :--- |
| QA URL & test credentials | `.env` *(copied from `.env.example` — never committed to Git)* |
| Swagger / OpenAPI / Postman files | `projects/<your-app>/api-contracts/` |
| PRDs, user stories, business rules | `projects/<your-app>/requirements/` |

*(Copy `projects/_template/` to `projects/<your-app>/` when starting a new application.)*

---

## Copy-Paste Prompts

### 1. Onboard a New App (First-Time Setup)
```text
I want to onboard a new app named <your-app> into projects/<your-app>/.
Here are the roles (Admin, Supervisor, User) and the first feature:
[Describe what the feature does in plain English].
Ask me any clarifying questions, map the business rules and Mermaid flow diagram,
and wait for my agreement before creating TEST_PLAN.md or any test code.
```

### 2. Add a Role-Based Flow (Admin vs. Supervisor / Employee)
```text
For <your-app>, add this flow for Admin:
[Describe steps and expected outcome].
Check how Supervisor and Standard Employee permissions differ in ROLE_ACCESS_MATRIX.md,
ask me what validations change per role, and once I confirm, create shared parameterized
Playwright tests covering all roles.
```

### 3. Generate API Tests from Swagger / Postman
```text
Read the API contract I placed in projects/<your-app>/api-contracts/.
List the real endpoints, auth method, and required cleanup order.
Propose a TEST_PLAN.md first; once I approve, generate the API service objects in
framework/api/services/, register fixtures, and write positive + negative + cleanup API specs.
```

### 4. Generate UI + Hybrid E2E Tests from a Live URL
```text
Using BASE_URL from .env (QA environment), explore the <feature> screen with Playwright MCP,
verify real accessible locators, generate Page Objects in framework/ui/pages/, and write
hybrid E2E tests (API setup -> UI journey -> API verify -> reverse cleanup).
```

### 5. Run WCAG 2.2 AA Accessibility Audit & Get P0–P3 Defect Report
```text
Run WCAG 2.2 AA accessibility tests (npm run test:a11y) on our key screens and audit the
UI using accessibility-qa-testing-suite. Give me a prioritized P0-P3 issue report plus the
remaining manual keyboard and screen-reader checks needed before release.
```

### 6. Run Tests & Generate Stakeholder Report
```text
Run the smoke/regression suite, generate Executive_Report.html (npm run report:exec),
and summarize pass/fail counts, failure screenshots/traces, and any fixes needed.
```

### 7. Debug a Failing Test
```text
This test failed: [paste test name or error output].
Inspect the failure trace/screenshot, check whether it is a real app bug or a locator/flow
drift, and fix the test (or update requirements if the business rule changed).
```

---

## Quick Terminal Commands (Optional)

| What You Want | Run This |
| :--- | :--- |
| Check your setup (Node, browser, `.env`) | `npm run doctor` |
| Check smoke tests work out of the box | `npm run test:smoke` |
| Run UI tests | `npm test` |
| Run API tests | `npm run test:api` |
| Run WCAG 2.2 AA accessibility tests | `npm run test:a11y` |
| Run all tests | `npm run test:all` |
| Build Executive HTML Dashboard | `npm run report:exec` |
| Open Playwright HTML Report | `npx playwright show-report` |
