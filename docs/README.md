# AI-Driven SDET Automation Framework

> **Living Document:** This `README.md` grows alongside the repository. As **Human Engineers** and **Antigravity AI Agents** complete milestones, add scripts, or onboard new applications, AI must update the corresponding tables below—keeping only verified commands, real file paths, and zero secrets.

---

## Core Documentation

| Document | Purpose |
| :--- | :--- |
| `ARCHITECTURE.md` | 4-layer system blueprint (`.agents/`, `framework/`, `projects/`, `tests/` + CI/CD) |
| `RULES.md` | Strict workspace boundaries, human confirmation gates, and SDET coding standards |
| `MEMORY.md` | Shared human + AI progress tracker, date-stamped work log, and audit inventory |
| `DIAGRAM.md` | Living visual flow guide embedding verified `diagram-design` SVGs & links |
| `PROMPT_GUIDE.md` | Copy-paste AI prompts and file placement guide for BAs & manual testers |
| `workflow-diagram.html` | Visual end-to-end SDET workflow flowchart (`diagram-design`) |

---

## AI Maintenance Rules for `README.md`

1. **Append & Update Only Verified Items:** Add commands, folders, or projects here only after they exist and have been verified.
2. **Never Duplicate Governance:** Keep architecture rules in `RULES.md` and session logs in `MEMORY.md`—keep `README.md` focused on setup, usage, and active capabilities.
3. **Require Confirmation for Structural Changes:** Follow `RULES.md` (`CNF-01` / `CNF-02`) before overwriting existing sections.
4. **Zero Secrets:** Never document real URLs, tokens, or credentials—reference `.env.example` keys only.

---

## Quick Start

### Prerequisites
- **Node.js** (LTS) & **npm**
- **Git**
- **Antigravity** (configured with `.agents/` skills, rules, agents, and MCP)

### Setup

```bash
# 1. Install dependencies (once package.json is initialized)
npm ci

# 2. Install Playwright browsers & system dependencies
npx playwright install --with-deps

# 3. Configure local environment variables
cp .env.example .env
```

---

## Active Framework Capabilities *(AI Updates As Built)*

| Capability | Status | Location | Notes |
| :--- | :--- | :--- | :--- |
| **Core Governance (`ARCHITECTURE`, `RULES`, `MEMORY`, `DIAGRAM`)** | `Ready` | `docs/`, `README.md` | Governance, living flow diagram & onboarding template ready |
| **API Automation Engine** | `Ready` | `framework/api/` | `ApiClient`, `UserApi` starter service returning raw `APIResponse` |
| **Playwright UI / POM Engine** | `Ready` | `framework/ui/` | `BasePage` + `LoginPage` (locators in constructor) |
| **Fixtures, Data & Reverse Cleanup** | `Ready` | `framework/fixtures/`, `framework/cleanup/` | `fixtures.js`, Faker `testData.js`, LIFO `CleanupRegistry` |
| **Hybrid UI + API Orchestration** | `Template Ready` | `tests/e2e/`, `projects/_template/` | Ready for app onboarding |
| **Accessibility (WCAG 2.2 AA)** | `Ready` | `framework/accessibility/`, `tests/accessibility/` | `@axe-core/playwright` + keyboard focus + 320px reflow checks |
| **Reporting & Traces** | `Ready` | `ExecutiveReport.js`, `playwright.config.js` | HTML + JSON + `Executive_Report.html` + failure traces/videos |
| **CI/CD Pipeline** | `Ready` | `.github/workflows/playwright.yml` | ESLint gate + Chromium/Firefox/WebKit matrix + full evidence artifacts |

---

## Onboarded Projects *(AI Appends New Apps Here)*

| Project | Folder | Auth Type | Run Command | Status |
| :--- | :--- | :--- | :--- | :--- |
| `Template` | `projects/_template/` | Configurable via `.env` | `npm run test:smoke` | `Ready` |

---

## Available Commands *(AI Updates As `package.json` Grows)*

| Command | Purpose | Added In Step |
| :--- | :--- | :--- |
| `npm run test:smoke` | Run self-contained framework smoke tests | Step 3 |
| `npm run doctor` | Check Node, packages, browsers & `.env` setup | Step 3 |
| `npm run lint` | Run ESLint + Playwright static checks (`--max-warnings=0`) | Step 3 |
| `npm run test:a11y` | Run WCAG 2.2 AA accessibility tests (`tests/accessibility`) | Step 6 |
| `npm test` | Run UI specs (`tests/ui`) | Base |
| `npm run test:api` | Run API specs (`tests/api`) | Base |
| `npm run test:all` | Run all specs under `tests/` | Base |
| `npm run report:exec` | Generate `Executive_Report.html` | Base |
| `npx playwright show-report` | Open latest HTML test report | Base |

---

## Working With Antigravity in This Repo

- **Before any task:** Antigravity reads `RULES.md` and `MEMORY.md`.
- **To run the initial audit (Step 1):** Ask Antigravity to inspect `.agents/`, `playwright.config.js`, `package.json`, and `framework/` in read-only mode and report gaps.
- **To onboard a new app:** Place contracts in `projects/<app-name>/api-contracts/` and requirements in `projects/<app-name>/requirements/`, then instruct Antigravity to run discovery and propose a test plan for approval.
- **After every completed step:** Antigravity updates `MEMORY.md` (work log + date) and appends any new scripts, capabilities, or projects to this `README.md`.
