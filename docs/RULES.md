# Project Governance & Strict AI Rules (`RULES.md`)

> **Enforcement Level:** `STRICT / MANDATORY`  
> **Scope:** Applies to all Human Contributors, **Antigravity AI Agents**, Skills, and automated workflows operating inside this repository.

---

## 1. Authority & Precedence Order (Do Not Overrule Project)

No AI agent, skill, or generic best practice may override project-defined rules or user decisions. When instructions conflict, resolve strictly in this order:

1. **Explicit User Confirmation / Instruction** (highest authority for the current task)
2. **`RULES.md`** (non-negotiable project safety, boundary, and quality rules)
3. **`ARCHITECTURE.md`** (approved system structure and layer boundaries)
4. **`projects/<app>/` Config & Contracts** (app-specific endpoints, auth, and business rules)
5. **`MEMORY.md`** (verified project state and settled decisions)
6. **Global Skills & Agent Defaults** (lowest priority—must adapt to the project, never overrule it)

---

## 2. Strict Workspace Boundary (Zero Out-of-Project Access)

| Rule ID | Rule | Enforcement |
| :--- | :--- | :--- |
| **BND-01** | **Project Root Only** | Agents may ONLY scan, read, list, or execute within the current project root directory. |
| **BND-02** | **No Parent or System Traversal** | Accessing `../`, home directories (`~`), OS folders (`/etc`, `/usr`, `C:\`), or unrelated local repositories is **strictly forbidden**. |
| **BND-03** | **No Unscoped External Scanning** | Do not crawl external URLs, third-party repos, or unrelated MCP resources unless explicitly provided in `projects/<app>/` or approved by the user. |
| **BND-04** | **No Silent Cross-Project Leakage** | Never copy business endpoints, credentials, or data from one `projects/<app>/` folder into another. |

---

## 3. Mandatory Human Confirmation Gates

An agent **MUST STOP and ask for explicit user confirmation** before executing any of the following actions:

| Gate ID | Action Requiring Confirmation | What the Agent Must Show First |
| :--- | :--- | :--- |
| **CNF-01** | **Deleting or Overwriting Existing Files** | Exact file paths, reason for change, and impact on existing skills/agents/tests. |
| **CNF-02** | **Modifying Core Governance or Configs** | Diff/plan before editing `RULES.md`, `ARCHITECTURE.md`, `playwright.config.js`, `package.json`, or `.agents/mcp_config.json`. |
| **CNF-03** | **Installing Dependencies or Global Tools** | Package name, version, purpose (e.g., `npm install`, `@playwright/cli`, `@axe-core/playwright`). |
| **CNF-04** | **Destructive API / DB Operations** | Any `DELETE`, `PUT`, `PATCH`, or bulk seed action targeting a shared, staging, or non-local environment. |
| **CNF-05** | **Production-Adjacent Execution** | Running any read or write test against a URL not explicitly marked as `local`, `dev`, or `qa` in `.env` / `projects/<app>/config/`. |
| **CNF-06** | **Git & CI/CD Mutations** | `git push`, branch deletion, PR creation, or triggering GitHub Actions workflows. |
| **CNF-07** | **Ambiguous Requirements or Missing Contracts** | If an endpoint, payload, or business rule is undocumented—ask instead of guessing. |

---

## 4. Memory & Continuity Discipline (`MEMORY.md`)

- **MEM-01 (Read Before Acting):** Read `MEMORY.md` at the start of every session before proposing or writing code.
- **MEM-02 (Update After Every Step):** Log every completed step with the exact date (`YYYY-MM-DD`), files created/modified, and verification outcome.
- **MEM-03 (No Fabricated History):** Never backdate entries, mark unverified steps as `Done`, or alter settled architectural decisions without user approval.

---

## 5. API, Test Data & Cleanup Safety

| Rule ID | Standard | Prohibited Behavior |
| :--- | :--- | :--- |
| **API-01** | **Contract-Grounded Endpoints Only** | Never invent, guess, or assume API URLs, HTTP methods, headers, or response fields. |
| **API-02** | **Dynamic Runtime IDs** | Always capture IDs from creation responses (`const { id } = await res.json()`). Never hardcode user or record IDs. |
| **API-03** | **Unique Per-Test Data** | Generate unique emails, usernames, and payloads per worker/test run so parallel execution never collides. |
| **API-04** | **Reverse-Order `try/finally` Cleanup** | Register every created resource and delete in reverse dependency order inside `finally` or fixture teardown. |
| **API-05** | **Ownership-Only Deletion** | Never delete records that were not created by the current test run. Verify `DELETE` response status succeeded. |
| **API-06** | **Zero Production Data** | Never use real customer/production PII or production credentials for automated testing. |

---

## 6. Playwright & Code Quality Standards

- **PW-01 (No Arbitrary Waits):** `page.waitForTimeout()` and fixed `sleep` calls are banned. Use web-first assertions (`expect(locator).toBeVisible()`) and event/response waits.
- **PW-02 (Accessible-First Locators):** Prefer `getByRole()`, `getByLabel()`, `getByPlaceholder()`, and `getByTestId()` over fragile CSS or XPath chains.
- **PW-03 (Strict Layer Boundaries):** Keep reusable logic in `framework/` and app-specific endpoints/selectors in `projects/<app>/` or `tests/`. Never hardcode app URLs inside `framework/`.
- **PW-04 (Business Assertions Required):** Every test must assert meaningful business outcomes (data persistence, state transition, permission check), not merely HTTP `200` or page load.
- **PW-05 (No Swallowed Errors):** Never wrap test steps or cleanup in empty `catch` blocks that hide failures and produce false-positive passes.
- **PW-06 (Accessibility Baseline):** New UI flows must include `@axe-core/playwright` WCAG 2.2 AA checks plus keyboard/focus verification where interactive controls exist.

---

## 7. Security, Secrets & Verification Honesty

- **SEC-01 (Zero Hardcoded Secrets):** Passwords, bearer tokens, API keys, and `.env` values must never appear in code, `MEMORY.md`, `RULES.md`, or logs.
- **SEC-02 (Secret Hygiene):** Commit `.env.example` only; keep `.env` in `.gitignore` and use GitHub Actions Secrets for CI/CD.
- **VER-01 (No Unverified Claims):** Never report a test as passing, a bug as fixed, or a step as complete without executing the command and inspecting the actual output.
- **VER-02 (Independent Review):** Generated test code must be reviewed against `RULES.md` (ideally by `qa-reviewer` or a separate review pass) before final sign-off.

---

## 8. Automation Engineering Rules

1. Use JavaScript and Playwright Test.
2. Follow the existing framework architecture.
3. Use Page Object Model for reusable UI interactions.
4. Use API service layers for API operations.
5. Never hardcode test data or generated IDs.
6. Use unique test data.
7. Keep tests independent.
8. Validate business rules, not only UI elements.
9. Validate API status and response bodies.
10. Use appropriate assertions.
11. Never use arbitrary fixed waits.
12. Always implement cleanup for created test data.
13. Capture traces and screenshots on failures.
14. Do not hide failed assertions.
15. Never invent application endpoints.
16. Do not modify existing framework code unnecessarily.
17. Review generated tests before declaring completion.

---

## 9. Business Requirements & Living Knowledge (`projects/<app>/requirements/`)

* **BA-01 (Requirements Before Code):** Never generate `TEST_PLAN.md` or Playwright test code for a new feature or flow until it is documented and marked `Agreed` in `projects/<app>/requirements/BUSINESS_KNOWLEDGE.md`.
* **BA-02 (Mandatory Conflict & Role Check):** Every new scenario must be cross-checked against `BUSINESS_KNOWLEDGE.md`, `ROLE_ACCESS_MATRIX.md`, and `FLOW_DIAGRAMS.md`. If a scenario contradicts an existing rule or role permission, STOP and cross-question the user before proceeding.
* **BA-03 (Append-Only Requirement History):** Never silently delete or overwrite existing business rules or flows. Deprecate changed rules with the date (`YYYY-MM-DD`) and user confirmation, and keep all Mermaid flow diagrams synced.
* **BA-04 (Per-Project Isolation):** Store all app flows, roles, and diagrams strictly inside `projects/<app>/requirements/`—never inside `.agents/skills/` or root `README.md` / `ARCHITECTURE.md`.

---

## 10. Visual Documentation & Diagram Standards (`diagram-design`)

* **DIAG-01 (Documentation Only — Zero Code Disturbance):** Store `diagram-design` HTML/SVG deliverables exclusively inside `docs/` (for framework/project flows) or `projects/<app>/requirements/` (for app-specific flows). Never modify test runtime code (`framework/`, `tests/`, `playwright.config.js`) to accommodate diagrams.
* **DIAG-02 (Consistent Skin & Complexity Budget):** Use the project's agreed editorial skin (`#f5f5f5` paper, `#2d3142` ink, `#bf4520` accent) and respect `diagram-design` budgets (≤9 nodes, ≤12 connectors, ≤2 accent elements per diagram; split into overview + detail when larger).
* **DIAG-03 (Automated Diagram Verification):** Every new or updated diagram must pass `.agents/skills/diagram-design/scripts/self_check.py` and `verify_geometry.py` (0 findings) plus visual check before marking complete.
* **DIAG-04 (No Secrets or Real Endpoints in Visuals):** Never embed real URLs, tokens, credentials, or sensitive customer data inside diagram labels or callouts (`SEC-01`).
* **DIAG-05 (Living Diagram Registry Sync):** Whenever project workflows or architecture evolve, export the updated standalone `.svg` via `export_svg.py` and register/embed it in `docs/DIAGRAM.md` (or `projects/<app>/requirements/` for app-specific flows).

---

## 11. Accessibility QA & WCAG 2.2 AA Standards (`accessibility-qa-testing-suite` + `framework/accessibility/`)

* **A11Y-01 (WCAG 2.2 Level AA Baseline):** Automated UI flows and accessibility audits target **WCAG 2.2 Level A & AA** (including `1.4.3` contrast, `2.1.1`/`2.1.2` keyboard & no-trap, `2.4.7`/`2.4.11` visible/unobscured focus, `2.5.8` target size, `3.3.1`/`3.3.2`/`3.3.8` accessible forms & auth, and `4.1.2`/`4.1.3` ARIA roles/live regions).
* **A11Y-02 (Honest Compliance Scope):** Never claim "100% WCAG 2.2 AA compliant" from automated `axe-core` or static code checks alone. Every accessibility report must explicitly list the remaining manual keyboard, zoom/320px reflow, and screen reader (NVDA/JAWS/VoiceOver/TalkBack) verification gates.
* **A11Y-03 (No Accessibility Overlays):** Never recommend or accept third-party JavaScript "accessibility overlay" widgets as remediation.
* **A11Y-04 (Third-Party Embed Liability):** Payment, CAPTCHA, chat, and map iframes/embeds must be audited for title attributes, keyboard exit, and assistive-tech compatibility as first-party scope.
* **A11Y-05 (Prioritized Issue Reporting):** Accessibility defects must be reported with `P0`–`P3` severity, exact WCAG SC #, component/screen, remediation fix, and QA verification step.
* **A11Y-06 (Combined Execution & Audit Workflow):** Every Playwright accessibility test in `tests/accessibility/` (and UI flow a11y gate) MUST use `framework/accessibility/` (`axe` fixture, `sc()` criteria tagging, `keyboardChecks.js`, `reflowChecks.js`) for per-SC evidence, paired with `.agents/skills/accessibility-qa-testing-suite/SKILL.md` and `references/wcag-2-2-aa-complete-matrix.md` for full-scope audits, manual AT test plans, and `P0`–`P3` defect reporting.




