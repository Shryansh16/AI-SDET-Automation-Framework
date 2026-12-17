  # AI-Driven SDET Automation Framework — Architecture

> **System Goal:** A reusable, multi-project **Playwright + JavaScript** quality engineering platform orchestrated by **Antigravity** (Skills, Specialist Agents, Rules, Hooks, and MCP) to discover applications, model business rules, generate and execute hybrid UI/API/Accessibility tests, enforce strict data isolation, and deliver CI/CD-ready evidence.

---

## 1. Architectural Principles

| Principle | Implementation Standard | Problem Prevented |
| :--- | :--- | :--- |
| **Strict Layer Separation** | Global AI knowledge (`.agents/`) is decoupled from reusable code (`framework/`), which is decoupled from app specifics (`projects/<app>/`). | Rewriting framework boilerplate for every new project. |
| **Business-First Testing** | Requirements, actor permissions, and state transitions are mapped before any test code is generated. | Technically passing scripts that validate the wrong business behavior. |
| **API-First Setup, UI Verification** | Preconditions (users, roles, seed state) are created via API; user journeys are validated in UI; state is verified via both. | Slow, brittle end-to-end tests that click through setup screens. |
| **Dynamic Identity & Isolation** | Every test generates unique data (`timestamp`/`UUID`), captures runtime IDs, and runs independently in parallel workers. | Hardcoded ID collisions, order-dependent suites, and flaky parallel runs. |
| **Deterministic Cleanup** | Every created resource is registered and deleted in reverse dependency order inside `try/finally` or fixture teardown. | Orphaned test records polluting shared environments. |
| **Independent Quality Gate** | Code generation and code review are separated across distinct agents, backed by deterministic linter/hook checks. | Blindly accepting hallucinated endpoints, swallowed errors, or weak assertions. |

---

## 2. High-Level System Layers

The platform operates across four distinct layers:

| Layer | Location | Responsibility | Changes Per Project? |
| :--- | :--- | :--- | :--- |
| **1. AI Orchestration Layer** | `.agents/` | Teaches Antigravity how to discover, design, generate, review, and debug tests using specialist agents, skills, rules, hooks, and MCP. | No (shared across all projects) |
| **2. Core Automation Engine** | `framework/` | Provides reusable Playwright JavaScript building blocks: HTTP client, auth manager, data factory, cleanup registry, POM base, a11y scanner, and reporting. | No (extended only for global capabilities) |
| **3. Project Adapter Layer** | `projects/<app>/` | Holds app-specific base URLs, API contracts (OpenAPI/Swagger/Postman), environment configs, requirements, and test plans. | Yes (one folder per onboarded app) |
| **4. Test & Delivery Layer** | `tests/` & `.github/` | Houses executable API, UI, hybrid E2E, and WCAG 2.2 AA suites, plus GitHub Actions CI/CD workflows and artifacts. | Yes (generated per project/feature) |

---

## 3. Repository Structure

```text
ai-sdet-automation-framework/
│
├── .agents/                          # Antigravity AI orchestration layer
│   ├── hooks/
│   │   ├── safety-gate.js            # PreToolUse guard (.env, workspace boundary, git push)
│   │   └── post-edit-check.js        # PostToolUse JS syntax, waitForTimeout & catch lint
│   ├── hooks.json                    # Deterministic PreToolUse / PostToolUse hooks
│   ├── plugins/
│   │   └── playwright-mcp/           # Browser exploration MCP server config
│   ├── rules/
│   │   └── AGENTS.md                 # Always-on workspace rules synced with docs/RULES.md
│   └── skills/                       # Active modular skills
│       ├── business-requirement-analysis/SKILL.md
│       ├── senior-sdet/SKILL.md
│       ├── playwright-hybrid-framework/SKILL.md
│       ├── playwright-cli/SKILL.md
│       ├── diagram-design/SKILL.md
│       ├── accessibility-qa-testing-suite/SKILL.md
│       └── typesafe-ai/SKILL.md
│
├── docs/                             # Project governance, memory & living diagrams
│   ├── ARCHITECTURE.md               # This system blueprint
│   ├── RULES.md                      # Strict safety, boundary & coding rules
│   ├── MEMORY.md                     # Single-source-of-truth step & audit log
│   ├── TEST_PLAN.md                  # Per-project test plan template
│   ├── DIAGRAM.md                    # Living visual flow registry
│   ├── PROMPT_GUIDE.md               # Copy-paste AI prompts for BAs & manual testers
│   ├── README.md                     # Docs quick reference
│   ├── workflow-diagram.html         # Interactive workflow flowchart
│   └── workflow-diagram.svg          # Embedded SVG workflow flowchart
│
├── framework/                        # Reusable Playwright + JS core engine
│   ├── api/
│   │   ├── clients/ApiClient.js      # Base APIRequestContext wrapper & bearer auth
│   │   └── services/userApi.js       # Starter API service object
│   ├── ui/
│   │   └── pages/
│   │       ├── BasePage.js           # Shared navigation & download utilities
│   │       └── login_Page.js         # Starter POM (locators in constructor)
│   ├── cleanup/CleanupRegistry.js    # Reverse-order LIFO teardown registry
│   ├── accessibility/                # WCAG 2.2 AA (axe-core, keyboard, reflow checks)
│   │   ├── a11yScanner.js
│   │   ├── keyboardChecks.js
│   │   ├── reflowChecks.js
│   │   └── wcagCriteria.js
│   ├── data/testData.js              # Worker-safe @faker-js/faker factories
│   ├── fixtures/fixtures.js          # Centralized test.extend() + auto cleanup + axe
│   └── utils/doctor.js               # Environment & Playwright setup checker (`npm run doctor`)
│
├── projects/                         # Project-specific adapters & contracts
│   └── _template/                    # Copy to projects/<app-name>/ to onboard
│       ├── api-contracts/            # Swagger/OpenAPI specs, Postman collections
│       ├── config/appConfig.js       # Non-secret routes & env key mappings
│       ├── requirements/             # BUSINESS_KNOWLEDGE, ROLE_ACCESS_MATRIX, FLOW_DIAGRAMS
│       └── test-plan/TEST_PLAN.md    # Architect-approved strategy & risk matrix
│
├── tests/                            # Executable test suites
│   ├── smoke/                        # Self-contained framework verification tests
│   ├── api/                          # Pure API CRUD, auth & contract tests
│   ├── ui/                           # Browser POM interaction tests
│   ├── e2e/                          # Hybrid API-setup + UI-journey + API-verify suites
│   └── accessibility/                # WCAG 2.2 AA & keyboard/focus suites
│
├── .github/
│   └── workflows/
│       └── playwright.yml            # CI/CD pipeline (install, test, report upload)
│
├── ExecutiveReport.js                # JSON -> Executive_Report.html dashboard
├── eslint.config.js                  # ESLint + eslint-plugin-playwright static rules
├── playwright.config.js              # Cross-browser (Chromium/Firefox/WebKit) config
├── package.json                      # Dependencies & standardized npm scripts
├── .env.example                      # Required env variable template (no secrets)
├── LICENSE                           # MIT License
└── README.md                         # Public GitHub landing page & quick start
```

---

## 4. Antigravity AI Orchestration Layer (`.agents/`)

### 4.1 Specialist Agents

| Agent | Primary Responsibility | Key Inputs | Deliverable / Gate |
| :--- | :--- | :--- | :--- |
| **QA Architect** | Defines test strategy, selects API vs. UI vs. hybrid scope, identifies risk areas, and approves plans. | PRDs, API contracts, architecture rules | Approved `test-plan/` before code generation |
| **Business Analyst** | Extracts actors, permissions, state transitions, edge cases, and acceptance criteria. | User stories, UI exploration, domain docs | Business rules & user journey map |
| **Automation Engineer** | Generates Page Objects, API services, fixtures, test data factories, and Playwright specs; runs and debugs tests. | Approved test plan, `framework/`, contracts | Working Playwright JS tests & passing local runs |
| **Independent QA Reviewer** | Audits generated code against rules without sharing generation bias; checks assertions, isolation, and cleanup. | Generated tests, diff, execution logs | Pass/Fail review report with defect list |

### 4.2 Skill Library & Activation Design

Every `SKILL.md` must define: **purpose**, **activation triggers**, **negative triggers** (to prevent overlap), **required inputs**, **step-by-step workflow**, **decision rules**, **safety constraints**, and **validation checklist**.

| Group | Skills | Core Responsibility |
| :--- | :--- | :--- |
| **Business Intelligence** | `business-requirement-analysis`, `user-journey-mapping`, `test-scenario-design`, `risk-based-testing` | Translate product behavior into positive, negative, boundary, and role-based scenarios prioritized by business risk. |
| **API Engineering** | `api-discovery`, `api-lifecycle-management` | Inventory real endpoints from Swagger/Postman/source (never inventing paths), handle dynamic auth/IDs, and enforce CRUD teardown. |
| **UI & Hybrid Engineering** | `playwright-ui-engineering`, `ui-api-orchestration` | Enforce accessible locators (`getByRole`, `getByLabel`), Page Object boundaries, and hybrid API-setup / UI-execution flows. |
| **Quality & Accessibility** | `accessibility-wcag-22`, `automation-code-review`, `flaky-test-investigation` | Combine `@axe-core/playwright` with keyboard/focus checks, perform independent code review, and root-cause flaky tests. |
| **Delivery** | `test-reporting`, `ci-cd-testing` | Package traces, screenshots, and Allure/HTML reports; configure and diagnose GitHub Actions pipelines. |

### 4.3 Engineering Rules & Deterministic Hooks

Prompts alone are not sufficient for safety or code quality. Critical invariants are enforced via `.agents/rules/` and `.agents/hooks.json`:

- **Rules (`.agents/rules/`):**
  - Ban hardcoded IDs, static credentials, and `waitForTimeout` / arbitrary sleeps.
  - Prohibit inventing undocumented API endpoints or response fields.
  - Require unique per-test data, independent test execution, and explicit business assertions (not just `status === 200` or element visibility).
  - Enforce accessible-first locators over brittle CSS/XPath selectors.
- **Hooks (`.agents/hooks.json`):**
  - **Post-edit:** Run ESLint / Prettier formatting on modified JS files.
  - **Pre-commit / Pre-report:** Scan for accidental secrets (`.env`, tokens, keys) and verify tests were actually executed before reporting completion.
  - **Safety gate:** Block destructive commands or `DELETE` operations against non-test/production base URLs without explicit confirmation.

### 4.4 CLI & MCP Integration Strategy

| Tool | Role | Scope / Configuration |
| :--- | :--- | :--- |
| **Playwright CLI** | Primary coding-agent interface for scaffolding, running, and debugging tests. | Installed globally (`@playwright/cli`) with `.agents/skills` integration. |
| **Playwright MCP** | Exploratory browser inspection (DOM, network, console) during discovery. | Restricted capabilities: `--caps=testing,storage,network,devtools`. |
| **GitHub MCP** | PR creation, issue linking, and CI workflow inspection. | Enabled once central repository is live. |
| **Database / Jira MCP** | Optional backend state verification and requirement syncing. | Added only when a project requires direct DB or ticket integration. |

---

## 5. Core Automation Engine (`framework/`)

### 5.1 Hybrid UI + API Lifecycle Pattern

Tests never perform slow UI setup when an API exists. Every end-to-end business workflow follows a deterministic 6-stage lifecycle:

1. **Setup (API):** Call `testDataFactory` to generate unique payloads; create prerequisite entities (e.g., user, tenant, role) via `api/services/` and register each created ID in `cleanupRegistry`.
2. **Authenticate (API or UI):** Obtain an auth token via API for API tests, or inject storage state / log in via UI when testing the login flow itself.
3. **Execute Workflow (UI):** Drive the business journey through `ui/pages/` and `ui/components/` using web-first assertions (`await expect(locator).toBeVisible()`).
4. **Verify Backend State (API):** Query the corresponding GET endpoint to confirm persisted data, status transitions, and side effects match UI state.
5. **Verify Accessibility (Axe + Keyboard):** Run `@axe-core/playwright` scans on key views and validate keyboard navigation/focus order where required.
6. **Teardown (API in `finally`):** Iterate through `cleanupRegistry` in **reverse creation order** (e.g., delete child records before parent user), assert `DELETE` responses succeeded, and log any cleanup failures.

### 5.2 Fixture & Cleanup Architecture

- **Worker-scoped fixtures:** Shared read-only reference data, base API client configuration, and environment validation.
- **Test-scoped fixtures:** Fresh `cleanupRegistry`, isolated `apiContext`, authenticated user session, and Page Objects bound to the current `page`.
- **Parallel safety:** Every test generates isolated identifiers (e.g., `qa_${workerIndex}_${Date.now()}_${random}@example.test`) so `fullyParallel: true` never causes cross-test interference.

---

## 6. Multi-Project Onboarding Workflow

When onboarding a brand-new application into `projects/<new-app>/`, no core framework files need to be rewritten:

1. **Ingest Contracts:** Place Swagger/OpenAPI specs, Postman collections, or HAR/curl samples into `projects/<new-app>/api-contracts/` and requirements into `projects/<new-app>/requirements/`.
2. **Run Discovery (`api-discovery` + `business-requirement-analysis`):** Antigravity maps real endpoints, auth mechanisms, dynamic IDs, dependencies, and business rules—flagging any undocumented gaps instead of guessing.
3. **Architect Approval (`qa-architect`):** Generate `projects/<new-app>/test-plan/` defining API-only, UI-only, hybrid, and accessibility coverage.
4. **Generate Adapters (`automation-engineer`):** Create project-specific endpoint configs (`projects/<new-app>/config/`), service wrappers, Page Objects, and test specs in `tests/`.
5. **Independent Review (`qa-reviewer`):** Audit generated code for rule compliance, isolation, assertions, and cleanup.
6. **Execute & Verify:** Run the suite locally with traces enabled, confirm zero leftover test data, and promote to CI.

---

## 7. Quality Pillars: Accessibility, Reporting & CI/CD

### 7.1 Accessibility Testing (WCAG 2.2 AA)

- **Automated Gate:** Integrate `@axe-core/playwright` in `framework/accessibility/` to scan pages and key modal/form states against `wcag2a`, `wcag2aa`, `wcag21aa`, and `wcag22aa` tags.
- **Beyond Automation:** Automated scans catch roughly 30–40% of WCAG issues. Dedicated Playwright specs and manual QA checklists cover keyboard-only navigation (`Tab`/`Shift+Tab`/`Enter`/`Escape`), focus visibility, focus trapping in dialogs, form error announcements, and accessible names.

### 7.2 Observability & Reporting

- **Playwright Config:** Enable `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, and `video: 'retain-on-failure'`.
- **Reporters:** Combine Playwright's built-in HTML reporter with **Allure** (`allure-playwright`) for historical trend analysis, step-level API request/response attachments, and failure categorization (product defect vs. test/environment flakiness).

### 7.3 CI/CD Pipeline (`.github/workflows/playwright.yml`)

- **Triggers:** Run fast API + smoke + critical accessibility checks on every `pull_request`; run full regression + cross-browser matrix on `main` pushes or nightly schedules.
- **Execution:** Use Node LTS, `npm ci`, cached Playwright browsers (`npx playwright install --with-deps`), and shard large suites across parallel runners.
- **Security & Artifacts:** Inject base URLs and test credentials exclusively via GitHub Actions Secrets; upload `playwright-report/`, `allure-results/`, and `test-results/` with `if: always()`.
